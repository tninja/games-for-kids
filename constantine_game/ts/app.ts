import { ConstantineAudio3D } from "./audio3d";
import { ConstantineFpsSimulation } from "./game";
import { drawConstantineHudOverlay } from "./hud";
import { UI_STRINGS, tr, trFmt } from "./i18n";
import {
  ADS_CAMERA_TARGET,
  CAMERA_PRESETS,
  ConstantineRenderer3D,
  computeBackFollowCameraPose,
  resolveAntiClipCamera
} from "./renderer3d";
import {
  STORAGE_KEY,
  createDefaultSaveData,
  loadSaveData,
  parseSaveData,
  serializeSaveData,
  writeSaveData
} from "./storage";
import type { RelicId, SimInput } from "./types";
import {
  BEEMAN_BENCH_POS,
  HELL_BRIDGES,
  LANDMARKS,
  UPGRADE_SPECS,
  WATER_CONDUITS,
  WORLD_RADIUS,
  isPointOnHellBridge
} from "./world";

export {
  ADS_CAMERA_TARGET,
  BEEMAN_BENCH_POS,
  CAMERA_PRESETS,
  ConstantineAudio3D,
  ConstantineFpsSimulation,
  ConstantineRenderer3D,
  HELL_BRIDGES,
  LANDMARKS,
  STORAGE_KEY,
  UI_STRINGS,
  UPGRADE_SPECS,
  WATER_CONDUITS,
  WORLD_RADIUS,
  computeBackFollowCameraPose,
  createDefaultSaveData,
  isPointOnHellBridge,
  parseSaveData,
  resolveAntiClipCamera,
  serializeSaveData,
  tr,
  trFmt
};

