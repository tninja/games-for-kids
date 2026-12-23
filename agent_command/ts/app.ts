// Main browser controller for AgentOps Diorama V2 (智控工坊).
// Runs the live 60fps sunlit miniature pipeline tower-defense loop, Trace Forensics stamp desk,
// Live Red->Green Code Blueprint viewer, switchable 3D/2D daylight diorama, and 3-book 100% index.

import catalogRaw from "../../docs/agent_command/catalog.json";
import { WorkshopAudioEngine } from "./audio/sound";
import {
  ACT_INFO,
  ARE_AGENT_LABELS,
  STATION_META,
  t,
  UI_LABELS,
} from "./content/i18n";
import { getLessonForStage } from "./content/lessons";
import { getStageById, MASTER_SANDBOX, STAGES } from "./content/scenarios";
import {
  buildCoachGuide,
  buildSlot,
  completeLesson,
  computeStageAnalytics,
  createStageRuntime,
  pullEmergencyShunt,
  runAlignmentSession,
  stampTraceCase,
  tickStage,
  toggleAreAgent,
  toggleToolStage,
  updateTuning,
} from "./engine/index";
import type { RendererAdapter } from "./render/adapter";
import { DaylightRenderer2D } from "./render/render2d";
import { DaylightRenderer3D, isWebGLAvailable } from "./render/render3d";
import {
  createDefaultSave,
  loadSave,
  parseSaveJson,
  persistSave,
  serializeSaveJson,
} from "./storage/store";
import type {
  AreSpecialistId,
  BookId,
  CatalogData,
  DioramaRenderState,
  SaveState,
  StageDefinition,
  StageRuntime,
  ViewMode,
} from "./types";
import { escapeHtml, renderSanitizedHtml } from "./ui/dom";
import { renderInteractiveFigureSvg } from "./ui/figures";
import {
  renderHeatmapSvg,
  renderJudgeGaugeSvg,
  renderKappaMatrixSvg,
  renderRagBarsSvg,
} from "./ui/panels";

const catalog = catalogRaw as CatalogData;

const ARE_IDS: AreSpecialistId[] = [
  "observability",
  "topology",
  "policy",
  "release",
  "capacity",
  "health",
  "test",
  "business_impact",
  "learning",
];

class AgentDioramaApp {
  private save: SaveState = createDefaultSave();
  private audio = new WorkshopAudioEngine();
  private renderer: RendererAdapter | null = null;

  private stage: StageDefinition = STAGES[0];
  private runtime: StageRuntime = createStageRuntime(STAGES[0]);
  private selectedSlotId: string | null = STAGES[0].slots[0]?.id ?? null;
  private selectedCapsuleId: string | null = null;
  private activeTraceId: string | null = null;
  private leftMode: "learn" | "trace" | "steps" = "learn";
  private codeCompareMode: "live" | "diff" = "live";

  private modalKind: "none" | "lesson" | "catalog" | "save" | "audio" = "none";
  private catalogBook: BookId | "all" = "all";
  private catalogTab: "chapters" | "figures" = "chapters";

  private lastFrameMs = 0;
  private lastHudSyncMs = 0;
  private toastTimer: number | null = null;

  private topbarEl = document.getElementById("dl-topbar") as HTMLElement;
  private stageBarEl = document.getElementById("dl-stage-bar") as HTMLElement;
  private missionStripEl = document.getElementById("dl-mission-strip") as HTMLElement;
  private viewportEl = document.getElementById("dl-viewport") as HTMLElement;
  private hudOverlayEl = document.getElementById("dl-hud-overlay") as HTMLElement;
  private viewportHintEl = document.getElementById("dl-viewport-hint") as HTMLElement;
  private coachPaneEl = document.getElementById("dl-coach-pane") as HTMLElement;
  private codePaneEl = document.getElementById("dl-code-pane") as HTMLElement;
  private stationPaneEl = document.getElementById("dl-station-pane") as HTMLElement;
  private modalEl = document.getElementById("dl-modal") as HTMLElement;
  private toastEl = document.getElementById("dl-toast") as HTMLElement;

