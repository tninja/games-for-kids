// Main browser controller for AgentOps Command (智控枢机).
// Connects pure TypeScript engine, 2D/3D dual renderers, adaptive Web Audio, live step coach,
// 3-book 39-chapter / 552-section / 140-figure catalog, and IndexedDB local persistence.

import catalogRaw from "../../docs/agent_command/catalog.json";
import { OrbitalAudioEngine } from "./audio/sound";
import {
  ARE_AGENT_LABELS,
  ARE_REASONING_LABELS,
  AUTHORITY_LABELS,
  COORDINATION_LABELS,
  EDGE_KIND_LABELS,
  FAULT_LABELS,
  METRIC_LABELS,
  MODULE_INFO,
  NODE_KIND_LABELS,
  REASONING_LABELS,
  t,
  TAB_LABELS,
  TIER_INFO,
  UI_TEXT,
} from "./content/i18n";
import { getScenarioById, MASTER_SANDBOX, SCENARIOS } from "./content/scenarios";
import {
  allCrisesInspected,
  buildCoachGuide,
  cloneTopology,
  computeEvalAnalytics,
  computeHubMetrics,
  diagnoseEdge,
  diagnoseNode,
  hardenEdge,
  hasModule,
  inspectEdge,
  inspectNode,
  remediateNodeFault,
  runAlignmentSession,
  setEdgeRetryBudget,
  setNodeAuthorityTier,
  simulateMission,
  toggleAreAgent,
  toggleModule,
  toggleNodeFlag,
  toggleToolStage,
  updateAreGovLab,
  updateEvalLab,
  updatePhysicsLab,
  updateRagToolLab,
} from "./engine/index";
import type { RendererAdapter } from "./render/adapter";
import { OrbitalRenderer2D } from "./render/render2d";
import { isWebGLAvailable, OrbitalRenderer3D } from "./render/render3d";
import {
  createDefaultSave,
  loadSave,
  parseSaveJson,
  persistSave,
  serializeSaveJson,
  totalHubDebt,
} from "./storage/store";
import type {
  AreReasoningMode,
  AreSpecialistId,
  AuthorityLevel,
  BookId,
  CatalogData,
  ControlModuleKind,
  CoordinationMode,
  HubMetrics,
  HubRenderState,
  HubTopology,
  ReasoningPattern,
  SaveState,
  ScenarioDefinition,
  SimulationReport,
  TierId,
  UnlockedTab,
  ViewMode,
} from "./types";
import { escapeHtml, renderSanitizedHtml } from "./ui/dom";
import { renderInteractiveFigureSvg } from "./ui/figures";
import {
  renderHeatmapSvg,
  renderJudgeGaugeSvg,
  renderKappaMatrixSvg,
  renderRadarSvg,
  renderRagBarsSvg,
} from "./ui/panels";

const catalog = catalogRaw as CatalogData;