function bootBrowserApp(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const sceneCanvasEl = document.getElementById("scene3d") as HTMLCanvasElement | null;
  const hudCanvasEl = document.getElementById("hud2d") as HTMLCanvasElement | null;
  if (!sceneCanvasEl || !hudCanvasEl) return;
  const sceneCanvas: HTMLCanvasElement = sceneCanvasEl;
  const hudCanvas: HTMLCanvasElement = hudCanvasEl;

  const sim = new ConstantineFpsSimulation();
  const renderer = new ConstantineRenderer3D(sceneCanvas);
  const audio = new ConstantineAudio3D();

  // DOM elements
  const titleScreen = document.getElementById("titleScreen") as HTMLElement;
  const prologueScreen = document.getElementById("prologueScreen") as HTMLElement;
  const upgradeScreen = document.getElementById("upgradeScreen") as HTMLElement;
  const victoryScreen = document.getElementById("victoryScreen") as HTMLElement;
  const dialogueOverlay = document.getElementById("dialogueOverlay") as HTMLElement;
  const topHud = document.getElementById("topHud") as HTMLElement;
  const touchLayer = document.getElementById("touchLayer") as HTMLElement;

  const titlePill = document.getElementById("titlePill") as HTMLElement;
  const titleHeading = document.getElementById("titleHeading") as HTMLElement;
  const titleLead = document.getElementById("titleLead") as HTMLElement;
  const titleControlsDesktop = document.getElementById("titleControlsDesktop") as HTMLElement;
  const titleControlsTouch = document.getElementById("titleControlsTouch") as HTMLElement;
  const prologuePill = document.getElementById("prologuePill") as HTMLElement;
  const prologueHeading = document.getElementById("prologueHeading") as HTMLElement;
  const prologueLead = document.getElementById("prologueLead") as HTMLElement;
  const shieldLabel = document.getElementById("shieldLabel") as HTMLElement;
  const anchorLabel = document.getElementById("anchorLabel") as HTMLElement;
  const dialogueHint = document.getElementById("dialogueHint") as HTMLElement;
  const upgradePill = document.getElementById("upgradePill") as HTMLElement;
  const upgradeHeading = document.getElementById("upgradeHeading") as HTMLElement;
  const victoryPill = document.getElementById("victoryPill") as HTMLElement;
  const victoryHeading = document.getElementById("victoryHeading") as HTMLElement;
  const victoryLead = document.getElementById("victoryLead") as HTMLElement;

  const btnContinue = document.getElementById("btnContinue") as HTMLButtonElement;
  const btnStart = document.getElementById("btnStart") as HTMLButtonElement;
  const btnTitleLang = document.getElementById("btnTitleLang") as HTMLButtonElement;
  const btnPrologueLang = document.getElementById("btnPrologueLang") as HTMLButtonElement;
  const btnVictoryLang = document.getElementById("btnVictoryLang") as HTMLButtonElement;
  const btnLang = document.getElementById("btnLang") as HTMLButtonElement;
  const btnEnterCity = document.getElementById("btnEnterCity") as HTMLButtonElement;
  const btnDialogueNext = document.getElementById("btnDialogueNext") as HTMLButtonElement;
  const btnCloseUpgrade = document.getElementById("btnCloseUpgrade") as HTMLButtonElement;
  const btnFreeRoam = document.getElementById("btnFreeRoam") as HTMLButtonElement;
  const btnReplayAct1 = document.getElementById("btnReplayAct1") as HTMLButtonElement;
  const btnCamPreset = document.getElementById("btnCamPreset") as HTMLButtonElement;
  const btnHint = document.getElementById("btnHint") as HTMLButtonElement;
  const btnPointerLock = document.getElementById("btnPointerLock") as HTMLButtonElement;
  const btnAudioMute = document.getElementById("btnAudioMute") as HTMLButtonElement;

  const shieldBarFill = document.getElementById("shieldBarFill") as HTMLElement;
  const shieldText = document.getElementById("shieldText") as HTMLElement;
  const anchorRow = document.getElementById("anchorRow") as HTMLElement;
  const anchorBarFill = document.getElementById("anchorBarFill") as HTMLElement;
  const anchorText = document.getElementById("anchorText") as HTMLElement;
  const realmBadge = document.getElementById("realmBadge") as HTMLElement;
  const essenceBadge = document.getElementById("essenceBadge") as HTMLElement;
  const relicBadge = document.getElementById("relicBadge") as HTMLElement;
  const caseStepsList = document.getElementById("caseStepsList") as HTMLElement;
  const objectiveBanner = document.getElementById("objectiveBanner") as HTMLElement;
  const interactPrompt = document.getElementById("interactPrompt") as HTMLElement;
  const tipBar = document.getElementById("tipBar") as HTMLElement;
  const toastBanner = document.getElementById("toastBanner") as HTMLElement;
  const dialogueSpeaker = document.getElementById("dialogueSpeaker") as HTMLElement;
  const dialogueText = document.getElementById("dialogueText") as HTMLElement;
  const upgradeEssenceHeader = document.getElementById("upgradeEssenceHeader") as HTMLElement;
  const upgradeGrid = document.getElementById("upgradeGrid") as HTMLElement;
  const victoryStats = document.getElementById("victoryStats") as HTMLElement;

  const touchJoystickZone = document.getElementById("touchJoystickZone") as HTMLElement;
  const touchJoystickKnob = document.getElementById("touchJoystickKnob") as HTMLElement;
  const btnTouchInteract = document.getElementById("btnTouchInteract") as HTMLButtonElement;
  const btnTouchHint = document.getElementById("btnTouchHint") as HTMLButtonElement;
  const btnTouchScan = document.getElementById("btnTouchScan") as HTMLButtonElement;
  const btnTouchRelic = document.getElementById("btnTouchRelic") as HTMLButtonElement;
  const btnTouchAds = document.getElementById("btnTouchAds") as HTMLButtonElement;
  const btnTouchFire = document.getElementById("btnTouchFire") as HTMLButtonElement;

  const saved = loadSaveData();
  if (saved) {
    sim.setLanguage(saved.language);
    if (saved.essence > 0 || saved.completedActs.length > 0) {
      btnContinue.hidden = false;
    }
  }

  const isTouchDevice =
    "ontouchstart" in window || (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0);

  // Input state
  const keys = new Set<string>();
  let mouseLookDragging = false;
  let mouseDragDist = 0;
  let pointerLockEnabled = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let pendingTurn = 0;
  let pendingPitch = 0;
  let mouseAdsHeld = false;
  let touchAdsToggled = false;
  let touchFireHeld = false;
  let pendingFire = false;
  let pendingScan = false;
  let pendingHint = false;
  let pendingInteract = false;
  let pendingRelic: RelicId | null = null;
  let joyForward = 0;
  let joyStrafe = 0;
  let joyPointerId: number | null = null;
  let lookTouchId: number | null = null;
  let lastLookTouchX = 0;
  let lastLookTouchY = 0;

  function persistState(): void {
    writeSaveData(sim.toSaveData());
  }

  let appliedLang = "";

  function applyStaticLanguage(): void {
    const lang = sim.language;
    appliedLang = lang;
    titlePill.textContent = tr(lang, "titlePill");
    titleHeading.textContent = tr(lang, "titleHeading");
    titleLead.textContent = tr(lang, "titleLead");
    titleControlsDesktop.textContent = tr(lang, "titleControlsDesktop");
    titleControlsTouch.textContent = tr(lang, "titleControlsTouch");
    btnContinue.textContent = tr(lang, "btnContinue");
    btnStart.textContent = tr(lang, "btnStart");
    prologuePill.textContent = tr(lang, "prologuePill");
    prologueHeading.textContent = tr(lang, "prologueHeading");
    prologueLead.textContent = tr(lang, "prologueLead");
    btnEnterCity.textContent = tr(lang, "btnEnterCity");
    shieldLabel.textContent = tr(lang, "statShield");
    anchorLabel.textContent = tr(lang, "statAnchor");
    btnHint.textContent = tr(lang, "btnHint");
    dialogueHint.textContent = tr(lang, "dialogueHint");
    btnDialogueNext.textContent = tr(lang, "dialogueNext");
    upgradePill.textContent = tr(lang, "upgradePill");
    upgradeHeading.textContent = tr(lang, "upgradeHeading");
    btnCloseUpgrade.textContent = tr(lang, "btnCloseUpgrade");
    victoryPill.textContent = tr(lang, "victoryPill");
    victoryHeading.textContent = tr(lang, "victoryHeading");
    victoryLead.textContent = tr(lang, "victoryLead");
    btnFreeRoam.textContent = tr(lang, "btnFreeRoam");
    btnReplayAct1.textContent = tr(lang, "btnReplayAct1");
    btnTouchInteract.textContent = tr(lang, "touchUse");
    btnTouchHint.textContent = tr(lang, "touchHint");
    btnTouchScan.textContent = tr(lang, "touchScan");
    btnTouchRelic.textContent = tr(lang, "touchRelic");
    btnTouchAds.textContent = tr(lang, "touchAds");
    btnTouchFire.textContent = tr(lang, "touchFire");

    const switchLabel = tr(lang, "langSwitchBtn");
    btnTitleLang.textContent = switchLabel;
    btnPrologueLang.textContent = switchLabel;
    btnVictoryLang.textContent = switchLabel;
    btnLang.textContent = switchLabel;
    btnPointerLock.textContent = tr(lang, pointerLockEnabled ? "mouseLocked" : "mouseDrag");
    btnAudioMute.textContent = tr(lang, sim.muted ? "audioOff" : "audioOn");
    if (sim.phase === "upgrade_bench") {
      renderUpgradeModal();
    }
    if (sim.phase === "victory_finale") {
      const acc = sim.shotsFired > 0 ? Math.round((sim.shotsHit / sim.shotsFired) * 100) : 100;
      victoryStats.textContent = trFmt(lang, "victoryStatsFmt", { essence: sim.essence, acc });
    }
  }

  function handleLanguageToggle(): void {
    sim.toggleLanguage();
    persistState();
    applyStaticLanguage();
    syncUi();
  }

  function renderUpgradeModal(): void {
    const lang = sim.language;
    upgradeEssenceHeader.textContent = `${tr(lang, "upgradeEssencePrefix")}: ${sim.essence}`;
    upgradeGrid.innerHTML = "";
    for (const spec of UPGRADE_SPECS) {
      const level = sim.upgrades[spec.id];
      const cost = sim.getUpgradeCost(spec.id);
      const item = document.createElement("div");
      item.className = "upgrade-item";

      const titleKey =
        spec.id === "firepower"
          ? "upgradeFirepowerTitle"
          : spec.id === "truesight"
            ? "upgradeTruesightTitle"
            : spec.id === "soul_shield"
              ? "upgradeShieldTitle"
              : "upgradeAnchorTitle";
      const descKey =
        spec.id === "firepower"
          ? "upgradeFirepowerDesc"
          : spec.id === "truesight"
            ? "upgradeTruesightDesc"
            : spec.id === "soul_shield"
              ? "upgradeShieldDesc"
              : "upgradeAnchorDesc";

      const title = document.createElement("div");
      title.className = "upgrade-title";
      title.textContent = `${tr(lang, titleKey)} (Lv ${level}/3)`;

      const desc = document.createElement("div");
      desc.className = "upgrade-desc";
      desc.textContent = tr(lang, descKey);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "upgrade-buy";
      if (cost === null) {
        btn.textContent = tr(lang, "upgradeMax");
        btn.disabled = true;
      } else {
        btn.textContent = `${tr(lang, "upgradeToPrefix")} ${level + 1} (${cost} ${tr(lang, "essenceLabel")})`;
        btn.disabled = sim.essence < cost;
        btn.addEventListener("click", () => {
          audio.unlock();
          if (sim.buyUpgrade(spec.id)) {
            persistState();
            renderUpgradeModal();
          }
        });
      }

      item.append(title, desc, btn);
      upgradeGrid.append(item);
    }
  }

  // Button handlers
  btnStart.addEventListener("click", () => {
    audio.unlock();
    sim.startNewGame();
    syncUi();
  });

  btnContinue.addEventListener("click", () => {
    audio.unlock();
    const latest = loadSaveData();
    if (latest) {
      sim.applySaveData(latest);
      audio.setMuted(sim.muted);
    } else {
      sim.startNewGame();
    }
    syncUi();
  });

  btnEnterCity.addEventListener("click", () => {
    audio.unlock();
    sim.enterCityFromPrologue();
    syncUi();
  });

  btnDialogueNext.addEventListener("click", () => {
    audio.unlock();
    sim.advanceDialogue();
    syncUi();
  });

  btnCloseUpgrade.addEventListener("click", () => {
    sim.closeUpgradeBench();
    syncUi();
  });

  btnFreeRoam.addEventListener("click", () => {
    sim.enterFreeRoam();
    persistState();
    syncUi();
  });

  btnReplayAct1.addEventListener("click", () => {
    sim.replayAct1();
    syncUi();
  });

  btnTitleLang.addEventListener("click", handleLanguageToggle);
  btnPrologueLang.addEventListener("click", handleLanguageToggle);
  btnVictoryLang.addEventListener("click", handleLanguageToggle);
  btnLang.addEventListener("click", handleLanguageToggle);

  btnCamPreset.addEventListener("click", () => {
    sim.cycleCameraPreset();
    persistState();
    syncUi();
  });

  btnHint.addEventListener("click", () => {
    audio.unlock();
    pendingHint = true;
  });

  btnPointerLock.addEventListener("click", () => {
    if (document.pointerLockElement === sceneCanvas) {
      document.exitPointerLock();
    } else if (sceneCanvas.requestPointerLock) {
      sceneCanvas.requestPointerLock();
    }
  });

  document.addEventListener("pointerlockchange", () => {
    pointerLockEnabled = document.pointerLockElement === sceneCanvas;
    btnPointerLock.textContent = tr(sim.language, pointerLockEnabled ? "mouseLocked" : "mouseDrag");
  });

  btnAudioMute.addEventListener("click", () => {
    audio.unlock();
    sim.muted = !sim.muted;
    audio.setMuted(sim.muted);
    btnAudioMute.textContent = tr(sim.language, sim.muted ? "audioOff" : "audioOn");
    persistState();
  });

  // Keyboard bindings
  window.addEventListener("keydown", (e) => {
    if (sim.phase === "dialogue" && (e.code === "Space" || e.code === "Enter" || e.code === "KeyE")) {
      e.preventDefault();
      sim.advanceDialogue();
      syncUi();
      return;
    }
    if (sim.phase === "upgrade_bench" && (e.code === "Escape" || e.code === "KeyE")) {
      sim.closeUpgradeBench();
      syncUi();
      return;
    }

    keys.add(e.code);
    if (e.code === "Space") {
      e.preventDefault();
      pendingFire = true;
    } else if (e.code === "KeyF") {
      pendingScan = true;
    } else if (e.code === "KeyH") {
      pendingHint = true;
    } else if (e.code === "KeyG") {
      handleLanguageToggle();
    } else if (e.code === "KeyE") {
      pendingInteract = true;
    } else if (e.code === "Digit1") {
      pendingRelic = "sidearm";
    } else if (e.code === "Digit2") {
      pendingRelic = "shotgun";
    } else if (e.code === "KeyV") {
      const preset = sim.cycleCameraPreset();
      btnCamPreset.textContent = CAMERA_PRESETS[preset].label;
      persistState();
    } else if (e.code === "KeyL" && sim.phase === "explore") {
      if (document.pointerLockElement === sceneCanvas) {
        document.exitPointerLock();
      } else if (sceneCanvas.requestPointerLock) {
        sceneCanvas.requestPointerLock();
      }
    }
  });

  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
  });

  // Mouse look, ADS, wheel zoom, and clean click-vs-drag fire
  sceneCanvas.addEventListener("contextmenu", (e) => e.preventDefault());
  sceneCanvas.addEventListener(
    "wheel",
    (e) => {
      if (sim.phase !== "explore") return;
      e.preventDefault();
      const preset = sim.cycleCameraPreset();
      btnCamPreset.textContent = CAMERA_PRESETS[preset].label;
      persistState();
    },
    { passive: false }
  );

  sceneCanvas.addEventListener("mousedown", (e) => {
    if (sim.phase !== "explore") return;
    audio.unlock();
    if (e.button === 2) {
      mouseAdsHeld = true;
      return;
    }
    if (e.button === 0) {
      if (pointerLockEnabled) {
        pendingFire = true;
      } else {
        mouseLookDragging = true;
        mouseDragDist = 0;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      }
    }
  });

  window.addEventListener("mouseup", (e) => {
    if (e.button === 2) mouseAdsHeld = false;
    if (e.button === 0) {
      if (mouseLookDragging && mouseDragDist < 6 && sim.phase === "explore") {
        pendingFire = true;
      }
      mouseLookDragging = false;
    }
  });

  window.addEventListener("mousemove", (e) => {
    if (sim.phase !== "explore") return;
    if (pointerLockEnabled) {
      pendingTurn -= e.movementX * 0.0032;
      pendingPitch -= e.movementY * 0.0024;
    } else if (mouseLookDragging) {
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      mouseDragDist += Math.hypot(dx, dy);
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      pendingTurn -= dx * 0.0048;
      pendingPitch -= dy * 0.0034;
    }
  });

  // Touch joystick
  touchJoystickZone.addEventListener("pointerdown", (e) => {
    audio.unlock();
    joyPointerId = e.pointerId;
    touchJoystickZone.setPointerCapture(e.pointerId);
    updateJoystick(e.clientX, e.clientY);
  });

  touchJoystickZone.addEventListener("pointermove", (e) => {
    if (e.pointerId !== joyPointerId) return;
    updateJoystick(e.clientX, e.clientY);
  });

  const endJoy = (e: PointerEvent) => {
    if (e.pointerId !== joyPointerId) return;
    joyPointerId = null;
    joyForward = 0;
    joyStrafe = 0;
    touchJoystickKnob.style.transform = "translate(-50%, -50%)";
  };
  touchJoystickZone.addEventListener("pointerup", endJoy);
  touchJoystickZone.addEventListener("pointercancel", endJoy);

  function updateJoystick(clientX: number, clientY: number): void {
    const rect = touchJoystickZone.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = 42;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    touchJoystickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    joyStrafe = dx / maxR;
    joyForward = -dy / maxR;
  }

  // Right-side touch drag to look
  sceneCanvas.addEventListener("touchstart", (e) => {
    if (sim.phase !== "explore") return;
    audio.unlock();
    for (let i = 0; i < e.changedTouches.length; i += 1) {
      const t = e.changedTouches[i];
      if (lookTouchId === null && t.clientX > window.innerWidth * 0.32) {
        lookTouchId = t.identifier;
        lastLookTouchX = t.clientX;
        lastLookTouchY = t.clientY;
      }
    }
  });

  sceneCanvas.addEventListener("touchmove", (e) => {
    if (lookTouchId === null) return;
    for (let i = 0; i < e.changedTouches.length; i += 1) {
      const t = e.changedTouches[i];
      if (t.identifier === lookTouchId) {
        pendingTurn -= (t.clientX - lastLookTouchX) * 0.0052;
        pendingPitch -= (t.clientY - lastLookTouchY) * 0.0038;
        lastLookTouchX = t.clientX;
        lastLookTouchY = t.clientY;
      }
    }
  });

  sceneCanvas.addEventListener("touchend", (e) => {
    for (let i = 0; i < e.changedTouches.length; i += 1) {
      if (e.changedTouches[i].identifier === lookTouchId) {
        lookTouchId = null;
      }
    }
  });

  // Touch buttons
  btnTouchFire.addEventListener("pointerdown", () => {
    audio.unlock();
    touchFireHeld = true;
    pendingFire = true;
  });
  btnTouchFire.addEventListener("pointerup", () => {
    touchFireHeld = false;
  });
  btnTouchFire.addEventListener("pointercancel", () => {
    touchFireHeld = false;
  });
  btnTouchAds.addEventListener("click", () => {
    touchAdsToggled = !touchAdsToggled;
    btnTouchAds.classList.toggle("active", touchAdsToggled);
  });
  btnTouchScan.addEventListener("click", () => {
    audio.unlock();
    pendingScan = true;
  });
  btnTouchHint.addEventListener("click", () => {
    audio.unlock();
    pendingHint = true;
  });
  btnTouchRelic.addEventListener("click", () => {
    audio.unlock();
    sim.cycleRelic();
    persistState();
  });
  btnTouchInteract.addEventListener("click", () => {
    audio.unlock();
    pendingInteract = true;
  });

  function resizeAll(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.resize(w, h);
    hudCanvas.width = w;
    hudCanvas.height = h;
  }
  window.addEventListener("resize", resizeAll);
  resizeAll();

  let lastPhase = sim.phase;

  function syncUi(): void {
    titleScreen.hidden = sim.phase !== "title";
    prologueScreen.hidden = sim.phase !== "prologue";
    upgradeScreen.hidden = sim.phase !== "upgrade_bench";
    victoryScreen.hidden = sim.phase !== "victory_finale";
    dialogueOverlay.hidden = sim.phase !== "dialogue";

    const inWorld =
      sim.phase === "explore" || sim.phase === "realm_transition" || sim.phase === "dialogue";
    topHud.hidden = !inWorld;
    touchLayer.hidden = !(isTouchDevice && sim.phase === "explore");

    if (appliedLang !== sim.language) {
      applyStaticLanguage();
    }

    if (sim.phase === "upgrade_bench" && lastPhase !== "upgrade_bench") {
      renderUpgradeModal();
    }
    if (sim.phase === "victory_finale" && lastPhase !== "victory_finale") {
      const acc = sim.shotsFired > 0 ? Math.round((sim.shotsHit / sim.shotsFired) * 100) : 100;
      victoryStats.textContent = trFmt(sim.language, "victoryStatsFmt", {
        essence: sim.essence,
        acc
      });
      persistState();
    }
    lastPhase = sim.phase;

    const line = sim.activeDialogueLine;
    if (line) {
      dialogueSpeaker.textContent = line.speaker;
      dialogueText.textContent = line.text;
    }

    const lang = sim.language;
    const shieldPct = Math.round((sim.soulShield / Math.max(1, sim.maxSoulShield)) * 100);
    shieldBarFill.style.width = `${shieldPct}%`;
    shieldText.textContent = `${Math.ceil(sim.soulShield)}/${sim.maxSoulShield}`;

    anchorRow.hidden = sim.realm !== "hell";
    if (sim.realm === "hell") {
      const anchorPct = Math.round((sim.soulAnchor / Math.max(1, sim.maxSoulAnchor)) * 100);
      anchorBarFill.style.width = `${anchorPct}%`;
      anchorText.textContent = `${sim.soulAnchor.toFixed(1)}s`;
    }

    realmBadge.textContent = tr(lang, sim.realm === "hell" ? "realmHell" : "realmLa");
    realmBadge.className = `badge-pill ${sim.realm === "hell" ? "realm-hell" : "realm-la"}`;
    essenceBadge.textContent = `${tr(lang, "essenceLabel")}: ${sim.essence}`;
    relicBadge.textContent = tr(lang, sim.activeRelic === "shotgun" ? "relicShotgun" : "relicSidearm");
    objectiveBanner.textContent = sim.objectiveText;
    btnCamPreset.textContent = tr(
      lang,
      sim.cameraPreset === "close" ? "camClose" : sim.cameraPreset === "wide" ? "camWide" : "camNormal"
    );

    const stepsSig = sim.caseSteps.map((s) => `${s.text}:${s.status}`).join("|");
    if (caseStepsList.dataset.sig !== stepsSig) {
      caseStepsList.dataset.sig = stepsSig;
      caseStepsList.innerHTML = "";
      for (const st of sim.caseSteps) {
        const row = document.createElement("div");
        row.className = `case-step ${st.status}`;
        row.textContent = `${st.status === "done" ? "[x]" : st.status === "active" ? "[>]" : "[ ]"} ${st.text}`;
        caseStepsList.append(row);
      }
    }

    const hint = sim.phase === "explore" ? sim.nearbyInteractable : null;
    interactPrompt.hidden = !hint;
    if (hint) interactPrompt.textContent = hint.label;
    btnTouchInteract.hidden = !hint;

    tipBar.hidden = sim.phase !== "explore";
    if (!tipBar.hidden) tipBar.textContent = sim.activeTipText;

    toastBanner.hidden = sim.toastTimer <= 0 || !sim.toastText;
    if (!toastBanner.hidden) toastBanner.textContent = sim.toastText;
  }

  let prevTime = performance.now();
  function frame(now: number): void {
    const dt = Math.min(0.06, Math.max(0.001, (now - prevTime) / 1000));
    prevTime = now;

    const forwardKey =
      (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) -
      (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0);
    const strafeKey = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0);
    const arrowTurn =
      (keys.has("ArrowLeft") ? 1.9 * dt : 0) - (keys.has("ArrowRight") ? 1.9 * dt : 0);

    const input: SimInput = {
      forward: Math.max(-1, Math.min(1, forwardKey + joyForward)),
      strafe: Math.max(-1, Math.min(1, strafeKey + joyStrafe)),
      turnDelta: pendingTurn + arrowTurn,
      pitchDelta: pendingPitch,
      ads: mouseAdsHeld || keys.has("ShiftLeft") || keys.has("ShiftRight") || touchAdsToggled,
      fire: pendingFire || touchFireHeld,
      scan: pendingScan,
      hint: pendingHint,
      interact: pendingInteract,
      switchRelic: pendingRelic
    };

    pendingTurn = 0;
    pendingPitch = 0;
    pendingFire = false;
    pendingScan = false;
    pendingHint = false;
    pendingInteract = false;
    pendingRelic = null;

    sim.step(dt, input);
    const events = sim.drainEvents();
    audio.handleEvents(events);
    audio.updateAtmosphere(
      sim.realmBlend,
      sim.phase === "explore" || sim.phase === "realm_transition" || sim.phase === "dialogue"
    );
    if (events.some((ev) => ev.type === "act1_complete" || ev.type === "upgrade_bought")) {
      persistState();
    }

    renderer.render(sim, dt);
    drawConstantineHudOverlay(hudCanvas, sim, (wx, wy, wz, cw, ch) =>
      renderer.projectWorldToScreen(wx, wy, wz, cw, ch)
    );
    syncUi();

    requestAnimationFrame(frame);
  }

  syncUi();
  requestAnimationFrame(frame);
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootBrowserApp);
  } else {
    bootBrowserApp();
  }
}