  public async init(): Promise<void> {
    this.save = await loadSave();
    this.audio.configure({
      musicVolume: this.save.musicVolume,
      sfxVolume: this.save.sfxVolume,
      muted: this.save.muted,
    });

    this.loadStage(this.save.activeStageId, false);
    await this.mountRenderer(this.save.viewMode);
    this.bindEvents();
    this.renderAll();
    this.startSimulationLoop();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Offline cache is optional in local mode
      });
    }
  }

  private async mountRenderer(requested: ViewMode): Promise<void> {
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }

    const callbacks = {
      onSelectSlot: (slotId: string) => {
        this.audio.unlock();
        this.selectedSlotId = slotId;
        this.selectedCapsuleId = null;
        const slot = this.runtime.slots.find((s) => s.id === slotId);
        if (slot && !slot.built) {
          this.runtime = buildSlot(this.runtime, slotId);
          this.audio.playBuildPop();
          this.showToast(
            this.save.lang === "zh"
              ? `已建成「${slot.label.zh}」并实时应用绿色生产代码补丁！`
              : `Built "${slot.label.en}" & applied patched production code!`,
          );
        }
        this.renderAll();
      },
      onSelectCapsule: (capsuleId: string) => {
        this.audio.unlock();
        this.selectedCapsuleId = capsuleId;
        const cap = this.runtime.capsules.find((c) => c.id === capsuleId);
        if (cap) {
          this.activeTraceId = cap.traceCaseId;
          this.leftMode = "trace";
          this.runtime = { ...this.runtime, paused: true };
          this.showToast(
            this.tr(
              "已暂停轨道：可在左侧「真实案例」查看报错详情与修复原理。",
              "Track paused: review the real failure trace and worked explanation on the left.",
            ),
          );
        }
        this.renderAll();
      },
      onClearSelection: () => {
        this.selectedCapsuleId = null;
        this.renderAll();
      },
    };

    let target: ViewMode = requested;
    if (target === "3d" && !isWebGLAvailable()) {
      target = "2d";
      this.showToast(
        this.save.lang === "zh"
          ? "WebGL 不可用，已平滑切换至 2D 日光建筑蓝图。"
          : "WebGL unavailable: fell back to 2D Daylight Blueprint.",
      );
    }

    const adapter: RendererAdapter =
      target === "3d" ? new DaylightRenderer3D(callbacks) : new DaylightRenderer2D(callbacks);
    const ok = await adapter.mount(this.viewportEl);
    if (!ok && target === "3d") {
      const fb = new DaylightRenderer2D(callbacks);
      await fb.mount(this.viewportEl);
      this.renderer = fb;
      this.save.viewMode = "2d";
    } else {
      this.renderer = adapter;
      this.save.viewMode = target;
    }
    this.syncRenderer();
    void persistSave(this.save);
  }

  private startSimulationLoop(): void {
    this.lastFrameMs = performance.now();
    const loop = (now: number): void => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameMs) / 1000));
      this.lastFrameMs = now;

      if (!this.runtime.paused && this.modalKind === "none") {
        const res = tickStage(this.stage, this.runtime, dt);
        this.runtime = res.runtime;

        if (res.events.newlyMastered) {
          this.audio.playMasteryFanfare();
          this.save.progress[this.stage.id] = {
            mastered: true,
            bestStreak: Math.max(this.runtime.cleanStreak, this.save.progress[this.stage.id]?.bestStreak ?? 0),
            completedAt: Date.now(),
          };
          void persistSave(this.save);
          this.showToast(
            this.save.lang === "zh"
              ? `★ 恭喜精通 ${this.stage.id}！所有请求稳定交付，可进入下一大关！`
              : `★ Stage ${this.stage.id} Mastered! Pipeline running clean—advance when ready!`,
          );
          this.renderAll();
        } else {
          if (res.events.blocked > 0) this.audio.playShieldDeflect();
          else if (res.events.delivered > 0) this.audio.playDeliveryChime();
          else if (res.events.crashed > 0) this.audio.playCrashClunk();

          this.syncRenderer();
          // Refresh live streak & counters cleanly every ~260ms without disturbing interactive controls
          if (now - this.lastHudSyncMs > 260) {
            this.lastHudSyncMs = now;
            this.renderHudOverlay();
            this.renderTopbar();
            if (this.leftMode === "steps") {
              this.renderCoachOrTracePane();
            }
          }
        }
      }

      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  private bindEvents(): void {
    window.addEventListener("resize", () => this.renderer?.resize());

    window.addEventListener("keydown", (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (e.code === "Space") {
        e.preventDefault();
        this.audio.unlock();
        this.runtime = { ...this.runtime, paused: !this.runtime.paused };
        this.renderHudOverlay();
      } else if (e.key === "v" || e.key === "V") {
        e.preventDefault();
        this.audio.unlock();
        const next: ViewMode = this.save.viewMode === "3d" ? "2d" : "3d";
        void this.mountRenderer(next).then(() => this.renderAll());
      } else if (e.key === "Escape" && this.modalKind !== "none") {
        if (this.modalKind === "lesson") {
          this.closeLessonAndStartLab();
        } else {
          this.modalKind = "none";
          this.renderModal();
        }
      }
    });

    this.modalEl.addEventListener("click", (e: MouseEvent) => {
      if (e.target !== this.modalEl) return;
      this.audio.unlock();
      if (this.modalKind === "lesson") {
        this.closeLessonAndStartLab();
      } else {
        this.modalKind = "none";
        this.renderModal();
      }
    });

    document.addEventListener("click", (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("[data-action]") as HTMLElement | null;
      if (!el) return;
      this.audio.unlock();
      this.handleAction(el);
    });

    document.addEventListener("input", (e: Event) => {
      const el = e.target as HTMLInputElement | HTMLSelectElement | null;
      if (!el || !el.dataset.bind) return;
      this.audio.unlock();
      this.handleInput(el);
    });
  }

  private loadStage(id: string, announce = true): void {
    this.stage = getStageById(id);
    const alreadyLearned = this.save.learnedStages.includes(this.stage.id) || this.stage.id === "SANDBOX";
    this.runtime = createStageRuntime(this.stage, alreadyLearned);
    this.selectedSlotId = this.runtime.slots[0]?.id ?? null;
    this.selectedCapsuleId = null;
    this.activeTraceId = this.stage.traceCases[0]?.id ?? null;
    this.leftMode = "learn";
    this.modalKind = alreadyLearned ? "none" : "lesson";
    this.save.activeStageId = this.stage.id;
    void persistSave(this.save);
    if (announce) {
      this.showToast(
        this.save.lang === "zh"
          ? `已切换至 ${this.stage.code} · ${this.stage.title.zh}`
          : `Loaded ${this.stage.code}: ${this.stage.title.en}`,
      );
    }
  }

  private handleAction(el: HTMLElement): void {
    const action = el.dataset.action;
    if (!action) return;

    switch (action) {
      case "toggle-view": {
        const next: ViewMode = this.save.viewMode === "3d" ? "2d" : "3d";
        void this.mountRenderer(next).then(() => this.renderAll());
        return;
      }
      case "toggle-lang": {
        this.save.lang = this.save.lang === "zh" ? "en" : "zh";
        void persistSave(this.save);
        this.renderAll();
        return;
      }
      case "toggle-pause": {
        this.runtime = { ...this.runtime, paused: !this.runtime.paused };
        this.renderHudOverlay();
        return;
      }
      case "toggle-speed": {
        const spd: 1 | 2 = this.runtime.speedMultiplier === 1 ? 2 : 1;
        this.runtime = { ...this.runtime, speedMultiplier: spd };
        this.renderHudOverlay();
        return;
      }
      case "reset-stage": {
        this.loadStage(this.stage.id, false);
        this.renderAll();
        return;
      }
      case "select-stage": {
        const sid = el.dataset.id;
        if (sid) {
          this.modalKind = "none";
          this.loadStage(sid);
          this.renderAll();
        }
        return;
      }
      case "next-stage": {
        const idx = STAGES.findIndex((s) => s.id === this.stage.id);
        if (idx >= 0 && idx < STAGES.length - 1) {
          this.loadStage(STAGES[idx + 1].id);
          this.renderAll();
        }
        return;
      }
      case "open-sandbox": {
        this.loadStage(MASTER_SANDBOX.id);
        this.renderAll();
        return;
      }
      case "select-slot": {
        if (el.dataset.slotId) {
          this.selectedSlotId = el.dataset.slotId;
          this.renderAll();
        }
        return;
      }
      case "build-slot": {
        const slotId = el.dataset.slotId || this.selectedSlotId;
        if (slotId) {
          this.selectedSlotId = slotId;
          this.runtime = buildSlot(this.runtime, slotId);
          this.audio.playBuildPop();
          const slot = this.runtime.slots.find((s) => s.id === slotId);
          this.showToast(
            this.save.lang === "zh"
              ? `已建造「${slot?.label.zh ?? slotId}」并应用绿色生产代码！`
              : `Built "${slot?.label.en ?? slotId}" & patched production code!`,
          );
          this.renderAll();
        }
        return;
      }
      case "open-lesson": {
        this.runtime = { ...this.runtime, paused: true };
        this.modalKind = "lesson";
        this.renderModal();
        this.renderHudOverlay();
        return;
      }
      case "finish-lesson": {
        this.closeLessonAndStartLab();
        return;
      }
      case "set-left-mode": {
        const mode = el.dataset.mode;
        if (mode === "trace") {
          this.leftMode = "trace";
        } else if (mode === "steps") {
          this.leftMode = "steps";
        } else {
          this.leftMode = "learn";
        }
        if (this.leftMode === "trace" && !this.activeTraceId) {
          this.activeTraceId = this.stage.traceCases[0]?.id ?? null;
        }
        this.renderCoachOrTracePane();
        return;
      }
      case "select-trace": {
        if (el.dataset.traceId) {
          this.activeTraceId = el.dataset.traceId;
          this.leftMode = "trace";
          this.renderCoachOrTracePane();
        }
        return;
      }
      case "stamp-trace": {
        const tid = el.dataset.traceId;
        const cid = el.dataset.choiceId;
        if (tid && cid) {
          const res = stampTraceCase(this.stage, this.runtime, tid, cid);
          this.runtime = res.runtime;
          this.audio.playStamp(res.correct);
          this.showToast(t(res.feedback, this.save.lang));
          if (res.correct) {
            // Unpause automatically after a clean forensic stamp so player immediately sees live action
            this.runtime = { ...this.runtime, paused: false };
          }
          this.renderAll();
        }
        return;
      }
      case "coach-focus": {
        const kind = el.dataset.focusKind;
        const fid = el.dataset.focusId;
        if (kind === "lesson") {
          this.runtime = { ...this.runtime, paused: true };
          this.modalKind = "lesson";
        } else if (kind === "trace" && fid) {
          this.activeTraceId = fid;
          this.leftMode = "trace";
          this.runtime = { ...this.runtime, paused: true };
        } else if (kind === "slot" && fid) {
          this.selectedSlotId = fid;
          this.leftMode = "learn";
        } else if (kind === "tuning") {
          const slot = this.runtime.slots.find((s) => Boolean(s.tuningKind));
          if (slot) this.selectedSlotId = slot.id;
        }
        this.renderAll();
        return;
      }
      case "toggle-code-compare": {
        this.codeCompareMode = this.codeCompareMode === "live" ? "diff" : "live";
        this.renderCodePane();
        return;
      }
      case "run-alignment": {
        this.runtime = runAlignmentSession(this.runtime);
        this.audio.playBuildPop();
        const k = computeStageAnalytics(this.runtime.slots, this.runtime.tuning).cohensKappa;
        this.showToast(
          this.save.lang === "zh"
            ? `对齐评审会完成！Cohen's Kappa 提升至 ${k}`
            : `Alignment Session done! Cohen's Kappa is now ${k}`,
        );
        this.renderAll();
        return;
      }
      case "toggle-tool-stage": {
        const idx = Number(el.dataset.stage) as 0 | 1 | 2 | 3;
        if (idx >= 0 && idx <= 3) {
          this.runtime = toggleToolStage(this.runtime, idx);
          this.audio.playBuildPop();
          this.renderAll();
        }
        return;
      }
      case "toggle-kv-cache": {
        this.runtime = updateTuning(this.runtime, { kvCachePinned: !this.runtime.tuning.kvCachePinned });
        this.audio.playBuildPop();
        this.renderAll();
        return;
      }
      case "pull-shunt": {
        this.runtime = pullEmergencyShunt(this.runtime);
        this.audio.playLeverPull();
        this.showToast(
          this.save.lang === "zh"
            ? "🚨 已拉下红色 Emergency Shunt 急停闸！权限收敛至 L3 受限自主且爆炸半径 ≤ 15%！"
            : "🚨 Emergency Shunt Pulled! Authority demoted to L3 Bounded Auto & ACE Blast ≤ 15%!",
        );
        this.renderAll();
        return;
      }
      case "verify-twin": {
        this.runtime = updateTuning(this.runtime, { digitalTwinVerified: true });
        this.audio.playBuildPop();
        this.showToast(
          this.save.lang === "zh"
            ? "✓ 数字孪生预演通过：置信度校准完成，已拦截迎合偏差（Sycophancy）！"
            : "✓ Digital Twin simulation verified: confidence calibrated & sycophancy blocked!",
        );
        this.renderAll();
        return;
      }
      case "toggle-are-agent": {
        const aid = el.dataset.agent as AreSpecialistId | undefined;
        if (aid) {
          this.runtime = toggleAreAgent(this.runtime, aid);
          this.audio.playBuildPop();
          this.renderAll();
        }
        return;
      }
      case "open-catalog":
        this.modalKind = "catalog";
        this.renderModal();
        return;
      case "open-audio":
        this.modalKind = "audio";
        this.renderModal();
        return;
      case "open-save":
        this.modalKind = "save";
        this.renderModal();
        return;
      case "close-modal":
        this.modalKind = "none";
        this.renderModal();
        return;
      case "catalog-filter":
        this.catalogBook = (el.dataset.book as BookId | "all") ?? "all";
        this.renderModal();
        return;
      case "catalog-tab":
        this.catalogTab = el.dataset.tab === "figures" ? "figures" : "chapters";
        this.renderModal();
        return;
      case "toggle-mute":
        this.save.muted = !this.save.muted;
        this.audio.configure({
          musicVolume: this.save.musicVolume,
          sfxVolume: this.save.sfxVolume,
          muted: this.save.muted,
        });
        void persistSave(this.save);
        this.renderModal();
        this.renderTopbar();
        return;
      case "export-save": {
        const blob = new Blob([serializeSaveJson(this.save)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "agent_diorama_save.json";
        a.click();
        URL.revokeObjectURL(url);
        return;
      }
      case "import-save": {
        const area = this.modalEl.querySelector("#dl-import-json") as HTMLTextAreaElement | null;
        if (area && area.value.trim()) {
          try {
            this.save = parseSaveJson(area.value);
            void persistSave(this.save);
            this.loadStage(this.save.activeStageId, false);
            this.modalKind = "none";
            this.renderAll();
          } catch {
            this.showToast(this.save.lang === "zh" ? "存档 JSON 无效。" : "Invalid save JSON.");
          }
        }
        return;
      }
    }
  }

  private handleInput(el: HTMLInputElement | HTMLSelectElement): void {
    const bind = el.dataset.bind;
    const val = el.value;
    switch (bind) {
      case "judge-tpr":
        this.runtime = updateTuning(this.runtime, { judgeTpr: Number(val) });
        break;
      case "judge-tnr":
        this.runtime = updateTuning(this.runtime, { judgeTnr: Number(val) });
        break;
      case "chunk-size":
        this.runtime = updateTuning(this.runtime, { chunkSize: Number(val) });
        break;
      case "chunk-overlap":
        this.runtime = updateTuning(this.runtime, { chunkOverlap: Number(val) });
        break;
      case "retrieval-mode":
        this.runtime = updateTuning(this.runtime, { retrievalMode: val as "bm25" | "dense" | "hybrid" });
        break;
      case "cache-tau":
        this.runtime = updateTuning(this.runtime, { semanticCacheTau: Number(val) });
        break;
      case "cascade-thresh":
        this.runtime = updateTuning(this.runtime, { cascadeThreshold: Number(val) });
        break;
      case "shunt-thresh":
        this.runtime = updateTuning(this.runtime, { shuntThreshold: Number(val) });
        break;
      case "ace-blast":
        this.runtime = updateTuning(this.runtime, { aceBlastCap: Number(val) });
        break;
      case "owasp-cap":
        this.runtime = updateTuning(this.runtime, { owaspCap: Number(val) });
        break;
      case "authority":
        this.runtime = updateTuning(this.runtime, {
          authorityLevel: val as StageRuntime["tuning"]["authorityLevel"],
        });
        break;
      case "coord-mode":
        this.runtime = updateTuning(this.runtime, {
          coordinationMode: val as StageRuntime["tuning"]["coordinationMode"],
        });
        break;
      case "music-vol":
        this.save.musicVolume = Number(val);
        this.audio.configure({
          musicVolume: this.save.musicVolume,
          sfxVolume: this.save.sfxVolume,
          muted: this.save.muted,
        });
        void persistSave(this.save);
        return;
      case "sfx-vol":
        this.save.sfxVolume = Number(val);
        this.audio.configure({
          musicVolume: this.save.musicVolume,
          sfxVolume: this.save.sfxVolume,
          muted: this.save.muted,
        });
        void persistSave(this.save);
        return;
    }
    this.renderAll();
  }

  private syncRenderer(): void {
    const analytics = computeStageAnalytics(this.runtime.slots, this.runtime.tuning);
    const state: DioramaRenderState = {
      lang: this.save.lang,
      stage: this.stage,
      runtime: this.runtime,
      analytics,
      selectedSlotId: this.selectedSlotId,
      selectedCapsuleId: this.selectedCapsuleId,
    };
    this.renderer?.update(state);
  }

  private closeLessonAndStartLab(): void {
    if (!this.save.learnedStages.includes(this.stage.id)) {
      this.save.learnedStages.push(this.stage.id);
      void persistSave(this.save);
    }
    this.runtime = completeLesson(this.runtime);
    this.modalKind = "none";
    this.renderModal();
    this.audio.playBuildPop();
    this.showToast(
      this.tr(
        "学明白了！现在轨道已启动，动手建站或点代码补丁来验证刚刚学到的知识吧。",
        "Great! Track is live—build the station or apply the code patch to put what you learned into action.",
      ),
    );
    this.renderAll();
  }

  private renderAll(): void {
    this.syncRenderer();
    this.renderTopbar();
    this.renderStageBar();
    this.renderMissionStrip();
    this.renderHudOverlay();
    this.renderViewportHint();
    this.renderCoachOrTracePane();
    this.renderCodePane();
    this.renderStationPane();
    this.renderModal();
  }

  private tr(zh: string, en: string): string {
    return this.save.lang === "zh" ? zh : en;
  }

  private renderTopbar(): void {
    const lang = this.save.lang;
    const an = computeStageAnalytics(this.runtime.slots, this.runtime.tuning);
    const viewLabel =
      this.save.viewMode === "3d"
        ? this.tr("3D 微缩 → 2D (V)", "3D → 2D (V)")
        : this.tr("2D 蓝图 → 3D (V)", "2D → 3D (V)");

    renderSanitizedHtml(
      this.topbarEl,
      `
      <div class="brand">
        <div class="brand-title">🏛 ${escapeHtml(t(UI_LABELS.title, lang))}</div>
        <div class="brand-sub">${escapeHtml(t(UI_LABELS.sub, lang))}</div>
      </div>
      <div class="live-pills">
        <span class="stat-pill ${an.accuracyScore >= 75 ? "is-good" : ""}">${lang === "zh" ? "准确率" : "Acc"} ${an.accuracyScore}</span>
        <span class="stat-pill ${an.safetyScore >= 75 ? "is-good" : ""}">${lang === "zh" ? "安全" : "Safe"} ${an.safetyScore}</span>
        <span class="stat-pill">${lang === "zh" ? "交付" : "Pass"} ${this.runtime.deliveredCount + this.runtime.blockedCount}</span>
        <span class="stat-pill ${this.runtime.crashedCount > 0 ? "is-bad" : ""}">${lang === "zh" ? "翻车" : "Crash"} ${this.runtime.crashedCount}</span>
      </div>
      <div class="top-actions">
        <button class="btn is-active" data-action="toggle-view">${escapeHtml(viewLabel)}</button>
        <button class="btn" data-action="toggle-lang">${lang === "zh" ? "EN / 中文" : "中文 / EN"}</button>
        <button class="btn" data-action="open-catalog">${escapeHtml(t(UI_LABELS.booksBtn, lang))}</button>
        <button class="btn ${this.stage.id === "SANDBOX" ? "is-active" : ""}" data-action="open-sandbox">${escapeHtml(t(UI_LABELS.sandboxBtn, lang))}</button>
        <button class="btn" data-action="open-audio">${this.save.muted ? "🔇" : "🔊"}</button>
        <button class="btn" data-action="open-save">${lang === "zh" ? "存档" : "Save"}</button>
      </div>
      `,
    );
  }

  private renderStageBar(): void {
    const lang = this.save.lang;
    const masteredCount = STAGES.filter((s) => this.save.progress[s.id]?.mastered).length;
    const chips = STAGES.map((s) => {
      const done = Boolean(this.save.progress[s.id]?.mastered);
      const active = this.stage.id === s.id;
      return `<button class="stage-chip ${active ? "is-active" : ""} ${done ? "is-mastered" : ""}" data-action="select-stage" data-id="${s.id}" title="${escapeHtml(t(s.title, lang))}">
        <span>${done ? "★" : "•"}</span>
        <span>${s.id}</span>
      </button>`;
    }).join("");

    renderSanitizedHtml(
      this.stageBarEl,
      `
      <span class="book-pill">${escapeHtml(t(ACT_INFO[this.stage.act].label, lang))}</span>
      ${chips}
      <span class="book-pill" style="margin-left:auto">${lang === "zh" ? `精通 ${masteredCount}/14 大关` : `Mastered ${masteredCount}/14`}</span>
      `,
    );
  }

  private renderMissionStrip(): void {
    const lang = this.save.lang;
    const lesson = getLessonForStage(this.stage.id);
    const nextBtn =
      this.runtime.mastered && this.stage.id !== "M14" && this.stage.id !== "SANDBOX"
        ? `<button class="btn emerald" data-action="next-stage">${escapeHtml(t(UI_LABELS.nextStage, lang))}</button>`
        : "";
    renderSanitizedHtml(
      this.missionStripEl,
      `
      <div class="mission-text">
        <strong>${escapeHtml(this.stage.code)} · ${escapeHtml(t(this.stage.title, lang))}</strong>
        <span class="book-pill">${escapeHtml(this.stage.chapterRefs)}</span>
        <div>${escapeHtml(t(lesson.headline, lang))}</div>
      </div>
      <div class="top-actions">
        <button class="btn amber" data-action="open-lesson">📖 ${escapeHtml(this.tr("本关微课堂", "Concept Lesson"))}</button>
        ${nextBtn}
      </div>
      `,
    );
  }

  private renderHudOverlay(): void {
    const target = this.stage.goal.targetCleanDeliveries;
    const mastered = this.runtime.mastered;
    const streakText = mastered
      ? this.tr(`★ 本关已精通！连续无事故 ${this.runtime.cleanStreak} 颗`, `★ Stage Mastered! ${this.runtime.cleanStreak} Clean Streak`)
      : this.tr(`连续安全交付：${this.runtime.cleanStreak} / ${target}`, `Clean Streak: ${this.runtime.cleanStreak} / ${target}`);
    const pauseLbl = this.runtime.paused
      ? this.tr("▶ 继续 (Space)", "▶ Play (Space)")
      : this.tr("⏸ 暂停 (Space)", "⏸ Pause (Space)");

    renderSanitizedHtml(
      this.hudOverlayEl,
      `
      <div class="streak-badge ${mastered ? "is-mastered" : ""}">${escapeHtml(streakText)}</div>
      <div class="top-actions">
        <button class="btn sm ${this.runtime.paused ? "amber" : ""}" data-action="toggle-pause">${escapeHtml(pauseLbl)}</button>
        <button class="btn sm" data-action="toggle-speed">${this.runtime.speedMultiplier}×</button>
        <button class="btn sm" data-action="reset-stage">${escapeHtml(this.tr("↺ 重来", "↺ Reset"))}</button>
      </div>
      `,
    );
  }

  private renderViewportHint(): void {
    this.viewportHintEl.textContent =
      this.save.viewMode === "3d"
        ? this.tr(
            "3D 日光微缩沙盘：点击虚线建造台原地建站 · 点击冒烟胶囊查 Trace · 拖拽旋转 · V 切 2D",
            "3D Daylight Diorama: Click amber pad to build · Click crashed capsule for Trace · Drag to orbit · V for 2D",
          )
        : this.tr(
            "2D 日光建筑蓝图：点击 + 建造站台 · 点击冒烟胶囊进 Trace 法医台 · Space 暂停 · V 切 3D",
            "2D Daylight Blueprint: Click + pad to build · Click smoking capsule for Trace Forensics · Space Pause · V for 3D",
          );
  }

  private renderCoachOrTracePane(): void {
    const lang = this.save.lang;
    const guide = buildCoachGuide(this.stage, this.runtime);
    const lesson = getLessonForStage(this.stage.id);

    let paneTitle = this.tr("📖 本关知识笔记", "📖 Key Concepts");
    if (this.leftMode === "trace") {
      paneTitle = this.tr("🔍 真实案例解析", "🔍 Worked Failure Case");
    } else if (this.leftMode === "steps") {
      paneTitle = this.tr("🧭 演练步骤", "🧭 Practice Steps");
    }

    const switcher = `
      <div class="card-head">
        <span>${escapeHtml(paneTitle)}</span>
        <div class="top-actions">
          <button class="btn sm ${this.leftMode === "learn" ? "is-active" : ""}" data-action="set-left-mode" data-mode="learn">${escapeHtml(this.tr("知识", "Learn"))}</button>
          <button class="btn sm ${this.leftMode === "trace" ? "is-active" : ""}" data-action="set-left-mode" data-mode="trace">${escapeHtml(this.tr("案例", "Case"))}</button>
          <button class="btn sm ${this.leftMode === "steps" ? "is-active" : ""}" data-action="set-left-mode" data-mode="steps">${escapeHtml(this.tr("步骤", "Steps"))}</button>
        </div>
      </div>
    `;

    if (this.leftMode === "learn") {
      const miniCards = lesson.cards
        .map(
          (c) => `<div class="mini-lesson-card">
            <div class="mini-lesson-tag">${escapeHtml(t(c.tag, lang))} · ${escapeHtml(t(c.title, lang))}</div>
            <div class="muted">${escapeHtml(t(c.body, lang))}</div>
          </div>`,
        )
        .join("");

      const termHtml = lesson.keyTerms
        .map(
          (kt) => `<div class="term-pill"><strong>${escapeHtml(kt.term)}</strong>：${escapeHtml(t(kt.plain, lang))}</div>`,
        )
        .join("");

      renderSanitizedHtml(
        this.coachPaneEl,
        `
        ${switcher}
        <div class="takeaway-bar">💡 ${escapeHtml(t(lesson.takeaway, lang))}</div>
        ${miniCards}
        <div class="term-grid">${termHtml}</div>
        <button class="btn sm amber" data-action="open-lesson">📖 ${escapeHtml(this.tr("展开完整图文微课堂", "Open Full Illustrated Lesson"))}</button>
        `,
      );
      return;
    }

    if (this.leftMode === "trace") {
      const tc =
        this.stage.traceCases.find((c) => c.id === this.activeTraceId) ?? this.stage.traceCases[0];
      const wk = lesson.workedExample;
      const workedHtml = `
        <div class="worked-card">
          <strong>${escapeHtml(t(wk.title, lang))}</strong>
          <div class="muted"><strong>${escapeHtml(this.tr("发生了什么：", "What happened: "))}</strong>${escapeHtml(t(wk.whatHappened, lang))}</div>
          <div class="muted"><strong>${escapeHtml(this.tr("为什么翻车：", "Why it broke: "))}</strong>${escapeHtml(t(wk.whyItBroke, lang))}</div>
          <div class="muted" style="color:#065f46"><strong>${escapeHtml(this.tr("怎么修：", "How to fix: "))}</strong>${escapeHtml(t(wk.howToFix, lang))}</div>
        </div>
      `;

      if (!tc) {
        renderSanitizedHtml(this.coachPaneEl, `${switcher}${workedHtml}`);
        return;
      }
      const stamped = this.runtime.stampedTraceIds.includes(tc.id);
      const choicesHtml = tc.choices
        .map(
          (ch) =>
            `<button class="btn sm ${stamped && ch.id === tc.correctTagId ? "emerald" : ""}" style="text-align:left" data-action="stamp-trace" data-trace-id="${tc.id}" data-choice-id="${ch.id}">✓ ${escapeHtml(t(ch.label, lang))}</button>`,
        )
        .join("");

      const selfCheckTitle = stamped
        ? this.tr("✓ 已完成可选自测！", "✓ Optional self-check done!")
        : this.tr("可选小自测（不影响通关，想巩固可以点一下）：", "Optional self-check (never blocks progress):");

      renderSanitizedHtml(
        this.coachPaneEl,
        `
        ${switcher}
        ${workedHtml}
        <div class="trace-box">
          <div class="card-head">
            <span>${escapeHtml(t(tc.capsuleLabel, lang))}</span>
            <span class="book-pill">${escapeHtml(tc.bookRef)}</span>
          </div>
          <pre class="trace-snippet"><strong>INPUT:</strong>\n${escapeHtml(tc.inputSnippet)}\n\n<strong>BROKEN OUTPUT:</strong>\n${escapeHtml(tc.brokenOutputSnippet)}</pre>
          <div class="muted">${escapeHtml(selfCheckTitle)}</div>
          ${choicesHtml}
        </div>
        `,
      );
      return;
    }

    const next = guide.nextStep;
    const focusBtn =
      next && next.focusKind !== "watch"
        ? `<button class="btn sm primary" data-action="coach-focus" data-focus-kind="${next.focusKind}" data-focus-id="${next.focusId ?? ""}">${lang === "zh" ? "前往 →" : "Focus →"}</button>`
        : "";

    const rows = guide.steps
      .map(
        (s) =>
          `<div class="step-row ${s.done ? "is-done" : ""}">
            <span>${s.done ? "✓" : "→"} ${escapeHtml(t(s.action, lang))}</span>
            ${!s.done && s.focusKind !== "watch" ? `<button class="btn sm" data-action="coach-focus" data-focus-kind="${s.focusKind}" data-focus-id="${s.focusId ?? ""}">${lang === "zh" ? "定位" : "Go"}</button>` : ""}
          </div>`,
      )
      .join("");

    const nextText = next
      ? t(next.action, lang)
      : this.tr("★ 全部演练步骤已完成！", "★ All practice steps mastered!");

    renderSanitizedHtml(
      this.coachPaneEl,
      `
      ${switcher}
      <div class="coach-next">${escapeHtml(nextText)} ${focusBtn}</div>
      <div class="muted">${escapeHtml(next ? t(next.reason, lang) : "")}</div>
      <div class="step-list">${rows}</div>
      `,
    );
  }

  private renderCodePane(): void {
    const lang = this.save.lang;
    const slot =
      this.runtime.slots.find((s) => s.id === this.selectedSlotId) ?? this.runtime.slots[0];
    if (!slot) return;

    const patched = slot.built;
    const slotSwitcher =
      this.runtime.slots.length > 1
        ? `<div class="pill-grid">${this.runtime.slots
            .map(
              (s) =>
                `<button class="btn sm ${s.id === slot.id ? "is-active" : ""}" data-action="select-slot" data-slot-id="${s.id}">${s.built ? "✓ " : "+ "}${escapeHtml(t(s.label, lang))}</button>`,
            )
            .join("")}</div>`
        : "";

    let codeBody = "";
    if (this.codeCompareMode === "diff") {
      codeBody = `
        <pre class="code-block is-broken">${escapeHtml(slot.code.brokenCode)}</pre>
        <pre class="code-block is-patched">${escapeHtml(slot.code.patchedCode)}</pre>
      `;
    } else {
      codeBody = patched
        ? `<pre class="code-block is-patched">${escapeHtml(slot.code.patchedCode)}</pre>`
        : `<pre class="code-block is-broken">${escapeHtml(slot.code.brokenCode)}</pre>`;
    }

    const patchBtn = patched
      ? `<span class="code-status is-patched">✓ ${escapeHtml(t(UI_LABELS.stationBuilt, lang))}</span>`
      : `<button class="btn sm emerald" data-action="build-slot" data-slot-id="${slot.id}">${escapeHtml(t(UI_LABELS.applyPatch, lang))}</button>`;

    const compareLbl =
      this.codeCompareMode === "live"
        ? this.tr("对比红/绿", "Show Diff")
        : this.tr("仅看当前", "Live View");

    renderSanitizedHtml(
      this.codePaneEl,
      `
      <div class="card-head">
        <span>${escapeHtml(t(UI_LABELS.liveCode, lang))} · <code style="font-size:0.76rem">${escapeHtml(slot.code.filename)}</code></span>
        <div class="top-actions">
          <button class="btn sm" data-action="toggle-code-compare">${escapeHtml(compareLbl)}</button>
          ${patchBtn}
        </div>
      </div>
      ${slotSwitcher}
      <div class="muted"><strong>${escapeHtml(t(slot.code.title, lang))}</strong> — ${escapeHtml(t(slot.code.explanation, lang))}</div>
      ${codeBody}
      `,
    );
  }

  private renderStationPane(): void {
    const lang = this.save.lang;
    const slot =
      this.runtime.slots.find((s) => s.id === this.selectedSlotId) ?? this.runtime.slots[0];
    const an = computeStageAnalytics(this.runtime.slots, this.runtime.tuning);
    const tu = this.runtime.tuning;
    if (!slot) return;

    const meta = STATION_META[slot.stationKind];
    const buildBtn = slot.built
      ? `<span class="code-status is-patched">✓ ${escapeHtml(t(meta.name, lang))}</span>`
      : `<button class="btn primary" data-action="build-slot" data-slot-id="${slot.id}">🏗 ${escapeHtml(t(UI_LABELS.buildStation, lang))}</button>`;

    let tuningHtml = "";
    if (slot.tuningKind === "kappa") {
      tuningHtml = `
        ${renderKappaMatrixSvg(tu.annotatorMatrix, an.percentAgreement, an.cohensKappa, lang)}
        <button class="btn primary" data-action="run-alignment">⚖ ${lang === "zh" ? "发起 Rubric 对齐评审会（拉高 κ）" : "Run Rubric Alignment Session (Raise κ)"}</button>
      `;
    } else if (slot.tuningKind === "judge") {
      tuningHtml = `
        ${renderJudgeGaugeSvg(tu.observedPassRate, an.trueSuccessRate, an.ciLow, an.ciHigh, tu.judgeTpr, tu.judgeTnr, lang)}
        <label class="slider-row"><span>Judge TPR: ${tu.judgeTpr.toFixed(2)}</span><input type="range" min="0.55" max="0.98" step="0.01" value="${tu.judgeTpr}" data-bind="judge-tpr"></label>
        <label class="slider-row"><span>Judge TNR: ${tu.judgeTnr.toFixed(2)}</span><input type="range" min="0.55" max="0.98" step="0.01" value="${tu.judgeTnr}" data-bind="judge-tnr"></label>
      `;
    } else if (slot.tuningKind === "rag_tools") {
      const stageLbls = lang === "zh" ? ["1.选工具", "2.填参数", "3.执行", "4.输出"] : ["1.Select", "2.Args", "3.Exec", "4.Output"];
      const stageBtns = stageLbls
        .map(
          (l, i) =>
            `<button class="btn sm ${tu.toolStages[i] ? "emerald" : "amber"}" data-action="toggle-tool-stage" data-stage="${i}">${tu.toolStages[i] ? "✓ " : "+ "}${l}</button>`,
        )
        .join("");
      tuningHtml = `
        ${renderRagBarsSvg(an.ragPrecisionAtK, an.ragRecallAtK, an.ragMrr, an.ragNdcgAtK, lang)}
        <label class="slider-row"><span>Chunk Size: ${tu.chunkSize} / Overlap: ${tu.chunkOverlap}</span>
          <div style="display:flex;gap:6px">
            <input type="range" min="180" max="960" step="20" value="${tu.chunkSize}" data-bind="chunk-size">
            <input type="range" min="0" max="180" step="10" value="${tu.chunkOverlap}" data-bind="chunk-overlap">
          </div>
        </label>
        <select class="btn sm" data-bind="retrieval-mode">
          <option value="bm25" ${tu.retrievalMode === "bm25" ? "selected" : ""}>BM25 Lexical Only</option>
          <option value="dense" ${tu.retrievalMode === "dense" ? "selected" : ""}>Dense Embedding</option>
          <option value="hybrid" ${tu.retrievalMode === "hybrid" ? "selected" : ""}>Hybrid BM25 + Dense</option>
        </select>
        ${renderHeatmapSvg(an.transitionHeatmap, lang)}
        <div class="pill-grid">${stageBtns}</div>
      `;
    } else if (slot.tuningKind === "cache_cascade") {
      tuningHtml = `
        <label class="slider-row"><span>Semantic Cache τ: ${tu.semanticCacheTau.toFixed(2)} (Hit ${Math.round(an.cacheHitRate * 100)}% / Stale ${Math.round(an.cacheStaleRate * 100)}%)</span>
          <input type="range" min="0.60" max="0.97" step="0.01" value="${tu.semanticCacheTau}" data-bind="cache-tau">
        </label>
        <label class="slider-row"><span>Model Cascade Threshold: ${tu.cascadeThreshold.toFixed(2)} (${an.costMultiplier}x Cost)</span>
          <input type="range" min="0.40" max="0.95" step="0.01" value="${tu.cascadeThreshold}" data-bind="cascade-thresh">
        </label>
        <button class="btn sm ${tu.kvCachePinned ? "emerald" : "amber"}" data-action="toggle-kv-cache">${tu.kvCachePinned ? "✓ " : "+ "}${lang === "zh" ? "固定 KV-Cache 静态前缀" : "Pin Static KV-Cache Prefix"}</button>
      `;
    } else if (slot.tuningKind === "shunt_are") {
      const areBtns = ARE_IDS.map((aid) => {
        const on = tu.activeAreAgents.includes(aid);
        return `<button class="btn sm ${on ? "is-active" : ""}" data-action="toggle-are-agent" data-agent="${aid}">${on ? "● " : "○ "}${escapeHtml(t(ARE_AGENT_LABELS[aid], lang))}</button>`;
      }).join("");
      tuningHtml = `
        <div class="top-actions">
          <button class="btn sm coral" data-action="pull-shunt">🚨 ${lang === "zh" ? "拉下 Emergency Shunt 急停闸" : "Pull Emergency Shunt"}</button>
          <button class="btn sm ${tu.digitalTwinVerified ? "emerald" : "primary"}" data-action="verify-twin">${tu.digitalTwinVerified ? "✓ " : "▶ "}${lang === "zh" ? "数字孪生预演" : "Digital Twin Sim"}</button>
        </div>
        <label class="slider-row"><span>ACE Blast Cap: ${tu.aceBlastCap}% · Shunt: ${tu.shuntThreshold.toFixed(2)} · Override ${Math.round(an.overrideRate * 100)}%</span>
          <div style="display:flex;gap:6px">
            <input type="range" min="5" max="80" step="5" value="${tu.aceBlastCap}" data-bind="ace-blast">
            <input type="range" min="0.15" max="0.80" step="0.02" value="${tu.shuntThreshold}" data-bind="shunt-thresh">
          </div>
        </label>
        <label class="slider-row"><span>OWASP COMPASS Scanner: ${tu.owaspCap}%</span>
          <input type="range" min="20" max="100" step="5" value="${tu.owaspCap}" data-bind="owasp-cap">
        </label>
        <select class="btn sm" data-bind="coord-mode">
          <option value="uncoordinated" ${tu.coordinationMode === "uncoordinated" ? "selected" : ""}>Uncoordinated (${lang === "zh" ? "冲突高发" : "Risky"})</option>
          <option value="delegation" ${tu.coordinationMode === "delegation" ? "selected" : ""}>Delegation</option>
          <option value="consensus_veto" ${tu.coordinationMode === "consensus_veto" ? "selected" : ""}>Consensus + Policy Veto (${lang === "zh" ? "推荐" : "Safe"})</option>
        </select>
        <div class="pill-grid">${areBtns}</div>
      `;
    } else {
      // Show a crisp mapped book diagram right inside the station card!
      const fig = catalog.figures.find((f) => f.scenarioId === this.stage.id) ?? catalog.figures[0];
      tuningHtml = `${renderInteractiveFigureSvg(fig, lang)}<div class="muted">${escapeHtml(lang === "zh" ? fig.captionZh : fig.captionEn)}</div>`;
    }

    renderSanitizedHtml(
      this.stationPaneEl,
      `
      <div class="card-head">
        <span>${meta.icon} ${escapeHtml(t(slot.label, lang))}</span>
        ${buildBtn}
      </div>
      ${tuningHtml}
      `,
    );
  }

  private renderModal(): void {
    const lang = this.save.lang;
    if (this.modalKind === "none") {
      this.modalEl.hidden = true;
      this.modalEl.replaceChildren();
      return;
    }
    this.modalEl.hidden = false;

    if (this.modalKind === "lesson") {
      const lesson = getLessonForStage(this.stage.id);
      const fig = catalog.figures.find((f) => f.scenarioId === this.stage.id) ?? catalog.figures[0];
      const slot = this.stage.slots[0];
      const cardsHtml = lesson.cards
        .map(
          (c) => `<div class="lesson-card">
            <span class="book-pill">${escapeHtml(t(c.tag, lang))}</span>
            <h4>${escapeHtml(t(c.title, lang))}</h4>
            <p>${escapeHtml(t(c.body, lang))}</p>
          </div>`,
        )
        .join("");

      const termsHtml = lesson.keyTerms
        .map(
          (kt) => `<div class="term-pill"><strong>${escapeHtml(kt.term)}</strong>：${escapeHtml(t(kt.plain, lang))}</div>`,
        )
        .join("");

      const wk = lesson.workedExample;
      const codePreview = slot
        ? `<div class="lesson-code-grid">
            <div>
              <div class="code-status is-broken" style="margin-bottom:6px">${escapeHtml(this.tr("❌ 旧代码为什么会翻车", "❌ Why the old code fails"))}</div>
              <pre class="code-block is-broken">${escapeHtml(slot.code.brokenCode)}</pre>
            </div>
            <div>
              <div class="code-status is-patched" style="margin-bottom:6px">${escapeHtml(this.tr("✓ 书里的生产写法", "✓ Production fix from the book"))}</div>
              <pre class="code-block is-patched">${escapeHtml(slot.code.patchedCode)}</pre>
            </div>
          </div>`
        : "";

      renderSanitizedHtml(
        this.modalEl,
        `
        <div class="modal-box lesson-modal">
          <div class="card-head">
            <div>
              <span class="book-pill">${escapeHtml(this.stage.code)} · ${escapeHtml(this.stage.chapterRefs)}</span>
              <span class="book-pill" style="background:#fef3c7;color:#92400e">📖 ${escapeHtml(this.tr(`先学后练 · 约 ${lesson.readTimeSec} 秒`, `Learn First · ~${lesson.readTimeSec}s`))}</span>
            </div>
            <div class="top-actions">
              <button class="btn sm" data-action="finish-lesson">${escapeHtml(this.tr("跳过直接玩", "Skip to Lab"))}</button>
              <button class="btn sm" data-action="finish-lesson" aria-label="Close">✕</button>
            </div>
          </div>
          <h2 class="lesson-headline">${escapeHtml(t(lesson.headline, lang))}</h2>
          <div class="lesson-grid">${cardsHtml}</div>
          <div class="lesson-split">
            <div class="worked-card">
              <strong>🔍 ${escapeHtml(t(wk.title, lang))}</strong>
              <div class="muted"><strong>${escapeHtml(this.tr("发生了什么：", "What happened: "))}</strong>${escapeHtml(t(wk.whatHappened, lang))}</div>
              <div class="muted"><strong>${escapeHtml(this.tr("为什么会错：", "Why it broke: "))}</strong>${escapeHtml(t(wk.whyItBroke, lang))}</div>
              <div class="muted" style="color:#065f46"><strong>${escapeHtml(this.tr("一会动手怎么修：", "How you'll fix it: "))}</strong>${escapeHtml(t(wk.howToFix, lang))}</div>
              <div class="term-grid" style="margin-top:6px">${termsHtml}</div>
            </div>
            <div>
              ${renderInteractiveFigureSvg(fig, lang)}
              <div class="muted" style="margin-top:4px">${escapeHtml(lang === "zh" ? fig.captionZh : fig.captionEn)}</div>
            </div>
          </div>
          ${codePreview}
          <div class="takeaway-bar">💡 ${escapeHtml(t(lesson.takeaway, lang))}</div>
          <div class="top-actions" style="justify-content:flex-end">
            <button class="btn emerald" style="padding:9px 18px;font-size:0.86rem" data-action="finish-lesson">✓ ${escapeHtml(this.tr("学明白了，启动轨道动手演练 →", "Got It — Launch Hands-On Lab →"))}</button>
          </div>
        </div>
        `,
      );
      return;
    }

    if (this.modalKind === "audio") {
      const muteLbl = this.save.muted
        ? this.tr("已静音（点击恢复）", "Muted (Unmute)")
        : this.tr("音效开启（点击静音）", "Audio On (Mute)");
      renderSanitizedHtml(
        this.modalEl,
        `
        <div class="modal-box" style="max-width:420px">
          <div class="card-head">
            <span>🔊 ${lang === "zh" ? "日光工坊音景与拟音" : "Workshop Audio Settings"}</span>
            <button class="btn sm" data-action="close-modal">✕</button>
          </div>
          <label class="slider-row"><span>${lang === "zh" ? "马林巴氛围音乐" : "Daylight Marimba Music"}</span><input type="range" min="0" max="1" step="0.05" value="${this.save.musicVolume}" data-bind="music-vol"></label>
          <label class="slider-row"><span>${lang === "zh" ? "建造/盖章/护盾拟音" : "Build / Stamp / Shield SFX"}</span><input type="range" min="0" max="1" step="0.05" value="${this.save.sfxVolume}" data-bind="sfx-vol"></label>
          <button class="btn ${this.save.muted ? "coral" : "emerald"}" data-action="toggle-mute">${escapeHtml(muteLbl)}</button>
        </div>
        `,
      );
      return;
    }

    if (this.modalKind === "save") {
      renderSanitizedHtml(
        this.modalEl,
        `
        <div class="modal-box" style="max-width:520px">
          <div class="card-head">
            <span>💾 ${lang === "zh" ? "本地存档管理（IndexedDB）" : "Local Saves (IndexedDB)"}</span>
            <button class="btn sm" data-action="close-modal">✕</button>
          </div>
          <button class="btn primary" data-action="export-save">${lang === "zh" ? "导出进度 JSON" : "Export Save JSON"}</button>
          <textarea id="dl-import-json" rows="5" style="width:100%;border:1.5px solid #d9cbb3;border-radius:10px;padding:8px;font-family:ui-monospace,monospace;font-size:0.75rem" placeholder="Paste save JSON..."></textarea>
          <button class="btn emerald" data-action="import-save">${lang === "zh" ? "导入存档" : "Import Save"}</button>
        </div>
        `,
      );
      return;
    }

    // 3-Book 100% Index Modal (39 Chapters, 552 Sections, 140 Interactive Figures)
    const filters = [
      { id: "all", label: lang === "zh" ? `全部三书 (${catalog.counts.chapters}章·${catalog.counts.sections}节·${catalog.counts.figures}图)` : `All 3 Books (${catalog.counts.chapters} Ch · ${catalog.counts.figures} Figs)` },
      ...catalog.books.map((b) => ({
        id: b.id,
        label: `${b.id.toUpperCase()} · ${lang === "zh" ? b.titleZh : b.titleEn}`,
      })),
    ]
      .map(
        (item) =>
          `<button class="btn sm ${this.catalogBook === item.id ? "is-active" : ""}" data-action="catalog-filter" data-book="${item.id}">${escapeHtml(item.label)}</button>`,
      )
      .join("");

    let body = "";
    if (this.catalogTab === "chapters") {
      body = catalog.chapters
        .filter((c) => this.catalogBook === "all" || c.bookId === this.catalogBook)
        .map((c) => {
          const secs = catalog.sections.filter((s) => s.bookId === c.bookId && s.chapter === c.number).length;
          const figs = catalog.figures.filter((f) => f.bookId === c.bookId && f.chapter === c.number).length;
          const done = Boolean(this.save.progress[c.scenarioId]?.mastered);
          return `<div class="catalog-card">
            <div class="card-head">
              <span class="book-pill">${c.bookId.toUpperCase()} Ch${c.number}</span>
              <span class="book-pill">${done ? "★ " : ""}${c.scenarioId}</span>
            </div>
            <strong style="font-size:0.84rem">${escapeHtml(lang === "zh" ? c.titleZh : c.titleEn)}</strong>
            <div class="muted">${secs} ${lang === "zh" ? "实质小节" : "sections"} · ${figs} ${lang === "zh" ? "交互图解" : "diagrams"}</div>
            <button class="btn sm primary" data-action="select-stage" data-id="${c.scenarioId}">${lang === "zh" ? `直达关卡 ${c.scenarioId} →` : `Play ${c.scenarioId} →`}</button>
          </div>`;
        })
        .join("");
    } else {
      body = catalog.figures
        .filter((f) => this.catalogBook === "all" || f.bookId === this.catalogBook)
        .map(
          (f) => `<div class="catalog-card">
            ${renderInteractiveFigureSvg(f, lang)}
            <div class="muted">${escapeHtml(lang === "zh" ? f.captionZh : f.captionEn)}</div>
            <button class="btn sm" data-action="select-stage" data-id="${f.scenarioId}">${lang === "zh" ? `打开 ${f.scenarioId} →` : `Open ${f.scenarioId} →`}</button>
          </div>`,
        )
        .join("");
    }

    renderSanitizedHtml(
      this.modalEl,
      `
      <div class="modal-box">
        <div class="card-head">
          <span>📚 ${lang === "zh" ? "三书 100% 双向直达目录（39 章 · 552 小节 · 140 原创日光图解）" : "3-Book 100% Index (39 Ch · 552 Sections · 140 Diagrams)"}</span>
          <button class="btn sm" data-action="close-modal">✕</button>
        </div>
        <div class="top-actions">${filters}</div>
        <div class="top-actions">
          <button class="btn sm ${this.catalogTab === "chapters" ? "is-active" : ""}" data-action="catalog-tab" data-tab="chapters">${lang === "zh" ? "按原书章节 (39)" : "Chapters (39)"}</button>
          <button class="btn sm ${this.catalogTab === "figures" ? "is-active" : ""}" data-action="catalog-tab" data-tab="figures">${lang === "zh" ? "交互图解墙 (140)" : "Diagrams (140)"}</button>
        </div>
        <div class="catalog-grid">${body}</div>
      </div>
      `,
    );
  }

  private showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add("is-show");
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastEl.classList.remove("is-show"), 3300);
  }
}

const app = new AgentDioramaApp();
void app.init();