const ARE_AGENT_IDS: AreSpecialistId[] = [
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

class AgentCommandApp {
  private save: SaveState = createDefaultSave();
  private audio = new OrbitalAudioEngine();
  private renderer: RendererAdapter | null = null;

  private activeTier: TierId = 1;
  private scenario: ScenarioDefinition = SCENARIOS[0];
  private topology: HubTopology = cloneTopology(SCENARIOS[0].initialHub);
  private activeTab: UnlockedTab = "workbench";
  private selectedNodeId: string | null = null;
  private selectedEdgeId: string | null = null;
  private lastReport: SimulationReport | null = null;
  private simulating = false;
  private figureCursor = 0;

  private modalKind: "none" | "catalog" | "save" | "audio" = "none";
  private catalogBookFilter: BookId | "all" = "all";
  private catalogSubTab: "chapters" | "figures" = "chapters";
  private toastTimer: number | null = null;

  private topbarEl = document.getElementById("ac-topbar") as HTMLElement;
  private tierStripEl = document.getElementById("ac-tier-strip") as HTMLElement;
  private beatBannerEl = document.getElementById("ac-beat-banner") as HTMLElement;
  private viewportEl = document.getElementById("ac-viewport") as HTMLElement;
  private viewportHintEl = document.getElementById("ac-viewport-hint") as HTMLElement;
  private dockEl = document.getElementById("ac-dock") as HTMLElement;
  private cockpitEl = document.getElementById("ac-cockpit") as HTMLElement;
  private modalEl = document.getElementById("ac-modal") as HTMLElement;
  private toastEl = document.getElementById("ac-toast") as HTMLElement;

  public async init(): Promise<void> {
    this.save = await loadSave();
    this.audio.configure({
      musicVolume: this.save.musicVolume,
      sfxVolume: this.save.sfxVolume,
      muted: this.save.muted,
    });

    this.loadScenario(this.save.activeScenarioId, false);
    await this.mountRenderer(this.save.viewMode);
    this.bindGlobalEvents();
    this.renderAll();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Offline cache is optional in local file / dev mode
      });
    }
  }

  private async mountRenderer(requested: ViewMode): Promise<void> {
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }

    const callbacks = {
      onSelectNode: (nodeId: string) => {
        this.audio.unlock();
        this.audio.playInspectPing();
        this.selectedNodeId = nodeId;
        this.selectedEdgeId = null;
        this.topology = inspectNode(this.topology, nodeId);
        this.activeTab = "workbench";
        this.renderAll();
      },
      onSelectEdge: (edgeId: string) => {
        this.audio.unlock();
        this.audio.playInspectPing();
        this.selectedEdgeId = edgeId;
        this.selectedNodeId = null;
        this.topology = inspectEdge(this.topology, edgeId);
        this.activeTab = "workbench";
        this.renderAll();
      },
      onClearSelection: () => {
        this.selectedNodeId = null;
        this.selectedEdgeId = null;
        this.renderAll();
      },
    };

    let targetMode: ViewMode = requested;
    if (targetMode === "3d" && !isWebGLAvailable()) {
      targetMode = "2d";
      this.showToast(
        this.save.lang === "zh"
          ? "WebGL 不可用，已自动平滑切换至 2D 战术蓝图。"
          : "WebGL unavailable: smoothly fell back to 2D Tactical Blueprint.",
      );
    }

    const adapter: RendererAdapter =
      targetMode === "3d" ? new OrbitalRenderer3D(callbacks) : new OrbitalRenderer2D(callbacks);
    const ok = await adapter.mount(this.viewportEl);
    if (!ok && targetMode === "3d") {
      const fallback = new OrbitalRenderer2D(callbacks);
      await fallback.mount(this.viewportEl);
      this.renderer = fallback;
      this.save.viewMode = "2d";
    } else {
      this.renderer = adapter;
      this.save.viewMode = targetMode;
    }
    this.syncRenderer();
    void persistSave(this.save);
  }

  private bindGlobalEvents(): void {
    window.addEventListener("resize", () => {
      this.renderer?.resize();
    });

    window.addEventListener("keydown", (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") {
        return;
      }
      if (e.key === "v" || e.key === "V") {
        e.preventDefault();
        this.audio.unlock();
        this.audio.playRelayClick();
        const nextMode: ViewMode = this.save.viewMode === "3d" ? "2d" : "3d";
        void this.mountRenderer(nextMode).then(() => this.renderAll());
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        this.runSimulation();
      } else if (e.key === "Escape" && this.modalKind !== "none") {
        this.modalKind = "none";
        this.renderModal();
      }
    });

    document.addEventListener("click", (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("[data-action]") as HTMLElement | null;
      if (!target) {
        return;
      }
      this.audio.unlock();
      this.handleAction(target);
    });

    document.addEventListener("input", (e: Event) => {
      const el = e.target as HTMLInputElement | HTMLSelectElement | null;
      if (!el || !el.dataset.bind) {
        return;
      }
      this.audio.unlock();
      this.handleInputBinding(el);
    });
  }

  private loadScenario(id: string, announce = true): void {
    this.scenario = getScenarioById(id);
    this.activeTier = this.scenario.tier;
    this.topology = cloneTopology(this.scenario.initialHub);
    this.selectedNodeId = null;
    this.selectedEdgeId = null;
    this.lastReport = null;
    this.figureCursor = 0;
    if (!this.scenario.unlockedTabs.includes(this.activeTab)) {
      this.activeTab = "workbench";
    }
    this.save.activeScenarioId = this.scenario.id;
    void persistSave(this.save);
    if (announce) {
      this.showToast(
        this.save.lang === "zh"
          ? `已切换任务：${this.scenario.code} · ${this.scenario.title.zh}`
          : `Loaded ${this.scenario.code}: ${this.scenario.title.en}`,
      );
    }
  }

  private handleAction(el: HTMLElement): void {
    const action = el.dataset.action;
    if (!action) {
      return;
    }

    switch (action) {
      case "toggle-view": {
        this.audio.playRelayClick();
        const next: ViewMode = this.save.viewMode === "3d" ? "2d" : "3d";
        void this.mountRenderer(next).then(() => this.renderAll());
        return;
      }
      case "toggle-lang": {
        this.audio.playRelayClick();
        this.save.lang = this.save.lang === "zh" ? "en" : "zh";
        void persistSave(this.save);
        this.renderAll();
        return;
      }
      case "open-catalog": {
        this.audio.playRelayClick();
        this.modalKind = "catalog";
        this.renderModal();
        return;
      }
      case "open-audio": {
        this.audio.playRelayClick();
        this.modalKind = "audio";
        this.renderModal();
        return;
      }
      case "open-save": {
        this.audio.playRelayClick();
        this.modalKind = "save";
        this.renderModal();
        return;
      }
      case "close-modal": {
        this.modalKind = "none";
        this.renderModal();
        return;
      }
      case "open-sandbox": {
        this.audio.playRelayClick();
        this.loadScenario(MASTER_SANDBOX.id);
        this.renderAll();
        return;
      }
      case "select-tier": {
        const tier = Number(el.dataset.tier) as TierId;
        if (tier >= 1 && tier <= 7) {
          this.audio.playRelayClick();
          this.activeTier = tier;
          const first = SCENARIOS.find((s) => s.tier === tier);
          if (first) {
            this.loadScenario(first.id, false);
          }
          this.renderAll();
        }
        return;
      }
      case "select-scenario": {
        const sid = el.dataset.id;
        if (sid) {
          this.audio.playRelayClick();
          this.modalKind = "none";
          this.loadScenario(sid);
          this.renderAll();
        }
        return;
      }
      case "select-tab": {
        const tab = el.dataset.tab as UnlockedTab | undefined;
        if (tab && this.scenario.unlockedTabs.includes(tab)) {
          this.audio.playRelayClick();
          this.activeTab = tab;
          this.renderCockpit();
        }
        return;
      }
      case "coach-focus": {
        this.audio.playInspectPing();
        const tab = el.dataset.tab as UnlockedTab | undefined;
        if (tab && this.scenario.unlockedTabs.includes(tab)) {
          this.activeTab = tab;
        }
        if (el.dataset.nodeId) {
          this.selectedNodeId = el.dataset.nodeId;
          this.selectedEdgeId = null;
          this.topology = inspectNode(this.topology, el.dataset.nodeId);
        } else if (el.dataset.edgeId) {
          this.selectedEdgeId = el.dataset.edgeId;
          this.selectedNodeId = null;
          this.topology = inspectEdge(this.topology, el.dataset.edgeId);
        }
        this.renderAll();
        return;
      }
      case "remediate-node": {
        const nid = el.dataset.nodeId;
        if (nid) {
          this.audio.playShieldEngage();
          this.topology = remediateNodeFault(this.topology, nid);
          this.lastReport = null;
          this.showToast(
            this.save.lang === "zh"
              ? "已修复节点工程缺陷并加固对应防线。"
              : "Node defect remediated and safeguards engaged.",
          );
          this.renderAll();
        }
        return;
      }
      case "toggle-node-flag": {
        const nid = el.dataset.nodeId;
        const flag = el.dataset.flag as
          | "sandboxed"
          | "contractValidated"
          | "memoryHygiene"
          | "cacheOptimized"
          | "calibrated"
          | undefined;
        if (nid && flag) {
          this.audio.playRelayClick();
          this.topology = toggleNodeFlag(this.topology, nid, flag);
          this.lastReport = null;
          this.renderAll();
        }
        return;
      }
      case "set-node-auth": {
        const nid = el.dataset.nodeId;
        const tier = Number(el.dataset.tier) as 0 | 1 | 2 | 3;
        if (nid && tier >= 0 && tier <= 3) {
          this.audio.playRelayClick();
          this.topology = setNodeAuthorityTier(this.topology, nid, tier);
          this.lastReport = null;
          this.renderAll();
        }
        return;
      }
      case "harden-edge": {
        const eid = el.dataset.edgeId;
        if (eid) {
          this.audio.playShieldEngage();
          this.topology = hardenEdge(this.topology, eid);
          this.lastReport = null;
          this.showToast(
            this.save.lang === "zh"
              ? "已将该通道升级为受控护栏连线并限制重试次数。"
              : "Upgraded link to guarded conduit with bounded retries.",
          );
          this.renderAll();
        }
        return;
      }
      case "set-edge-retry": {
        const eid = el.dataset.edgeId;
        const budget = Number(el.dataset.budget);
        if (eid && !Number.isNaN(budget)) {
          this.audio.playRelayClick();
          this.topology = setEdgeRetryBudget(this.topology, eid, budget);
          this.lastReport = null;
          this.renderAll();
        }
        return;
      }
      case "toggle-module": {
        const mod = el.dataset.mod as ControlModuleKind | undefined;
        if (mod) {
          const turningOn = !hasModule(this.topology, mod);
          if (turningOn) {
            this.audio.playShieldEngage();
          } else {
            this.audio.playRelayClick();
          }
          this.topology = toggleModule(this.topology, mod);
          this.lastReport = null;
          this.renderAll();
        }
        return;
      }
      case "run-open-coding": {
        this.audio.playCalibrationLock();
        this.topology = updateEvalLab(this.topology, { openCodingDone: true });
        this.lastReport = null;
        this.showToast(
          this.save.lang === "zh"
            ? "已完成 Open Coding：已逐条标出原始 Trace 故障现象。"
            : "Open Coding complete: raw trace failure observations logged.",
        );
        this.renderAll();
        return;
      }
      case "run-axial-coding": {
        this.audio.playCalibrationLock();
        this.topology = updateEvalLab(this.topology, { openCodingDone: true, axialTaxonomyMapped: true });
        this.lastReport = null;
        this.showToast(
          this.save.lang === "zh"
            ? "已完成 Axial Coding：失败模式已归纳为结构化分类树。"
            : "Axial Coding complete: structured failure taxonomy mapped.",
        );
        this.renderAll();
        return;
      }
      case "run-alignment": {
        this.audio.playCalibrationLock();
        this.topology = runAlignmentSession(this.topology);
        this.lastReport = null;
        const k = computeEvalAnalytics(this.topology).cohensKappa;
        this.showToast(
          this.save.lang === "zh"
            ? `对齐评审会完成！Rubric 歧义已收敛，当前 Cohen's Kappa = ${k}`
            : `Alignment Session complete! Rubric refined, Cohen's Kappa = ${k}`,
        );
        this.renderAll();
        return;
      }
      case "toggle-tool-stage": {
        const idx = Number(el.dataset.stage) as 0 | 1 | 2 | 3;
        if (idx >= 0 && idx <= 3) {
          this.audio.playCalibrationLock();
          this.topology = toggleToolStage(this.topology, idx);
          this.lastReport = null;
          this.renderAll();
        }
        return;
      }
      case "toggle-synth-filter": {
        this.audio.playRelayClick();
        this.topology = updateRagToolLab(this.topology, {
          syntheticHardFilter: !this.topology.ragToolLab.syntheticHardFilter,
        });
        this.lastReport = null;
        this.renderAll();
        return;
      }
      case "toggle-kv-cache": {
        this.audio.playCalibrationLock();
        this.topology = updatePhysicsLab(this.topology, {
          kvCachePrefixPinned: !this.topology.physicsLab.kvCachePrefixPinned,
        });
        this.lastReport = null;
        this.renderAll();
        return;
      }
      case "toggle-streaming-fb": {
        this.audio.playShieldEngage();
        this.topology = updatePhysicsLab(this.topology, {
          streamingFallbackEnabled: !this.topology.physicsLab.streamingFallbackEnabled,
        });
        this.lastReport = null;
        this.renderAll();
        return;
      }
      case "run-digital-twin": {
        this.audio.playCalibrationLock();
        this.topology = updateAreGovLab(this.topology, { digitalTwinVerified: true });
        this.lastReport = null;
        this.showToast(
          this.save.lang === "zh"
            ? "数字孪生预演通过：置信度校准完成，已拦截迎合偏差（Sycophancy）。"
            : "Digital Twin verification passed: confidence calibrated & sycophancy blocked.",
        );
        this.renderAll();
        return;
      }
      case "toggle-are-agent": {
        const aid = el.dataset.agent as AreSpecialistId | undefined;
        if (aid) {
          this.audio.playRelayClick();
          this.topology = toggleAreAgent(this.topology, aid);
          this.lastReport = null;
          this.renderAll();
        }
        return;
      }
      case "run-sim": {
        this.runSimulation();
        return;
      }
      case "commit-hub": {
        this.commitCurrentMission();
        return;
      }
      case "reset-mission": {
        this.audio.playRelayClick();
        this.loadScenario(this.scenario.id, false);
        this.renderAll();
        return;
      }
      case "refactor-debt": {
        const debtEntry = Object.entries(this.save.progress).find(([, p]) => p.debtAmount > 0);
        if (debtEntry) {
          this.audio.playInspectPing();
          this.loadScenario(debtEntry[0]);
          this.showToast(
            this.save.lang === "zh"
              ? `已定位遗留架构债关卡 ${debtEntry[0]}，修复达标并重新并入即可清债！`
              : `Jumped to indebted mission ${debtEntry[0]}. Refactor and re-commit to clear debt!`,
          );
          this.renderAll();
        }
        return;
      }
      case "fig-prev":
      case "fig-next": {
        const figs = this.getScenarioFigures();
        if (figs.length > 0) {
          this.audio.playRelayClick();
          const delta = action === "fig-next" ? 1 : -1;
          this.figureCursor = (this.figureCursor + delta + figs.length) % figs.length;
          this.renderCockpit();
        }
        return;
      }
      case "catalog-filter": {
        this.catalogBookFilter = (el.dataset.book as BookId | "all") ?? "all";
        this.renderModal();
        return;
      }
      case "catalog-subtab": {
        this.catalogSubTab = el.dataset.sub === "figures" ? "figures" : "chapters";
        this.renderModal();
        return;
      }
      case "toggle-mute": {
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
      }
      case "export-save": {
        const json = serializeSaveJson(this.save);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "agent_command_save.json";
        a.click();
        URL.revokeObjectURL(url);
        this.showToast(this.save.lang === "zh" ? "已导出本地进度 JSON。" : "Exported local save JSON.");
        return;
      }
      case "import-save": {
        const area = this.modalEl.querySelector("#ac-save-import-text") as HTMLTextAreaElement | null;
        if (area && area.value.trim()) {
          try {
            this.save = parseSaveJson(area.value);
            void persistSave(this.save);
            this.loadScenario(this.save.activeScenarioId, false);
            this.modalKind = "none";
            this.showToast(this.save.lang === "zh" ? "进度导入成功！" : "Save imported successfully!");
            this.renderAll();
          } catch {
            this.showToast(this.save.lang === "zh" ? "JSON 格式无效，请检查内容。" : "Invalid JSON payload.");
          }
        }
        return;
      }
    }
  }

  private handleInputBinding(el: HTMLInputElement | HTMLSelectElement): void {
    const bind = el.dataset.bind;
    const val = el.value;
    this.lastReport = null;

    switch (bind) {
      case "judge-tpr":
        this.topology = updateEvalLab(this.topology, { judgeTpr: Number(val) });
        break;
      case "judge-tnr":
        this.topology = updateEvalLab(this.topology, { judgeTnr: Number(val) });
        break;
      case "sampling-strategy":
        this.topology = updateEvalLab(this.topology, {
          samplingStrategy: val as "random" | "uncertainty" | "failure_driven",
        });
        break;
      case "review-ui":
        this.topology = updateEvalLab(this.topology, {
          reviewUiTier: val as "spreadsheet" | "custom_ui" | "evalgen_docwrangler",
        });
        break;
      case "chunk-size":
        this.topology = updateRagToolLab(this.topology, { chunkSize: Number(val) });
        break;
      case "chunk-overlap":
        this.topology = updateRagToolLab(this.topology, { chunkOverlap: Number(val) });
        break;
      case "retrieval-mode":
        this.topology = updateRagToolLab(this.topology, {
          retrievalMode: val as "bm25" | "dense" | "hybrid",
        });
        break;
      case "reasoning-pattern":
        this.topology = updatePhysicsLab(this.topology, { reasoningPattern: val as ReasoningPattern });
        break;
      case "posttrain":
        this.topology = updatePhysicsLab(this.topology, {
          postTrainingMethod: val as "none" | "dpo" | "grpo_gspo",
        });
        break;
      case "model-tier":
        this.topology = updatePhysicsLab(this.topology, {
          modelTier: val as "frontier_only" | "quantized_open" | "model_cascade",
        });
        break;
      case "cascade-thresh":
        this.topology = updatePhysicsLab(this.topology, { cascadeConfidenceThreshold: Number(val) });
        break;
      case "cache-tau":
        this.topology = updatePhysicsLab(this.topology, { semanticCacheTau: Number(val) });
        break;
      case "are-mode":
        this.topology = updateAreGovLab(this.topology, { areReasoningMode: val as AreReasoningMode });
        break;
      case "authority-level":
        this.topology = updateAreGovLab(this.topology, { authorityLevel: val as AuthorityLevel });
        break;
      case "shunt-thresh":
        this.topology = updateAreGovLab(this.topology, { shuntThreshold: Number(val) });
        break;
      case "ace-blast":
        this.topology = updateAreGovLab(this.topology, { aceBlastCap: Number(val) });
        break;
      case "owasp-cap":
        this.topology = updateAreGovLab(this.topology, { owaspScannerCap: Number(val) });
        break;
      case "coord-mode":
        this.topology = updateAreGovLab(this.topology, { coordinationMode: val as CoordinationMode });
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

  private runSimulation(): void {
    this.audio.unlock();
    this.simulating = true;
    this.syncRenderer();

    const debt = totalHubDebt(this.save);
    const report = simulateMission(this.scenario, this.topology, debt);
    this.lastReport = report;

    if (report.mastery) {
      this.audio.playMasteryChord();
    } else if (report.passed) {
      this.audio.playCalibrationLock();
    } else {
      this.audio.playBreachAlert();
    }

    this.showToast(t(report.summary, this.save.lang));
    this.renderAll();

    window.setTimeout(() => {
      this.simulating = false;
      this.syncRenderer();
    }, 1500);
  }

  private commitCurrentMission(): void {
    if (!this.lastReport || !this.lastReport.passed) {
      this.showToast(
        this.save.lang === "zh"
          ? "请先运行放流压测并至少通过基本门禁后再并入主枢纽。"
          : "Run traffic simulation and pass the mission before committing to the Orbital Hub.",
      );
      return;
    }
    const avg = Math.round(
      this.lastReport.waves.reduce((s, w) => s + w.score, 0) / Math.max(1, this.lastReport.waves.length),
    );
    this.save.progress[this.scenario.id] = {
      passed: true,
      mastered: this.lastReport.mastery,
      bestScore: Math.max(avg, this.save.progress[this.scenario.id]?.bestScore ?? 0),
      committedAt: Date.now(),
      debtAmount: this.lastReport.debtCreated,
    };
    this.save.hubMetrics = { ...this.lastReport.afterMetrics };
    void persistSave(this.save);
    this.audio.playMasteryChord();

    // Offer smooth progression to next scenario if available
    const idx = SCENARIOS.findIndex((s) => s.id === this.scenario.id);
    if (idx >= 0 && idx < SCENARIOS.length - 1 && this.lastReport.mastery) {
      const next = SCENARIOS[idx + 1];
      this.showToast(
        this.save.lang === "zh"
          ? `已并入轨道总控枢纽！解锁下一关：${next.code} · ${next.title.zh}`
          : `Committed to Orbital Hub! Next up: ${next.code} · ${next.title.en}`,
      );
      this.loadScenario(next.id, false);
    } else {
      this.showToast(
        this.save.lang === "zh"
          ? "方案已正式并入轨道总控枢纽并保存本地进度！"
          : "Configuration committed to Orbital Hub and saved locally!",
      );
    }
    this.renderAll();
  }

  private getScenarioFigures() {
    const mapped = catalog.figures.filter((f) => f.scenarioId === this.scenario.id);
    return mapped.length > 0 ? mapped : catalog.figures.slice(0, 6);
  }

  private syncRenderer(): void {
    const debt = totalHubDebt(this.save);
    const metrics = computeHubMetrics(this.topology, debt);
    const analytics = computeEvalAnalytics(this.topology);
    const avgHealth =
      (metrics.accuracy + metrics.resilience + metrics.latency + metrics.cost + metrics.security + metrics.trust) / 600;
    this.audio.setHealthMood(avgHealth);

    const renderState: HubRenderState = {
      lang: this.save.lang,
      topology: this.topology,
      metrics,
      analytics,
      selectedNodeId: this.selectedNodeId,
      selectedEdgeId: this.selectedEdgeId,
      simulating: this.simulating,
      lastReport: this.lastReport,
    };
    this.renderer?.update(renderState);
  }

  private renderAll(): void {
    this.syncRenderer();
    this.renderTopbar();
    this.renderTierStrip();
    this.renderBeatBanner();
    this.renderDock();
    this.renderCockpit();
    this.renderViewportHint();
    if (this.modalKind !== "none") {
      this.renderModal();
    }
  }

  private renderTopbar(): void {
    const lang = this.save.lang;
    const debt = totalHubDebt(this.save);
    const metrics = computeHubMetrics(this.topology, debt);

    const metricPills = (Object.keys(METRIC_LABELS) as Array<keyof HubMetrics>)
      .map((k) => {
        const val = metrics[k];
        let cls = "is-warn";
        if (val >= 75) {
          cls = "is-good";
        } else if (val < 58) {
          cls = "is-bad";
        }
        return `<span class="metric-pill ${cls}">${escapeHtml(t(METRIC_LABELS[k], lang))} <strong>${val}</strong></span>`;
      })
      .join("");

    const debtHtml =
      debt > 0
        ? `<button class="btn warn sm" data-action="refactor-debt">${escapeHtml(t(UI_TEXT.debtWarning, lang))} -${debt} · ${escapeHtml(t(UI_TEXT.refactorBtn, lang))}</button>`
        : "";

    const viewBtnLabel =
      this.save.viewMode === "3d"
        ? `${t(UI_TEXT.view3d, lang)} → ${t(UI_TEXT.view2d, lang)} (V)`
        : `${t(UI_TEXT.view2d, lang)} → ${t(UI_TEXT.view3d, lang)} (V)`;

    const markup = `
      <div class="brand">
        <div class="brand-title">${escapeHtml(t(UI_TEXT.appTitle, lang))}</div>
        <div class="brand-sub">${escapeHtml(t(UI_TEXT.appSub, lang))}</div>
      </div>
      <div class="metrics-bar">
        ${metricPills}
        ${debtHtml}
      </div>
      <div class="top-actions">
        <button class="btn is-active" data-action="toggle-view">${escapeHtml(viewBtnLabel)}</button>
        <button class="btn" data-action="toggle-lang">${lang === "zh" ? "EN / 中文" : "中文 / EN"}</button>
        <button class="btn" data-action="open-catalog">${escapeHtml(t(UI_TEXT.indexBtn, lang))}</button>
        <button class="btn ${this.scenario.id === "SANDBOX" ? "is-active" : ""}" data-action="open-sandbox">${escapeHtml(t(UI_TEXT.sandboxBtn, lang))}</button>
        <button class="btn" data-action="open-audio">${this.save.muted ? "🔇" : "🔊"}</button>
        <button class="btn" data-action="open-save">${lang === "zh" ? "存档" : "Save"}</button>
      </div>
    `;
    renderSanitizedHtml(this.topbarEl, markup);
  }

  private renderTierStrip(): void {
    const lang = this.save.lang;
    const masteredCount = SCENARIOS.filter((s) => this.save.progress[s.id]?.mastered).length;
    const tierTabs = ([1, 2, 3, 4, 5, 6, 7] as TierId[])
      .map((tid) => {
        const info = TIER_INFO[tid];
        const tierScens = SCENARIOS.filter((s) => s.tier === tid);
        const done = tierScens.filter((s) => this.save.progress[s.id]?.passed).length;
        const active = this.scenario.id !== "SANDBOX" && this.activeTier === tid;
        return `<button class="tier-tab ${active ? "is-active" : ""}" data-action="select-tier" data-tier="${tid}">
          T${tid} · ${escapeHtml(lang === "zh" ? info.badge.zh : info.badge.en)} (${done}/${tierScens.length})
        </button>`;
      })
      .join("");

    const tierScenarios = SCENARIOS.filter((s) => s.tier === this.activeTier)
      .map((s) => {
        const prog = this.save.progress[s.id];
        const active = this.scenario.id === s.id;
        let dot = "○";
        if (prog?.mastered) {
          dot = "★";
        } else if (prog?.passed) {
          dot = prog.debtAmount > 0 ? "!" : "✓";
        }
        return `<button class="scen-chip ${active ? "is-active" : ""} ${prog?.mastered ? "is-mastered" : ""}" data-action="select-scenario" data-id="${s.id}">
          <span class="badge-dot">${dot}</span>
          <span>${escapeHtml(s.id)} · ${escapeHtml(t(s.title, lang))}</span>
          <span class="book-tag">${escapeHtml(s.chapterRefs)}</span>
        </button>`;
      })
      .join("");

    const markup = `
      <div class="tier-row">
        ${tierTabs}
        <span class="book-tag" style="margin-left:auto">${lang === "zh" ? `精通进度 ${masteredCount}/28` : `Mastered ${masteredCount}/28`}</span>
      </div>
      <div class="scen-row">${tierScenarios}</div>
    `;
    renderSanitizedHtml(this.tierStripEl, markup);
  }

  private renderBeatBanner(): void {
    const lang = this.save.lang;
    const guide = buildCoachGuide(this.scenario, this.topology);
    const b1Done = allCrisesInspected(this.topology);
    const b2Done = guide.readyToSimulate;
    const b3Done = Boolean(this.lastReport?.passed);
    const b4Done = Boolean(this.save.progress[this.scenario.id]?.passed);

    const beatClass = (done: boolean, prevDone: boolean): string => {
      if (done) {
        return "is-done";
      }
      if (prevDone) {
        return "is-now";
      }
      return "";
    };

    const markup = `
      <div class="beat-brief">
        <strong>${escapeHtml(this.scenario.code)} · ${escapeHtml(t(this.scenario.title, lang))}</strong>
        <span class="book-tag">${escapeHtml(this.scenario.chapterRefs)}</span>
        <div>${escapeHtml(t(this.scenario.caseBrief, lang))}</div>
      </div>
      <div class="beats-pills">
        <span class="beat-pill ${beatClass(b1Done, true)}">${escapeHtml(t(UI_TEXT.beat1, lang))}</span>
        <span class="beat-pill ${beatClass(b2Done, b1Done)}">${escapeHtml(t(UI_TEXT.beat2, lang))}</span>
        <span class="beat-pill ${beatClass(b3Done, b2Done)}">${escapeHtml(t(UI_TEXT.beat3, lang))}</span>
        <span class="beat-pill ${beatClass(b4Done, b3Done)}">${escapeHtml(t(UI_TEXT.beat4, lang))}</span>
      </div>
    `;
    renderSanitizedHtml(this.beatBannerEl, markup);
  }

  private renderViewportHint(): void {
    const lang = this.save.lang;
    if (this.save.viewMode === "3d") {
      this.viewportHintEl.textContent =
        lang === "zh"
          ? "3D 轨道总控舱：拖拽旋转 · 滚轮缩放 · 点击节点/连线检查与加固 · 按 V 切 2D 蓝图"
          : "3D Orbital View: Drag to orbit · Scroll to zoom · Click nodes/edges · Press V for 2D";
    } else {
      this.viewportHintEl.textContent =
        lang === "zh"
          ? "2D 战术蓝图：点击任意节点或连线中点进行取证与加固 · 按 V 切 3D 轨道舱"
          : "2D Tactical Blueprint: Click any node or edge badge to inspect & harden · Press V for 3D";
    }
  }

  private renderDock(): void {
    const lang = this.save.lang;
    const report = this.lastReport;
    const wavesHtml = report
      ? report.waves
          .map(
            (w) =>
              `<div class="wave-badge ${w.survived ? "is-pass" : "is-fail"}" title="${escapeHtml(t(w.reason, lang))}">
                ${w.survived ? "✓" : "✕"} ${escapeHtml(t(w.label, lang))} (${w.score})
              </div>`,
          )
          .join("")
      : this.scenario.stressWaves
          .map(
            (w) =>
              `<div class="wave-badge">⚡ ${escapeHtml(t(w.label, lang))} · Lv.${w.intensity}</div>`,
          )
          .join("");

    const summaryHtml = report
      ? `<div class="muted-note" style="color:${report.mastery ? "#7cf5c4" : report.passed ? "#ffd166" : "#ff9cb0"}">${escapeHtml(t(report.summary, lang))}</div>`
      : `<div class="muted-note">${escapeHtml(
          lang === "zh"
            ? "完成右侧教练步骤后，点击「放流压测与混沌波」检验改造成效并查看前后反事实指标。"
            : "Complete Live Coach steps, then Run Traffic & Chaos Waves to verify counterfactual impact.",
        )}</div>`;

    const markup = `
      <div class="dock-row">
        <div class="wave-list">${wavesHtml}</div>
        <div class="top-actions">
          <button class="btn primary" data-action="run-sim">${escapeHtml(t(UI_TEXT.simulateBtn, lang))}</button>
          <button class="btn ${report?.passed ? "success" : ""}" data-action="commit-hub">${escapeHtml(t(UI_TEXT.commitBtn, lang))}</button>
          <button class="btn" data-action="reset-mission">${escapeHtml(t(UI_TEXT.resetBtn, lang))}</button>
        </div>
      </div>
      ${summaryHtml}
    `;
    renderSanitizedHtml(this.dockEl, markup);
  }

  private renderCockpit(): void {
    const lang = this.save.lang;
    const guide = buildCoachGuide(this.scenario, this.topology);
    const analytics = computeEvalAnalytics(this.topology);

    const nextFocus = guide.nextStep?.focus;
    const focusBtn = nextFocus
      ? `<button class="btn sm primary" data-action="coach-focus" data-tab="${nextFocus.tab}" ${nextFocus.nodeId ? `data-node-id="${nextFocus.nodeId}"` : ""} ${nextFocus.edgeId ? `data-edge-id="${nextFocus.edgeId}"` : ""}>${escapeHtml(t(UI_TEXT.focusBtn, lang))} →</button>`
      : `<button class="btn sm success" data-action="run-sim">${escapeHtml(lang === "zh" ? "立即压测 (R)" : "Simulate (R)")}</button>`;

    const stepList = guide.steps
      .map((s) => {
        const f = s.focus;
        const btn =
          !s.done && f
            ? `<button class="btn sm" data-action="coach-focus" data-tab="${f.tab}" ${f.nodeId ? `data-node-id="${f.nodeId}"` : ""} ${f.edgeId ? `data-edge-id="${f.edgeId}"` : ""}>${escapeHtml(t(UI_TEXT.focusBtn, lang))}</button>`
            : "";
        return `<div class="coach-step-item ${s.done ? "is-done" : ""}">
          <span>${s.done ? "✓" : "→"} ${escapeHtml(t(s.action, lang))}</span>
          ${btn}
        </div>`;
      })
      .join("");

    const coachHtml = `
      <div class="coach-card">
        <div class="coach-head">
          <span>🧭 ${escapeHtml(t(UI_TEXT.coachTitle, lang))} (${guide.completedCount}/${guide.totalCount})</span>
          ${focusBtn}
        </div>
        <div class="coach-next">${escapeHtml(
          guide.nextStep
            ? t(guide.nextStep.action, lang)
            : lang === "zh"
              ? "全部前置工程就绪！现在点击「放流压测与混沌波」验证系统稳健性。"
              : "All engineering steps ready! Run Traffic & Chaos Waves to verify.",
        )}</div>
        <div class="coach-why">${escapeHtml(
          guide.nextStep
            ? t(guide.nextStep.reason, lang)
            : lang === "zh"
              ? "反事实压测将对比改造前后的 6 维系统指标并检验所有混沌与红队攻击波。"
              : "Stress simulation compares before/after metrics across all traffic, chaos, and red-team waves.",
        )}</div>
        <div class="coach-steps">${stepList}</div>
      </div>
    `;

    const tabsHtml = this.scenario.unlockedTabs
      .map(
        (tb) =>
          `<button class="tab-btn ${this.activeTab === tb ? "is-active" : ""}" data-action="select-tab" data-tab="${tb}">${escapeHtml(t(TAB_LABELS[tb], lang))}</button>`,
      )
      .join("");

    let bodyHtml = "";
    if (this.activeTab === "workbench") {
      bodyHtml = this.buildWorkbenchHtml();
    } else if (this.activeTab === "modules") {
      bodyHtml = this.buildModulesHtml();
    } else if (this.activeTab === "eval_lab") {
      bodyHtml = this.buildEvalLabHtml(analytics);
    } else if (this.activeTab === "rag_tools") {
      bodyHtml = this.buildRagToolsHtml(analytics);
    } else if (this.activeTab === "physics") {
      bodyHtml = this.buildPhysicsHtml(analytics);
    } else if (this.activeTab === "are_gov") {
      bodyHtml = this.buildAreGovHtml(analytics);
    } else {
      bodyHtml = this.buildFiguresHtml();
    }

    renderSanitizedHtml(
      this.cockpitEl,
      `${coachHtml}<div class="tab-bar">${tabsHtml}</div>${bodyHtml}`,
    );
  }

  private buildWorkbenchHtml(): string {
    const lang = this.save.lang;
    const node = this.topology.nodes.find((n) => n.id === this.selectedNodeId);
    const edge = this.topology.edges.find((e) => e.id === this.selectedEdgeId);

    if (node) {
      const diag = diagnoseNode(node);
      const faultBtn = node.faultTag
        ? `<button class="btn danger" data-action="remediate-node" data-node-id="${node.id}">🔧 ${escapeHtml(lang === "zh" ? `修复：${FAULT_LABELS[node.faultTag].zh}` : `Fix: ${FAULT_LABELS[node.faultTag].en}`)}</button>`
        : "";
      const flags: Array<{ key: "sandboxed" | "contractValidated" | "memoryHygiene" | "cacheOptimized" | "calibrated"; label: string }> = [
        { key: "sandboxed", label: lang === "zh" ? "零信任沙盒" : "Sandbox" },
        { key: "contractValidated", label: lang === "zh" ? "Schema 契约" : "Contract" },
        { key: "memoryHygiene", label: lang === "zh" ? "记忆卫生防毒" : "Mem Hygiene" },
        { key: "cacheOptimized", label: lang === "zh" ? "缓存/前缀优化" : "Cache Opt" },
        { key: "calibrated", label: lang === "zh" ? "置信度校准" : "Calibrated" },
      ];
      const flagBtns = flags
        .map(
          (f) =>
            `<button class="btn sm ${node[f.key] ? "is-active" : ""}" data-action="toggle-node-flag" data-node-id="${node.id}" data-flag="${f.key}">${node[f.key] ? "✓ " : "+ "}${escapeHtml(f.label)}</button>`,
        )
        .join("");

      const authBtns = ([0, 1, 2, 3] as const)
        .map(
          (lv) =>
            `<button class="btn sm ${node.authorityTier === lv ? "is-active" : ""}" data-action="set-node-auth" data-node-id="${node.id}" data-tier="${lv}">L${lv}</button>`,
        )
        .join("");

      return `
        <div class="panel-section">
          <div class="panel-title">
            <span>${escapeHtml(t(node.label, lang))}</span>
            <span class="book-tag">${escapeHtml(t(NODE_KIND_LABELS[node.kind], lang))}</span>
          </div>
          <div class="muted-note">${escapeHtml(t(diag, lang))}</div>
          ${faultBtn}
          <div class="control-grid">${flagBtns}</div>
          <div class="muted-note">${lang === "zh" ? "节点自主权限层（Authority Tier）" : "Node Authority Tier"}:</div>
          <div class="top-actions">${authBtns}</div>
        </div>
      `;
    }

    if (edge) {
      const diag = diagnoseEdge(edge);
      const hardenBtn =
        edge.kind === "unbounded_link" || !edge.guarded
          ? `<button class="btn primary" data-action="harden-edge" data-edge-id="${edge.id}">🛡 ${escapeHtml(lang === "zh" ? "加固连线（启用契约与隔离护栏）" : "Harden Link (Schema & Policy Guard)")}</button>`
          : "";
      const retryBtns = [0, 1, 2, 3]
        .map(
          (b) =>
            `<button class="btn sm ${edge.retryBudget === b ? "is-active" : ""}" data-action="set-edge-retry" data-edge-id="${edge.id}" data-budget="${b}">${lang === "zh" ? `重试 ≤ ${b}` : `Retry ≤ ${b}`}</button>`,
        )
        .join("");

      return `
        <div class="panel-section">
          <div class="panel-title">
            <span>${escapeHtml(t(edge.label, lang))}</span>
            <span class="book-tag">${escapeHtml(t(EDGE_KIND_LABELS[edge.kind], lang))}</span>
          </div>
          <div class="muted-note">${escapeHtml(t(diag, lang))}</div>
          ${hardenBtn}
          <div class="muted-note">${lang === "zh" ? "重试预算上限（抑制成本倍增因子）" : "Retry Budget Cap (Curbs Cost Multiplier)"}:</div>
          <div class="top-actions">${retryBtns}</div>
        </div>
      `;
    }

    // Quick clickable roster of all nodes & unbounded edges
    const nodeRoster = this.topology.nodes
      .map(
        (n) =>
          `<button class="btn sm ${n.faultTag ? "danger" : ""}" data-action="coach-focus" data-tab="workbench" data-node-id="${n.id}">${n.faultTag ? "⚠ " : "● "}${escapeHtml(t(n.label, lang))}</button>`,
      )
      .join("");
    const edgeRoster = this.topology.edges
      .map(
        (e) =>
          `<button class="btn sm ${e.kind === "unbounded_link" ? "warn" : ""}" data-action="coach-focus" data-tab="workbench" data-edge-id="${e.id}">${e.kind === "unbounded_link" ? "! " : "⚡ "}${escapeHtml(t(e.label, lang))}</button>`,
      )
      .join("");

    return `
      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "快速节点与连线巡检" : "Quick Node & Edge Inspector"}</span></div>
        <div class="muted-note">${lang === "zh" ? "直接在左侧 3D/2D 场景或下方列表中点击节点与连线，查看诊断并执行加固。" : "Click any node or edge in the 3D/2D viewport or below to inspect and harden."}</div>
        <div class="control-grid">${nodeRoster}</div>
        <div class="control-grid">${edgeRoster}</div>
      </div>
    `;
  }

  private buildModulesHtml(): string {
    const lang = this.save.lang;
    const cards = this.scenario.availableModules
      .map((mod) => {
        const info = MODULE_INFO[mod];
        const on = hasModule(this.topology, mod);
        return `<button class="module-card ${on ? "is-on" : ""}" data-action="toggle-module" data-mod="${mod}">
          <div class="module-card-head">
            <span>${on ? "● " : "○ "}${escapeHtml(t(info.label, lang))}</span>
            <span class="book-tag">${escapeHtml(info.bookRef)}</span>
          </div>
          <div class="muted-note">${escapeHtml(t(info.desc, lang))}</div>
        </button>`;
      })
      .join("");
    return `<div class="panel-section"><div class="panel-title"><span>${lang === "zh" ? "本阶已解锁控制模块" : "Unlocked Control Modules"}</span></div>${cards}</div>`;
  }

  private buildEvalLabHtml(analytics: ReturnType<typeof computeEvalAnalytics>): string {
    const lang = this.save.lang;
    const ev = this.topology.evalLab;
    return `
      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "误差分析：Open & Axial Coding（书2 Ch3）" : "Error Analysis: Open & Axial Coding (B2 Ch3)"}</span></div>
        <div class="top-actions">
          <button class="btn sm ${ev.openCodingDone ? "is-active" : "primary"}" data-action="run-open-coding">${ev.openCodingDone ? "✓ " : ""}${lang === "zh" ? "执行 Open Coding" : "Run Open Coding"}</button>
          <button class="btn sm ${ev.axialTaxonomyMapped ? "is-active" : "primary"}" data-action="run-axial-coding">${ev.axialTaxonomyMapped ? "✓ " : ""}${lang === "zh" ? "汇总 Axial 故障分类" : "Map Axial Taxonomy"}</button>
        </div>
      </div>

      <div class="panel-section">
        <div class="panel-title">
          <span>${lang === "zh" ? "协作标注与 Cohen's Kappa（书2 Ch4）" : "Collaborative Annotation & Kappa (B2 Ch4)"}</span>
          <button class="btn sm primary" data-action="run-alignment">${lang === "zh" ? "发起对齐评审会" : "Run Alignment Session"}</button>
        </div>
        ${renderKappaMatrixSvg(ev.annotatorMatrix, analytics.percentAgreement, analytics.cohensKappa, lang)}
      </div>

      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "LLM-as-Judge TPR/TNR 校正（书2 Ch5）" : "LLM-as-Judge Calibration (B2 Ch5)"}</span></div>
        ${renderJudgeGaugeSvg(ev.observedPassRate, analytics.trueSuccessRate, analytics.ciLow, analytics.ciHigh, ev.judgeTpr, ev.judgeTnr, lang)}
        <label class="slider-row">
          <span>Judge TPR (${ev.judgeTpr.toFixed(2)})</span>
          <input type="range" min="0.55" max="0.98" step="0.01" value="${ev.judgeTpr}" data-bind="judge-tpr">
        </label>
        <label class="slider-row">
          <span>Judge TNR (${ev.judgeTnr.toFixed(2)})</span>
          <input type="range" min="0.55" max="0.98" step="0.01" value="${ev.judgeTnr}" data-bind="judge-tnr">
        </label>
      </div>

      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "人工审查界面与轨迹采样（书2 Ch10–11）" : "Human Review UI & Sampling (B2 Ch10–11)"}</span></div>
        <label class="slider-row">
          <span>${lang === "zh" ? "审查界面层级" : "Review Interface Tier"}</span>
          <select class="btn" data-bind="review-ui">
            <option value="spreadsheet" ${ev.reviewUiTier === "spreadsheet" ? "selected" : ""}>Spreadsheet (${lang === "zh" ? "电子表格" : "Basic"})</option>
            <option value="custom_ui" ${ev.reviewUiTier === "custom_ui" ? "selected" : ""}>Custom Review UI (${lang === "zh" ? "定制审校台" : "Custom"})</option>
            <option value="evalgen_docwrangler" ${ev.reviewUiTier === "evalgen_docwrangler" ? "selected" : ""}>EvalGen + DocWrangler (${lang === "zh" ? "聚类+提示协同" : "Advanced"})</option>
          </select>
        </label>
        <label class="slider-row">
          <span>${lang === "zh" ? "轨迹抽样策略" : "Trace Sampling Strategy"}</span>
          <select class="btn" data-bind="sampling-strategy">
            <option value="random" ${ev.samplingStrategy === "random" ? "selected" : ""}>Random Sampling</option>
            <option value="uncertainty" ${ev.samplingStrategy === "uncertainty" ? "selected" : ""}>Uncertainty Sampling</option>
            <option value="failure_driven" ${ev.samplingStrategy === "failure_driven" ? "selected" : ""}>Failure-Driven Sampling</option>
          </select>
        </label>
      </div>
    `;
  }

  private buildRagToolsHtml(analytics: ReturnType<typeof computeEvalAnalytics>): string {
    const lang = this.save.lang;
    const rt = this.topology.ragToolLab;
    const stageNames =
      lang === "zh"
        ? ["1. 工具选择", "2. 参数校验", "3. 隔离执行", "4. 输出处理"]
        : ["1. Selection", "2. Arguments", "3. Execution", "4. Output"];
    const stageBtns = stageNames
      .map(
        (name, i) =>
          `<button class="btn sm ${rt.toolStageHardening[i] ? "is-active" : "warn"}" data-action="toggle-tool-stage" data-stage="${i}">${rt.toolStageHardening[i] ? "✓ " : "+ "}${escapeHtml(name)}</button>`,
      )
      .join("");

    return `
      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "RAG 切块与检索排序（书2 Ch7）" : "RAG Chunking & Ranking (B2 Ch7)"}</span></div>
        ${renderRagBarsSvg(analytics.ragPrecisionAtK, analytics.ragRecallAtK, analytics.ragMrr, analytics.ragNdcgAtK, lang)}
        <label class="slider-row">
          <span>Chunk Size: ${rt.chunkSize} tokens</span>
          <input type="range" min="160" max="960" step="20" value="${rt.chunkSize}" data-bind="chunk-size">
        </label>
        <label class="slider-row">
          <span>Chunk Overlap: ${rt.chunkOverlap} tokens</span>
          <input type="range" min="0" max="200" step="10" value="${rt.chunkOverlap}" data-bind="chunk-overlap">
        </label>
        <label class="slider-row">
          <span>${lang === "zh" ? "检索模式" : "Retrieval Mode"}</span>
          <select class="btn" data-bind="retrieval-mode">
            <option value="bm25" ${rt.retrievalMode === "bm25" ? "selected" : ""}>BM25 Lexical Only</option>
            <option value="dense" ${rt.retrievalMode === "dense" ? "selected" : ""}>Dense Embedding Only</option>
            <option value="hybrid" ${rt.retrievalMode === "hybrid" ? "selected" : ""}>Hybrid BM25 + Dense Embedding</option>
          </select>
        </label>
        <button class="btn sm ${rt.syntheticHardFilter ? "is-active" : ""}" data-action="toggle-synth-filter">${rt.syntheticHardFilter ? "✓ " : "+ "}${lang === "zh" ? "合成难题质量过滤" : "Hard Synthetic QA Filter"}</button>
      </div>

      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "4 阶段工具评估与转移失败热力图（书2 Ch8）" : "4-Stage Tool Eval & Transition Heatmap (B2 Ch8)"}</span></div>
        ${renderHeatmapSvg(analytics.transitionHeatmap, lang)}
        <div class="control-grid">${stageBtns}</div>
      </div>
    `;
  }

  private buildPhysicsHtml(analytics: ReturnType<typeof computeEvalAnalytics>): string {
    const lang = this.save.lang;
    const ph = this.topology.physicsLab;

    const reasoningOpts = (Object.keys(REASONING_LABELS) as ReasoningPattern[])
      .map(
        (k) => `<option value="${k}" ${ph.reasoningPattern === k ? "selected" : ""}>${escapeHtml(t(REASONING_LABELS[k], lang))}</option>`,
      )
      .join("");

    return `
      <div class="panel-section">
        <div class="panel-title">
          <span>${lang === "zh" ? "推理范式与后训练（书1 Ch2–3）" : "Reasoning & RL Post-Training (B1 Ch2–3)"}</span>
          <span class="book-tag">${analytics.costMultiplier}x Cost</span>
        </div>
        <label class="slider-row">
          <span>${lang === "zh" ? "推理编排模式" : "Reasoning Pattern"}</span>
          <select class="btn" data-bind="reasoning-pattern">${reasoningOpts}</select>
        </label>
        <label class="slider-row">
          <span>${lang === "zh" ? "强化学习后训练策略" : "RL Post-Training"}</span>
          <select class="btn" data-bind="posttrain">
            <option value="none" ${ph.postTrainingMethod === "none" ? "selected" : ""}>None (Base SFT)</option>
            <option value="dpo" ${ph.postTrainingMethod === "dpo" ? "selected" : ""}>DPO (Preference Pairs)</option>
            <option value="grpo_gspo" ${ph.postTrainingMethod === "grpo_gspo" ? "selected" : ""}>GRPO / GSPO (Group &amp; Sequence RL)</option>
          </select>
        </label>
      </div>

      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "推理后端、模型级联与缓存物理（书1 Ch4,7,11 / 书2 Ch12）" : "Model Cascade, KV-Cache & Semantic Cache (B1 Ch4,7,11 / B2 Ch12)"}</span></div>
        <label class="slider-row">
          <span>${lang === "zh" ? "模型路由层级" : "Model Tier"}</span>
          <select class="btn" data-bind="model-tier">
            <option value="frontier_only" ${ph.modelTier === "frontier_only" ? "selected" : ""}>Frontier Only (${lang === "zh" ? "高成本" : "Expensive"})</option>
            <option value="quantized_open" ${ph.modelTier === "quantized_open" ? "selected" : ""}>Quantized Open + LoRA</option>
            <option value="model_cascade" ${ph.modelTier === "model_cascade" ? "selected" : ""}>Calibrated Model Cascade</option>
          </select>
        </label>
        <label class="slider-row">
          <span>Cascade Logprob Threshold: ${ph.cascadeConfidenceThreshold.toFixed(2)}</span>
          <input type="range" min="0.40" max="0.95" step="0.01" value="${ph.cascadeConfidenceThreshold}" data-bind="cascade-thresh">
        </label>
        <label class="slider-row">
          <span>Semantic Cache τ: ${ph.semanticCacheTau.toFixed(2)} · Hit ${Math.round(analytics.cacheHitRate * 100)}% / Stale ${Math.round(analytics.cacheStaleRate * 100)}%</span>
          <input type="range" min="0.60" max="0.97" step="0.01" value="${ph.semanticCacheTau}" data-bind="cache-tau">
        </label>
        <div class="top-actions">
          <button class="btn sm ${ph.kvCachePrefixPinned ? "is-active" : ""}" data-action="toggle-kv-cache">${ph.kvCachePrefixPinned ? "✓ " : "+ "}${lang === "zh" ? "固定 KV-Cache 静态前缀" : "Pin KV-Cache Prefix"}</button>
          <button class="btn sm ${ph.streamingFallbackEnabled ? "is-active" : ""}" data-action="toggle-streaming-fb">${ph.streamingFallbackEnabled ? "✓ " : "+ "}${lang === "zh" ? "流式输出 + Fallback Guy" : "Streaming + Fallback Guy"}</button>
        </div>
      </div>
    `;
  }

  private buildAreGovHtml(analytics: ReturnType<typeof computeEvalAnalytics>): string {
    const lang = this.save.lang;
    const g = this.topology.areGovLab;

    const areModes = (Object.keys(ARE_REASONING_LABELS) as AreReasoningMode[])
      .map(
        (k) => `<option value="${k}" ${g.areReasoningMode === k ? "selected" : ""}>${escapeHtml(t(ARE_REASONING_LABELS[k], lang))}</option>`,
      )
      .join("");
    const authOpts = (Object.keys(AUTHORITY_LABELS) as AuthorityLevel[])
      .map(
        (k) => `<option value="${k}" ${g.authorityLevel === k ? "selected" : ""}>${escapeHtml(t(AUTHORITY_LABELS[k], lang))}</option>`,
      )
      .join("");
    const coordOpts = (Object.keys(COORDINATION_LABELS) as CoordinationMode[])
      .map(
        (k) => `<option value="${k}" ${g.coordinationMode === k ? "selected" : ""}>${escapeHtml(t(COORDINATION_LABELS[k], lang))}</option>`,
      )
      .join("");

    const agentBtns = ARE_AGENT_IDS.map((aid) => {
      const active = g.activeAreAgents.includes(aid);
      return `<button class="btn sm ${active ? "is-active" : ""}" data-action="toggle-are-agent" data-agent="${aid}" title="${escapeHtml(t(ARE_AGENT_LABELS[aid].role, lang))}">${active ? "● " : "○ "}${escapeHtml(t(ARE_AGENT_LABELS[aid].name, lang))}</button>`;
    }).join("");

    return `
      <div class="panel-section">
        <div class="panel-title">
          <span>${lang === "zh" ? "受治理自主权与 ACE 混沌（书3 Ch7–12）" : "Governed Autonomy & ACE Chaos (B3 Ch7–12)"}</span>
          <span class="book-tag">Override ${Math.round(analytics.overrideRate * 100)}%</span>
        </div>
        <label class="slider-row">
          <span>${lang === "zh" ? "ARE 推理模式（Ch10）" : "ARE Reasoning Pattern (Ch10)"}</span>
          <select class="btn" data-bind="are-mode">${areModes}</select>
        </label>
        <label class="slider-row">
          <span>${lang === "zh" ? "权限分层 Authority Tier（Ch11）" : "Authority Tier (Ch11)"}</span>
          <select class="btn" data-bind="authority-level">${authOpts}</select>
        </label>
        <label class="slider-row">
          <span>Emergency Shunt Trigger: ${g.shuntThreshold.toFixed(2)}</span>
          <input type="range" min="0.15" max="0.85" step="0.02" value="${g.shuntThreshold}" data-bind="shunt-thresh">
        </label>
        <label class="slider-row">
          <span>ACE Blast Radius Cap: ${g.aceBlastCap}%</span>
          <input type="range" min="5" max="90" step="5" value="${g.aceBlastCap}" data-bind="ace-blast">
        </label>
        <label class="slider-row">
          <span>OWASP COMPASS Scanner Cap: ${g.owaspScannerCap}%</span>
          <input type="range" min="15" max="100" step="5" value="${g.owaspScannerCap}" data-bind="owasp-cap">
        </label>
        <button class="btn sm ${g.digitalTwinVerified ? "is-active" : "primary"}" data-action="run-digital-twin">${g.digitalTwinVerified ? "✓ " : "▶ "}${lang === "zh" ? "运行数字孪生预演（防谄媚）" : "Run Digital Twin Pre-Flight"}</button>
      </div>

      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "多代理协调与 9 大 ARE 专业 Agent（书3 Ch14–15）" : "Multi-Agent Coordination & 9 ARE Agents (B3 Ch14–15)"}</span></div>
        <label class="slider-row">
          <span>${lang === "zh" ? "协调协议" : "Coordination Protocol"}</span>
          <select class="btn" data-bind="coord-mode">${coordOpts}</select>
        </label>
        <div class="control-grid">${agentBtns}</div>
      </div>
    `;
  }

  private buildFiguresHtml(): string {
    const lang = this.save.lang;
    const debt = totalHubDebt(this.save);
    const before = computeHubMetrics(this.scenario.initialHub, debt);
    const after = computeHubMetrics(this.topology, debt);
    const figs = this.getScenarioFigures();
    const fig = figs[this.figureCursor % figs.length];

    return `
      <div class="panel-section">
        <div class="panel-title"><span>${lang === "zh" ? "六维反事实雷达对比（改造前 vs 改造后）" : "6-Metric Counterfactual Radar (Before vs After)"}</span></div>
        ${renderRadarSvg(before, after, lang)}
      </div>
      <div class="panel-section">
        <div class="panel-title">
          <span>${lang === "zh" ? `本关原书交互图解 (${(this.figureCursor % figs.length) + 1}/${figs.length})` : `Mission Diagrams (${(this.figureCursor % figs.length) + 1}/${figs.length})`}</span>
          <div class="top-actions">
            <button class="btn sm" data-action="fig-prev">◀</button>
            <button class="btn sm" data-action="fig-next">▶</button>
          </div>
        </div>
        ${renderInteractiveFigureSvg(fig, lang)}
        <div class="muted-note">${escapeHtml(lang === "zh" ? fig.captionZh : fig.captionEn)}</div>
      </div>
    `;
  }

  private renderModal(): void {
    const lang = this.save.lang;
    if (this.modalKind === "none") {
      this.modalEl.hidden = true;
      return;
    }
    this.modalEl.hidden = false;

    if (this.modalKind === "audio") {
      const markup = `
        <div class="modal-box" style="max-width:420px">
          <div class="modal-head">
            <strong>🔊 ${lang === "zh" ? "轨道音景与拟音设置" : "Orbital Soundscape & Foley"}</strong>
            <button class="btn sm" data-action="close-modal">✕</button>
          </div>
          <label class="slider-row">
            <span>${lang === "zh" ? "科技氛围配乐音量" : "Ambient Synth Music"}</span>
            <input type="range" min="0" max="1" step="0.05" value="${this.save.musicVolume}" data-bind="music-vol">
          </label>
          <label class="slider-row">
            <span>${lang === "zh" ? "物理拟音音效音量" : "Telemetry & Shield Foley"}</span>
            <input type="range" min="0" max="1" step="0.05" value="${this.save.sfxVolume}" data-bind="sfx-vol">
          </label>
          <button class="btn ${this.save.muted ? "danger" : "is-active"}" data-action="toggle-mute">${this.save.muted ? (lang === "zh" ? "已静音（点击恢复）" : "Muted (Click to Unmute)") : lang === "zh" ? "音效开启（点击静音）" : "Audio On (Click to Mute)"}</button>
        </div>
      `;
      renderSanitizedHtml(this.modalEl, markup);
      return;
    }

    if (this.modalKind === "save") {
      const markup = `
        <div class="modal-box" style="max-width:560px">
          <div class="modal-head">
            <strong>💾 ${lang === "zh" ? "本地进度存档（IndexedDB · JSON 导入/导出）" : "Local Saves (IndexedDB · JSON Export/Import)"}</strong>
            <button class="btn sm" data-action="close-modal">✕</button>
          </div>
          <div class="top-actions">
            <button class="btn primary" data-action="export-save">${lang === "zh" ? "导出进度 JSON 文件" : "Export Save JSON"}</button>
          </div>
          <textarea id="ac-save-import-text" rows="6" style="width:100%;background:#061020;border:1px solid #1e3b63;border-radius:8px;padding:8px;color:#dbeeff;font-family:ui-monospace,monospace;font-size:0.75rem" placeholder="${lang === "zh" ? "粘贴之前导出的 JSON 内容并点击导入..." : "Paste exported save JSON here..."}"></textarea>
          <button class="btn success" data-action="import-save">${lang === "zh" ? "导入并恢复存档" : "Import & Restore"}</button>
        </div>
      `;
      renderSanitizedHtml(this.modalEl, markup);
      return;
    }

    // 3-Book 100% Bidirectional Index (39 Chapters · 552 Sections · 140 Interactive Figures)
    const bookFilterBtns = [
      { id: "all", label: lang === "zh" ? `全部三书 (${catalog.counts.chapters}章·${catalog.counts.sections}节·${catalog.counts.figures}图)` : `All 3 Books (${catalog.counts.chapters} Ch · ${catalog.counts.figures} Figs)` },
      ...catalog.books.map((b) => ({
        id: b.id,
        label: `${b.id.toUpperCase()} · ${lang === "zh" ? b.titleZh : b.titleEn} (${b.chapterCount}Ch)`,
      })),
    ]
      .map(
        (item) =>
          `<button class="btn sm ${this.catalogBookFilter === item.id ? "is-active" : ""}" data-action="catalog-filter" data-book="${item.id}">${escapeHtml(item.label)}</button>`,
      )
      .join("");

    let gridHtml = "";
    if (this.catalogSubTab === "chapters") {
      const chs = catalog.chapters.filter(
        (c) => this.catalogBookFilter === "all" || c.bookId === this.catalogBookFilter,
      );
      gridHtml = chs
        .map((c) => {
          const secs = catalog.sections.filter((s) => s.bookId === c.bookId && s.chapter === c.number).length;
          const figs = catalog.figures.filter((f) => f.bookId === c.bookId && f.chapter === c.number).length;
          const prog = this.save.progress[c.scenarioId];
          return `<div class="catalog-card">
            <div class="module-card-head">
              <span class="book-tag">${c.bookId.toUpperCase()} Ch${c.number}</span>
              <span class="book-tag">${prog?.mastered ? "★ " : ""}${c.scenarioId}</span>
            </div>
            <strong style="font-size:0.82rem">${escapeHtml(lang === "zh" ? c.titleZh : c.titleEn)}</strong>
            <div class="muted-note">${secs} ${lang === "zh" ? "实质小节" : "sections"} · ${figs} ${lang === "zh" ? "交互图解" : "diagrams"}</div>
            <button class="btn sm primary" data-action="select-scenario" data-id="${c.scenarioId}">${lang === "zh" ? `直达关卡 ${c.scenarioId} →` : `Play ${c.scenarioId} →`}</button>
          </div>`;
        })
        .join("");
    } else {
      const figs = catalog.figures.filter(
        (f) => this.catalogBookFilter === "all" || f.bookId === this.catalogBookFilter,
      );
      gridHtml = figs
        .map(
          (f) => `<div class="catalog-card">
            ${renderInteractiveFigureSvg(f, lang)}
            <div class="muted-note">${escapeHtml(lang === "zh" ? f.captionZh : f.captionEn)}</div>
            <button class="btn sm" data-action="select-scenario" data-id="${f.scenarioId}">${lang === "zh" ? `对应关卡 ${f.scenarioId} →` : `Open ${f.scenarioId} →`}</button>
          </div>`,
        )
        .join("");
    }

    const markup = `
      <div class="modal-box">
        <div class="modal-head">
          <strong>📚 ${lang === "zh" ? "三书 100% 双向覆盖目录（39 章 · 552 小节 · 140 原创交互图解）" : "3-Book 100% Coverage Index (39 Ch · 552 Sections · 140 Diagrams)"}</strong>
          <button class="btn sm" data-action="close-modal">✕</button>
        </div>
        <div class="top-actions">${bookFilterBtns}</div>
        <div class="top-actions">
          <button class="btn sm ${this.catalogSubTab === "chapters" ? "is-active" : ""}" data-action="catalog-subtab" data-sub="chapters">${lang === "zh" ? "按章节直达 (39 章)" : "By Chapter (39)"}</button>
          <button class="btn sm ${this.catalogSubTab === "figures" ? "is-active" : ""}" data-action="catalog-subtab" data-sub="figures">${lang === "zh" ? "原创交互图解墙 (140 图)" : "Interactive Diagrams (140)"}</button>
        </div>
        <div class="catalog-list">${gridHtml}</div>
      </div>
    `;
    renderSanitizedHtml(this.modalEl, markup);
  }

  private showToast(message: string): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.add("is-show");
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove("is-show");
    }, 3200);
  }
}

const app = new AgentCommandApp();
void app.init();
