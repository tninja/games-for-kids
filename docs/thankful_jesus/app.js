(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ThankfulJesusWeb = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
"use strict";
var __ThankfulJesusBundle = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // thankful_jesus/ts/app.ts
  var app_exports = {};
  __export(app_exports, {
    ADVENTURER_QUIZ_ORDER: () => ADVENTURER_QUIZ_ORDER,
    AssetStore: () => AssetStore,
    BUILDER_VERSE_QUEUE: () => BUILDER_VERSE_QUEUE,
    CHURCH_PROMPTS: () => CHURCH_PROMPTS,
    DAILY_LIFE_SCENARIOS: () => DAILY_LIFE_SCENARIOS,
    EMPTY_INPUT: () => EMPTY_INPUT,
    FRIEND_EASTER_LINES: () => FRIEND_EASTER_LINES,
    HARP_FULL_SPECS: () => HARP_FULL_SPECS,
    HARP_STRING_SPECS: () => HARP_STRING_SPECS,
    HYMN_SCORES: () => HYMN_SCORES,
    IMAGE_ASSET_MANIFEST: () => IMAGE_ASSET_MANIFEST,
    JESUS_EASTER_LINES: () => JESUS_EASTER_LINES,
    JourneyAudio: () => JourneyAudio,
    JourneySpeech: () => JourneySpeech,
    KINDNESS_IDEAS: () => KINDNESS_IDEAS,
    LEAF_COLORS: () => LEAF_COLORS,
    LEAF_COLOR_ORDER: () => LEAF_COLOR_ORDER,
    MAX_CUSTOM_NOTE_LEN: () => MAX_CUSTOM_NOTE_LEN,
    MAX_PRAYERS: () => MAX_PRAYERS,
    NarrationController: () => NarrationController,
    QUIZ_QUESTIONS: () => QUIZ_QUESTIONS,
    SCHEMA_VERSION: () => SCHEMA_VERSION,
    STAGE_SEQUENCE: () => STAGE_SEQUENCE,
    STAGE_TEXT: () => STAGE_TEXT,
    STICKER_PRESETS: () => STICKER_PRESETS,
    STORAGE_KEY: () => STORAGE_KEY,
    TREE_EASTER_LINES: () => TREE_EASTER_LINES,
    UI_TEXT: () => UI_TEXT,
    VERSES: () => VERSES,
    VERSE_ORDER: () => VERSE_ORDER,
    applyAction: () => applyAction,
    buildPrayerTreeSegments: () => buildPrayerTreeSegments,
    canvasEventToNorm: () => canvasEventToNorm,
    createDefaultSavedProgress: () => createDefaultSavedProgress,
    createInitialState: () => createInitialState,
    createPrayerLeaf: () => createPrayerLeaf,
    detectLangTag: () => detectLangTag,
    drainSounds: () => drainSounds,
    drawStickerIcon: () => drawStickerIcon,
    drawTileIcon: () => drawTileIcon,
    exportPostcard: () => exportPostcard,
    extractSavedProgress: () => extractSavedProgress,
    formatLocalized: () => formatLocalized,
    formatPrimary: () => formatPrimary,
    formatSecondary: () => formatSecondary,
    getChurchPrompt: () => getChurchPrompt,
    getEasterLine: () => getEasterLine,
    getHymnScore: () => getHymnScore,
    getStickerPreset: () => getStickerPreset,
    getVerseById: () => getVerseById,
    getVerseDecoyTile: () => getVerseDecoyTile,
    getVerseTiles: () => getVerseTiles,
    loadSavedProgress: () => loadSavedProgress,
    mountThankfulJesusApp: () => mountThankfulJesusApp,
    renderPostcardCanvas: () => renderPostcardCanvas,
    renderStageCanvas: () => renderStageCanvas,
    resetSavedProgress: () => resetSavedProgress,
    sanitizeLoadedProgress: () => sanitizeLoadedProgress,
    sanitizeNote: () => sanitizeNote,
    saveProgress: () => saveProgress,
    sharedAssetStore: () => sharedAssetStore,
    stepGame: () => stepGame
  });

  // thankful_jesus/ts/constants.ts
  var PALETTE = {
    parchment: "#FFF3D8",
    warmSky: "#E8F4FA",
    galileeBlue: "#83C5D8",
    warmPanel: "#F9EBD3",
    sunGold: "#F6C453",
    warmGold: "#E5A93B",
    oliveGreen: "#78965B",
    oliveDark: "#4B6A42",
    terracotta: "#BD674A",
    terracottaDark: "#94462D",
    sandalwood: "#B87A4B",
    robeCream: "#FFF6E5",
    twilightPurple: "#726495",
    sashCrimson: "#C64B3B",
    ink: "#493326",
    mutedInk: "#6E5546",
    skyAccent: "#5A95B8"
  };
  var LEAF_COLORS = {
    gold: { fill: "#F6C453", vein: "#9C7516" },
    olive: { fill: "#78965B", vein: "#3F5D37" },
    crimson: { fill: "#BD674A", vein: "#823822" },
    sky: { fill: "#83C5D8", vein: "#3B6A85" }
  };
  var LEAF_COLOR_ORDER = ["gold", "olive", "crimson", "sky"];
  var STAGE_SEQUENCE = [
    "loaves_and_fish",
    "run_back_to_jesus",
    "david_harp",
    "verse_builder"
  ];
  var HARP_STRING_SPECS = [
    { index: 0, noteLabel: "Do", solfege: "C5", midi: 72, freqHz: 523.25, sampleId: "harp_c5", keyHint: "1", color: "#BD674A" },
    { index: 1, noteLabel: "Re", solfege: "D4", midi: 62, freqHz: 293.66, sampleId: "harp_d4", keyHint: "2", color: "#E5A93B" },
    { index: 2, noteLabel: "Mi", solfege: "E4", midi: 64, freqHz: 329.63, sampleId: "harp_e4", keyHint: "3", color: "#78965B" },
    { index: 3, noteLabel: "Sol", solfege: "G4", midi: 67, freqHz: 392, sampleId: "harp_g4", keyHint: "4", color: "#5A95B8" }
  ];
  var HARP_FULL_SPECS = [
    { index: 0, noteLabel: "C4", solfege: "Do", midi: 60, freqHz: 261.63, sampleId: "harp_c4", keyHint: "1", color: "#BD674A" },
    { index: 1, noteLabel: "D4", solfege: "Re", midi: 62, freqHz: 293.66, sampleId: "harp_d4", keyHint: "2", color: "#D68A3E" },
    { index: 2, noteLabel: "E4", solfege: "Mi", midi: 64, freqHz: 329.63, sampleId: "harp_e4", keyHint: "3", color: "#E5A93B" },
    { index: 3, noteLabel: "F4", solfege: "Fa", midi: 65, freqHz: 349.23, sampleId: "harp_f4", keyHint: "4", color: "#9EB05A" },
    { index: 4, noteLabel: "G4", solfege: "Sol", midi: 67, freqHz: 392, sampleId: "harp_g4", keyHint: "5", color: "#78965B" },
    { index: 5, noteLabel: "A4", solfege: "La", midi: 69, freqHz: 440, sampleId: "harp_a4", keyHint: "6", color: "#5A95B8" },
    { index: 6, noteLabel: "B4", solfege: "Ti", midi: 71, freqHz: 493.88, sampleId: "harp_b4", keyHint: "7", color: "#726495" },
    { index: 7, noteLabel: "C5", solfege: "Do+", midi: 72, freqHz: 523.25, sampleId: "harp_c5", keyHint: "8", color: "#BD674A" }
  ];
  var STAGE_SPECS = {
    loaves_and_fish: {
      id: "loaves_and_fish",
      verseId: "john_6_11",
      explorerTarget: 6,
      adventurerTarget: 10,
      adventurerTimeSec: 26
    },
    run_back_to_jesus: {
      id: "run_back_to_jesus",
      verseId: "luke_17_15_16",
      explorerTarget: 6,
      adventurerTarget: 12,
      adventurerTimeSec: 24
    },
    david_harp: {
      id: "david_harp",
      verseId: "psalm_100_4",
      explorerTarget: 8,
      adventurerTarget: 14,
      adventurerTimeSec: 32
    },
    verse_builder: {
      id: "verse_builder",
      verseId: "thess_5_18",
      explorerTarget: 2,
      adventurerTarget: 2,
      adventurerTimeSec: 60
    }
  };
  var STAGE1_FOOD_PRESETS = [
    { id: "loaf_1", kind: "loaf", variantIndex: 0, explorerX: 0.18, explorerY: 0.62, adventurerX: 0.14, adventurerY: 0.58 },
    { id: "loaf_2", kind: "loaf", variantIndex: 1, explorerX: 0.34, explorerY: 0.68, adventurerX: 0.28, adventurerY: 0.72 },
    { id: "loaf_3", kind: "loaf", variantIndex: 2, explorerX: 0.5, explorerY: 0.61, adventurerX: 0.45, adventurerY: 0.56 },
    { id: "loaf_4", kind: "loaf", variantIndex: 3, explorerX: 0.67, explorerY: 0.67, adventurerX: 0.68, adventurerY: 0.62 },
    { id: "loaf_5", kind: "loaf", variantIndex: 4, explorerX: 0.83, explorerY: 0.62, adventurerX: 0.86, adventurerY: 0.71 },
    { id: "fish_1", kind: "fish", variantIndex: 0, explorerX: 0.26, explorerY: 0.78, adventurerX: 0.21, adventurerY: 0.83 },
    { id: "fish_2", kind: "fish", variantIndex: 1, explorerX: 0.75, explorerY: 0.78, adventurerX: 0.79, adventurerY: 0.84 }
  ];
  var REVEAL_BASKET_GRID = (() => {
    const out = [];
    const cols = 4;
    const rows = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out.push({
          xNorm: 0.2 + c * 0.2,
          yNorm: 0.66 + r * 0.105
        });
      }
    }
    return out;
  })();
  var TREE_LEAF_SLOTS = [
    { x: 0.24, y: 0.34, tilt: -0.32 },
    { x: 0.5, y: 0.22, tilt: 0.1 },
    { x: 0.74, y: 0.34, tilt: 0.36 },
    { x: 0.34, y: 0.5, tilt: -0.2 },
    { x: 0.64, y: 0.49, tilt: 0.22 },
    { x: 0.19, y: 0.55, tilt: -0.4 },
    { x: 0.8, y: 0.53, tilt: 0.38 },
    { x: 0.49, y: 0.41, tilt: -0.08 },
    { x: 0.37, y: 0.29, tilt: -0.16 },
    { x: 0.62, y: 0.28, tilt: 0.19 },
    { x: 0.29, y: 0.66, tilt: -0.26 },
    { x: 0.69, y: 0.65, tilt: 0.25 }
  ];
  var MAX_CUSTOM_NOTE_LEN = 56;
  var MAX_PRAYERS = 12;
  var STAGE_LOGICAL_W = 420;
  var STAGE_LOGICAL_H = 440;

  // thankful_jesus/ts/artwork.ts
  function safeR(val) {
    return Number.isFinite(val) ? Math.max(0.5, val) : 0.5;
  }
  function safeArc(ctx, x, y, r, start, end, ccw = false) {
    ctx.arc(x, y, safeR(r), start, end, ccw);
  }
  function safeEllipse(ctx, x, y, rx, ry, rot, start, end) {
    ctx.ellipse(x, y, safeR(rx), safeR(ry), rot, start, end);
  }
  function safeRadialGradient(ctx, x0, y0, r0, x1, y1, r1) {
    return ctx.createRadialGradient(x0, y0, Math.max(0, safeR(r0)), x1, y1, safeR(r1));
  }
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }
  function drawGroundShadow(ctx, cx, cy, rx, ry) {
    ctx.save();
    ctx.fillStyle = "rgba(58, 40, 24, 0.16)";
    ctx.beginPath();
    safeEllipse(ctx, cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawStar(ctx, cx, cy, outerR, fill, stroke = PALETTE.ink) {
    const rOut = safeR(outerR);
    const rIn = safeR(rOut * 0.46);
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? rOut : rIn;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const px = cx + Math.cos(angle) * rad;
      const py = cy + Math.sin(angle) * rad;
      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
    const grad = ctx.createLinearGradient(cx, cy - rOut, cx, cy + rOut);
    grad.addColorStop(0, "#FFF3B0");
    grad.addColorStop(0.45, fill);
    grad.addColorStop(1, fill);
    ctx.fillStyle = fill === "#E4D7C5" ? fill : grad;
    ctx.fill();
    ctx.lineWidth = Math.max(1.4, rOut * 0.1);
    ctx.strokeStyle = stroke;
    ctx.lineJoin = "round";
    ctx.stroke();
    if (fill !== "#E4D7C5") {
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.beginPath();
      safeArc(ctx, cx - rOut * 0.16, cy - rOut * 0.22, rOut * 0.16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawHeart(ctx, cx, cy, size, fill) {
    const s = safeR(size);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.68);
    ctx.bezierCurveTo(-s * 1.12, -s * 0.05, -s * 0.85, -s * 0.92, 0, -s * 0.32);
    ctx.bezierCurveTo(s * 0.85, -s * 0.92, s * 1.12, -s * 0.05, 0, s * 0.68);
    ctx.closePath();
    const g = ctx.createLinearGradient(-s, -s, s, s);
    g.addColorStop(0, "#FFAD99");
    g.addColorStop(0.35, fill);
    g.addColorStop(1, fill);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = Math.max(1.4, s * 0.13);
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    ctx.beginPath();
    safeEllipse(ctx, -s * 0.32, -s * 0.26, s * 0.18, s * 0.11, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawCross(ctx, cx, cy, size, fill = PALETTE.sunGold) {
    const s = safeR(size);
    const bar = s * 0.34;
    ctx.save();
    ctx.translate(cx, cy);
    const grad = ctx.createLinearGradient(-s * 0.5, -s, s * 0.5, s);
    grad.addColorStop(0, "#FFF3BD");
    grad.addColorStop(0.45, fill);
    grad.addColorStop(1, fill);
    ctx.fillStyle = grad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = Math.max(1.4, s * 0.11);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-bar / 2, -s);
    ctx.lineTo(bar / 2, -s);
    ctx.lineTo(bar / 2, -bar / 2 - s * 0.12);
    ctx.lineTo(s * 0.72, -bar / 2 - s * 0.12);
    ctx.lineTo(s * 0.72, bar / 2 - s * 0.12);
    ctx.lineTo(bar / 2, bar / 2 - s * 0.12);
    ctx.lineTo(bar / 2, s);
    ctx.lineTo(-bar / 2, s);
    ctx.lineTo(-bar / 2, bar / 2 - s * 0.12);
    ctx.lineTo(-s * 0.72, bar / 2 - s * 0.12);
    ctx.lineTo(-s * 0.72, -bar / 2 - s * 0.12);
    ctx.lineTo(-bar / 2, -bar / 2 - s * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawLeaf(ctx, cx, cy, size, color, tilt = 0) {
    const s = safeR(size);
    const spec = LEAF_COLORS[color];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    const grad = ctx.createLinearGradient(-s * 0.6, -s, s * 0.6, s);
    grad.addColorStop(0, "#FFF3CC");
    grad.addColorStop(0.28, spec.fill);
    grad.addColorStop(1, spec.vein);
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.85, -s * 0.45, s * 0.72, s * 0.45, 0, s);
    ctx.bezierCurveTo(-s * 0.72, s * 0.45, -s * 0.85, -s * 0.45, 0, -s);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, s * 0.11);
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 251, 236, 0.55)";
    ctx.lineWidth = Math.max(1, s * 0.08);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.68);
    ctx.lineTo(0, s * 1.15);
    ctx.moveTo(0, -s * 0.15);
    ctx.lineTo(s * 0.32, -s * 0.35);
    ctx.moveTo(0, s * 0.22);
    ctx.lineTo(-s * 0.32, 0);
    ctx.stroke();
    ctx.restore();
  }
  function drawSunRays(ctx, cx, cy, radius, timeSec, alpha = 0.28) {
    const r = safeR(radius);
    ctx.save();
    ctx.translate(cx, cy);
    const aura = safeRadialGradient(ctx, 0, 0, 4, 0, 0, r);
    aura.addColorStop(0, "rgba(255, 238, 168, " + String(Math.min(0.65, alpha * 1.6)) + ")");
    aura.addColorStop(0.55, "rgba(246, 196, 83, " + String(alpha * 0.7) + ")");
    aura.addColorStop(1, "rgba(246, 196, 83, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    safeArc(ctx, 0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.rotate(timeSec * 0.12);
    ctx.fillStyle = "rgba(255, 230, 145, " + String(alpha * 0.72) + ")";
    const rays = 12;
    for (let i = 0; i < rays; i++) {
      const a = i * Math.PI * 2 / rays;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a - 0.1) * r, Math.sin(a - 0.1) * r);
      ctx.lineTo(Math.cos(a + 0.1) * r, Math.sin(a + 0.1) * r);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  function drawLightMotes(ctx, w, h, timeSec) {
    ctx.save();
    for (let i = 0; i < 10; i++) {
      const px = (i * 53 + timeSec * (7 + i % 3 * 3)) % (w - 24) + 12;
      const py = 24 + (i * 47 + Math.sin(timeSec * 1.4 + i) * 18) % (h * 0.65);
      const pulse = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(timeSec * 3.1 + i * 1.7));
      const r = 2 + i % 3 * 1.1;
      ctx.fillStyle = "rgba(255, 245, 196, " + String(pulse.toFixed(2)) + ")";
      ctx.beginPath();
      safeArc(ctx, px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawSoftCloud(ctx, cx, cy, scale = 1) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.fillStyle = "rgba(244, 212, 184, 0.45)";
    ctx.beginPath();
    safeEllipse(ctx, 2, 10, 32, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    const grad = ctx.createLinearGradient(0, -20, 0, 14);
    grad.addColorStop(0, "rgba(255, 254, 250, 0.95)");
    grad.addColorStop(1, "rgba(255, 239, 216, 0.85)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    safeArc(ctx, -20, 5, 13, 0, Math.PI * 2);
    safeArc(ctx, -6, -4, 17, 0, Math.PI * 2);
    safeArc(ctx, 11, -2, 15, 0, Math.PI * 2);
    safeArc(ctx, 24, 6, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawWhiteDove(ctx, cx, cy, scale = 1, timeSec = 0) {
    const s = safeR(scale);
    const flap = Math.sin(timeSec * 5) * 6.5;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    const glow = safeRadialGradient(ctx, 0, 0, 2, 0, 0, 22);
    glow.addColorStop(0, "rgba(255, 250, 225, 0.55)");
    glow.addColorStop(1, "rgba(255, 250, 225, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    safeArc(ctx, 0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFDF9";
    ctx.strokeStyle = "#4A3A31";
    ctx.lineWidth = 1.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-9, 1);
    ctx.lineTo(-18, -3);
    ctx.lineTo(-17, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    safeEllipse(ctx, 0, 0, 11, 5.5, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1, -2);
    ctx.quadraticCurveTo(6, -15 - flap * 0.45, 13, -7 - flap * 0.35);
    ctx.quadraticCurveTo(6, -3, 2, 1);
    ctx.closePath();
    ctx.fillStyle = "#F5EFE6";
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    ctx.quadraticCurveTo(-8, -15 + flap, -18, -6 + flap * 0.7);
    ctx.quadraticCurveTo(-7, -2, -2, 2);
    ctx.closePath();
    ctx.fillStyle = "#FFFDF9";
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    safeArc(ctx, 7, -1.5, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.oliveDark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(10, -1);
    ctx.lineTo(18, 2);
    ctx.stroke();
    ctx.fillStyle = "#7BA86C";
    ctx.beginPath();
    safeEllipse(ctx, 15, -0.5, 2.5, 1.3, -0.5, 0, Math.PI * 2);
    safeEllipse(ctx, 17, 3, 2.5, 1.3, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawGalileeBoat(ctx, cx, cy, scale = 1, timeSec = 0) {
    const s = safeR(scale);
    const bob = Math.sin(timeSec * 2.1) * 1.8;
    const tilt = Math.sin(timeSec * 1.7) * 0.045;
    ctx.save();
    ctx.translate(cx, cy + bob);
    ctx.fillStyle = "rgba(85, 132, 160, 0.25)";
    ctx.beginPath();
    safeEllipse(ctx, 0, 11 * s, 18 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.rotate(tilt);
    ctx.scale(s, s);
    const sailGrad = ctx.createLinearGradient(0, -26, 16, -2);
    sailGrad.addColorStop(0, "#FFFDF7");
    sailGrad.addColorStop(1, "#F7DFB9");
    ctx.fillStyle = sailGrad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.quadraticCurveTo(18, -15, 14, -3);
    ctx.lineTo(0, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#D46A43";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(1, -13);
    ctx.quadraticCurveTo(9, -12, 13, -11);
    ctx.stroke();
    ctx.strokeStyle = "#7D4C1E";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.lineTo(0, 0);
    ctx.stroke();
    const hullGrad = ctx.createLinearGradient(0, -2, 0, 9);
    hullGrad.addColorStop(0, "#C9854E");
    hullGrad.addColorStop(1, "#8C5229");
    ctx.fillStyle = hullGrad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-20, -2);
    ctx.quadraticCurveTo(0, 1, 20, -2);
    ctx.lineTo(13, 8);
    ctx.quadraticCurveTo(0, 10, -13, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawDistantVillage(ctx, x, y, scale) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const houses = [
      { dx: -16, dy: -8, w: 12, h: 9, c: "#F7E6CE" },
      { dx: -2, dy: -11, w: 14, h: 12, c: "#FFF2DF" },
      { dx: 14, dy: -7, w: 10, h: 8, c: "#EDD5B8" }
    ];
    for (let i = 0; i < houses.length; i++) {
      const hs = houses[i];
      ctx.fillStyle = hs.c;
      ctx.fillRect(hs.dx, hs.dy, hs.w, hs.h);
      ctx.fillStyle = "#C78D60";
      ctx.fillRect(hs.dx - 1, hs.dy - 2, hs.w + 2, 2.5);
      ctx.fillStyle = "#7E604C";
      ctx.fillRect(hs.dx + hs.w * 0.4, hs.dy + hs.h * 0.42, 2.5, 4);
    }
    const trees = [-24, 11, 28];
    ctx.fillStyle = "#5F7E58";
    for (let i = 0; i < trees.length; i++) {
      ctx.beginPath();
      safeEllipse(ctx, trees[i], -9, 3, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawWildflower(ctx, cx, cy, scale = 1, petalColor = "#FFF2A6", timeSec = 0) {
    const s = safeR(scale);
    const sway = Math.sin(timeSec * 2.2 + cx * 0.05) * 0.12;
    ctx.save();
    ctx.translate(cx, cy + 10 * s);
    ctx.rotate(sway);
    ctx.translate(0, -10 * s);
    ctx.scale(s, s);
    ctx.strokeStyle = PALETTE.oliveDark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(2, 5, 0, 11);
    ctx.stroke();
    ctx.fillStyle = "#7EA569";
    ctx.beginPath();
    safeEllipse(ctx, 3.5, 6, 3.5, 1.5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = petalColor;
    ctx.strokeStyle = "rgba(46, 36, 30, 0.35)";
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      ctx.beginPath();
      safeArc(ctx, Math.cos(a) * 4.2, Math.sin(a) * 4.2, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = PALETTE.sunGold;
    ctx.beginPath();
    safeArc(ctx, 0, 0, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawWheatStalk(ctx, cx, baseY, scale, timeSec) {
    const s = safeR(scale);
    const sway = Math.sin(timeSec * 1.9 + cx * 0.04) * 0.14;
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.rotate(sway);
    ctx.scale(s, s);
    ctx.strokeStyle = "#C9963B";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(3, -12, 1, -24);
    ctx.stroke();
    ctx.fillStyle = "#F2C45A";
    for (let i = 0; i < 4; i++) {
      const gy = -12 - i * 3.5;
      ctx.beginPath();
      safeEllipse(ctx, -2.5, gy, 2.6, 1.4, -0.6, 0, Math.PI * 2);
      safeEllipse(ctx, 3.5, gy - 1, 2.6, 1.4, 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawGoldenFootprint(ctx, cx, cy, scale = 1, tilt = 0) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.scale(s, s);
    ctx.fillStyle = "rgba(246, 196, 83, 0.88)";
    ctx.strokeStyle = PALETTE.terracottaDark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    safeEllipse(ctx, 0, -4, 4.5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    safeArc(ctx, 0, 6, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawHeartBurst(ctx, cx, cy, progress, timeSec) {
    const p = Math.max(0, Math.min(1, progress));
    const spread = 24 + (1 - p) * 48;
    const items = 5;
    for (let i = 0; i < items; i++) {
      const a = -Math.PI * 0.85 + i / (items - 1) * Math.PI * 0.7 + Math.sin(timeSec * 4 + i) * 0.08;
      const px = cx + Math.cos(a) * spread;
      const py = cy + Math.sin(a) * spread;
      if (i % 2 === 0) {
        drawHeart(ctx, px, py, 6.8, "#E06D53");
      } else {
        drawStar(ctx, px, py, 6.8, PALETTE.sunGold);
      }
    }
  }
  function drawSpeechBubble(ctx, cx, topY, primary, secondary, canvasWidth, tailX) {
    ctx.save();
    ctx.font = "800 13px system-ui, -apple-system, sans-serif";
    const w1 = ctx.measureText(primary).width;
    let w2 = 0;
    if (secondary) {
      ctx.font = "700 12px system-ui, -apple-system, sans-serif";
      w2 = ctx.measureText(secondary).width;
    }
    const boxW = Math.min(canvasWidth - 28, Math.max(130, Math.max(w1, w2) + 30));
    const boxH = secondary ? 48 : 32;
    const x = Math.max(14, Math.min(canvasWidth - 14 - boxW, cx - boxW / 2));
    const y = Math.max(10, topY);
    drawRoundedRect(ctx, x + 2, y + 3, boxW, boxH, 14);
    ctx.fillStyle = "rgba(56, 38, 24, 0.14)";
    ctx.fill();
    drawRoundedRect(ctx, x, y, boxW, boxH, 14);
    const bg = ctx.createLinearGradient(x, y, x, y + boxH);
    bg.addColorStop(0, "#FFFEFA");
    bg.addColorStop(1, "#FFF2D9");
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    if (typeof tailX === "number") {
      const tx = Math.max(x + 18, Math.min(x + boxW - 18, tailX));
      ctx.beginPath();
      ctx.moveTo(tx - 7, y + boxH - 1);
      ctx.lineTo(tx, y + boxH + 9);
      ctx.lineTo(tx + 7, y + boxH - 1);
      ctx.closePath();
      ctx.fillStyle = "#FFF2D9";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(tx - 7, y + boxH);
      ctx.lineTo(tx, y + boxH + 9);
      ctx.lineTo(tx + 7, y + boxH);
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.ink;
    ctx.font = "800 13px system-ui, -apple-system, sans-serif";
    const trimPrimary = primary.length > 36 ? primary.slice(0, 35) + "..." : primary;
    ctx.fillText(trimPrimary, x + boxW / 2, secondary ? y + 19 : y + 21);
    if (secondary) {
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "700 12px system-ui, -apple-system, sans-serif";
      const trimSec = secondary.length > 26 ? secondary.slice(0, 25) + "..." : secondary;
      ctx.fillText(trimSec, x + boxW / 2, y + 38);
    }
    ctx.restore();
  }
  function drawWindGustLeaf(ctx, cx, cy, scale = 1, timeSec = 0) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(timeSec * 8 + cy * 0.05) * 0.45);
    ctx.scale(s, s);
    ctx.strokeStyle = "rgba(110, 146, 168, 0.85)";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-16, -6);
    ctx.quadraticCurveTo(0, -14, 14, -4);
    ctx.moveTo(-14, 8);
    ctx.quadraticCurveTo(2, 14, 16, 4);
    ctx.stroke();
    ctx.fillStyle = "#8C5835";
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    safeEllipse(ctx, 0, 0, 11, 5.5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawAdventurerTimerAndCombo(ctx, w, timeLeftSec, totalTimeSec, streak) {
    const ratio = Math.max(0, Math.min(1, totalTimeSec > 0 ? timeLeftSec / totalTimeSec : 1));
    const barX = 16;
    const barY = 12;
    const barW = w - 32;
    const barH = 12;
    ctx.save();
    drawRoundedRect(ctx, barX, barY, barW, barH, 6);
    ctx.fillStyle = "rgba(46, 36, 30, 0.25)";
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    const fillW = Math.max(8, (barW - 4) * ratio);
    drawRoundedRect(ctx, barX + 2, barY + 2, fillW, barH - 4, 4);
    ctx.fillStyle = timeLeftSec <= 7 ? "#D94A38" : timeLeftSec <= 14 ? "#E89B2D" : "#F6C453";
    ctx.fill();
    if (streak >= 3) {
      const mult = streak >= 6 ? "x3" : "x2";
      const bx = w - 76;
      const by = 29;
      drawRoundedRect(ctx, bx, by, 60, 24, 12);
      ctx.fillStyle = streak >= 6 ? "#D46A43" : "#E5A93B";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFDF8";
      ctx.font = "800 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(mult + "!", bx + 30, by + 16);
    }
    ctx.restore();
  }
  function drawStorybookFrame(ctx, w, h) {
    ctx.save();
    drawRoundedRect(ctx, 5, 5, w - 10, h - 10, 14);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(184, 122, 75, 0.36)";
    ctx.stroke();
    ctx.restore();
  }
  function drawGalileeBackdrop(ctx, w, h, timeSec) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, "#97CBE3");
    sky.addColorStop(0.36, "#CBE6F0");
    sky.addColorStop(0.68, "#FCE7C3");
    sky.addColorStop(1, "#FAD29F");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    const sunX = w * 0.82;
    const sunY = h * 0.16;
    drawSunRays(ctx, sunX, sunY, 118, timeSec, 0.25);
    const cloud1X = (timeSec * 7 + w * 0.22) % (w + 96) - 48;
    const cloud2X = (timeSec * 4.5 + w * 0.62) % (w + 96) - 48;
    drawSoftCloud(ctx, cloud1X, h * 0.14, 0.96);
    drawSoftCloud(ctx, cloud2X, h * 0.24, 0.78);
    ctx.save();
    const sunGrad = safeRadialGradient(ctx, sunX - 5, sunY - 5, 4, sunX, sunY, 30);
    sunGrad.addColorStop(0, "#FFFDF0");
    sunGrad.addColorStop(0.6, "#FFE38C");
    sunGrad.addColorStop(1, "#F5B84B");
    ctx.beginPath();
    safeArc(ctx, sunX, sunY, 27, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.fill();
    ctx.restore();
    const doveX = (timeSec * 15 + w * 0.15) % (w + 60) - 30;
    const doveY = h * 0.29 + Math.sin(timeSec * 1.8) * 6;
    drawWhiteDove(ctx, doveX, doveY, 0.84, timeSec);
    const farHill = ctx.createLinearGradient(0, h * 0.38, 0, h * 0.56);
    farHill.addColorStop(0, "#C3B9C7");
    farHill.addColorStop(1, "#D9CCB8");
    ctx.fillStyle = farHill;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.54);
    ctx.quadraticCurveTo(w * 0.18, h * 0.39, w * 0.44, h * 0.51);
    ctx.quadraticCurveTo(w * 0.72, h * 0.37, w, h * 0.5);
    ctx.lineTo(w, h * 0.62);
    ctx.lineTo(0, h * 0.62);
    ctx.closePath();
    ctx.fill();
    const midHill = ctx.createLinearGradient(0, h * 0.44, 0, h * 0.58);
    midHill.addColorStop(0, "#A9BF8E");
    midHill.addColorStop(1, "#7F9F72");
    ctx.fillStyle = midHill;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.56);
    ctx.quadraticCurveTo(w * 0.26, h * 0.44, w * 0.56, h * 0.54);
    ctx.quadraticCurveTo(w * 0.82, h * 0.47, w, h * 0.55);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    drawDistantVillage(ctx, w * 0.22, h * 0.515, 0.88);
    const waterGrad = ctx.createLinearGradient(0, h * 0.54, 0, h * 0.68);
    waterGrad.addColorStop(0, "#75B5CF");
    waterGrad.addColorStop(0.5, "#92C9DD");
    waterGrad.addColorStop(1, "#6DA7C2");
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, h * 0.545, w, h * 0.13);
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const wy = h * (0.558 + i * 0.017);
      const rw = (22 + i * 7) * (0.85 + 0.15 * Math.sin(timeSec * 3 + i));
      ctx.fillStyle = "rgba(255, 232, 165, " + String((0.46 - i * 0.05).toFixed(2)) + ")";
      ctx.beginPath();
      safeEllipse(ctx, sunX - 10 + Math.sin(timeSec * 2 + i) * 5, wy, rw, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(255, 253, 247, 0.48)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const y = h * (0.575 + i * 0.022);
      const shift = Math.sin(timeSec * 1.4 + i) * 8;
      ctx.beginPath();
      ctx.moveTo(w * (0.1 + i * 0.15) + shift, y);
      ctx.lineTo(w * (0.24 + i * 0.15) + shift, y);
      ctx.stroke();
    }
    drawGalileeBoat(ctx, w * 0.7 + Math.sin(timeSec * 0.35) * 14, h * 0.578, 0.74, timeSec);
    const meadowGrad = ctx.createLinearGradient(0, h * 0.62, 0, h);
    meadowGrad.addColorStop(0, "#BDD186");
    meadowGrad.addColorStop(0.45, "#9BB86B");
    meadowGrad.addColorStop(1, "#7B9B54");
    ctx.fillStyle = meadowGrad;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.65);
    ctx.quadraticCurveTo(w * 0.5, h * 0.59, w, h * 0.655);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 244, 196, 0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.652);
    ctx.quadraticCurveTo(w * 0.5, h * 0.592, w, h * 0.657);
    ctx.stroke();
    drawWheatStalk(ctx, w * 0.06, h * 0.94, 0.9, timeSec);
    drawWheatStalk(ctx, w * 0.11, h * 0.96, 0.78, timeSec + 0.5);
    drawWheatStalk(ctx, w * 0.94, h * 0.95, 0.88, timeSec + 1.1);
    const flowers = [
      { x: 0.09, y: 0.85, c: "#FFF5B8" },
      { x: 0.21, y: 0.91, c: "#FFD5C2" },
      { x: 0.88, y: 0.84, c: "#FFF5B8" },
      { x: 0.92, y: 0.92, c: "#E8F6FF" }
    ];
    for (let i = 0; i < flowers.length; i++) {
      drawWildflower(ctx, w * flowers[i].x, h * flowers[i].y, 0.85, flowers[i].c, timeSec);
    }
    drawLightMotes(ctx, w, h, timeSec);
  }
  function drawJesus(ctx, cx, baseY, scale, pose, timeSec) {
    const s = safeR(scale);
    const bob = Math.sin(timeSec * 2.2) * 1.5 * s;
    ctx.save();
    drawGroundShadow(ctx, cx, baseY + 3 * s, 26 * s, 6.5 * s);
    ctx.translate(cx, baseY + bob);
    ctx.scale(s, s);
    const haloR = 30 + Math.sin(timeSec * 2.8) * 1.8;
    const haloGrad = safeRadialGradient(ctx, 0, -68, 4, 0, -68, haloR);
    haloGrad.addColorStop(0, "rgba(255, 245, 194, 0.82)");
    haloGrad.addColorStop(0.55, "rgba(246, 196, 83, 0.42)");
    haloGrad.addColorStop(1, "rgba(246, 196, 83, 0)");
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    safeArc(ctx, 0, -68, haloR, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    safeArc(ctx, 0, -68, 20, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(235, 180, 68, 0.65)";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    const robeGrad = ctx.createLinearGradient(-24, -44, 24, 4);
    robeGrad.addColorStop(0, "#FFFDF9");
    robeGrad.addColorStop(0.6, "#FAF0DC");
    robeGrad.addColorStop(1, "#EAD6B5");
    ctx.beginPath();
    ctx.moveTo(-18, -44);
    ctx.lineTo(18, -44);
    ctx.quadraticCurveTo(23, -20, 26, 0);
    ctx.quadraticCurveTo(0, 7, -26, 0);
    ctx.quadraticCurveTo(-23, -20, -18, -44);
    ctx.closePath();
    ctx.fillStyle = robeGrad;
    ctx.fill();
    ctx.lineWidth = 2.3;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    ctx.strokeStyle = "rgba(165, 128, 92, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, -32);
    ctx.quadraticCurveTo(-11, -14, -12, 1);
    ctx.moveTo(6, -26);
    ctx.quadraticCurveTo(9, -12, 10, 1);
    ctx.stroke();
    const sashGrad = ctx.createLinearGradient(-16, -44, 18, 0);
    sashGrad.addColorStop(0, "#DA5E49");
    sashGrad.addColorStop(0.55, PALETTE.sashCrimson);
    sashGrad.addColorStop(1, "#9B3325");
    ctx.beginPath();
    ctx.moveTo(-16, -44);
    ctx.lineTo(-3, -44);
    ctx.quadraticCurveTo(10, -22, 18, -1);
    ctx.lineTo(4, -1);
    ctx.quadraticCurveTo(-5, -22, -16, -44);
    ctx.closePath();
    ctx.fillStyle = sashGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.strokeStyle = "#F6C453";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-14, -41);
    ctx.quadraticCurveTo(-3, -20, 6, -3);
    ctx.stroke();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (pose === "bless") {
      ctx.beginPath();
      ctx.moveTo(-16, -36);
      ctx.quadraticCurveTo(-31, -44, -20, -56);
      ctx.moveTo(16, -36);
      ctx.quadraticCurveTo(31, -44, 20, -56);
      ctx.strokeStyle = "#FAF0DC";
      ctx.lineWidth = 10.5;
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.1;
      ctx.stroke();
      ctx.fillStyle = "#F3C79F";
      ctx.beginPath();
      safeArc(ctx, -20, -58, 4.6, 0, Math.PI * 2);
      safeArc(ctx, 20, -58, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      const handY = pose === "celebrate" ? -51 : -34;
      ctx.beginPath();
      ctx.moveTo(-16, -36);
      ctx.lineTo(-32, handY);
      ctx.moveTo(16, -36);
      ctx.lineTo(32, handY);
      ctx.strokeStyle = "#FAF0DC";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.1;
      ctx.stroke();
      ctx.fillStyle = "#F3C79F";
      ctx.beginPath();
      safeArc(ctx, -33, handY, 4.6, 0, Math.PI * 2);
      safeArc(ctx, 33, handY, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    const hairGrad = ctx.createLinearGradient(-16, -82, 16, -46);
    hairGrad.addColorStop(0, "#754C2E");
    hairGrad.addColorStop(1, "#4B2E1A");
    ctx.fillStyle = hairGrad;
    ctx.beginPath();
    safeEllipse(ctx, 0, -64, 17.5, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.1;
    ctx.stroke();
    const faceGrad = safeRadialGradient(ctx, -3, -70, 2, 0, -66, 15);
    faceGrad.addColorStop(0, "#FADAC0");
    faceGrad.addColorStop(1, "#EBB88C");
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    safeArc(ctx, 0, -66, 13.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#5F3C23";
    ctx.beginPath();
    ctx.moveTo(-13, -68);
    ctx.quadraticCurveTo(-8, -81, 0, -78);
    ctx.quadraticCurveTo(8, -81, 13, -68);
    ctx.quadraticCurveTo(6, -75, 0, -73);
    ctx.quadraticCurveTo(-6, -75, -13, -68);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(229, 128, 108, 0.32)";
    ctx.beginPath();
    safeEllipse(ctx, -7.2, -64, 3, 1.9, 0, 0, Math.PI * 2);
    safeEllipse(ctx, 7.2, -64, 3, 1.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5B3B24";
    ctx.beginPath();
    safeArc(ctx, 0, -62, 11.2, 0.18, Math.PI - 0.18);
    ctx.quadraticCurveTo(0, -48.5, -10.8, -60);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    safeArc(ctx, -4.5, -68, 2, 0, Math.PI * 2);
    safeArc(ctx, 4.5, -68, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    safeArc(ctx, -5, -68.7, 0.7, 0, Math.PI * 2);
    safeArc(ctx, 4, -68.7, 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFF8EB";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    safeArc(ctx, 0, -63, 4.2, 0.22, Math.PI - 0.22);
    ctx.stroke();
    ctx.restore();
  }
  function drawChildFriend(ctx, cx, baseY, scale, tunicColor, happy, timeSec) {
    const s = safeR(scale);
    const hop = happy ? Math.abs(Math.sin(timeSec * 5.8)) * 5 * s : Math.sin(timeSec * 2.5) * 1.2 * s;
    ctx.save();
    drawGroundShadow(ctx, cx, baseY + 3 * s, 17 * s, 4.5 * s);
    ctx.translate(cx, baseY - hop);
    ctx.scale(s, s);
    const tunicGrad = ctx.createLinearGradient(-14, -32, 16, 0);
    tunicGrad.addColorStop(0, tunicColor);
    tunicGrad.addColorStop(1, tunicColor);
    ctx.fillStyle = tunicGrad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-12, -32);
    ctx.lineTo(12, -32);
    ctx.lineTo(16, 0);
    ctx.quadraticCurveTo(0, 4, -16, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#F6C453";
    ctx.fillRect(-12, -16, 24, 4);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-12, -16, 24, 4);
    const armY = happy ? -40 : -20;
    ctx.beginPath();
    ctx.moveTo(-11, -26);
    ctx.lineTo(-22, armY);
    ctx.moveTo(11, -26);
    ctx.lineTo(22, armY);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.fillStyle = "#F5CAA3";
    ctx.beginPath();
    safeArc(ctx, -22, armY, 3.2, 0, Math.PI * 2);
    safeArc(ctx, 22, armY, 3.2, 0, Math.PI * 2);
    ctx.fill();
    const headGrad = safeRadialGradient(ctx, -3, -47, 2, 0, -44, 12);
    headGrad.addColorStop(0, "#FCE0C6");
    headGrad.addColorStop(1, "#EEBE93");
    ctx.fillStyle = headGrad;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    safeArc(ctx, 0, -44, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#4A3222";
    ctx.beginPath();
    safeArc(ctx, 0, -46, 11.5, Math.PI * 0.96, Math.PI * 2.04);
    ctx.fill();
    ctx.beginPath();
    safeArc(ctx, -6, -52, 4.2, 0, Math.PI * 2);
    safeArc(ctx, 2, -54, 4.5, 0, Math.PI * 2);
    safeArc(ctx, 8, -51, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(232, 128, 106, 0.36)";
    ctx.beginPath();
    safeEllipse(ctx, -6.2, -41.5, 2.5, 1.6, 0, 0, Math.PI * 2);
    safeEllipse(ctx, 6.2, -41.5, 2.5, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    safeArc(ctx, -3.8, -44.2, 1.8, 0, Math.PI * 2);
    safeArc(ctx, 3.8, -44.2, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    safeArc(ctx, -4.3, -44.8, 0.65, 0, Math.PI * 2);
    safeArc(ctx, 3.3, -44.8, 0.65, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.beginPath();
    safeArc(ctx, 0, -41, 4.1, 0.18, Math.PI - 0.18);
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.restore();
  }
  function drawBarleyLoaf(ctx, cx, cy, scale = 1) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    const grad = safeRadialGradient(ctx, -5, -4, 2, 0, 0, 17);
    grad.addColorStop(0, "#F8D184");
    grad.addColorStop(0.55, "#DF9D4B");
    grad.addColorStop(1, "#AE6B26");
    ctx.fillStyle = grad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    safeEllipse(ctx, 0, 0, 16.5, 10.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#8C4E18";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-7, -5);
    ctx.lineTo(-3, 4);
    ctx.moveTo(2, -6);
    ctx.lineTo(6, 4);
    ctx.stroke();
    ctx.restore();
  }
  function drawFish(ctx, cx, cy, scale = 1) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    const grad = ctx.createLinearGradient(0, -9, 0, 9);
    grad.addColorStop(0, "#B8E4F5");
    grad.addColorStop(0.5, "#74B4CE");
    grad.addColorStop(1, "#4C87A4");
    ctx.fillStyle = grad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    safeEllipse(ctx, -2, 0, 14.5, 8.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.lineTo(19, -7.5);
    ctx.lineTo(19, 7.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    safeArc(ctx, 0, 0, 5, -0.8, 0.8);
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    safeArc(ctx, -8.5, -1.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    safeArc(ctx, -9, -2, 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawWovenBasket(ctx, cx, cy, scale = 1, filledCount = 0) {
    const s = safeR(scale);
    ctx.save();
    drawGroundShadow(ctx, cx, cy + 20 * s, 28 * s, 5 * s);
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    if (filledCount > 0) {
      drawBarleyLoaf(ctx, -12, -10, 0.74);
      drawBarleyLoaf(ctx, 11, -10, 0.74);
      if (filledCount > 2) {
        drawFish(ctx, 0, -14, 0.72);
      }
    }
    const bGrad = ctx.createLinearGradient(-34, -8, 34, 22);
    bGrad.addColorStop(0, "#DEA05D");
    bGrad.addColorStop(0.5, "#C78747");
    bGrad.addColorStop(1, "#9B622A");
    ctx.fillStyle = bGrad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-34, -8);
    ctx.lineTo(34, -8);
    ctx.lineTo(25, 18);
    ctx.quadraticCurveTo(0, 24, -25, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, -37, -12, 74, 8.5, 4);
    ctx.fillStyle = "#B37436";
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(92, 52, 18, 0.65)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-27, 2);
    ctx.lineTo(27, 2);
    ctx.moveTo(-23, 10);
    ctx.lineTo(23, 10);
    ctx.moveTo(-15, -4);
    ctx.lineTo(-10, 18);
    ctx.moveTo(0, -4);
    ctx.lineTo(0, 20);
    ctx.moveTo(15, -4);
    ctx.lineTo(10, 18);
    ctx.stroke();
    ctx.restore();
  }
  function drawBlessingToken(ctx, cx, cy, scale = 1, timeSec = 0) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    const pulse = 19 + Math.sin(timeSec * 6) * 2;
    const g = safeRadialGradient(ctx, 0, 0, 3, 0, 0, pulse);
    g.addColorStop(0, "rgba(255, 244, 178, 0.85)");
    g.addColorStop(0.6, "rgba(246, 196, 83, 0.42)");
    g.addColorStop(1, "rgba(246, 196, 83, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    safeArc(ctx, 0, 0, pulse, 0, Math.PI * 2);
    ctx.fill();
    drawStar(ctx, 0, 0, 14, PALETTE.sunGold);
    ctx.restore();
  }
  function drawMarketCart(ctx, cx, cy, scale = 1) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.fillStyle = "#D46A43";
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-22, -12);
    ctx.lineTo(22, -12);
    ctx.lineTo(17, -20);
    ctx.lineTo(-17, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, -20, -12, 40, 20, 5);
    ctx.fillStyle = "#C38050";
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#6E4427";
    ctx.beginPath();
    safeArc(ctx, -11, 12, 6, 0, Math.PI * 2);
    safeArc(ctx, 11, 12, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawToyBlock(ctx, cx, cy, scale = 1) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    drawRoundedRect(ctx, -14, -14, 28, 28, 6);
    const g = ctx.createLinearGradient(-14, -14, 14, 14);
    g.addColorStop(0, "#F39D82");
    g.addColorStop(1, "#D26B52");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    drawStar(ctx, 0, 0, 7.5, "#FFF6CC");
    ctx.restore();
  }
  function drawGoldenHarp(ctx, cx, cy, scale = 1, timeSec = 0) {
    const s = safeR(scale);
    const shimmer = Math.sin(timeSec * 4) * 1.2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    const glow = safeRadialGradient(ctx, 0, 0, 4, 0, 0, 28);
    glow.addColorStop(0, "rgba(255, 236, 155, 0.45)");
    glow.addColorStop(1, "rgba(255, 236, 155, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    safeArc(ctx, 0, 0, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#F8CD5C";
    ctx.lineWidth = 1.7;
    for (let i = 0; i < 4; i++) {
      const sx = -9 + i * 6;
      ctx.beginPath();
      ctx.moveTo(sx, -16 + i * 1.4);
      ctx.lineTo(sx, 14);
      ctx.stroke();
    }
    ctx.strokeStyle = "#B87A24";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-16, 15);
    ctx.quadraticCurveTo(-20, -14, -10, -22);
    ctx.quadraticCurveTo(4, -26 + shimmer * 0.3, 18, -12);
    ctx.lineTo(14, 15);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    drawRoundedRect(ctx, -18, 12, 36, 9, 4);
    const boxG = ctx.createLinearGradient(-18, 12, 18, 21);
    boxG.addColorStop(0, "#D89A56");
    boxG.addColorStop(1, "#9B602B");
    ctx.fillStyle = boxG;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawMusicNote(ctx, cx, cy, scale = 1, color = "#D46A43", golden = false) {
    const s = safeR(scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    if (golden) {
      const g = safeRadialGradient(ctx, 0, 0, 3, 0, 0, 22);
      g.addColorStop(0, "rgba(255, 242, 168, 0.85)");
      g.addColorStop(1, "rgba(246, 196, 83, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      safeArc(ctx, 0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    const badgeG = safeRadialGradient(ctx, -4, -5, 2, 0, 0, 15);
    badgeG.addColorStop(0, "#FFF6D1");
    badgeG.addColorStop(0.38, golden ? PALETTE.sunGold : color);
    badgeG.addColorStop(1, golden ? "#D68E23" : color);
    ctx.beginPath();
    safeArc(ctx, 0, 0, 14.5, 0, Math.PI * 2);
    ctx.fillStyle = badgeG;
    ctx.fill();
    ctx.lineWidth = 2.1;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    ctx.fillStyle = "#FFFDF8";
    ctx.strokeStyle = "#FFFDF8";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    safeEllipse(ctx, -2.5, 4, 4.2, 3.2, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1.5, 3);
    ctx.lineTo(1.5, -7);
    ctx.quadraticCurveTo(7.5, -6, 7.5, -1);
    ctx.stroke();
    ctx.restore();
  }
  function drawLittleSheep(ctx, cx, baseY, scale = 1, timeSec = 0) {
    const s = safeR(scale);
    const bob = Math.abs(Math.sin(timeSec * 3.2)) * 2 * s;
    ctx.save();
    drawGroundShadow(ctx, cx, baseY + 4 * s, 14 * s, 3.5 * s);
    ctx.translate(cx, baseY - bob);
    ctx.scale(s, s);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.lineTo(-8, 4);
    ctx.moveTo(6, -4);
    ctx.lineTo(6, 4);
    ctx.stroke();
    ctx.fillStyle = "#FFFDF6";
    ctx.lineWidth = 1.9;
    const puffs = [
      { x: -8, y: -12, r: 8 },
      { x: 0, y: -15.5, r: 9.2 },
      { x: 8.5, y: -12, r: 8 },
      { x: 0, y: -9, r: 8 }
    ];
    for (let i = 0; i < puffs.length; i++) {
      ctx.beginPath();
      safeArc(ctx, puffs[i].x, puffs[i].y, puffs[i].r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = "#4A3A31";
    ctx.beginPath();
    safeArc(ctx, -14, -14, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    safeEllipse(ctx, -11, -17, 3.5, 1.8, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFDF8";
    ctx.beginPath();
    safeArc(ctx, -15.5, -15, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawGratitudeOliveTree(ctx, cx, baseY, width, height, prayers, timeSec, rustleTimer = 0) {
    const w = safeR(width);
    const h = safeR(height);
    const trunkW = w * 0.16;
    const trunkH = h * 0.44;
    const rustleShift = rustleTimer > 0 ? Math.sin(timeSec * 22) * 3.5 * Math.min(1, rustleTimer) : 0;
    ctx.save();
    drawGroundShadow(ctx, cx, baseY + 4, w * 0.38, h * 0.06);
    const trunkGrad = ctx.createLinearGradient(cx - trunkW, baseY - trunkH, cx + trunkW, baseY);
    trunkGrad.addColorStop(0, "#A97149");
    trunkGrad.addColorStop(0.55, "#825231");
    trunkGrad.addColorStop(1, "#5F3920");
    ctx.fillStyle = trunkGrad;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - trunkW * 0.85, baseY);
    ctx.quadraticCurveTo(cx - trunkW * 0.42, baseY - trunkH * 0.45, cx - trunkW * 0.46, baseY - trunkH);
    ctx.lineTo(cx + trunkW * 0.46, baseY - trunkH);
    ctx.quadraticCurveTo(cx + trunkW * 0.42, baseY - trunkH * 0.45, cx + trunkW * 0.85, baseY);
    ctx.quadraticCurveTo(cx, baseY + 5, cx - trunkW * 0.85, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 232, 200, 0.3)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - trunkW * 0.15, baseY - trunkH * 0.8);
    ctx.quadraticCurveTo(cx - trunkW * 0.25, baseY - trunkH * 0.4, cx - trunkW * 0.12, baseY - 8);
    ctx.stroke();
    const canopyTop = baseY - h;
    const canopyCenterY = baseY - h * 0.62;
    const puffs = [
      { dx: -w * 0.26, dy: h * 0.06, rx: w * 0.26, ry: h * 0.22, top: "#89B071", bot: "#517347" },
      { dx: w * 0.26, dy: h * 0.06, rx: w * 0.26, ry: h * 0.22, top: "#95BC7A", bot: "#597B4E" },
      { dx: -w * 0.12, dy: h * 0.12, rx: w * 0.23, ry: h * 0.18, top: "#83AA6B", bot: "#55764A" },
      { dx: w * 0.14, dy: h * 0.12, rx: w * 0.23, ry: h * 0.18, top: "#8FB675", bot: "#5B7D50" },
      { dx: 0, dy: -h * 0.08, rx: w * 0.35, ry: h * 0.28, top: "#B4CF84", bot: "#648957" }
    ];
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      const px = cx + p.dx + rustleShift;
      const py = canopyCenterY + p.dy;
      const g = ctx.createLinearGradient(px, py - p.ry, px, py + p.ry);
      g.addColorStop(0, p.top);
      g.addColorStop(1, p.bot);
      ctx.beginPath();
      safeEllipse(ctx, px, py, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255, 245, 190, 0.24)";
    ctx.beginPath();
    safeEllipse(ctx, cx + w * 0.06 + rustleShift, canopyCenterY - h * 0.17, w * 0.19, h * 0.11, -0.15, 0, Math.PI * 2);
    ctx.fill();
    const boxLeft = cx - w * 0.46 + rustleShift;
    const boxTop = canopyTop + h * 0.06;
    const boxW = w * 0.92;
    const boxH = h * 0.62;
    for (let i = 0; i < prayers.length; i++) {
      const leaf = prayers[i];
      const slot = TREE_LEAF_SLOTS[leaf.treeSlot % TREE_LEAF_SLOTS.length];
      const sway = Math.sin(timeSec * (rustleTimer > 0 ? 10 : 2.1) + i * 0.9) * (rustleTimer > 0 ? 0.22 : 0.08);
      const lx = boxLeft + slot.x * boxW;
      const ly = boxTop + slot.y * boxH;
      drawLeaf(ctx, lx, ly, Math.max(10.5, w * 0.058), leaf.leafColor, slot.tilt + sway);
    }
    if (rustleTimer > 0) {
      const burstColors = ["gold", "crimson", "olive", "sky"];
      const fall = 2.2 - rustleTimer;
      for (let i = 0; i < 4; i++) {
        const lx = cx + (i - 1.5) * (w * 0.22) + Math.sin(timeSec * 6 + i) * 10;
        const ly = canopyCenterY + fall * 42 + i * 8;
        drawLeaf(ctx, lx, ly, 9, burstColors[i], timeSec * 2 + i);
      }
    }
    ctx.restore();
  }
  function drawStickerIcon(ctx, stickerId, cx, cy, size) {
    const s = safeR(size * 0.44);
    ctx.save();
    switch (stickerId) {
      case "jesus_love":
        drawHeart(ctx, cx, cy, s, "#D46A43");
        drawCross(ctx, cx, cy - s * 0.05, s * 0.45, "#FFF8EB");
        break;
      case "bible":
        drawRoundedRect(ctx, cx - s, cy - s * 0.85, s * 2, s * 1.7, s * 0.25);
        ctx.fillStyle = "#8E5A3C";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = PALETTE.ink;
        ctx.stroke();
        drawCross(ctx, cx, cy, s * 0.52, PALETTE.sunGold);
        break;
      case "family":
        ctx.fillStyle = "#D46A43";
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        safeArc(ctx, cx - s * 0.45, cy - s * 0.35, s * 0.32, 0, Math.PI * 2);
        safeArc(ctx, cx + s * 0.45, cy - s * 0.35, s * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#F6C453";
        ctx.beginPath();
        safeArc(ctx, cx, cy + s * 0.1, s * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case "church":
        ctx.fillStyle = "#FFFDF7";
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx, cy - s * 0.9);
        ctx.lineTo(cx + s * 0.95, cy - s * 0.1);
        ctx.lineTo(cx + s * 0.95, cy + s * 0.85);
        ctx.lineTo(cx - s * 0.95, cy + s * 0.85);
        ctx.lineTo(cx - s * 0.95, cy - s * 0.1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawCross(ctx, cx, cy + s * 0.2, s * 0.42, "#D46A43");
        break;
      case "food":
        drawBarleyLoaf(ctx, cx, cy - s * 0.25, s / 16);
        drawFish(ctx, cx, cy + s * 0.45, s / 17);
        break;
      case "healing":
        drawCross(ctx, cx, cy, s * 0.9, "#6F9463");
        break;
      case "creation":
        drawLeaf(ctx, cx, cy, s * 0.95, "olive", -0.2);
        break;
      case "joy":
        drawStar(ctx, cx, cy, s * 0.95, PALETTE.sunGold);
        break;
    }
    ctx.restore();
  }
  function drawTileIcon(ctx, icon, cx, cy, size) {
    const s = safeR(size * 0.45);
    switch (icon) {
      case "bread":
        drawBarleyLoaf(ctx, cx, cy, s / 15);
        break;
      case "fish":
        drawFish(ctx, cx, cy, s / 16);
        break;
      case "heart":
        drawHeart(ctx, cx, cy, s, "#D46A43");
        break;
      case "cross":
        drawCross(ctx, cx, cy, s * 0.88, PALETTE.sunGold);
        break;
      case "sun":
        ctx.save();
        ctx.beginPath();
        safeArc(ctx, cx, cy, s * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.sunGold;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = PALETTE.ink;
        ctx.stroke();
        ctx.restore();
        break;
      case "star":
        drawStar(ctx, cx, cy, s * 0.9, PALETTE.sunGold);
        break;
      case "scroll":
        drawRoundedRect(ctx, cx - s * 0.9, cy - s * 0.65, s * 1.8, s * 1.3, s * 0.25);
        ctx.fillStyle = "#FFF3D4";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = PALETTE.ink;
        ctx.stroke();
        break;
      case "hands":
        drawHeart(ctx, cx, cy, s * 0.85, "#F6C453");
        break;
    }
  }

  // thankful_jesus/ts/assets.ts
  var IMAGE_ASSET_MANIFEST = [
    { id: "window_table", src: "assets/backgrounds/window-table.webp", group: "opening", width: 1152, height: 864, bytesApprox: 138e3, origin: "generated_master" },
    { id: "galilee_sky", src: "assets/backgrounds/galilee-sky.webp", group: "menu", width: 1280, height: 853, bytesApprox: 205e3, origin: "generated_master" },
    { id: "far_shore", src: "assets/backgrounds/far-shore.png", group: "menu", width: 1280, height: 853, bytesApprox: 36e4, origin: "generated_master" },
    { id: "jesus_idle", src: "assets/characters/jesus-idle.png", group: "menu", width: 683, height: 1024, bytesApprox: 46e4, origin: "generated_master" },
    { id: "jesus_blink", src: "assets/characters/jesus-blink.png", group: "stage1", width: 683, height: 1024, bytesApprox: 46e4, origin: "derived_from_approved_study" },
    { id: "jesus_smile", src: "assets/characters/jesus-smile.png", group: "stage1", width: 683, height: 1024, bytesApprox: 46e4, origin: "derived_from_approved_study" },
    { id: "boy_idle", src: "assets/characters/boy-idle.png", group: "menu", width: 683, height: 1024, bytesApprox: 41e4, origin: "generated_master" },
    { id: "dove_perch", src: "assets/animals/dove-perch.png", group: "opening", width: 640, height: 640, bytesApprox: 23e4, origin: "generated_master" },
    { id: "dove_land", src: "assets/animals/dove-land.png", group: "opening", width: 640, height: 640, bytesApprox: 23e4, origin: "derived_from_approved_study" },
    { id: "dove_glide", src: "assets/animals/dove-glide.png", group: "stage1", width: 640, height: 640, bytesApprox: 23e4, origin: "derived_from_approved_study" },
    { id: "dove_downstroke", src: "assets/animals/dove-downstroke.png", group: "stage1", width: 640, height: 640, bytesApprox: 23e4, origin: "derived_from_approved_study" },
    { id: "dove_guide", src: "assets/animals/dove-guide.png", group: "stage1", width: 640, height: 640, bytesApprox: 23e4, origin: "derived_from_approved_study" },
    { id: "basket_empty", src: "assets/objects/basket-empty.png", group: "stage1", width: 768, height: 576, bytesApprox: 41e4, origin: "generated_master" },
    { id: "basket_front", src: "assets/objects/basket-front.png", group: "stage1", width: 768, height: 576, bytesApprox: 34e4, origin: "derived_from_approved_study" }
  ];
  var AUDIO_ASSET_MANIFEST = [
    { id: "opening_jesus_loves_me", src: "assets/music/opening_jesus_loves_me.mp3", group: "opening", kind: "music", origin: "public_domain_hymn_arrangement" },
    { id: "morning_galilee", src: "assets/music/morning_galilee.mp3", group: "menu", kind: "music", origin: "original_synthesized_audio" },
    { id: "five_loaves_sharing", src: "assets/music/five_loaves_sharing.mp3", group: "stage1", kind: "music", origin: "original_synthesized_audio" },
    { id: "thankful_heart_return", src: "assets/music/thankful_heart_return.mp3", group: "stage2", kind: "music", origin: "original_synthesized_audio" },
    { id: "david_little_harp", src: "assets/music/david_little_harp.mp3", group: "stage3", kind: "music", origin: "original_synthesized_audio" },
    { id: "words_of_light", src: "assets/music/words_of_light.mp3", group: "stage4", kind: "music", origin: "original_synthesized_audio" },
    { id: "he_is_risen", src: "assets/music/he_is_risen.mp3", group: "garden", kind: "music", origin: "original_synthesized_audio" },
    { id: "garden_of_prayer", src: "assets/music/garden_of_prayer.mp3", group: "garden", kind: "music", origin: "original_synthesized_audio" },
    { id: "thank_you_jesus_finale", src: "assets/music/thank_you_jesus_finale.mp3", group: "garden", kind: "music", origin: "original_synthesized_audio" },
    { id: "hymn_jesus_loves_me_backing", src: "assets/music/hymn_jesus_loves_me_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
    { id: "hymn_amazing_grace_backing", src: "assets/music/hymn_amazing_grace_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
    { id: "hymn_doxology_backing", src: "assets/music/hymn_doxology_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
    { id: "hymn_what_a_friend_backing", src: "assets/music/hymn_what_a_friend_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
    { id: "harp_c4", src: "assets/instruments/harp_c4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "harp_d4", src: "assets/instruments/harp_d4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "harp_e4", src: "assets/instruments/harp_e4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "harp_f4", src: "assets/instruments/harp_f4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "harp_g4", src: "assets/instruments/harp_g4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "harp_a4", src: "assets/instruments/harp_a4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "harp_b4", src: "assets/instruments/harp_b4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "harp_c5", src: "assets/instruments/harp_c5.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
    { id: "ambience_galilee", src: "assets/sounds/ambience_galilee.mp3", group: "stage1", kind: "ambience", origin: "original_synthesized_audio" },
    { id: "ambience_garden", src: "assets/sounds/ambience_garden.mp3", group: "garden", kind: "ambience", origin: "original_synthesized_audio" },
    { id: "sfx_page_turn", src: "assets/sounds/sfx_page_turn.mp3", group: "opening", kind: "sfx", origin: "original_synthesized_audio" },
    { id: "sfx_dove_wings", src: "assets/sounds/sfx_dove_wings.mp3", group: "opening", kind: "sfx", origin: "original_synthesized_audio" },
    { id: "sfx_ui_tap", src: "assets/sounds/sfx_ui_tap.mp3", group: "opening", kind: "sfx", origin: "original_synthesized_audio" },
    { id: "sfx_food_collect", src: "assets/sounds/sfx_food_collect.mp3", group: "stage1", kind: "sfx", origin: "original_synthesized_audio" },
    { id: "sfx_food_deliver", src: "assets/sounds/sfx_food_deliver.mp3", group: "stage1", kind: "sfx", origin: "original_synthesized_audio" },
    { id: "sfx_footstep", src: "assets/sounds/sfx_footstep.mp3", group: "stage2", kind: "sfx", origin: "original_synthesized_audio" },
    { id: "sfx_leaf_open", src: "assets/sounds/sfx_leaf_open.mp3", group: "garden", kind: "sfx", origin: "original_synthesized_audio" }
  ];
  var AssetStore = class {
    constructor() {
      this.records = /* @__PURE__ */ new Map();
      this.progressListeners = [];
      for (let i = 0; i < IMAGE_ASSET_MANIFEST.length; i++) {
        const entry = IMAGE_ASSET_MANIFEST[i];
        this.records.set(entry.id, {
          entry,
          status: "idle",
          image: null,
          decodedBytes: 0,
          promise: null
        });
      }
    }
    onProgress(cb) {
      this.progressListeners.push(cb);
    }
    emitProgress() {
      let loaded = 0;
      let total = 0;
      this.records.forEach((rec) => {
        total += 1;
        if (rec.status === "ready" || rec.status === "error") {
          loaded += 1;
        }
      });
      for (let i = 0; i < this.progressListeners.length; i++) {
        this.progressListeners[i](loaded, total);
      }
    }
    getReadyImage(id) {
      const rec = this.records.get(id);
      if (!rec || rec.status !== "ready" || !rec.image) {
        return null;
      }
      return rec.image;
    }
    getStatus(id) {
      const rec = this.records.get(id);
      return rec ? rec.status : "error";
    }
    getDecodedMemoryBytes() {
      let total = 0;
      this.records.forEach((rec) => {
        total += rec.decodedBytes;
      });
      return total;
    }
    getManifestCount() {
      return this.records.size;
    }
    loadImage(id) {
      const rec = this.records.get(id);
      if (!rec) {
        return Promise.resolve(null);
      }
      if (rec.status === "ready") {
        return Promise.resolve(rec.image);
      }
      if (rec.promise) {
        return rec.promise;
      }
      if (typeof Image === "undefined") {
        rec.status = "error";
        this.emitProgress();
        return Promise.resolve(null);
      }
      rec.status = "loading";
      rec.promise = new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          const finish = () => {
            rec.status = "ready";
            rec.image = img;
            const nw = img.naturalWidth || rec.entry.width;
            const nh = img.naturalHeight || rec.entry.height;
            rec.decodedBytes = nw * nh * 4;
            rec.promise = null;
            this.emitProgress();
            resolve(img);
          };
          if (typeof img.decode === "function") {
            img.decode().then(finish).catch(finish);
          } else {
            finish();
          }
        };
        img.onerror = () => {
          rec.status = "error";
          rec.image = null;
          rec.decodedBytes = 0;
          rec.promise = null;
          this.emitProgress();
          resolve(null);
        };
        img.src = rec.entry.src;
      });
      return rec.promise;
    }
    preloadGroup(group) {
      const tasks = [];
      this.records.forEach((rec) => {
        if (rec.entry.group === group) {
          tasks.push(this.loadImage(rec.entry.id));
        }
      });
      return Promise.all(tasks).then(() => void 0);
    }
    releaseUnusedGroups(keepGroups) {
      this.records.forEach((rec) => {
        if (keepGroups.indexOf(rec.entry.group) < 0 && rec.status === "ready") {
          rec.status = "idle";
          rec.image = null;
          rec.decodedBytes = 0;
          rec.promise = null;
        }
      });
    }
  };
  var sharedAssetStore = new AssetStore();

  // thankful_jesus/ts/audio.ts
  var PRAISE_CHORDS = [
    { bass: 130.81, mid: 261.63, top: 329.63 },
    { bass: 196, mid: 293.66, top: 392 },
    { bass: 220, mid: 261.63, top: 329.63 },
    { bass: 174.61, mid: 261.63, top: 349.23 }
  ];
  var SFX_SAMPLE_BY_EVENT = {
    page_turn: "sfx_page_turn",
    dove_wings: "sfx_dove_wings",
    ui_tap: "sfx_ui_tap",
    good_catch: "sfx_food_collect",
    blessing_token: "sfx_food_deliver",
    turn_step: "sfx_footstep",
    prayer_hang: "sfx_leaf_open"
  };
  var JourneyAudio = class {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.channelGains = {
        music: null,
        ambience: null,
        instruments: null,
        sfx: null,
        narration: null,
        ui: null
      };
      this.channelVolumes = {
        music: 0.42,
        ambience: 0.28,
        instruments: 0.85,
        sfx: 0.72,
        narration: 0.92,
        ui: 0.6
      };
      this.muted = false;
      this.hiddenPaused = false;
      this.ducked = false;
      this.bgTimer = null;
      this.bgActive = false;
      this.bgFast = false;
      this.bgBeat = 0;
      this.bufferCache = /* @__PURE__ */ new Map();
      this.loadingBuffers = /* @__PURE__ */ new Map();
      this.failedBuffers = /* @__PURE__ */ new Set();
      this.activeMusicSource = null;
      this.activeMusicId = null;
      this.activeAmbienceSource = null;
      this.activeAmbienceId = null;
      this.activeSfxCount = 0;
      this.lastEventTime = /* @__PURE__ */ new Map();
    }
    ensureGraph() {
      if (typeof window === "undefined") {
        return false;
      }
      if (!this.ctx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) {
          return false;
        }
        this.ctx = new Ctor();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted || this.hiddenPaused ? 0 : 1;
        this.masterGain.connect(this.ctx.destination);
        const channels = ["music", "ambience", "instruments", "sfx", "narration", "ui"];
        for (let i = 0; i < channels.length; i++) {
          const ch = channels[i];
          const g = this.ctx.createGain();
          g.gain.value = this.channelVolumes[ch];
          g.connect(this.masterGain);
          this.channelGains[ch] = g;
        }
      }
      return true;
    }
    unlock() {
      if (!this.ensureGraph() || !this.ctx) {
        return;
      }
      if (this.ctx.state === "suspended" && !this.hiddenPaused) {
        this.ctx.resume().catch(() => {
        });
      }
    }
    setMuted(muted) {
      this.muted = muted;
      if (muted) {
        this.stopHarpAccompaniment();
        this.stopMusic();
        this.stopAmbience();
      }
      this.updateMixGains();
    }
    setHiddenPaused(paused) {
      this.hiddenPaused = paused;
      if (paused) {
        this.stopHarpAccompaniment();
        if (this.ctx && this.ctx.state === "running" && typeof this.ctx.suspend === "function") {
          this.ctx.suspend().catch(() => {
          });
        }
      } else if (this.ctx && this.ctx.state === "suspended" && !this.muted) {
        this.ctx.resume().catch(() => {
        });
      }
      this.updateMixGains();
    }
    setChannelVolume(channel, volume) {
      this.channelVolumes[channel] = Math.max(0, Math.min(1, volume));
      this.updateMixGains();
    }
    getChannelVolume(channel) {
      return this.channelVolumes[channel];
    }
    setSpeechDucking(ducked) {
      if (this.ducked === ducked) {
        return;
      }
      this.ducked = ducked;
      this.updateMixGains();
    }
    updateMixGains() {
      if (!this.ctx || !this.masterGain) {
        return;
      }
      const now = this.ctx.currentTime;
      const masterTarget = this.muted || this.hiddenPaused ? 0 : 1;
      this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.04);
      const duckFactor = this.ducked ? 0.3 : 1;
      const channels = ["music", "ambience", "instruments", "sfx", "narration", "ui"];
      for (let i = 0; i < channels.length; i++) {
        const ch = channels[i];
        const g = this.channelGains[ch];
        if (!g) {
          continue;
        }
        const mult = ch === "music" || ch === "ambience" ? duckFactor : 1;
        g.gain.setTargetAtTime(this.channelVolumes[ch] * mult, now, 0.06);
      }
    }
    getAssetSrc(id) {
      for (let i = 0; i < AUDIO_ASSET_MANIFEST.length; i++) {
        if (AUDIO_ASSET_MANIFEST[i].id === id) {
          return AUDIO_ASSET_MANIFEST[i].src;
        }
      }
      return null;
    }
    loadAudioBuffer(id) {
      if (this.bufferCache.has(id)) {
        return Promise.resolve(this.bufferCache.get(id) || null);
      }
      if (this.failedBuffers.has(id)) {
        return Promise.resolve(null);
      }
      const existing = this.loadingBuffers.get(id);
      if (existing) {
        return existing;
      }
      const src = this.getAssetSrc(id);
      if (!src || typeof fetch !== "function" || !this.ensureGraph() || !this.ctx) {
        return Promise.resolve(null);
      }
      const ctxRef = this.ctx;
      const p = fetch(src).then((res) => {
        if (!res.ok) {
          throw new Error("Audio HTTP " + String(res.status));
        }
        return res.arrayBuffer();
      }).then((arr) => ctxRef.decodeAudioData(arr)).then((buf) => {
        this.bufferCache.set(id, buf);
        this.loadingBuffers.delete(id);
        return buf;
      }).catch(() => {
        this.failedBuffers.add(id);
        this.loadingBuffers.delete(id);
        return null;
      });
      this.loadingBuffers.set(id, p);
      return p;
    }
    playMusicCue(id, loop = true, gainScale = 1) {
      if (this.muted || this.hiddenPaused || !this.ensureGraph() || !this.ctx) {
        return;
      }
      if (this.activeMusicId === id && this.activeMusicSource) {
        const musicGain = this.channelGains.music;
        if (musicGain) {
          const duckFactor = this.ducked ? 0.3 : 1;
          musicGain.gain.setTargetAtTime(this.channelVolumes.music * gainScale * duckFactor, this.ctx.currentTime, 0.12);
        }
        return;
      }
      this.activeMusicId = id;
      this.loadAudioBuffer(id).then((buf) => {
        if (!buf || !this.ctx || this.muted || this.hiddenPaused || this.activeMusicId !== id) {
          return;
        }
        this.stopMusic(false);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = loop;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.01, this.ctx.currentTime);
        g.gain.linearRampToValueAtTime(gainScale, this.ctx.currentTime + 0.35);
        src.connect(g);
        g.connect(this.channelGains.music || this.ctx.destination);
        src.start();
        this.activeMusicSource = src;
      });
    }
    stopMusic(clearId = true) {
      if (clearId) {
        this.activeMusicId = null;
      }
      if (this.activeMusicSource) {
        try {
          this.activeMusicSource.stop();
          this.activeMusicSource.disconnect();
        } catch {
        }
        this.activeMusicSource = null;
      }
    }
    playAmbienceCue(id) {
      if (this.muted || this.hiddenPaused || !this.ensureGraph() || !this.ctx) {
        return;
      }
      if (this.activeAmbienceId === id && this.activeAmbienceSource) {
        return;
      }
      this.activeAmbienceId = id;
      this.loadAudioBuffer(id).then((buf) => {
        if (!buf || !this.ctx || this.muted || this.hiddenPaused || this.activeAmbienceId !== id) {
          return;
        }
        this.stopAmbience(false);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        src.connect(this.channelGains.ambience || this.ctx.destination);
        src.start();
        this.activeAmbienceSource = src;
      });
    }
    stopAmbience(clearId = true) {
      if (clearId) {
        this.activeAmbienceId = null;
      }
      if (this.activeAmbienceSource) {
        try {
          this.activeAmbienceSource.stop();
          this.activeAmbienceSource.disconnect();
        } catch {
        }
        this.activeAmbienceSource = null;
      }
    }
    isHarpAccompanimentPlaying() {
      return this.bgActive && !this.muted;
    }
    setHarpAccompaniment(active, fastTempo) {
      const shouldRun = active && !this.muted && !this.hiddenPaused;
      if (!shouldRun) {
        this.stopHarpAccompaniment();
        return;
      }
      if (this.bgActive && this.bgFast === fastTempo) {
        return;
      }
      this.stopHarpAccompaniment();
      this.stopMusic();
      this.bgActive = true;
      this.bgFast = fastTempo;
      this.bgBeat = 0;
      if (typeof setInterval !== "function") {
        return;
      }
      const beatMs = fastTempo ? 518 : 698;
      this.playAccompanimentBeat();
      this.bgTimer = setInterval(() => {
        if (!this.bgActive || this.muted || this.hiddenPaused) {
          this.stopHarpAccompaniment();
          return;
        }
        this.playAccompanimentBeat();
      }, beatMs);
    }
    stopHarpAccompaniment() {
      this.bgActive = false;
      if (this.bgTimer !== null) {
        clearInterval(this.bgTimer);
        this.bgTimer = null;
      }
    }
    playAccompanimentBeat() {
      if (this.muted || this.hiddenPaused || !this.ctx || this.ctx.state !== "running") {
        return;
      }
      const now = this.ctx.currentTime;
      const beatInBar = this.bgBeat % 4;
      const chord = PRAISE_CHORDS[Math.floor(this.bgBeat / 4) % PRAISE_CHORDS.length];
      this.bgBeat += 1;
      if (beatInBar === 0) {
        this.tone(chord.bass, chord.bass, 0.36, "sine", 0.065, now, "music");
        this.tone(chord.mid, chord.mid, 0.28, "triangle", 0.042, now + 0.02, "music");
        this.tone(chord.top, chord.top, 0.26, "sine", 0.036, now + 0.045, "music");
      } else if (beatInBar === 2) {
        this.tone(chord.bass * 1.5, chord.bass * 1.5, 0.22, "sine", 0.04, now, "music");
        this.tone(chord.top, chord.top, 0.22, "triangle", 0.036, now + 0.015, "music");
      } else {
        this.tone(chord.mid, chord.mid, 0.14, "sine", 0.028, now, "music");
        this.tone(880, 620, 0.045, "triangle", 0.024, now, "music");
      }
    }
    playHarpPitch(freqHz, sampleId) {
      if (this.muted || this.hiddenPaused || !this.ctx || this.ctx.state !== "running") {
        return;
      }
      const buf = sampleId ? this.bufferCache.get(sampleId) : void 0;
      if (buf) {
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.connect(this.channelGains.instruments || this.ctx.destination);
        src.start();
        return;
      }
      if (sampleId) {
        void this.loadAudioBuffer(sampleId);
      }
      const now = this.ctx.currentTime;
      this.tone(freqHz, freqHz, 0.28, "triangle", 0.18, now, "instruments");
      this.tone(freqHz * 2, freqHz * 2, 0.16, "sine", 0.06, now, "instruments");
    }
    play(event) {
      if (this.muted || this.hiddenPaused || !this.ctx || this.ctx.state !== "running") {
        return;
      }
      const nowMs = Date.now();
      const prevMs = this.lastEventTime.get(event) || 0;
      if (nowMs - prevMs < 45) {
        return;
      }
      this.lastEventTime.set(event, nowMs);
      if (event.startsWith("harp_")) {
        const idx = Number(event.slice(5));
        const spec = HARP_FULL_SPECS[idx] || HARP_FULL_SPECS[0];
        this.playHarpPitch(spec.freqHz, spec.sampleId);
        return;
      }
      const sampleId = SFX_SAMPLE_BY_EVENT[event];
      if (sampleId) {
        const buf = this.bufferCache.get(sampleId);
        if (buf && this.activeSfxCount < 6) {
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          const rateVar = 0.96 + Math.random() * 0.08;
          src.playbackRate.value = rateVar;
          const target = event === "ui_tap" || event === "page_turn" ? this.channelGains.ui : this.channelGains.sfx;
          src.connect(target || this.ctx.destination);
          this.activeSfxCount += 1;
          src.onended = () => {
            this.activeSfxCount = Math.max(0, this.activeSfxCount - 1);
            try {
              src.disconnect();
            } catch {
            }
          };
          src.start();
          return;
        }
        void this.loadAudioBuffer(sampleId);
      }
      const now = this.ctx.currentTime;
      switch (event) {
        case "page_turn":
          this.tone(360, 520, 0.1, "sine", 0.08, now, "ui");
          break;
        case "dove_wings":
          this.tone(420, 620, 0.12, "sine", 0.09, now, "sfx");
          break;
        case "ui_tap":
          this.tone(640, 640, 0.06, "sine", 0.08, now, "ui");
          break;
        case "pray_blessing":
          this.tone(392, 392, 0.16, "sine", 0.13, now, "sfx");
          this.tone(493.88, 493.88, 0.16, "sine", 0.13, now + 0.09, "sfx");
          this.tone(587.33, 587.33, 0.2, "sine", 0.14, now + 0.18, "sfx");
          this.tone(783.99, 783.99, 0.28, "sine", 0.15, now + 0.28, "sfx");
          break;
        case "good_catch":
          this.tone(523.25, 659.25, 0.11, "sine", 0.15, now, "sfx");
          break;
        case "blessing_token":
          this.tone(587.33, 659.25, 0.1, "triangle", 0.15, now, "sfx");
          this.tone(880, 880, 0.16, "sine", 0.15, now + 0.08, "sfx");
          break;
        case "gentle_bump":
          this.tone(240, 175, 0.12, "triangle", 0.1, now, "sfx");
          break;
        case "turn_step":
          this.tone(440, 587.33, 0.09, "triangle", 0.14, now, "sfx");
          break;
        case "tile_place":
          this.tone(523.25, 659.25, 0.11, "sine", 0.14, now, "sfx");
          this.tone(783.99, 783.99, 0.13, "sine", 0.13, now + 0.07, "sfx");
          break;
        case "tile_hint":
          this.tone(320, 280, 0.1, "sine", 0.09, now, "sfx");
          break;
        case "stage_win":
          this.tone(523.25, 523.25, 0.11, "triangle", 0.15, now, "sfx");
          this.tone(659.25, 659.25, 0.11, "triangle", 0.15, now + 0.1, "sfx");
          this.tone(783.99, 783.99, 0.2, "triangle", 0.17, now + 0.2, "sfx");
          break;
        case "prayer_hang":
          this.tone(587.33, 659.25, 0.14, "sine", 0.13, now, "sfx");
          this.tone(880, 880, 0.2, "sine", 0.13, now + 0.09, "sfx");
          break;
        case "journey_fanfare":
          this.tone(523.25, 523.25, 0.12, "triangle", 0.14, now, "sfx");
          this.tone(659.25, 659.25, 0.12, "triangle", 0.14, now + 0.11, "sfx");
          this.tone(783.99, 783.99, 0.15, "triangle", 0.15, now + 0.22, "sfx");
          this.tone(1046.5, 1046.5, 0.34, "sine", 0.17, now + 0.34, "sfx");
          break;
        case "jesus_chime":
          this.tone(523.25, 523.25, 0.14, "sine", 0.12, now, "sfx");
          this.tone(659.25, 659.25, 0.14, "sine", 0.12, now + 0.08, "sfx");
          this.tone(783.99, 783.99, 0.18, "sine", 0.13, now + 0.16, "sfx");
          this.tone(1046.5, 1046.5, 0.26, "sine", 0.12, now + 0.24, "sfx");
          break;
        case "tree_rustle":
          this.tone(698.46, 880, 0.1, "sine", 0.1, now, "sfx");
          this.tone(880, 1046.5, 0.12, "sine", 0.09, now + 0.07, "sfx");
          break;
      }
    }
    tone(freqStart, freqEnd, duration, type, volume, startTime, channel = "sfx") {
      if (!this.ctx) {
        return;
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, startTime);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + duration);
      }
      gain.gain.setValueAtTime(1e-3, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(1e-3, startTime + duration);
      osc.connect(gain);
      gain.connect(this.channelGains[channel] || this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    }
  };

  // thankful_jesus/ts/i18n.ts
  var UI_TEXT = {
    gameTitle: {
      en: "Thankful Journey with Jesus",
      zh: "\u8DDF\u968F\u8036\u7A23\u7684\u611F\u6069\u4E4B\u65C5"
    },
    gameSubtitle: {
      en: "A Little Adventure of Faith, Hope & Love",
      zh: "\u4FE1\u5FC3\u3001\u76FC\u671B\u4E0E\u7231\u7684\u5C0F\u5C0F\u5192\u9669"
    },
    backGames: {
      en: "Games",
      zh: "\u8FD4\u56DE\u6E38\u620F"
    },
    backMenuBtn: {
      en: "Main Menu",
      zh: "\u8FD4\u56DE\u4E3B\u83DC\u5355"
    },
    langEn: { en: "EN", zh: "EN" },
    langZh: { en: "ZH", zh: "\u4E2D\u6587" },
    langDual: { en: "Dual", zh: "\u53CC\u8BED" },
    sfxOn: {
      en: "Sound: On",
      zh: "\u58F0\u97F3:\u5F00"
    },
    sfxOff: {
      en: "Muted",
      zh: "\u9759\u97F3"
    },
    autoReadOn: {
      en: "Auto-Read: On",
      zh: "\u81EA\u52A8\u6717\u8BFB:\u5F00"
    },
    autoReadOff: {
      en: "Tap to Read",
      zh: "\u6717\u8BFB:\u624B\u52A8"
    },
    reducedMotionOn: {
      en: "Reduced Motion: On",
      zh: "\u51CF\u5C11\u52A8\u753B:\u5F00"
    },
    reducedMotionOff: {
      en: "Motion: Full",
      zh: "\u52A8\u753B:\u5B8C\u6574"
    },
    listenBtn: {
      en: "Listen",
      zh: "\u542C\u4E00\u542C\u6717\u8BFB"
    },
    continueBtn: {
      en: "Continue",
      zh: "\u7EE7\u7EED"
    },
    listenVerseBtn: {
      en: "Read Bible Verse",
      zh: "\u6717\u8BFB\u5723\u7ECF\u91D1\u53E5"
    },
    listenPrayerBtn: {
      en: "Read Verse & Prayers",
      zh: "\u6717\u8BFB\u91D1\u53E5\u4E0E\u7977\u544A"
    },
    openBibleBtn: {
      en: "Open the Bible",
      zh: "\u6253\u5F00\u5723\u7ECF"
    },
    skipOpeningBtn: {
      en: "Skip",
      zh: "\u8DF3\u8FC7"
    },
    replayOpeningBtn: {
      en: "Replay Opening",
      zh: "\u91CD\u64AD\u5F00\u573A"
    },
    openingInvite: {
      en: "Morning light shines on the table. Tap to open the Bible!",
      zh: "\u6E05\u6668\u7684\u9633\u5149\u7167\u5728\u684C\u4E0A\uFF0C\u70B9\u51FB\u6253\u5F00\u5723\u7ECF\u5427\uFF01"
    },
    openingNarration: {
      en: "Come with me on a thankful journey. Let us discover how much Jesus loves us and learn to thank Him.",
      zh: "\u6765\u548C\u6211\u4E00\u8D77\u8E0F\u4E0A\u611F\u6069\u4E4B\u65C5\u5427\u3002\u8BA9\u6211\u4EEC\u4E00\u8D77\u53D1\u73B0\u8036\u7A23\u6709\u591A\u7231\u6211\u4EEC\uFF0C\u5B66\u4F1A\u5411\u4ED6\u8BF4\u8C22\u8C22\u3002"
    },
    explorerLabel: {
      en: "Explorer (6-7)",
      zh: "\u5C0F\u5C0F\u63A2\u7D22\u5BB6 (6-7\u5C81)"
    },
    adventurerLabel: {
      en: "Adventurer (8-9)",
      zh: "\u5723\u7ECF\u5C0F\u52C7\u58EB (8-9\u5C81)"
    },
    soloLabel: {
      en: "1P Solo",
      zh: "1\u4EBA\u6E38\u73A9"
    },
    pass2Label: {
      en: "2P Pass",
      zh: "2\u4EBA\u8F6E\u6D41"
    },
    pass3Label: {
      en: "3P Pass",
      zh: "3\u4EBA\u8F6E\u6D41"
    },
    pass4Label: {
      en: "4P Pass",
      zh: "4\u4EBA\u8F6E\u6D41"
    },
    startJourney: {
      en: "Start Thankful Journey",
      zh: "\u5F00\u59CB\u611F\u6069\u4E4B\u65C5"
    },
    musicRoomBtn: {
      en: "Praise Music Room",
      zh: "\u8D5E\u7F8E\u97F3\u4E50\u5BA4"
    },
    gardenDirectBtn: {
      en: "Garden of Prayer",
      zh: "\u7977\u544A\u82B1\u56ED"
    },
    thankfulBibleBtn: {
      en: "My Thankful Bible",
      zh: "\u6211\u7684\u611F\u6069\u5723\u7ECF"
    },
    readyBtn: {
      en: "I'm Ready!",
      zh: "\u6211\u51C6\u5907\u597D\u5566\uFF01"
    },
    beginStageBtn: {
      en: "Play This Stage!",
      zh: "\u5F00\u59CB\u8FD9\u4E00\u5173\uFF01"
    },
    nextStageBtn: {
      en: "Next Stage!",
      zh: "\u4E0B\u4E00\u5173\uFF01"
    },
    goPrayerBtn: {
      en: "Make Thank-You Card!",
      zh: "\u5199\u7ED9\u8036\u7A23\u7684\u611F\u6069\u5361\uFF01"
    },
    friendPrefix: {
      en: "Friend",
      zh: "\u5C0F\u670B\u53CB"
    },
    passTitlePrefix: {
      en: "Pass the device to",
      zh: "\u8BF7\u628A\u8BBE\u5907\u4F20\u7ED9"
    },
    s1IntroNarration: {
      en: "A large crowd had followed Jesus. The people needed something to eat. A boy had five small barley loaves and two little fish.",
      zh: "\u5F88\u591A\u4EBA\u8DDF\u7740\u8036\u7A23\uFF0C\u5927\u5BB6\u90FD\u997F\u4E86\u3002\u6709\u4E00\u4E2A\u5C0F\u7537\u5B69\u5E26\u6765\u4E86\u4E94\u4E2A\u5927\u9EA6\u997C\u548C\u4E24\u6761\u5C0F\u9C7C\u3002"
    },
    s1FindHint: {
      en: "Find 5 barley loaves and 2 small fish for the basket!",
      zh: "\u627E\u51FA 5 \u4E2A\u5927\u9EA6\u997C\u548C 2 \u6761\u5C0F\u9C7C\u653E\u8FDB\u7BEE\u5B50\u91CC\uFF01"
    },
    s1BreadUnit: {
      en: "Bread",
      zh: "\u5927\u9EA6\u997C"
    },
    s1FishUnit: {
      en: "Fish",
      zh: "\u5C0F\u9C7C"
    },
    s1OfferBtn: {
      en: "Offer Basket to Jesus",
      zh: "\u628A\u7BEE\u5B50\u9012\u7ED9\u8036\u7A23"
    },
    s1OfferHint: {
      en: "All 5 loaves and 2 fish are in the basket! Bring it to Jesus.",
      zh: "\u4E94\u997C\u4E8C\u9C7C\u90FD\u6536\u9F50\u5566\uFF01\u628A\u7BEE\u5B50\u9012\u7ED9\u8036\u7A23\u5427\u3002"
    },
    s1ThanksNarration: {
      en: "Jesus took the bread and gave thanks to God.",
      zh: "\u8036\u7A23\u62FF\u8D77\u997C\u6765\uFF0C\u5411\u795E\u795D\u8C22\u3002"
    },
    s1PrayerFood: {
      en: "Dear God, thank You for the food You give us. Help us share with others. Amen.",
      zh: "\u4EB2\u7231\u7684\u795E\uFF0C\u8C22\u8C22\u4F60\u8D50\u7ED9\u6211\u4EEC\u98DF\u7269\u3002\u5E2E\u52A9\u6211\u4EEC\u4E50\u610F\u4E0E\u4EBA\u5206\u4EAB\u3002\u963F\u4EEC\u3002"
    },
    s1PrayBtn: {
      en: "Give Thanks with Jesus",
      zh: "\u4E0E\u8036\u7A23\u4E00\u8D77\u795D\u8C22"
    },
    s1SkipPrayBtn: {
      en: "Listen & Watch",
      zh: "\u5B89\u9759\u89C2\u770B\u5E76\u7EE7\u7EED"
    },
    s1SlideHint: {
      en: "Catch food and tap a family to share!",
      zh: "\u63A5\u4F4F\u98DF\u7269\u5E76\u70B9\u51FB\u5BB6\u5EAD\u5206\u4EAB\u7ED9\u5927\u5BB6\uFF01"
    },
    s1DeliverBtn: {
      en: "Share with Family",
      zh: "\u5206\u7ED9\u5BB6\u5EAD"
    },
    s1GatherHint: {
      en: "Gather the leftover pieces into 12 baskets!",
      zh: "\u628A\u5269\u4E0B\u7684\u96F6\u788E\u6536\u62FE\u8FDB 12 \u4E2A\u7BEE\u5B50\uFF01"
    },
    s1GatherBtn: {
      en: "Gather Baskets",
      zh: "\u6536\u62FE\u7BEE\u5B50"
    },
    s1BasketsUnit: {
      en: "Baskets",
      zh: "\u7BEE\u5B50"
    },
    s1RevealNarration: {
      en: "Everyone had enough to eat. The disciples gathered twelve baskets of pieces that were left over. Jesus had provided more than enough!",
      zh: "\u5927\u5BB6\u90FD\u5403\u9971\u4E86\uFF01\u95E8\u5F92\u628A\u5269\u4E0B\u7684\u96F6\u788E\u6536\u62FE\u8D77\u6765\uFF0C\u88C5\u6EE1\u4E86\u5341\u4E8C\u4E2A\u7BEE\u5B50\u3002\u8036\u7A23\u7684\u4F9B\u5E94\u4E30\u76DB\u6709\u4F59\uFF01"
    },
    s1ShareTodayQ: {
      en: "Who could you share something with today?",
      zh: "\u4ECA\u5929\u4F60\u53EF\u4EE5\u548C\u8C01\u5206\u4EAB\u4E00\u4EFD\u5584\u610F\u5462\uFF1F"
    },
    s1ReplayStageBtn: {
      en: "Replay Story",
      zh: "\u518D\u770B\u4E00\u904D\u6545\u4E8B"
    },
    s1HudUnit: {
      en: "Shared",
      zh: "\u4EFD\u5206\u4EAB"
    },
    s2RoadNarration: {
      en: "Ten people called out to Jesus. Jesus sent them to show themselves to the priests, and as they went, they were healed!",
      zh: "\u5341\u4E2A\u4EBA\u5411\u8036\u7A23\u547C\u6C42\u3002\u8036\u7A23\u8BA9\u4ED6\u4EEC\u53BB\u7ED9\u796D\u53F8\u67E5\u770B\uFF0C\u4ED6\u4EEC\u53BB\u7684\u65F6\u5019\u5C31\u6D01\u51C0\u4E86\uFF01"
    },
    s2TurnPrompt: {
      en: "One traveler saw he was healed! Will you turn back toward Jesus?",
      zh: "\u5176\u4E2D\u4E00\u4F4D\u65C5\u4EBA\u53D1\u73B0\u81EA\u5DF1\u5F97\u533B\u6CBB\u4E86\uFF01\u8981\u8F6C\u8EAB\u56DE\u5230\u8036\u7A23\u8EAB\u8FB9\u5417\uFF1F"
    },
    s2TurnBtn: {
      en: "Turn Back Toward Jesus",
      zh: "\u8F6C\u8EAB\u8D70\u5411\u8036\u7A23"
    },
    s2WatchBtn: {
      en: "Watch the Story",
      zh: "\u89C2\u770B\u6545\u4E8B\u7ED3\u5C40"
    },
    s2ReplayBtn: {
      en: "Replay Story",
      zh: "\u91CD\u770B\u8FD9\u4E2A\u6545\u4E8B"
    },
    s2HealedNote: {
      en: "As they went along the road, all ten were healed!",
      zh: "\u4ED6\u4EEC\u5728\u8DEF\u4E0A\u8D70\u7684\u65F6\u5019\uFF0C\u5341\u4E2A\u4EBA\u90FD\u5F97\u4E86\u6D01\u51C0\uFF01"
    },
    s2FootprintPrompt: {
      en: "Follow each footprint back to Jesus at your own pace.",
      zh: "\u6CBF\u7740\u811A\u5370\uFF0C\u4E0D\u6025\u4E0D\u5F90\u5730\u8D70\u56DE\u8036\u7A23\u9762\u524D\u3002"
    },
    s2FootprintBtn: {
      en: "Step Footprint",
      zh: "\u8D70\u4E00\u6B65\u811A\u5370"
    },
    s2BowPrompt: {
      en: "He bowed at Jesus' feet and gave thanks. Who helped you today? How could you thank them?",
      zh: "\u4ED6\u4FEF\u4F0F\u5728\u8036\u7A23\u811A\u524D\u611F\u8C22\u4ED6\u3002\u4ECA\u5929\u8C01\u5E2E\u52A9\u4E86\u4F60\uFF1F\u4F60\u53EF\u4EE5\u600E\u6837\u8C22\u8C22\u4ED6\u4EEC\uFF1F"
    },
    s2LaneLeft: {
      en: "Left",
      zh: "\u5DE6\u8DEF"
    },
    s2LaneMid: {
      en: "Middle",
      zh: "\u4E2D\u8DEF"
    },
    s2LaneRight: {
      en: "Right",
      zh: "\u53F3\u8DEF"
    },
    s2HudRoad: {
      en: "Journey",
      zh: "\u8DEF\u7A0B"
    },
    s2HudTurn: {
      en: "Steps",
      zh: "\u811A\u5370"
    },
    s3PastureNote: {
      en: "Long ago, young David played his harp under the evening sky to praise God.",
      zh: "\u5F88\u4E45\u4EE5\u524D\uFF0C\u5C11\u5E74\u5927\u536B\u5728\u508D\u665A\u7684\u8349\u573A\u4E0A\u5F39\u594F\u7AD6\u7434\u8D5E\u7F8E\u795E\u3002"
    },
    s3TurnTodayBtn: {
      en: "Turn Page to Worship Today",
      zh: "\u7FFB\u9875\uFF1A\u4ECA\u5929\u4E00\u8D77\u8D5E\u7F8E\u8036\u7A23"
    },
    s3Hint: {
      en: "Tap tiles in order to build the verse (tapping reads aloud!)",
      zh: "\u6309\u987A\u5E8F\u8F7B\u70B9\u8BCD\u5757\u62FC\u51FA\u7ECF\u6587\uFF08\u70B9\u51FB\u53EF\u542C\u8BFB\u97F3\uFF09"
    },
    s3QuizKicker: {
      en: "Bible Story Question",
      zh: "\u5723\u7ECF\u5C0F\u601D\u8003"
    },
    s3QuizRetry: {
      en: "Good try! Think about the Gospel story and try again!",
      zh: "\u518D\u60F3\u60F3\u770B\uFF0C\u4F60\u53EF\u4EE5\u7684\uFF01"
    },
    s3QuizCorrect: {
      en: "Awesome answer!",
      zh: "\u7B54\u5BF9\u5566\uFF01\u771F\u68D2\uFF01"
    },
    s4ListenPrompt: {
      en: "Listen to each phrase and watch the living picture unfold.",
      zh: "\u542C\u4E00\u542C\u6BCF\u4E00\u53E5\u7ECF\u6587\uFF0C\u770B\u56FE\u753B\u4E00\u5E45\u5E45\u5C55\u5F00\u3002"
    },
    s4NextCueBtn: {
      en: "Reveal Next Phrase",
      zh: "\u5C55\u5F00\u4E0B\u4E00\u53E5"
    },
    s4DailyTitle: {
      en: "Everyday Thanksgiving",
      zh: "\u751F\u6D3B\u4E2D\u7684\u611F\u6069"
    },
    s4HardDayPrompt: {
      en: "Even on a hard or sad day, it is okay to tell Jesus how you feel and ask for help.",
      zh: "\u5373\u4F7F\u5728\u96BE\u8FC7\u6216\u4E0D\u5F00\u5FC3\u7684\u65E5\u5B50\uFF0C\u4E5F\u53EF\u4EE5\u544A\u8BC9\u8036\u7A23\u4F60\u7684\u611F\u53D7\u5E76\u5411\u4ED6\u6C42\u52A9\u3002"
    },
    gospelTitle: {
      en: "The Greatest Gift",
      zh: "\u6700\u5B9D\u8D35\u7684\u793C\u7269"
    },
    gospelSlide1: {
      en: "Jesus loves us and welcomes every child with open arms.",
      zh: "\u8036\u7A23\u7231\u6211\u4EEC\uFF0C\u5F20\u5F00\u53CC\u81C2\u6B22\u8FCE\u6BCF\u4E00\u4E2A\u5B69\u5B50\u3002"
    },
    gospelSlide2: {
      en: "He died for our sins on the cross and rose again in bright morning light.",
      zh: "\u4ED6\u5728\u5341\u5B57\u67B6\u4E0A\u4E3A\u6211\u4EEC\u7684\u7F6A\u820D\u547D\uFF0C\u5E76\u5728\u6E05\u6668\u7684\u66D9\u5149\u4E2D\u590D\u6D3B\u3002"
    },
    gospelSlide3: {
      en: "Through His love we can be forgiven and come to God. What a precious gift to thank God for!",
      zh: "\u501F\u7740\u4ED6\u7684\u7231\uFF0C\u6211\u4EEC\u5F97\u4EE5\u88AB\u8D66\u514D\u5E76\u6765\u5230\u795E\u9762\u524D\u3002\u8FD9\u662F\u591A\u4E48\u5B9D\u8D35\u7684\u793C\u7269\uFF01"
    },
    gospelNote: {
      en: "Narrator summary (based on John 3:16, 1 Cor 15:3-4, Eph 2:8-9)",
      zh: "\u6545\u4E8B\u6982\u62EC\uFF08\u53C2\u8003\u7EA6\u7FF0\u798F\u97F3 3:16\u3001\u6797\u524D 15:3-4\u3001\u4EE5\u5F17\u6240\u4E66 2:8-9\uFF09"
    },
    stageCompletePrefix: {
      en: "Wonderful! Verse Unlocked:",
      zh: "\u592A\u68D2\u5566\uFF01\u89E3\u9501\u7ECF\u6587\uFF1A"
    },
    starsEarned: {
      en: "Stars",
      zh: "\u83B7\u5F97\u661F\u661F"
    },
    prayerHeader: {
      en: "Garden of Prayer: Hang a Leaf or Rest Quietly",
      zh: "\u7977\u544A\u82B1\u56ED\uFF1A\u6302\u4E0A\u611F\u6069\u53F6\u5B50\u6216\u5B89\u9759\u9ED8\u7977"
    },
    gardenListenBtn: {
      en: "Listen to Sample Prayer",
      zh: "\u542C\u793A\u8303\u7977\u544A"
    },
    gardenQuietBtn: {
      en: "Pray Quietly",
      zh: "\u5B89\u9759\u9ED8\u7977"
    },
    gardenSamplePrayer: {
      en: "Dear Lord Jesus, thank You for loving me. Thank You for dying for me and rising again. Thank You for my family, my friends and the food I eat. Please help me be thankful and love the people around me. In Jesus' name, amen.",
      zh: "\u4EB2\u7231\u7684\u4E3B\u8036\u7A23\uFF0C\u8C22\u8C22\u4F60\u7231\u6211\uFF0C\u8C22\u8C22\u4F60\u4E3A\u6211\u820D\u547D\u5E76\u590D\u6D3B\u3002\u8C22\u8C22\u4F60\u8D50\u7ED9\u6211\u5BB6\u4EBA\u3001\u670B\u53CB\u548C\u6BCF\u65E5\u996E\u98DF\u3002\u6C42\u4F60\u5E2E\u52A9\u6211\u5E38\u5B58\u611F\u6069\uFF0C\u7231\u8EAB\u8FB9\u7684\u4EBA\u3002\u5949\u8036\u7A23\u7684\u540D\uFF0C\u963F\u4EEC\u3002"
    },
    gardenSkipBtn: {
      en: "Skip Prayer & Continue",
      zh: "\u8DF3\u8FC7\u7977\u544A\u5E76\u7EE7\u7EED"
    },
    prayerNamePh: {
      en: "Name (optional, never saved)",
      zh: "\u540D\u5B57\uFF08\u53EF\u9009\uFF0C\u4E0D\u4F1A\u4FDD\u5B58\uFF09"
    },
    prayerNotePh: {
      en: "Write your own thank-you prayer (optional)...",
      zh: "\u5199\u4E0B\u4F60\u81EA\u5DF1\u7684\u611F\u6069\u7977\u544A\uFF08\u53EF\u9009\uFF09..."
    },
    hangPrayerBtn: {
      en: "Hang Prayer Leaf!",
      zh: "\u6302\u4E0A\u611F\u6069\u53F6\u5B50\uFF01"
    },
    finishJourneyBtn: {
      en: "Continue to Keepsake",
      zh: "\u524D\u5F80\u7EAA\u5FF5\u5361"
    },
    finaleKicker: {
      en: "Who will you thank today?",
      zh: "\u4ECA\u5929\u4F60\u60F3\u611F\u8C22\u8C01\u5462\uFF1F"
    },
    newPromptBtn: {
      en: "New Question",
      zh: "\u6362\u4E00\u4E2A\u5206\u4EAB\u63D0\u95EE"
    },
    saveCardBtn: {
      en: "Save / Share Bilingual Card PNG",
      zh: "\u4FDD\u5B58/\u5206\u4EAB\u53CC\u8BED\u611F\u6069\u7EAA\u5FF5\u5361 PNG"
    },
    playAgainBtn: {
      en: "Play Again!",
      zh: "\u518D\u73A9\u4E00\u6B21\uFF01"
    },
    modalClose: {
      en: "Close",
      zh: "\u5173\u95ED"
    },
    modalShare: {
      en: "Share / Save PNG",
      zh: "\u5206\u4EAB / \u4FDD\u5B58\u56FE\u7247"
    },
    modalTipIos: {
      en: "Tip: On iPhone, press and hold the image to Save to Photos.",
      zh: "\u63D0\u793A\uFF1A\u5728 iPhone \u4E0A\u4E5F\u53EF\u957F\u6309\u56FE\u7247\u9009\u62E9\u4FDD\u5B58\u5230\u76F8\u518C\u3002"
    },
    modalShared: {
      en: "Opened native Share Sheet!",
      zh: "\u5DF2\u6253\u5F00\u7CFB\u7EDF\u5206\u4EAB\u9762\u677F\uFF01"
    },
    modalDownloaded: {
      en: "Downloaded your bilingual Thank-You Card PNG!",
      zh: "\u5DF2\u4E0B\u8F7D\u53CC\u8BED\u611F\u6069\u7EAA\u5FF5\u5361 PNG\uFF01"
    },
    pcTitle: {
      en: "Thankful Journey with Jesus",
      zh: "\u8DDF\u968F\u8036\u7A23\u7684\u611F\u6069\u4E4B\u65C5"
    },
    pcSubtitle: {
      en: "A Little Adventure of Faith, Hope & Love",
      zh: "\u4FE1\u5FC3\u3001\u76FC\u671B\u4E0E\u7231\u7684\u5C0F\u5C0F\u5192\u9669"
    },
    pcPrayerSection: {
      en: "Thank-You Prayers",
      zh: "\u611F\u6069\u7977\u544A"
    },
    pcVerseOnlySection: {
      en: "Scripture Keepsake",
      zh: "\u5723\u7ECF\u91D1\u53E5\u7EAA\u5FF5"
    },
    pcFooter: {
      en: "Give thanks in Christ Jesus - games-for-kids",
      zh: "\u5728\u57FA\u7763\u8036\u7A23\u91CC\u51E1\u4E8B\u8C22\u6069"
    },
    s1TapPrayCanvas: {
      en: "Give thanks with Jesus or listen quietly.",
      zh: "\u53EF\u4E0E\u8036\u7A23\u4E00\u8D77\u795D\u8C22\uFF0C\u6216\u5B89\u9759\u8046\u542C\u3002"
    },
    popAmen: {
      en: "Amen! Thank You!",
      zh: "\u963F\u4EEC\uFF01\u795D\u8C22\uFF01"
    },
    popShared: {
      en: "+1 Shared!",
      zh: "+1 \u5206\u4EAB\u7ED9\u670B\u53CB\uFF01"
    },
    popFamilyFed: {
      en: "Family Served!",
      zh: "\u5BB6\u5EAD\u5403\u9971\u5566\uFF01"
    },
    popLeftover: {
      en: "+Baskets Gathered!",
      zh: "\u6536\u62FE\u597D\u7BEE\u5B50\u5566\uFF01"
    },
    popBlessing: {
      en: "+1 Blessing!",
      zh: "+1 \u6069\u5178\u5206\u4EAB\uFF01"
    },
    popGrace: {
      en: "Healed & Thankful!",
      zh: "\u5F97\u533B\u6CBB\u5E76\u611F\u6069\uFF01"
    },
    popOops: {
      en: "Watch the road!",
      zh: "\u5C0F\u5FC3\u8DEF\u9762\u54E6\uFF01"
    },
    popTurnBack: {
      en: "Turning back to Jesus!",
      zh: "\u8F6C\u8EAB\u8D70\u5411\u8036\u7A23\uFF01"
    },
    popThankJesus: {
      en: "Thank You Jesus!",
      zh: "\u8C22\u8C22\u8036\u7A23\uFF01"
    },
    easterHint: {
      en: "Tip: Tap Jesus, the child, or the Olive Tree!",
      zh: "\u5C0F\u5F69\u86CB\uFF1A\u70B9\u4E00\u70B9\u753B\u9762\u91CC\u7684\u8036\u7A23\u3001\u5B69\u7AE5\u6216\u6A44\u6984\u6811\uFF01"
    },
    readTreeBtn: {
      en: "Read All Tree Prayers",
      zh: "\u6717\u8BFB\u611F\u6069\u6811\u4E0A\u7684\u7977\u544A"
    },
    sHarpHint: {
      en: "Pluck each harp string in time with the praise song!",
      zh: "\u8DDF\u7740\u8D5E\u7F8E\u65CB\u5F8B\u8F7B\u62E8\u53D1\u5149\u7684\u7434\u5F26\uFF01"
    },
    sHarpHudUnit: {
      en: "Praise Notes",
      zh: "\u4E32\u97F3\u7B26"
    },
    popPraise: {
      en: "+1 Praise Song!",
      zh: "+1 \u8D5E\u7F8E\u4E4B\u6B4C\uFF01"
    },
    popHarmony: {
      en: "+1 Joyful Harmony!",
      zh: "+1 \u548C\u8C10\u611F\u6069\uFF01"
    },
    explorerDesc: {
      en: "Relaxed (6-7): Gentle guidance, dove helper, 4 guided harp keys, no timer.",
      zh: "\u8F7B\u677E\u6A21\u5F0F (6-7\u5C81)\uFF1A\u767D\u9E3D\u5E2E\u624B\u63D0\u793A\u30014\u952E\u7AD6\u7434\u7B49\u5019\u5F15\u5BFC\u3001\u65E0\u5012\u8BA1\u65F6\u3002"
    },
    adventurerDesc: {
      en: "Challenge (8-9): Skill timers, 2-lane obstacles, 8-note harp, decoy tiles & quizzes.",
      zh: "\u6311\u6218\u6A21\u5F0F (8-9\u5C81)\uFF1A\u6280\u5DE7\u8BA1\u65F6\u3001\u53CC\u9053\u969C\u788D\u30018\u97F3\u7AD6\u7434\u3001\u5E72\u6270\u8BCD\u5757\u4E0E\u5723\u7ECF\u95EE\u7B54\u3002"
    },
    popDoveHelp: {
      en: "Dove Helped!",
      zh: "\u767D\u9E3D\u5E2E\u624B\u63A5\u4F4F\u5566\uFF01"
    },
    popWindGust: {
      en: "Wind Gust! Dodge!",
      zh: "\u6D77\u98CE\u5439\u6765\u843D\u53F6\uFF0C\u5FEB\u8EB2\u5F00\uFF01"
    },
    s3DecoyHint: {
      en: "Oops! That's an extra decoy word!",
      zh: "\u54CE\u5440\uFF0C\u8FD9\u662F\u591A\u51FA\u6765\u7684\u5E72\u6270\u8BCD\u5757\u54E6\uFF01"
    },
    harpMusicOn: {
      en: "Praise Beat: On",
      zh: "\u4F34\u594F\u97F3\u5F8B: \u5F00"
    },
    harpMusicOff: {
      en: "Praise Beat: Off",
      zh: "\u4F34\u594F\u97F3\u5F8B: \u5173"
    },
    musicModeLearn: { en: "Learn", zh: "\u5B66\u5F39" },
    musicModeFree: { en: "Free Play", zh: "\u81EA\u7531\u5F39" },
    musicModeListen: { en: "Listen", zh: "\u542C\u793A\u8303" },
    musicModeSing: { en: "Sing Along", zh: "\u4F34\u594F\u8DDF\u5531" },
    resetProgressBtn: {
      en: "Reset Saved Progress",
      zh: "\u6E05\u9664\u672C\u5730\u6536\u85CF\u8FDB\u5EA6"
    },
    resetConfirmBtn: {
      en: "Confirm Reset",
      zh: "\u786E\u8BA4\u6E05\u9664"
    },
    resetCancelBtn: {
      en: "Keep Progress",
      zh: "\u4FDD\u7559\u8FDB\u5EA6"
    },
    bibleTitle: {
      en: "My Thankful Bible",
      zh: "\u6211\u7684\u611F\u6069\u5723\u7ECF"
    },
    bibleTabStories: {
      en: "Stories",
      zh: "\u6545\u4E8B"
    },
    bibleTabVerses: {
      en: "Verses",
      zh: "\u7ECF\u6587"
    },
    bibleTabSongs: {
      en: "Songs",
      zh: "\u8D5E\u7F8E\u8BD7"
    },
    bibleTabKindness: {
      en: "Kindness",
      zh: "\u884C\u5584\u6E05\u5355"
    },
    bibleLockedBadge: {
      en: "Locked",
      zh: "\u5F85\u89E3\u9501"
    },
    bibleLockedHint: {
      en: "Complete story chapters to unlock your keepsake collection!",
      zh: "\u5B8C\u6210\u6545\u4E8B\u65C5\u7A0B\u5373\u53EF\u89E3\u9501\u6536\u85CF\uFF01"
    },
    bibleBestLabel: {
      en: "Best",
      zh: "\u6700\u4F73"
    },
    biblePlayInMusicRoom: {
      en: "Play in Music Room",
      zh: "\u5728\u97F3\u4E50\u5BA4\u5F39\u594F"
    },
    biblePrivacyNote: {
      en: "Saved locally: unlocked stories, verses, songs & settings only (never names or personal prayers).",
      zh: "\u4EC5\u5728\u672C\u5730\u4FDD\u5B58\u6545\u4E8B\u3001\u7ECF\u6587\u3001\u8BD7\u6B4C\u4E0E\u8BBE\u7F6E\uFF08\u7EDD\u4E0D\u4FDD\u5B58\u59D3\u540D\u6216\u79C1\u4EBA\u7977\u544A\uFF09\u3002"
    },
    bibleResetPrompt: {
      en: "Clear your saved stories, verses, songs, and preferences on this device?",
      zh: "\u786E\u5B9A\u8981\u6E05\u9664\u672C\u8BBE\u5907\u4E0A\u5DF2\u4FDD\u5B58\u7684\u6536\u96C6\u4E0E\u504F\u597D\u8BBE\u7F6E\u5417\uFF1F"
    }
  };
  var JESUS_EASTER_LINES = [
    {
      en: "Jesus loves you and watches over you every day!",
      zh: "\u8036\u7A23\u597D\u7231\u4F60\uFF0C\u5929\u5929\u770B\u987E\u4F60\uFF01"
    },
    {
      en: "Praise our Father with a joyful, thankful heart!",
      zh: "\u7528\u559C\u4E50\u611F\u6069\u7684\u5FC3\uFF0C\u8D5E\u7F8E\u5929\u7236\u5427\uFF01"
    },
    {
      en: "Give thanks in all things! Jesus is always with you!",
      zh: "\u51E1\u4E8B\u8C22\u6069\uFF0C\u8036\u7A23\u4E00\u76F4\u4E0E\u4F60\u540C\u5728\uFF01"
    },
    {
      en: "Jesus sees every loving gift you share!",
      zh: "\u4F60\u5206\u4EAB\u7684\u6BCF\u4E00\u4EFD\u7231\uFF0C\u8036\u7A23\u90FD\u770B\u89C1\u5566\uFF01"
    }
  ];
  var TREE_EASTER_LINES = [
    {
      en: "Rustling leaves! Count Jesus' wonderful blessings!",
      zh: "\u6A44\u6984\u53F6\u6447\u5440\u6447\uFF0C\u6570\u7B97\u8036\u7A23\u6EE1\u6EE1\u7684\u6069\u5178\uFF01"
    },
    {
      en: "Look! Our Gratitude Olive Tree is shining bright!",
      zh: "\u54C7\uFF01\u611F\u6069\u6811\u53C8\u95EA\u95EA\u53D1\u5149\u5566\uFF01"
    },
    {
      en: "Thank You God for blue skies, Galilee water, and olive trees!",
      zh: "\u8C22\u8C22\u795E\u521B\u9020\u84DD\u5929\u3001\u6E56\u6C34\u548C\u6A44\u6984\u6811\uFF01"
    }
  ];
  var FRIEND_EASTER_LINES = [
    {
      en: "Yay! Let's run and say thank you to Jesus together!",
      zh: "\u8036\uFF01\u4E00\u8D77\u53BB\u5411\u8036\u7A23\u8BF4\u8C22\u8C22\uFF01"
    },
    {
      en: "Hallelujah! What a joyful Thanksgiving Day!",
      zh: "\u54C8\u5229\u8DEF\u4E9A\uFF01\u4ECA\u5929\u771F\u662F\u611F\u6069\u7684\u4E00\u5929\uFF01"
    }
  ];
  function getEasterLine(source, index) {
    if (source === "jesus") {
      return JESUS_EASTER_LINES[index % JESUS_EASTER_LINES.length];
    }
    if (source === "tree") {
      return TREE_EASTER_LINES[index % TREE_EASTER_LINES.length];
    }
    if (source === "friend") {
      return FRIEND_EASTER_LINES[index % FRIEND_EASTER_LINES.length];
    }
    return null;
  }
  var STAGE_TEXT = {
    loaves_and_fish: {
      title: {
        en: "God's Provision: Loaves & Fish",
        zh: "\u4E94\u997C\u4E8C\u9C7C\uFF1A\u795E\u7684\u4F9B\u5E94"
      },
      shortTitle: {
        en: "Loaves & Fish",
        zh: "\u4E94\u997C\u4E8C\u9C7C"
      },
      story: {
        en: "By the Sea of Galilee, a boy brings five barley loaves and two little fish. Gather the food, offer the basket to Jesus, share with families, and count twelve baskets!",
        zh: "\u5728\u52A0\u5229\u5229\u6E56\u8FB9\uFF0C\u4E00\u4E2A\u5B69\u7AE5\u5E26\u6765\u4E94\u4E2A\u5927\u9EA6\u997C\u548C\u4E24\u6761\u5C0F\u9C7C\u3002\u627E\u51FA\u98DF\u7269\u9012\u7ED9\u8036\u7A23\uFF0C\u5206\u7ED9\u5927\u5BB6\uFF0C\u518D\u6570\u4E00\u6570\u5341\u4E8C\u4E2A\u7BEE\u5B50\uFF01"
      }
    },
    run_back_to_jesus: {
      title: {
        en: "Returning to Thank Jesus",
        zh: "\u8F6C\u8EAB\u56DE\u5230\u8036\u7A23\u9762\u524D"
      },
      shortTitle: {
        en: "Return & Thank",
        zh: "\u56DE\u5934\u611F\u6069"
      },
      story: {
        en: "Ten people called out and were healed along the road. One traveler turned back, praising God, and knelt at Jesus' feet to thank Him!",
        zh: "\u5341\u4E2A\u4EBA\u5411\u8036\u7A23\u547C\u6C42\u5E76\u5728\u8DEF\u4E0A\u5F97\u4E86\u533B\u6CBB\u3002\u5176\u4E2D\u4E00\u4EBA\u8F6C\u8EAB\u56DE\u6765\u8D5E\u7F8E\u795E\uFF0C\u4FEF\u4F0F\u5728\u8036\u7A23\u811A\u524D\u611F\u8C22\u4ED6\uFF01"
      }
    },
    david_harp: {
      title: {
        en: "David's Thankful Harp",
        zh: "\u5927\u536B\u7684\u611F\u6069\u7AD6\u7434"
      },
      shortTitle: {
        en: "Thankful Harp",
        zh: "\u611F\u6069\u7AD6\u7434"
      },
      story: {
        en: "David praised God with his harp under the sunset sky. Today we can enter God's gates with thanksgiving and play a hymn of praise to Jesus!",
        zh: "\u5927\u536B\u5728\u65E5\u843D\u65F6\u5F39\u594F\u7AD6\u7434\u8D5E\u7F8E\u795E\u3002\u4ECA\u5929\u6211\u4EEC\u4E5F\u5E26\u7740\u611F\u8C22\u8FDB\u5165\u795E\u7684\u95E8\uFF0C\u5411\u8036\u7A23\u594F\u54CD\u8D5E\u7F8E\u8BD7\u6B4C\uFF01"
      }
    },
    verse_builder: {
      title: {
        en: "Treasure God's Word",
        zh: "\u73CD\u85CF\u795E\u7684\u8BDD\u8BED"
      },
      shortTitle: {
        en: "God's Word",
        zh: "\u73CD\u85CF\u5723\u8A00"
      },
      story: {
        en: "Listen to God's promises, picture each phrase, piece together the Scripture, and think about how to give thanks in everyday life!",
        zh: "\u8046\u542C\u795E\u7684\u5E94\u8BB8\uFF0C\u770B\u56FE\u7406\u89E3\u7ECF\u6587\uFF0C\u62FC\u51FA\u611F\u6069\u91D1\u53E5\uFF0C\u5E76\u60F3\u60F3\u65E5\u5E38\u751F\u6D3B\u4E2D\u600E\u6837\u8C22\u6069\uFF01"
      }
    }
  };
  var DAILY_LIFE_SCENARIOS = [
    {
      title: { en: "Shared Toy", zh: "\u5206\u4EAB\u73A9\u5177" },
      prompt: {
        en: "A friend shares a favorite toy with you. How can you say thank you and share back?",
        zh: "\u597D\u670B\u53CB\u628A\u5FC3\u7231\u7684\u73A9\u5177\u5206\u7ED9\u4F60\u73A9\u3002\u4F60\u53EF\u4EE5\u600E\u6837\u9053\u8C22\u5E76\u4E0E\u4ED6\u5206\u4EAB\u5462\uFF1F"
      }
    },
    {
      title: { en: "Family Dinner", zh: "\u5BB6\u5EAD\u665A\u9910" },
      prompt: {
        en: "Before eating warm food at home, we can thank God and the people who cooked it.",
        zh: "\u5728\u5BB6\u5403\u70ED\u4E4E\u4E4E\u7684\u996D\u83DC\u524D\uFF0C\u6211\u4EEC\u53EF\u4EE5\u611F\u8C22\u795E\uFF0C\u4E5F\u8C22\u8C22\u505A\u996D\u7684\u5BB6\u4EBA\u3002"
      }
    },
    {
      title: { en: "Classroom Help", zh: "\u8BFE\u5802\u5E2E\u52A9" },
      prompt: {
        en: "Someone helps pick up your dropped pencils at school. Who can you thank or help today?",
        zh: "\u5728\u5B66\u6821\u6709\u4EBA\u5E2E\u4F60\u6361\u8D77\u6389\u5730\u4E0A\u7684\u94C5\u7B14\u3002\u4ECA\u5929\u4F60\u60F3\u611F\u8C22\u6216\u5E2E\u52A9\u8C01\uFF1F"
      }
    },
    {
      title: { en: "A Difficult Day", zh: "\u96BE\u8FC7\u7684\u4E00\u5929" },
      prompt: {
        en: "It is okay to feel sad on a hard day. What would you like to tell Jesus, or ask Him for?",
        zh: "\u9047\u5230\u96BE\u8FC7\u7684\u4E8B\u53EF\u4EE5\u4F24\u5FC3\u3002\u4F60\u60F3\u5411\u8036\u7A23\u503E\u8BC9\u4EC0\u4E48\uFF0C\u6216\u8BF7\u4ED6\u5E2E\u52A9\u4EC0\u4E48\uFF1F"
      },
      isHardDay: true
    }
  ];
  var STICKER_PRESETS = [
    {
      id: "jesus_love",
      label: { en: "Jesus' Love", zh: "\u8036\u7A23\u7684\u7231" },
      caption: {
        en: "Thank You Jesus for loving me!",
        zh: "\u8C22\u8C22\u8036\u7A23\u8FD9\u4E48\u7231\u6211\uFF01"
      },
      accent: "#BD674A"
    },
    {
      id: "bible",
      label: { en: "Bible", zh: "\u5723\u7ECF\u8BDD\u8BED" },
      caption: {
        en: "Thank You God for the Bible!",
        zh: "\u8C22\u8C22\u795E\u8D50\u7ED9\u6211\u4EEC\u5723\u7ECF\uFF01"
      },
      accent: "#8E5A3C"
    },
    {
      id: "family",
      label: { en: "Family", zh: "\u6211\u7684\u5BB6\u4EBA" },
      caption: {
        en: "Thank You Jesus for my family!",
        zh: "\u8C22\u8C22\u8036\u7A23\u8D50\u7ED9\u6211\u6E29\u6696\u7684\u5BB6\u4EBA\uFF01"
      },
      accent: "#C64B3B"
    },
    {
      id: "church",
      label: { en: "Church", zh: "\u6559\u4F1A\u670B\u53CB" },
      caption: {
        en: "Thank You for our church friends!",
        zh: "\u8C22\u8C22\u4E3B\u65E5\u5B66\u8001\u5E08\u548C\u6559\u4F1A\u597D\u670B\u53CB\uFF01"
      },
      accent: "#5A95B8"
    },
    {
      id: "food",
      label: { en: "Food", zh: "\u6BCF\u65E5\u996E\u98DF" },
      caption: {
        en: "Thank You Jesus for our daily food!",
        zh: "\u8C22\u8C22\u8036\u7A23\u8D50\u7ED9\u6211\u4EEC\u7F8E\u5473\u7684\u98DF\u7269\uFF01"
      },
      accent: "#E5A93B"
    },
    {
      id: "healing",
      label: { en: "Care", zh: "\u770B\u987E\u533B\u6CBB" },
      caption: {
        en: "Thank You Jesus for helping and healing us!",
        zh: "\u8C22\u8C22\u8036\u7A23\u770B\u987E\u5E76\u533B\u6CBB\u6211\u4EEC\uFF01"
      },
      accent: "#78965B"
    },
    {
      id: "creation",
      label: { en: "World", zh: "\u5947\u5999\u4E16\u754C" },
      caption: {
        en: "Thank You God for Your wonderful world!",
        zh: "\u8C22\u8C22\u795E\u521B\u9020\u7F8E\u4E3D\u7684\u79CB\u53F6\u4E0E\u4E16\u754C\uFF01"
      },
      accent: "#5D8A5A"
    },
    {
      id: "joy",
      label: { en: "Love Others", zh: "\u7231\u8EAB\u8FB9\u7684\u4EBA" },
      caption: {
        en: "Jesus, help me love and thank the people around me!",
        zh: "\u4E3B\u8036\u7A23\uFF0C\u5E2E\u52A9\u6211\u53BB\u7231\u5E76\u611F\u8C22\u8EAB\u8FB9\u7684\u4EBA\uFF01"
      },
      accent: "#D98A2B"
    }
  ];
  var CHURCH_PROMPTS = [
    {
      en: "Turn to a friend or parent and share one way Jesus helped or blessed you this week!",
      zh: "\u8F6C\u5411\u8EAB\u8FB9\u4E00\u4F4D\u670B\u53CB\u6216\u5BB6\u4EBA\uFF0C\u5206\u4EAB\u4E00\u4EF6\u8FD9\u5468\u8036\u7A23\u5E2E\u52A9\u4F60\u6216\u795D\u798F\u4F60\u7684\u4E8B\uFF01"
    },
    {
      en: "If you were by the Sea of Galilee today, what gift would you love to share with Jesus?",
      zh: "\u5982\u679C\u4ECA\u5929\u4F60\u5728\u52A0\u5229\u5229\u6E56\u8FB9\uFF0C\u4F60\u6700\u60F3\u628A\u4EC0\u4E48\u793C\u7269\u732E\u7ED9\u8036\u7A23\uFF1F"
    },
    {
      en: "Say 1 Thessalonians 5:18 together out loud: Give thanks in all circumstances!",
      zh: "\u5927\u58F0\u4E00\u8D77\u80CC\u4E00\u904D\uFF1A\u51E1\u4E8B\u8C22\u6069\uFF1B\u56E0\u4E3A\u8FD9\u662F\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC\u5411\u4F60\u4EEC\u6240\u5B9A\u7684\u65E8\u610F\uFF01"
    },
    {
      en: "Just like the thankful man in Luke 17, who is one person you can thank today?",
      zh: "\u60F3\u60F3\u8DEF\u52A0\u798F\u97F317\u7AE0\u90A3\u4F4D\u56DE\u5934\u8C22\u8C22\u8036\u7A23\u7684\u65C5\u4EBA\uFF0C\u4ECA\u5929\u4F60\u60F3\u5411\u8C01\u8BF4\u4E00\u58F0\u8C22\u8C22\uFF1F"
    },
    {
      en: "Who will you thank today? Share a quiet prayer or a kind note with someone at home.",
      zh: "\u4ECA\u5929\u4F60\u60F3\u611F\u8C22\u8C01\uFF1F\u53EF\u4EE5\u4E3A\u5BB6\u4EBA\u505A\u4E00\u4E2A\u5C0F\u7977\u544A\u6216\u9001\u4E00\u4EFD\u6E29\u6696\u7684\u8C22\u610F\u3002"
    }
  ];
  var KINDNESS_IDEAS = [
    {
      en: "Draw a small thank-you picture for someone who cooked your meal.",
      zh: "\u4E3A\u7ED9\u4F60\u505A\u996D\u7684\u4EBA\u753B\u4E00\u5F20\u5C0F\u5C0F\u7684\u611F\u8C22\u5361\u3002"
    },
    {
      en: "Share a snack, book, or turn at play with a brother, sister, or friend.",
      zh: "\u548C\u5144\u5F1F\u59D0\u59B9\u6216\u670B\u53CB\u5206\u4EAB\u4E00\u4EFD\u70B9\u5FC3\u3001\u4E00\u672C\u4E66\u6216\u4E00\u6B21\u6E38\u620F\u673A\u4F1A\u3002"
    },
    {
      en: "Say thank you out loud to a parent, teacher, or church helper today.",
      zh: "\u4ECA\u5929\u5927\u58F0\u5411\u7238\u7238\u5988\u5988\u3001\u8001\u5E08\u6216\u6559\u4F1A\u540C\u5DE5\u8BF4\u4E00\u58F0\u8C22\u8C22\u3002"
    },
    {
      en: "Help tidy up toys or chairs without waiting to be asked.",
      zh: "\u4E3B\u52A8\u5E2E\u5FD9\u6536\u62FE\u73A9\u5177\u6216\u6446\u6574\u9F50\u6905\u5B50\u3002"
    }
  ];
  function formatLocalized(text, langMode, separator = " / ") {
    if (langMode === "en") {
      return text.en;
    }
    if (langMode === "zh") {
      return text.zh;
    }
    return text.en + separator + text.zh;
  }
  function formatPrimary(text, langMode) {
    return langMode === "zh" ? text.zh : text.en;
  }
  function formatSecondary(text, langMode) {
    return langMode === "dual" ? text.zh : null;
  }

  // thankful_jesus/ts/gratitude.ts
  function getStickerPreset(id) {
    for (let i = 0; i < STICKER_PRESETS.length; i++) {
      if (STICKER_PRESETS[i].id === id) {
        return STICKER_PRESETS[i];
      }
    }
    return STICKER_PRESETS[0];
  }
  function sanitizeNote(raw, fallback) {
    const collapsed = raw.replace(/\s+/g, " ").trim();
    if (!collapsed) {
      return fallback;
    }
    const chars = Array.from(collapsed);
    if (chars.length <= MAX_CUSTOM_NOTE_LEN) {
      return collapsed;
    }
    return chars.slice(0, MAX_CUSTOM_NOTE_LEN).join("").trim();
  }
  function createPrayerLeaf(existingCount, stickerId, leafColor, customMessage, authorLabel, langMode) {
    if (existingCount >= MAX_PRAYERS) {
      return null;
    }
    const preset = getStickerPreset(stickerId);
    const defaultMsg = formatLocalized(preset.caption, langMode, " / ");
    const message = sanitizeNote(customMessage, defaultMsg);
    const defaultAuthor = formatPrimary(UI_TEXT.friendPrefix, langMode) + " " + String(existingCount + 1);
    const cleanAuthor = sanitizeNote(authorLabel, defaultAuthor);
    return {
      id: "prayer_" + String(existingCount + 1),
      authorLabel: cleanAuthor,
      stickerId,
      message,
      leafColor,
      treeSlot: existingCount % TREE_LEAF_SLOTS.length
    };
  }
  function getChurchPrompt(index) {
    if (CHURCH_PROMPTS.length === 0) {
      return { en: "Say thank you to Jesus today!", zh: "\u4ECA\u5929\u5411\u8036\u7A23\u8BF4\u4E00\u58F0\u8C22\u8C22\uFF01" };
    }
    const safe = (index % CHURCH_PROMPTS.length + CHURCH_PROMPTS.length) % CHURCH_PROMPTS.length;
    return CHURCH_PROMPTS[safe];
  }

  // thankful_jesus/ts/songs.ts
  function midiTo4Key(midi) {
    const pc = midi % 12;
    if (pc === 0) return 0;
    if (pc === 2) return 1;
    if (pc === 4 || pc === 5) return 2;
    return 3;
  }
  function midiTo8Key(midi) {
    const map = {
      60: 0,
      62: 1,
      64: 2,
      65: 3,
      67: 4,
      69: 5,
      71: 6,
      72: 7
    };
    return map[midi] ?? 4;
  }
  function makeNotes(raw) {
    return raw.map(([onsetBeat, durationBeats, midi, golden, lyricEn]) => ({
      onsetBeat,
      durationBeats,
      midi,
      string4: midiTo4Key(midi),
      string8: midiTo8Key(midi),
      golden: Boolean(golden),
      lyricEn
    }));
  }
  var HYMN_SCORES = [
    {
      id: "jesus_loves_me",
      title: {
        en: "Jesus Loves Me",
        zh: "\u8036\u7A23\u7231\u6211"
      },
      composerAttribution: "William B. Bradbury (1862) / Anna B. Warner (1860) - Public Domain",
      rightsStatus: "public_domain",
      meter: "4/4",
      tempoBpm: 84,
      backingTrackId: "hymn_jesus_loves_me_backing",
      difficulty: "introductory",
      lyricsPublicDomain: {
        en: "Jesus loves me! This I know, for the Bible tells me so. Little ones to Him belong; they are weak, but He is strong.",
        zh: "\u4E3B\u8036\u7A23\u7231\u6211\uFF0C\u56E0\u6709\u5723\u7ECF\u544A\u8BC9\u6211\uFF1B\u5C0F\u5B69\u5B50\u90FD\u5C5E\u4E8E\u4ED6\uFF0C\u6211\u867D\u8F6F\u5F31\u4ED6\u521A\u5F3A\u3002"
      },
      notes: makeNotes([
        [0, 1, 67, false, "Je-"],
        [1, 1, 64, false, "sus"],
        [2, 1, 64, false, "loves"],
        [3, 1, 62, false, "me!"],
        [4, 1, 64, false, "This"],
        [5, 1, 67, false, "I"],
        [6, 2, 67, true, "know,"],
        [8, 1, 69, false, "for"],
        [9, 1, 69, false, "the"],
        [10, 1, 72, false, "Bi-"],
        [11, 1, 69, false, "ble"],
        [12, 1, 69, false, "tells"],
        [13, 1, 67, false, "me"],
        [14, 2, 67, true, "so."]
      ])
    },
    {
      id: "amazing_grace",
      title: {
        en: "Amazing Grace",
        zh: "\u5947\u5F02\u6069\u5178"
      },
      composerAttribution: "New Britain (1829) / John Newton (1779) - Public Domain",
      rightsStatus: "public_domain",
      meter: "3/4",
      tempoBpm: 78,
      backingTrackId: "hymn_amazing_grace_backing",
      difficulty: "intermediate",
      lyricsPublicDomain: {
        en: "Amazing grace! How sweet the sound that saved a wretch like me! I once was lost, but now am found; was blind, but now I see.",
        zh: "\u5947\u5F02\u6069\u5178\uFF0C\u4F55\u7B49\u7518\u751C\uFF0C\u62EF\u6551\u50CF\u6211\u8FD9\u6837\u7684\u4EBA\uFF1B\u4ECE\u524D\u8FF7\u5931\u4ECA\u88AB\u5BFB\u56DE\uFF0C\u778E\u773C\u5982\u4ECA\u5F97\u770B\u89C1\u3002"
      },
      notes: makeNotes([
        [0, 1, 60, false, "A-"],
        [1, 2, 64, false, "ma-"],
        [3, 1, 67, false, "zing"],
        [4, 2, 64, true, "grace!"],
        [6, 2, 67, false, "How"],
        [8, 1, 64, false, "sweet"],
        [9, 2, 62, false, "the"],
        [11, 1, 60, false, "sound"],
        [12, 2, 60, false, "that"],
        [14, 2, 64, true, "saved!"]
      ])
    },
    {
      id: "doxology",
      title: {
        en: "Praise God from Whom All Blessings Flow",
        zh: "\u4E09\u4E00\u9882\uFF08\u8D5E\u7F8E\u771F\u795E\u4E07\u798F\u4E4B\u6E90\uFF09"
      },
      composerAttribution: "Old Hundredth (1551) / Thomas Ken (1674) - Public Domain",
      rightsStatus: "public_domain",
      meter: "4/4",
      tempoBpm: 82,
      backingTrackId: "hymn_doxology_backing",
      difficulty: "intermediate",
      lyricsPublicDomain: {
        en: "Praise God, from whom all blessings flow; Praise Him, all creatures here below.",
        zh: "\u8D5E\u7F8E\u771F\u795E\u4E07\u798F\u4E4B\u6E90\uFF0C\u4E16\u4E0A\u4E07\u6C11\u90FD\u5F53\u9882\u626C\u3002"
      },
      notes: makeNotes([
        [0, 2, 60, false, "Praise"],
        [2, 1, 60, false, "God"],
        [3, 1, 59, false, "from"],
        [4, 1, 57, false, "whom"],
        [5, 1, 55, false, "all"],
        [6, 1, 60, false, "bless-"],
        [7, 1, 62, false, "ings"],
        [8, 3, 64, true, "flow;"],
        [11, 1, 64, false, "Praise"],
        [12, 1, 64, false, "Him"],
        [13, 1, 62, false, "above"],
        [14, 2, 60, true, "now."]
      ])
    },
    {
      id: "what_a_friend",
      title: {
        en: "What a Friend We Have in Jesus",
        zh: "\u8036\u7A23\u6069\u53CB"
      },
      composerAttribution: "Charles C. Converse (1868) / Joseph M. Scriven (1855) - Public Domain",
      rightsStatus: "public_domain",
      meter: "4/4",
      tempoBpm: 80,
      backingTrackId: "hymn_what_a_friend_backing",
      difficulty: "advanced",
      lyricsPublicDomain: {
        en: "What a friend we have in Jesus, all our sins and griefs to bear! What a privilege to carry everything to God in prayer!",
        zh: "\u4F55\u7B49\u6069\u53CB\u6211\u4E3B\u8036\u7A23\uFF0C\u8D1F\u62C5\u6211\u7F6A\u66FF\u6211\u5FE7\uFF1B\u4F55\u7B49\u6743\u5229\u80FD\u5C06\u4E07\u4E8B\uFF0C\u5E26\u5230\u4E3B\u6069\u5EA7\u524D\u6C42\u3002"
      },
      notes: makeNotes([
        [0, 1.5, 67, false, "What"],
        [1.5, 0.5, 67, false, "a"],
        [2, 1, 69, false, "friend"],
        [3, 1, 67, false, "we"],
        [4, 1.5, 64, false, "have"],
        [5.5, 0.5, 60, false, "in"],
        [6, 2, 60, true, "Je-sus,"],
        [8, 1.5, 60, false, "all"],
        [9.5, 0.5, 65, false, "our"],
        [10, 1, 69, false, "sins"],
        [11, 1, 67, false, "and"],
        [12, 1.5, 64, false, "griefs"],
        [13.5, 0.5, 62, false, "to"],
        [14, 2, 60, true, "bear!"]
      ])
    }
  ];
  function getHymnScore(songId) {
    for (let i = 0; i < HYMN_SCORES.length; i++) {
      if (HYMN_SCORES[i].id === songId) {
        return HYMN_SCORES[i];
      }
    }
    return HYMN_SCORES[0];
  }

  // thankful_jesus/ts/verses.ts
  var VERSE_ORDER = [
    "john_6_11",
    "luke_17_15_16",
    "psalm_100_4",
    "psalm_107_1",
    "thess_5_18"
  ];
  var VERSES = {
    john_6_11: {
      id: "john_6_11",
      reference: {
        en: "John 6:11 (NIV)",
        zh: "\u7EA6\u7FF0\u798F\u97F3 6:11"
      },
      text: {
        en: "Jesus then took the loaves, gave thanks, and distributed to those who were seated as much as they wanted. He did the same with the fish.",
        zh: "\u8036\u7A23\u62FF\u8D77\u997C\u6765\uFF0C\u795D\u8C22\u4E86\uFF0C\u5C31\u5206\u7ED9\u90A3\u5750\u7740\u7684\u4EBA\uFF1B\u5206\u9C7C\u4E5F\u662F\u8FD9\u6837\uFF0C\u90FD\u968F\u7740\u4ED6\u4EEC\u6240\u8981\u7684\u3002"
      },
      explorerTiles: [
        { id: "j1", icon: "bread", text: { en: "Jesus then took the loaves,", zh: "\u8036\u7A23\u62FF\u8D77\u997C\u6765\uFF0C" } },
        { id: "j2", icon: "hands", text: { en: "gave thanks,", zh: "\u795D\u8C22\u4E86\uFF0C" } },
        {
          id: "j3",
          icon: "heart",
          text: {
            en: "and distributed to those who were seated as much as they wanted.",
            zh: "\u5C31\u5206\u7ED9\u90A3\u5750\u7740\u7684\u4EBA\uFF1B"
          }
        },
        {
          id: "j4",
          icon: "fish",
          text: {
            en: "He did the same with the fish.",
            zh: "\u5206\u9C7C\u4E5F\u662F\u8FD9\u6837\uFF0C\u90FD\u968F\u7740\u4ED6\u4EEC\u6240\u8981\u7684\u3002"
          }
        }
      ],
      adventurerTiles: [
        { id: "j1", icon: "bread", text: { en: "Jesus then took the loaves,", zh: "\u8036\u7A23\u62FF\u8D77\u997C\u6765\uFF0C" } },
        { id: "j2", icon: "hands", text: { en: "gave thanks,", zh: "\u795D\u8C22\u4E86\uFF0C" } },
        {
          id: "j3",
          icon: "heart",
          text: {
            en: "and distributed to those who were seated as much as they wanted.",
            zh: "\u5C31\u5206\u7ED9\u90A3\u5750\u7740\u7684\u4EBA\uFF1B"
          }
        },
        {
          id: "j4",
          icon: "fish",
          text: {
            en: "He did the same with the fish.",
            zh: "\u5206\u9C7C\u4E5F\u662F\u8FD9\u6837\uFF0C\u90FD\u968F\u7740\u4ED6\u4EEC\u6240\u8981\u7684\u3002"
          }
        }
      ]
    },
    luke_17_15_16: {
      id: "luke_17_15_16",
      reference: {
        en: "Luke 17:15-16 (NIV)",
        zh: "\u8DEF\u52A0\u798F\u97F3 17:15-16"
      },
      text: {
        en: "One of them, when he saw he was healed, came back, praising God in a loud voice. He threw himself at Jesus' feet and thanked him\u2014and he was a Samaritan.",
        zh: "\u5185\u4E2D\u6709\u4E00\u4E2A\u89C1\u81EA\u5DF1\u5DF2\u7ECF\u597D\u4E86\uFF0C\u5C31\u56DE\u6765\u5927\u58F0\u5F52\u8363\u8000\u4E0E\u795E\uFF0C\u53C8\u4FEF\u4F0F\u5728\u8036\u7A23\u811A\u524D\u611F\u8C22\u4ED6\uFF1B\u8FD9\u4EBA\u662F\u6492\u739B\u5229\u4E9A\u4EBA\u3002"
      },
      explorerTiles: [
        {
          id: "l1",
          icon: "star",
          text: {
            en: "One of them, when he saw he was healed,",
            zh: "\u5185\u4E2D\u6709\u4E00\u4E2A\u89C1\u81EA\u5DF1\u5DF2\u7ECF\u597D\u4E86\uFF0C"
          }
        },
        {
          id: "l2",
          icon: "sun",
          text: {
            en: "came back, praising God in a loud voice.",
            zh: "\u5C31\u56DE\u6765\u5927\u58F0\u5F52\u8363\u8000\u4E0E\u795E\uFF0C"
          }
        },
        {
          id: "l3",
          icon: "cross",
          text: {
            en: "He threw himself at Jesus' feet",
            zh: "\u53C8\u4FEF\u4F0F\u5728\u8036\u7A23\u811A\u524D\u611F\u8C22\u4ED6\uFF1B"
          }
        },
        {
          id: "l4",
          icon: "hands",
          text: {
            en: "and thanked him\u2014and he was a Samaritan.",
            zh: "\u8FD9\u4EBA\u662F\u6492\u739B\u5229\u4E9A\u4EBA\u3002"
          }
        }
      ],
      adventurerTiles: [
        {
          id: "l1",
          icon: "star",
          text: {
            en: "One of them, when he saw he was healed,",
            zh: "\u5185\u4E2D\u6709\u4E00\u4E2A\u89C1\u81EA\u5DF1\u5DF2\u7ECF\u597D\u4E86\uFF0C"
          }
        },
        {
          id: "l2",
          icon: "sun",
          text: {
            en: "came back, praising God in a loud voice.",
            zh: "\u5C31\u56DE\u6765\u5927\u58F0\u5F52\u8363\u8000\u4E0E\u795E\uFF0C"
          }
        },
        {
          id: "l3",
          icon: "cross",
          text: {
            en: "He threw himself at Jesus' feet",
            zh: "\u53C8\u4FEF\u4F0F\u5728\u8036\u7A23\u811A\u524D\u611F\u8C22\u4ED6\uFF1B"
          }
        },
        {
          id: "l4",
          icon: "hands",
          text: {
            en: "and thanked him\u2014and he was a Samaritan.",
            zh: "\u8FD9\u4EBA\u662F\u6492\u739B\u5229\u4E9A\u4EBA\u3002"
          }
        }
      ]
    },
    psalm_100_4: {
      id: "psalm_100_4",
      reference: {
        en: "Psalm 100:4 (NIV)",
        zh: "\u8BD7\u7BC7 100:4"
      },
      text: {
        en: "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name.",
        zh: "\u5F53\u79F0\u8C22\u8FDB\u5165\u4ED6\u7684\u95E8\uFF1B\u5F53\u8D5E\u7F8E\u8FDB\u5165\u4ED6\u7684\u9662\u3002\u5F53\u611F\u8C22\u4ED6\uFF0C\u79F0\u9882\u4ED6\u7684\u540D\uFF01"
      },
      explorerTiles: [
        { id: "h1", icon: "hands", text: { en: "Enter his gates with thanksgiving", zh: "\u5F53\u79F0\u8C22\u8FDB\u5165\u4ED6\u7684\u95E8\uFF1B" } },
        { id: "h2", icon: "sun", text: { en: "and his courts with praise;", zh: "\u5F53\u8D5E\u7F8E\u8FDB\u5165\u4ED6\u7684\u9662\u3002" } },
        { id: "h3", icon: "heart", text: { en: "give thanks to him", zh: "\u5F53\u611F\u8C22\u4ED6\uFF0C" } },
        { id: "h4", icon: "star", text: { en: "and praise his name.", zh: "\u79F0\u9882\u4ED6\u7684\u540D\uFF01" } }
      ],
      adventurerTiles: [
        { id: "ha1", icon: "hands", text: { en: "Enter his gates", zh: "\u5F53\u79F0\u8C22" } },
        { id: "ha2", icon: "scroll", text: { en: "with thanksgiving", zh: "\u8FDB\u5165\u4ED6\u7684\u95E8\uFF1B" } },
        { id: "ha3", icon: "sun", text: { en: "and his courts", zh: "\u5F53\u8D5E\u7F8E" } },
        { id: "ha4", icon: "cross", text: { en: "with praise;", zh: "\u8FDB\u5165\u4ED6\u7684\u9662\u3002" } },
        { id: "ha5", icon: "heart", text: { en: "give thanks to him", zh: "\u5F53\u611F\u8C22\u4ED6\uFF0C" } },
        { id: "ha6", icon: "star", text: { en: "and praise his name.", zh: "\u79F0\u9882\u4ED6\u7684\u540D\uFF01" } }
      ],
      adventurerDecoy: {
        id: "ha_decoy",
        icon: "scroll",
        text: { en: "quietly hide away", zh: "\u6084\u6084\u8EB2\u8D77\u6765" }
      }
    },
    psalm_107_1: {
      id: "psalm_107_1",
      reference: {
        en: "Psalm 107:1 (NIV)",
        zh: "\u8BD7\u7BC7 107:1"
      },
      text: {
        en: "Give thanks to the LORD, for he is good; his love endures forever.",
        zh: "\u4F60\u4EEC\u8981\u79F0\u8C22\u8036\u548C\u534E\uFF0C\u56E0\u4ED6\u672C\u4E3A\u5584\uFF1B\u4ED6\u7684\u6148\u7231\u6C38\u8FDC\u957F\u5B58\uFF01"
      },
      explorerTiles: [
        { id: "p1", icon: "hands", text: { en: "Give thanks to the LORD,", zh: "\u4F60\u4EEC\u8981\u79F0\u8C22\u8036\u548C\u534E\uFF0C" } },
        { id: "p2", icon: "sun", text: { en: "for he is good;", zh: "\u56E0\u4ED6\u672C\u4E3A\u5584\uFF1B" } },
        { id: "p3", icon: "heart", text: { en: "his love", zh: "\u4ED6\u7684\u6148\u7231" } },
        { id: "p4", icon: "star", text: { en: "endures forever.", zh: "\u6C38\u8FDC\u957F\u5B58\uFF01" } }
      ],
      adventurerTiles: [
        { id: "pa1", icon: "hands", text: { en: "Give thanks", zh: "\u4F60\u4EEC\u8981" } },
        { id: "pa2", icon: "cross", text: { en: "to the LORD,", zh: "\u79F0\u8C22\u8036\u548C\u534E\uFF0C" } },
        { id: "pa3", icon: "sun", text: { en: "for he is good;", zh: "\u56E0\u4ED6\u672C\u4E3A\u5584\uFF1B" } },
        { id: "pa4", icon: "heart", text: { en: "his love", zh: "\u4ED6\u7684\u6148\u7231" } },
        { id: "pa5", icon: "scroll", text: { en: "endures", zh: "\u6C38\u8FDC" } },
        { id: "pa6", icon: "star", text: { en: "forever.", zh: "\u957F\u5B58\uFF01" } }
      ],
      adventurerDecoy: {
        id: "pa_decoy",
        icon: "sun",
        text: { en: "tall mountains", zh: "\u9AD8\u9AD8\u5C71\u4E18" }
      }
    },
    thess_5_18: {
      id: "thess_5_18",
      reference: {
        en: "1 Thessalonians 5:18 (NIV)",
        zh: "\u5E16\u6492\u7F57\u5C3C\u8FE6\u524D\u4E66 5:18"
      },
      text: {
        en: "Give thanks in all circumstances; for this is God's will for you in Christ Jesus.",
        zh: "\u51E1\u4E8B\u8C22\u6069\uFF1B\u56E0\u4E3A\u8FD9\u662F\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC\u5411\u4F60\u4EEC\u6240\u5B9A\u7684\u65E8\u610F\u3002"
      },
      explorerTiles: [
        { id: "t1", icon: "hands", text: { en: "Give thanks in all circumstances;", zh: "\u51E1\u4E8B\u8C22\u6069\uFF1B" } },
        { id: "t2", icon: "scroll", text: { en: "for this is", zh: "\u56E0\u4E3A\u8FD9\u662F" } },
        { id: "t3", icon: "heart", text: { en: "God's will for you", zh: "\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC" } },
        { id: "t4", icon: "cross", text: { en: "in Christ Jesus.", zh: "\u5411\u4F60\u4EEC\u6240\u5B9A\u7684\u65E8\u610F\u3002" } }
      ],
      adventurerTiles: [
        { id: "ta1", icon: "hands", text: { en: "Give thanks", zh: "\u51E1\u4E8B" } },
        { id: "ta2", icon: "sun", text: { en: "in all circumstances;", zh: "\u8C22\u6069\uFF1B" } },
        { id: "ta3", icon: "scroll", text: { en: "for this is", zh: "\u56E0\u4E3A\u8FD9\u662F" } },
        { id: "ta4", icon: "heart", text: { en: "God's will", zh: "\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC" } },
        { id: "ta5", icon: "star", text: { en: "for you", zh: "\u5411\u4F60\u4EEC\u6240\u5B9A\u7684" } },
        { id: "ta6", icon: "cross", text: { en: "in Christ Jesus.", zh: "\u65E8\u610F\u3002" } }
      ],
      adventurerDecoy: {
        id: "ta_decoy",
        icon: "scroll",
        text: { en: "maybe tomorrow", zh: "\u660E\u5929\u518D\u8BF4" }
      }
    }
  };
  var BUILDER_PSALM_POOL = ["psalm_107_1", "psalm_100_4"];
  var BUILDER_VERSE_QUEUE = ["psalm_107_1", "thess_5_18"];
  function getBuilderVerseQueue(playCount) {
    const safeIdx = (playCount % BUILDER_PSALM_POOL.length + BUILDER_PSALM_POOL.length) % BUILDER_PSALM_POOL.length;
    return [BUILDER_PSALM_POOL[safeIdx], "thess_5_18"];
  }
  var ADVENTURER_QUIZ_ORDER = ["q_loaves", "q_leper", "q_harp"];
  var QUIZ_QUESTIONS = {
    q_loaves: {
      id: "q_loaves",
      verseId: "john_6_11",
      question: {
        en: "In John 6, what did Jesus do first before sharing the loaves and fish?",
        zh: "\u5728\u4E94\u997C\u4E8C\u9C7C\u7684\u6545\u4E8B\u91CC\uFF0C\u8036\u7A23\u5206\u997C\u4E4B\u524D\u5148\u505A\u4E86\u4EC0\u4E48\uFF1F"
      },
      choices: [
        {
          en: "Took the loaves and gave thanks",
          zh: "\u5148\u62FF\u8D77\u997C\u6765\u795D\u8C22"
        },
        {
          en: "Asked everyone to go home and nap",
          zh: "\u8BF7\u5927\u5BB6\u5148\u56DE\u5BB6\u7761\u89C9"
        },
        {
          en: "Hid the basket inside a cave",
          zh: "\u628A\u98DF\u7269\u85CF\u8FDB\u5C71\u6D1E\u91CC"
        }
      ],
      correctIndex: 0,
      encouragement: {
        en: "Yes! Jesus gave thanks first before sharing, reminding us to thank God too!",
        zh: "\u662F\u7684\uFF01\u8036\u7A23\u5148\u795D\u8C22\u518D\u5206\u4EAB\uFF0C\u63D0\u9192\u6211\u4EEC\u5403\u996D\u524D\u4E5F\u8981\u611F\u8C22\u795E\uFF01"
      }
    },
    q_leper: {
      id: "q_leper",
      verseId: "luke_17_15_16",
      question: {
        en: "In Luke 17, what did the one thankful man do after Jesus healed him?",
        zh: "\u8DEF\u52A0\u798F\u97F317\u7AE0\u91CC\uFF0C\u90A3\u4F4D\u5FC3\u6000\u611F\u6069\u7684\u4EBA\u5F97\u533B\u6CBB\u540E\u505A\u4E86\u4EC0\u4E48\uFF1F"
      },
      choices: [
        {
          en: "Rushed to the market to buy toys",
          zh: "\u6025\u5FD9\u8DD1\u53BB\u96C6\u5E02\u4E70\u73A9\u5177"
        },
        {
          en: "Praised God loudly and came back to fall at Jesus' feet and thank Him",
          zh: "\u5927\u58F0\u5F52\u8363\u8000\u4E0E\u795E\uFF0C\u56DE\u6765\u4FEF\u4F0F\u5728\u8036\u7A23\u811A\u524D\u611F\u8C22\u4ED6"
        },
        {
          en: "Forgot who had helped him",
          zh: "\u5FD8\u8BB0\u662F\u8C01\u5E2E\u52A9\u4E86\u4ED6"
        }
      ],
      correctIndex: 1,
      encouragement: {
        en: "Wonderful! He turned right around and thanked Jesus with a joyful heart!",
        zh: "\u771F\u68D2\uFF01\u4ED6\u7ACB\u523B\u8F6C\u8EAB\u56DE\u6765\u4FEF\u4F0F\u5728\u8036\u7A23\u811A\u524D\u732E\u4E0A\u611F\u8C22\uFF01"
      }
    },
    q_harp: {
      id: "q_harp",
      verseId: "psalm_100_4",
      question: {
        en: "In Psalm 100:4, how should we enter God's gates and courts?",
        zh: "\u8BD7\u7BC7100\u7BC74\u8282\u63D0\u9192\u6211\u4EEC\uFF0C\u8FDB\u5165\u795E\u7684\u95E8\u548C\u9662\u65F6\u8981\u5E26\u7740\u4EC0\u4E48\u5FC3\uFF1F"
      },
      choices: [
        {
          en: "With thanksgiving and joyful praise to God",
          zh: "\u5E26\u7740\u79F0\u8C22\u548C\u8D5E\u7F8E\u7684\u5FC3\u611F\u8C22\u795E"
        },
        {
          en: "With a grumpy face and no words",
          zh: "\u6101\u7709\u82E6\u8138\u4E00\u53E5\u8BDD\u4E5F\u4E0D\u8BF4"
        },
        {
          en: "Pretending we never noticed His blessings",
          zh: "\u5047\u88C5\u4EC0\u4E48\u90FD\u6CA1\u770B\u89C1"
        }
      ],
      correctIndex: 0,
      encouragement: {
        en: "Yes! Just as Psalm 100:4 teaches, we enter God's presence with thanksgiving and praise in Jesus' name!",
        zh: "\u7B54\u5BF9\u5566\uFF01\u6B63\u5982\u8BD7\u7BC7100:4\u6240\u6559\u5BFC\u7684\uFF0C\u6211\u4EEC\u5949\u8036\u7A23\u7684\u540D\u5E26\u7740\u79F0\u8C22\u548C\u8D5E\u7F8E\u6765\u5230\u795E\u9762\u524D\uFF01"
      }
    }
  };
  function getVerseById(id) {
    return VERSES[id];
  }
  function getVerseTiles(verseId, ageMode) {
    const verse = VERSES[verseId];
    return ageMode === "adventurer" ? verse.adventurerTiles : verse.explorerTiles;
  }
  function getVerseDecoyTile(verseId, ageMode) {
    if (ageMode !== "adventurer") {
      return null;
    }
    return VERSES[verseId].adventurerDecoy || null;
  }

  // thankful_jesus/ts/minigames.ts
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function shuffleIds(ids, rng) {
    const arr = ids.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    if (arr.length > 1) {
      let same = true;
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== ids[i]) {
          same = false;
          break;
        }
      }
      if (same) {
        const tmp = arr[0];
        arr[0] = arr[arr.length - 1];
        arr[arr.length - 1] = tmp;
      }
    }
    return arr;
  }
  function buildShuffledVerseIds(verseId, ageMode, rng) {
    const tiles = getVerseTiles(verseId, ageMode);
    const ids = tiles.map((t) => t.id);
    const decoy = getVerseDecoyTile(verseId, ageMode);
    if (decoy) {
      ids.push(decoy.id);
    }
    return {
      shuffledTileIds: shuffleIds(ids, rng),
      decoyTileId: decoy ? decoy.id : null
    };
  }
  function createLoavesStageState(ageMode) {
    const spec = STAGE_SPECS.loaves_and_fish;
    const isExplorer = ageMode === "explorer";
    return {
      kind: "loaves_and_fish",
      subPhase: "story_intro",
      subPhaseTimer: 0,
      foodItems: STAGE1_FOOD_PRESETS.map((p) => ({
        id: p.id,
        kind: p.kind,
        variantIndex: p.variantIndex,
        x: isExplorer ? p.explorerX : p.adventurerX,
        y: isExplorer ? p.explorerY : p.adventurerY,
        collected: false,
        animProgress: 0
      })),
      loavesCollected: 0,
      fishCollected: 0,
      inactivityTimer: 0,
      offerProgress: 0,
      prayedWithJesus: false,
      choseQuietThanks: false,
      prayGlowTimer: 0,
      basketX: 0.5,
      basketFoodReady: 2,
      families: [
        { id: "family_a", variant: "a", x: 0.17, y: 0.9, servedCount: 0, smileTimer: 0 },
        { id: "family_b", variant: "b", x: 0.5, y: 0.91, servedCount: 0, smileTimer: 0 },
        { id: "family_c", variant: "c", x: 0.83, y: 0.9, servedCount: 0, smileTimer: 0 }
      ],
      selectedFamilyId: null,
      deliveriesCount: 0,
      sharedCount: 0,
      targetCount: isExplorer ? spec.explorerTarget : spec.adventurerTarget,
      blessingsCollected: 0,
      streak: 0,
      score: 0,
      timeLeftSec: isExplorer ? 999 : spec.adventurerTimeSec,
      totalTimeSec: spec.adventurerTimeSec,
      skillTimedOut: false,
      wobbleTimer: 0,
      doveRescueTimer: 0,
      doveRescueX: 0.5,
      spawnTimer: 0.25,
      nextItemId: 1,
      items: [],
      leftoverGroups: [
        { id: "leftover_1", x: 0.23, y: 0.74, basketsValue: 4, collected: false },
        { id: "leftover_2", x: 0.5, y: 0.77, basketsValue: 4, collected: false },
        { id: "leftover_3", x: 0.77, y: 0.74, basketsValue: 4, collected: false }
      ],
      leftoverBaskets: 0,
      reflectionSeen: false,
      lastPopKey: "",
      lastPopTimer: 0
    };
  }
  function createRunBackStageState(ageMode) {
    const spec = STAGE_SPECS.run_back_to_jesus;
    const isExplorer = ageMode === "explorer";
    return {
      kind: "run_back_to_jesus",
      subPhase: "road",
      lane: 1,
      sparklesCollected: 0,
      targetSparkles: isExplorer ? spec.explorerTarget : spec.adventurerTarget,
      roadProgress: 0,
      healedOnRoad: false,
      roadScoreFrozen: false,
      hasTurned: false,
      watchedOnly: false,
      footprintsStepped: 0,
      footprintsTotal: isExplorer ? 4 : 5,
      turnBackProgress: 0,
      streak: 0,
      wobbleTimer: 0,
      score: 0,
      timeLeftSec: isExplorer ? 999 : spec.adventurerTimeSec,
      totalTimeSec: spec.adventurerTimeSec,
      spawnTimer: 0.28,
      nextItemId: 1,
      items: [],
      lastPopKey: "",
      lastPopTimer: 0
    };
  }
  function createDavidHarpStageState(ageMode, playCount = 0) {
    const isExplorer = ageMode === "explorer";
    const songPool = ["jesus_loves_me", "doxology", "amazing_grace", "what_a_friend"];
    const songId = songPool[playCount % songPool.length];
    const score = getHymnScore(songId);
    const stringCount = isExplorer ? 4 : 8;
    const glow = [];
    for (let i = 0; i < stringCount; i++) {
      glow.push(0);
    }
    const notes = score.notes.map((n, idx) => ({
      id: idx + 1,
      stringIndex: isExplorer ? n.string4 : n.string8,
      onsetBeat: n.onsetBeat + 2.5,
      durationBeats: n.durationBeats,
      y: 0.12,
      golden: Boolean(n.golden),
      hit: false,
      missed: false
    }));
    return {
      kind: "david_harp",
      subPhase: "david_pasture",
      songId,
      songClockSec: 0,
      tempoBpm: score.tempoBpm,
      notesPlayed: 0,
      targetNotes: notes.length,
      streak: 0,
      score: 0,
      timeLeftSec: isExplorer ? 999 : 36,
      totalTimeSec: 36,
      spawnTimer: 0,
      doubleBeatPending: false,
      melodyStep: 0,
      missedCounter: 0,
      waitingForExplorerNote: false,
      doveRescueTimer: 0,
      doveRescueX: 0.5,
      nextNoteId: notes.length + 1,
      notes,
      stringGlow: glow,
      lastPopKey: "",
      lastPopTimer: 0
    };
  }
  function createStageState(stageId, ageMode, rng, playCount = 0) {
    const isExplorer = ageMode === "explorer";
    if (stageId === "loaves_and_fish") {
      return createLoavesStageState(ageMode);
    }
    if (stageId === "run_back_to_jesus") {
      return createRunBackStageState(ageMode);
    }
    if (stageId === "david_harp") {
      return createDavidHarpStageState(ageMode, playCount);
    }
    const queue = getBuilderVerseQueue(playCount);
    const firstVerse = queue[0];
    const initialTiles = buildShuffledVerseIds(firstVerse, ageMode, rng);
    return {
      kind: "verse_builder",
      subPhase: "listen_reveal",
      verseQueue: queue,
      verseCursor: 0,
      revealedCueCount: 1,
      placedTileIds: [],
      shuffledTileIds: initialTiles.shuffledTileIds,
      decoyTileId: initialTiles.decoyTileId,
      wrongShakeTileId: null,
      wrongShakeWasDecoy: false,
      wrongShakeTimer: 0,
      mistakes: 0,
      versesCompleted: 0,
      quizQueue: isExplorer ? [] : ADVENTURER_QUIZ_ORDER.slice(),
      quizCursor: 0,
      quizFeedback: "none",
      quizFeedbackTimer: 0,
      dailyScenarioIndex: playCount % 4,
      dailyReflectionChosen: false,
      score: 0
    };
  }
  function collectFoodItem(stage, itemId, sounds) {
    if (stage.subPhase !== "collect_food") {
      return false;
    }
    const target = stage.foodItems.find((f) => f.id === itemId);
    if (!target || target.collected) {
      return false;
    }
    target.collected = true;
    target.animProgress = 0.01;
    stage.inactivityTimer = 0;
    if (target.kind === "loaf") {
      stage.loavesCollected += 1;
    } else {
      stage.fishCollected += 1;
    }
    sounds.push("good_catch");
    if (stage.loavesCollected >= 5 && stage.fishCollected >= 2) {
      stage.subPhase = "offer_basket";
      stage.subPhaseTimer = 0;
    }
    return true;
  }
  function offerLoavesBasket(stage, sounds) {
    if (stage.subPhase !== "offer_basket") {
      return false;
    }
    if (stage.loavesCollected < 5 || stage.fishCollected < 2) {
      return false;
    }
    stage.offerProgress = 1;
    stage.subPhase = "give_thanks";
    stage.subPhaseTimer = 0;
    sounds.push("pray_blessing");
    return true;
  }
  function resolveLoavesThanks(stage, joinedPrayer, sounds) {
    if (stage.subPhase !== "give_thanks") {
      return false;
    }
    if (joinedPrayer) {
      stage.prayedWithJesus = true;
      stage.prayGlowTimer = 1.6;
      stage.lastPopKey = "popAmen";
      stage.lastPopTimer = 1.1;
      sounds.push("pray_blessing");
    } else {
      stage.choseQuietThanks = true;
      stage.prayGlowTimer = 1.1;
    }
    stage.subPhase = "share_food";
    stage.subPhaseTimer = 0;
    stage.items = [];
    return true;
  }
  function deliverFoodToFamily(stage, ageMode, familyId, sounds) {
    if (stage.subPhase !== "share_food") {
      return false;
    }
    const fam = stage.families.find((f) => f.id === familyId);
    if (!fam) {
      return false;
    }
    if (stage.basketFoodReady <= 0 && ageMode !== "explorer") {
      return false;
    }
    if (stage.basketFoodReady > 0) {
      stage.basketFoodReady -= 1;
    }
    fam.servedCount += 1;
    fam.smileTimer = 1.6;
    stage.selectedFamilyId = familyId;
    stage.deliveriesCount += 1;
    stage.sharedCount += 1;
    stage.streak += 1;
    const mult = ageMode === "adventurer" && stage.streak >= 6 ? 3 : ageMode === "adventurer" && stage.streak >= 3 ? 2 : 1;
    stage.score += 80 * mult;
    stage.lastPopKey = "popFamilyFed";
    stage.lastPopTimer = 0.75;
    sounds.push("blessing_token");
    if (stage.sharedCount >= stage.targetCount) {
      stage.subPhase = "gather_leftovers";
      stage.subPhaseTimer = 0;
      stage.items = [];
    }
    return true;
  }
  function collectLeftoverGroup(stage, groupId, sounds) {
    if (stage.subPhase !== "gather_leftovers") {
      return false;
    }
    const grp = stage.leftoverGroups.find((g) => g.id === groupId);
    if (!grp || grp.collected) {
      return false;
    }
    grp.collected = true;
    stage.leftoverBaskets = Math.min(12, stage.leftoverBaskets + grp.basketsValue);
    stage.lastPopKey = "popLeftover";
    stage.lastPopTimer = 0.75;
    sounds.push("good_catch");
    if (stage.leftoverBaskets >= 12) {
      stage.subPhase = "reveal_miracle";
      stage.subPhaseTimer = 0;
      sounds.push("pray_blessing");
    }
    return true;
  }
  function stepLoavesStage(stage, ageMode, dt, input, rng, sounds) {
    const isExplorer = ageMode === "explorer";
    stage.subPhaseTimer += dt;
    if (stage.lastPopTimer > 0) {
      stage.lastPopTimer = Math.max(0, stage.lastPopTimer - dt);
    }
    if (stage.prayGlowTimer > 0) {
      stage.prayGlowTimer = Math.max(0, stage.prayGlowTimer - dt);
    }
    if (stage.wobbleTimer > 0) {
      stage.wobbleTimer = Math.max(0, stage.wobbleTimer - dt);
    }
    if (stage.doveRescueTimer > 0) {
      stage.doveRescueTimer = Math.max(0, stage.doveRescueTimer - dt);
    }
    for (let i = 0; i < stage.foodItems.length; i++) {
      const f = stage.foodItems[i];
      if (f.collected && f.animProgress < 1) {
        f.animProgress = Math.min(1, f.animProgress + dt * 3.5);
      }
    }
    for (let i = 0; i < stage.families.length; i++) {
      if (stage.families[i].smileTimer > 0) {
        stage.families[i].smileTimer = Math.max(0, stage.families[i].smileTimer - dt);
      }
    }
    if (stage.subPhase === "story_intro") {
      if (input.primaryTap) {
        stage.subPhase = "collect_food";
        stage.subPhaseTimer = 0;
      }
      return false;
    }
    if (stage.subPhase === "collect_food") {
      stage.inactivityTimer += dt;
      if (input.primaryTap) {
        const nextUncollected = stage.foodItems.find((f) => !f.collected);
        if (nextUncollected) {
          collectFoodItem(stage, nextUncollected.id, sounds);
        }
      }
      if (isExplorer && stage.inactivityTimer > 4.5) {
        const nextUncollected = stage.foodItems.find((f) => !f.collected);
        if (nextUncollected) {
          stage.doveRescueTimer = 0.8;
          stage.doveRescueX = nextUncollected.x;
        }
      }
      return false;
    }
    if (stage.subPhase === "offer_basket") {
      if (input.primaryTap) {
        offerLoavesBasket(stage, sounds);
      }
      return false;
    }
    if (stage.subPhase === "give_thanks") {
      if (input.primaryTap) {
        resolveLoavesThanks(stage, true, sounds);
      }
      return false;
    }
    if (stage.subPhase === "gather_leftovers") {
      if (input.primaryTap) {
        const nextGrp = stage.leftoverGroups.find((g) => !g.collected);
        if (nextGrp) {
          collectLeftoverGroup(stage, nextGrp.id, sounds);
        }
      }
      return false;
    }
    if (stage.subPhase === "reveal_miracle") {
      if (input.primaryTap) {
        stage.subPhase = "reflection";
        stage.subPhaseTimer = 0;
        stage.reflectionSeen = true;
      }
      return false;
    }
    if (stage.subPhase === "reflection") {
      stage.reflectionSeen = true;
      if (input.primaryTap) {
        return true;
      }
      return false;
    }
    if (!isExplorer) {
      stage.timeLeftSec = Math.max(0, stage.timeLeftSec - dt);
    }
    if (input.pointerXNorm !== null) {
      stage.basketX = clamp(input.pointerXNorm, 0.14, 0.86);
    } else if (input.moveDir !== 0) {
      stage.basketX = clamp(stage.basketX + input.moveDir * dt * 0.96, 0.14, 0.86);
    }
    if (input.lanePick !== null && stage.families[input.lanePick]) {
      deliverFoodToFamily(stage, ageMode, stage.families[input.lanePick].id, sounds);
    }
    stage.spawnTimer -= dt;
    if (stage.spawnTimer <= 0) {
      const r = rng();
      let itemType;
      if (isExplorer) {
        itemType = r < 0.25 ? "blessing" : r < 0.65 ? "loaf" : "fish";
      } else {
        itemType = r < 0.22 ? "gust" : r < 0.42 ? "blessing" : r < 0.72 ? "loaf" : "fish";
      }
      stage.items.push({
        id: stage.nextItemId++,
        x: 0.16 + rng() * 0.68,
        y: 0.12,
        vy: isExplorer ? 0.24 + rng() * 0.06 : 0.43 + rng() * 0.11,
        swayPhase: rng() * Math.PI * 2,
        itemType
      });
      stage.spawnTimer = isExplorer ? 0.92 : 0.5;
    }
    const catchRadius = isExplorer ? 0.18 : 0.12;
    const remaining = [];
    for (let i = 0; i < stage.items.length; i++) {
      const item = stage.items[i];
      item.y += item.vy * dt;
      if (isExplorer) {
        if (item.itemType === "blessing" && item.y > 0.34) {
          item.x += (stage.basketX - item.x) * Math.min(1, dt * 2.5);
        }
      } else {
        item.x = clamp(item.x + Math.sin(item.swayPhase + item.y * 8.5) * dt * 0.24, 0.12, 0.88);
      }
      if (item.y >= 0.7 && item.y <= 0.85 && Math.abs(item.x - stage.basketX) <= catchRadius) {
        if (item.itemType === "gust") {
          stage.wobbleTimer = 0.6;
          stage.streak = 0;
          stage.lastPopKey = "popWindGust";
          stage.lastPopTimer = 0.75;
          sounds.push("gentle_bump");
          continue;
        }
        stage.basketFoodReady = Math.min(6, stage.basketFoodReady + 1);
        stage.sharedCount += 1;
        stage.streak += 1;
        const mult = !isExplorer && stage.streak >= 6 ? 3 : !isExplorer && stage.streak >= 3 ? 2 : 1;
        if (item.itemType === "blessing") {
          stage.blessingsCollected += 1;
          stage.score += 110 * mult;
          stage.lastPopKey = "popBlessing";
          sounds.push("blessing_token");
        } else {
          stage.score += 65 * mult;
          stage.lastPopKey = "popShared";
          sounds.push("good_catch");
        }
        stage.lastPopTimer = 0.65;
        continue;
      }
      if (item.y > 0.9) {
        if (isExplorer && item.itemType !== "gust") {
          stage.basketFoodReady = Math.min(6, stage.basketFoodReady + 1);
          stage.sharedCount += 1;
          stage.score += 55;
          stage.doveRescueTimer = 0.95;
          stage.doveRescueX = item.x;
          stage.lastPopKey = "popDoveHelp";
          stage.lastPopTimer = 0.75;
          sounds.push("blessing_token");
        } else if (item.itemType !== "gust") {
          stage.streak = 0;
        }
        continue;
      }
      remaining.push(item);
    }
    stage.items = remaining;
    if (stage.sharedCount >= stage.targetCount) {
      stage.subPhase = "gather_leftovers";
      stage.subPhaseTimer = 0;
      stage.items = [];
      return false;
    }
    if (!isExplorer && stage.timeLeftSec <= 0) {
      stage.skillTimedOut = true;
      stage.subPhase = "gather_leftovers";
      stage.subPhaseTimer = 0;
      stage.items = [];
      return false;
    }
    return false;
  }
  function stepRunBackStage(stage, ageMode, dt, input, rng, sounds) {
    const isExplorer = ageMode === "explorer";
    if (stage.lastPopTimer > 0) {
      stage.lastPopTimer = Math.max(0, stage.lastPopTimer - dt);
    }
    if (stage.wobbleTimer > 0) {
      stage.wobbleTimer = Math.max(0, stage.wobbleTimer - dt);
    }
    if (stage.subPhase === "road") {
      if (!isExplorer) {
        stage.timeLeftSec = Math.max(0, stage.timeLeftSec - dt);
      }
      if (input.lanePick !== null) {
        stage.lane = input.lanePick;
      } else if (input.pointerXNorm !== null) {
        stage.lane = input.pointerXNorm < 0.36 ? 0 : input.pointerXNorm > 0.64 ? 2 : 1;
      } else if (input.moveDir < 0) {
        stage.lane = stage.lane === 2 ? 1 : 0;
      } else if (input.moveDir > 0) {
        stage.lane = stage.lane === 0 ? 1 : 2;
      }
      if (isExplorer || stage.wobbleTimer <= 0) {
        stage.roadProgress = clamp(stage.roadProgress + dt * (isExplorer ? 0.055 : 0.045), 0, 1);
      }
      stage.spawnTimer -= dt;
      if (stage.spawnTimer <= 0) {
        if (isExplorer) {
          const r = rng();
          const lane = Math.floor(rng() * 3) % 3;
          const itemType = r < 0.74 ? "sparkle" : r < 0.85 ? "cart" : r < 0.93 ? "sheep" : "toy";
          stage.items.push({ id: stage.nextItemId++, lane, y: 0.08, itemType });
          stage.spawnTimer = 0.86;
        } else {
          const safeLane = Math.floor(rng() * 3) % 3;
          if (rng() < 0.52) {
            stage.items.push({ id: stage.nextItemId++, lane: safeLane, y: 0.08, itemType: "sparkle" });
            const lanes = [0, 1, 2];
            for (let li = 0; li < lanes.length; li++) {
              const ln = lanes[li];
              if (ln !== safeLane) {
                stage.items.push({
                  id: stage.nextItemId++,
                  lane: ln,
                  y: 0.08,
                  itemType: ln % 2 === 0 ? "cart" : "sheep"
                });
              }
            }
            stage.spawnTimer = 0.68;
          } else {
            stage.items.push({
              id: stage.nextItemId++,
              lane: safeLane,
              y: 0.08,
              itemType: rng() < 0.65 ? "sparkle" : rng() < 0.5 ? "cart" : "toy"
            });
            stage.spawnTimer = 0.48;
          }
        }
      }
      if (stage.roadProgress >= 0.35 && !stage.healedOnRoad) {
        stage.healedOnRoad = true;
        stage.lastPopKey = "popGrace";
        stage.lastPopTimer = 0.9;
      }
      const speed = isExplorer ? 0.34 : 0.6;
      const remaining = [];
      for (let i = 0; i < stage.items.length; i++) {
        const it = stage.items[i];
        it.y += speed * dt;
        if (it.y >= 0.72 && it.y <= 0.87 && it.lane === stage.lane) {
          if (it.itemType === "sparkle") {
            stage.sparklesCollected += 1;
            stage.streak += 1;
            stage.roadProgress = clamp(stage.roadProgress + (isExplorer ? 0.12 : 0.08), 0, 1);
            const mult = !isExplorer && stage.streak >= 5 ? 3 : !isExplorer && stage.streak >= 3 ? 2 : 1;
            stage.score += 80 * mult;
            stage.lastPopKey = "popGrace";
            stage.lastPopTimer = 0.7;
            sounds.push("blessing_token");
          } else {
            stage.wobbleTimer = isExplorer ? 0.35 : 0.75;
            stage.streak = 0;
            stage.lastPopKey = "popOops";
            stage.lastPopTimer = 0.65;
            sounds.push("gentle_bump");
          }
          continue;
        }
        if (it.y > 1.04) {
          continue;
        }
        remaining.push(it);
      }
      stage.items = remaining;
      if (stage.sparklesCollected >= stage.targetSparkles || stage.roadProgress >= 1 || !isExplorer && stage.timeLeftSec <= 0) {
        stage.roadScoreFrozen = true;
        stage.subPhase = "turn_decision";
        stage.items = [];
        stage.lastPopKey = "popTurnBack";
        stage.lastPopTimer = 1.1;
        sounds.push("pray_blessing");
      }
      return false;
    }
    if (stage.subPhase === "turn_decision") {
      if (input.primaryTap) {
        stage.hasTurned = true;
        stage.subPhase = "return_walk";
        sounds.push("turn_step");
      }
      return false;
    }
    if (stage.subPhase === "return_walk") {
      const tapped = input.primaryTap || input.lanePick !== null;
      if (tapped) {
        stage.footprintsStepped = Math.min(stage.footprintsTotal, stage.footprintsStepped + 1);
        stage.turnBackProgress = Math.round(stage.footprintsStepped / stage.footprintsTotal * 100);
        stage.lastPopKey = "popThankJesus";
        stage.lastPopTimer = 0.7;
        sounds.push("turn_step");
        if (stage.footprintsStepped >= stage.footprintsTotal) {
          stage.subPhase = "bow_scripture";
          sounds.push("pray_blessing");
        }
      }
      return false;
    }
    if (input.primaryTap) {
      return true;
    }
    return false;
  }
  var HARP_SOUND_BY_STRING = [
    "harp_0",
    "harp_1",
    "harp_2",
    "harp_3",
    "harp_4",
    "harp_5",
    "harp_6",
    "harp_7"
  ];
  function stepDavidHarpStage(stage, ageMode, dt, input, _rng, sounds) {
    const isExplorer = ageMode === "explorer";
    if (stage.lastPopTimer > 0) {
      stage.lastPopTimer = Math.max(0, stage.lastPopTimer - dt);
    }
    if (stage.doveRescueTimer > 0) {
      stage.doveRescueTimer = Math.max(0, stage.doveRescueTimer - dt);
    }
    for (let i = 0; i < stage.stringGlow.length; i++) {
      if (stage.stringGlow[i] > 0) {
        stage.stringGlow[i] = Math.max(0, stage.stringGlow[i] - dt);
      }
    }
    if (stage.subPhase === "david_pasture") {
      if (input.primaryTap) {
        stage.subPhase = "page_to_today";
        sounds.push("page_turn");
      }
      return false;
    }
    if (stage.subPhase === "page_to_today") {
      if (input.primaryTap) {
        stage.subPhase = "play_song";
      }
      return false;
    }
    const beatsPerSec = stage.tempoBpm / 60;
    let currentBeat = stage.songClockSec * beatsPerSec;
    let blockedNote = false;
    if (isExplorer) {
      for (let i = 0; i < stage.notes.length; i++) {
        const n = stage.notes[i];
        if (!n.hit && !n.missed && currentBeat >= n.onsetBeat) {
          blockedNote = true;
          break;
        }
      }
    }
    stage.waitingForExplorerNote = blockedNote;
    if (!blockedNote) {
      stage.songClockSec += dt;
      currentBeat = stage.songClockSec * beatsPerSec;
      if (!isExplorer) {
        stage.timeLeftSec = Math.max(0, stage.timeLeftSec - dt);
      }
    } else {
      stage.spawnTimer += dt;
      const waitingNote = stage.notes.find((n) => !n.hit && !n.missed && currentBeat >= n.onsetBeat);
      if (waitingNote) {
        stage.doveRescueTimer = 0.5;
        stage.doveRescueX = (waitingNote.stringIndex + 0.5) / stage.stringGlow.length;
        if (stage.spawnTimer >= 2.4) {
          stage.spawnTimer = 0;
          waitingNote.hit = true;
          stage.notesPlayed += 1;
          stage.score += 55;
          stage.stringGlow[waitingNote.stringIndex] = 0.4;
          stage.lastPopKey = "popDoveHelp";
          stage.lastPopTimer = 0.7;
          sounds.push(HARP_SOUND_BY_STRING[waitingNote.stringIndex] || "harp_0");
        }
      }
    }
    for (let i = 0; i < stage.notes.length; i++) {
      const n = stage.notes[i];
      if (n.hit || n.missed) {
        continue;
      }
      const beatsAway = n.onsetBeat - currentBeat;
      n.y = 0.78 - beatsAway * 0.22;
      if (!isExplorer && n.y > 0.96) {
        n.missed = true;
        stage.missedCounter += 1;
        stage.streak = 0;
      }
    }
    const zoneMin = isExplorer ? 0.5 : 0.62;
    const zoneMax = isExplorer ? 0.94 : 0.92;
    if (input.harpString !== null) {
      const s = input.harpString % stage.stringGlow.length;
      stage.stringGlow[s] = 0.45;
      sounds.push(HARP_SOUND_BY_STRING[s] || "harp_0");
      let bestNote = null;
      let bestDist = 999;
      for (let i = 0; i < stage.notes.length; i++) {
        const n = stage.notes[i];
        if (!n.hit && !n.missed && n.stringIndex === s && n.y >= zoneMin && n.y <= zoneMax) {
          const dist = Math.abs(n.y - 0.78);
          if (dist < bestDist) {
            bestDist = dist;
            bestNote = n;
          }
        }
      }
      if (bestNote) {
        bestNote.hit = true;
        stage.spawnTimer = 0;
        stage.notesPlayed += 1;
        stage.streak += 1;
        const mult = !isExplorer && stage.streak >= 6 ? 3 : !isExplorer && stage.streak >= 3 ? 2 : 1;
        stage.score += (bestNote.golden ? 120 : 80) * mult;
        stage.lastPopKey = bestNote.golden || stage.streak >= 3 ? "popHarmony" : "popPraise";
        stage.lastPopTimer = 0.72;
        if (bestNote.golden) {
          sounds.push("blessing_token");
        }
      } else if (!isExplorer) {
        stage.streak = 0;
      }
    }
    const remainingUnresolved = stage.notes.some((n) => !n.hit && !n.missed);
    if (!remainingUnresolved || !isExplorer && stage.timeLeftSec <= 0) {
      return true;
    }
    return false;
  }
  function stepMusicRoom(room, dt, sounds) {
    for (let i = 0; i < room.stringGlow.length; i++) {
      if (room.stringGlow[i] > 0) {
        room.stringGlow[i] = Math.max(0, room.stringGlow[i] - dt);
      }
    }
    if (!room.playing) {
      return;
    }
    const song = getHymnScore(room.songId);
    const beatsPerSec = song.tempoBpm / 60;
    const prevBeat = room.songClockSec * beatsPerSec;
    room.songClockSec += dt;
    const curBeat = room.songClockSec * beatsPerSec;
    const lastBeat = song.notes.length > 0 ? song.notes[song.notes.length - 1].onsetBeat + 2 : 16;
    for (let i = 0; i < song.notes.length; i++) {
      const n = song.notes[i];
      if (n.onsetBeat > prevBeat && n.onsetBeat <= curBeat) {
        room.activeNoteIndex = i;
        room.stringGlow[n.string8] = 0.42;
        if (room.mode === "listen" || room.mode === "learn") {
          sounds.push(HARP_SOUND_BY_STRING[n.string8] || "harp_0");
        }
      }
    }
    if (curBeat > lastBeat) {
      room.songClockSec = 0;
      room.activeNoteIndex = 0;
    }
  }
  function stepVerseBuilderStage(stage, dt) {
    if (stage.wrongShakeTimer > 0) {
      stage.wrongShakeTimer = Math.max(0, stage.wrongShakeTimer - dt);
      if (stage.wrongShakeTimer === 0) {
        stage.wrongShakeTileId = null;
        stage.wrongShakeWasDecoy = false;
      }
    }
    if (stage.quizFeedbackTimer > 0) {
      stage.quizFeedbackTimer = Math.max(0, stage.quizFeedbackTimer - dt);
      if (stage.quizFeedbackTimer === 0 && stage.quizFeedback === "retry") {
        stage.quizFeedback = "none";
      }
    }
  }
  function handleVerseTileTap(stage, ageMode, tileId, rng, sounds) {
    if (stage.subPhase !== "tiles") {
      return false;
    }
    if (stage.placedTileIds.indexOf(tileId) >= 0) {
      return false;
    }
    const verseId = stage.verseQueue[stage.verseCursor];
    const expectedTiles = getVerseTiles(verseId, ageMode);
    const nextExpected = expectedTiles[stage.placedTileIds.length];
    if (!nextExpected) {
      return false;
    }
    if (tileId === nextExpected.id) {
      stage.placedTileIds.push(tileId);
      stage.wrongShakeTileId = null;
      stage.wrongShakeWasDecoy = false;
      stage.wrongShakeTimer = 0;
      stage.score += 90;
      sounds.push("tile_place");
      if (stage.placedTileIds.length >= expectedTiles.length) {
        stage.versesCompleted += 1;
        stage.score += 150;
        if (stage.verseCursor + 1 < stage.verseQueue.length) {
          stage.verseCursor += 1;
          const nextVerseId = stage.verseQueue[stage.verseCursor];
          const nextPack = buildShuffledVerseIds(nextVerseId, ageMode, rng);
          stage.placedTileIds = [];
          stage.revealedCueCount = 1;
          stage.subPhase = "listen_reveal";
          stage.shuffledTileIds = nextPack.shuffledTileIds;
          stage.decoyTileId = nextPack.decoyTileId;
        } else if (stage.quizQueue.length > 0) {
          stage.subPhase = "quiz";
          stage.quizCursor = 0;
          stage.quizFeedback = "none";
        } else {
          stage.subPhase = "daily_life";
        }
      }
      return false;
    }
    stage.mistakes += 1;
    stage.wrongShakeTileId = tileId;
    stage.wrongShakeWasDecoy = tileId === stage.decoyTileId;
    stage.wrongShakeTimer = stage.wrongShakeWasDecoy ? 1.1 : 0.55;
    sounds.push("tile_hint");
    return false;
  }
  function handleQuizAnswer(stage, choiceIndex, sounds) {
    if (stage.subPhase !== "quiz") {
      return false;
    }
    const qId = stage.quizQueue[stage.quizCursor];
    const q = QUIZ_QUESTIONS[qId];
    if (!q) {
      return true;
    }
    if (choiceIndex === q.correctIndex) {
      stage.score += 140;
      stage.quizFeedback = "correct";
      stage.quizFeedbackTimer = 0.8;
      sounds.push("tile_place");
      stage.quizCursor += 1;
      if (stage.quizCursor >= stage.quizQueue.length) {
        stage.subPhase = "daily_life";
        return false;
      }
      return false;
    }
    stage.mistakes += 1;
    stage.quizFeedback = "retry";
    stage.quizFeedbackTimer = 1.2;
    sounds.push("tile_hint");
    return false;
  }
  function computeStageResult(stage, ageMode, playerIndex) {
    const isExplorer = ageMode === "explorer";
    const spec = STAGE_SPECS[stage.kind];
    if (stage.kind === "loaves_and_fish") {
      const ratio = stage.targetCount > 0 ? stage.sharedCount / stage.targetCount : 1;
      const stars2 = ratio >= 1 && (isExplorer || stage.blessingsCollected >= 1) ? 3 : ratio >= 0.65 ? 2 : 1;
      return {
        stageId: stage.kind,
        playerIndex,
        stars: stars2,
        score: stage.score,
        tokensCollected: stage.deliveriesCount + stage.blessingsCollected,
        verseUnlocked: spec.verseId
      };
    }
    if (stage.kind === "run_back_to_jesus") {
      const ratio = stage.targetSparkles > 0 ? stage.sparklesCollected / stage.targetSparkles : 1;
      const stars2 = isExplorer || ratio >= 0.75 ? 3 : ratio >= 0.45 ? 2 : 1;
      return {
        stageId: stage.kind,
        playerIndex,
        stars: stars2,
        score: stage.score,
        tokensCollected: stage.sparklesCollected,
        verseUnlocked: spec.verseId
      };
    }
    if (stage.kind === "david_harp") {
      const ratio = stage.targetNotes > 0 ? stage.notesPlayed / stage.targetNotes : 1;
      const stars2 = ratio >= 1 ? 3 : ratio >= 0.65 ? 2 : 1;
      return {
        stageId: stage.kind,
        playerIndex,
        stars: stars2,
        score: stage.score,
        tokensCollected: stage.notesPlayed,
        verseUnlocked: spec.verseId
      };
    }
    const stars = stage.mistakes <= 2 ? 3 : stage.mistakes <= 5 ? 2 : 1;
    return {
      stageId: stage.kind,
      playerIndex,
      stars,
      score: stage.score,
      tokensCollected: stage.versesCompleted,
      verseUnlocked: spec.verseId
    };
  }

  // thankful_jesus/ts/game.ts
  var EMPTY_INPUT = {
    primaryTap: false,
    moveDir: 0,
    pointerXNorm: null,
    lanePick: null,
    harpString: null
  };
  function nextRng(state) {
    state.rngState = Math.imul(state.rngState, 1664525) + 1013904223 >>> 0;
    return state.rngState / 4294967296;
  }
  function addUnlockedVerse(state, verseId) {
    if (state.unlockedVerses.indexOf(verseId) < 0) {
      state.unlockedVerses.push(verseId);
    }
    if (state.savedVerses.indexOf(verseId) < 0) {
      state.savedVerses.push(verseId);
    }
  }
  function addUnlockedStory(state, stageId) {
    if (state.unlockedStories.indexOf(stageId) < 0) {
      state.unlockedStories.push(stageId);
    }
  }
  function finishActiveStage(state) {
    if (!state.stageState || state.phase === "stage_complete") {
      return;
    }
    const kind = state.stageState.kind;
    const alreadyRecorded = state.results.some(
      (r) => r.stageId === kind && r.playerIndex === state.activePlayerIndex
    );
    const res = computeStageResult(state.stageState, state.ageMode, state.activePlayerIndex);
    if (!alreadyRecorded) {
      state.results.push(res);
      state.totalStars += res.stars;
    }
    const prevBest = state.bestScores[kind];
    state.bestScores[kind] = {
      stars: prevBest ? Math.max(prevBest.stars, res.stars) : res.stars,
      score: prevBest ? Math.max(prevBest.score, res.score) : res.score
    };
    addUnlockedStory(state, kind);
    addUnlockedVerse(state, res.verseUnlocked);
    if (state.stageState.kind === "david_harp") {
      if (state.unlockedSongs.indexOf(state.stageState.songId) < 0) {
        state.unlockedSongs.push(state.stageState.songId);
      }
    } else if (state.stageState.kind === "verse_builder") {
      for (let i = 0; i < state.stageState.verseQueue.length; i++) {
        addUnlockedVerse(state, state.stageState.verseQueue[i]);
      }
    }
    state.phase = "stage_complete";
    state.pendingSounds.push("stage_win");
  }
  function enterCurrentStage(state) {
    const stageId = STAGE_SEQUENCE[state.stageIndex];
    state.stageState = createStageState(stageId, state.ageMode, () => nextRng(state), state.playCount);
    if (stageId === "loaves_and_fish") {
      state.phase = "stage_play";
    } else {
      state.phase = "stage_intro";
    }
  }
  function createInitialState(config = {}) {
    const skipOpening = Boolean(config.skipOpening);
    const saved = config.savedProgress;
    return {
      phase: skipOpening ? "title" : "opening",
      ageMode: config.ageMode || (saved ? saved.preferences.ageMode : "explorer"),
      langMode: config.langMode || (saved ? saved.preferences.langMode : "dual"),
      playMode: config.playMode || "solo",
      playerCount: config.playMode === "pass_and_play" ? Math.max(2, Math.min(4, config.playerCount ?? 2)) : 1,
      activePlayerIndex: 0,
      stageIndex: 0,
      opening: {
        step: skipOpening ? "done" : "waiting_gesture",
        elapsedSec: 0,
        stepTimerSec: 0
      },
      stageState: null,
      gospelSpread: null,
      musicRoom: {
        songId: "jesus_loves_me",
        mode: "learn",
        playing: false,
        songClockSec: 0,
        stringGlow: [0, 0, 0, 0, 0, 0, 0, 0],
        activeNoteIndex: 0
      },
      thankfulBible: {
        tab: "stories",
        confirmReset: false,
        selectedId: null
      },
      directDestination: false,
      results: [],
      unlockedVerses: [],
      savedVerses: saved ? saved.unlockedVerses.slice() : [],
      unlockedStories: saved ? saved.unlockedStories.slice() : [],
      unlockedSongs: saved && saved.unlockedSongs.length > 0 ? saved.unlockedSongs.slice() : ["jesus_loves_me"],
      gardenDecorations: saved ? saved.gardenDecorations.slice() : [],
      bestScores: saved ? { ...saved.bestScores } : {},
      prayers: [],
      promptIndex: 0,
      totalStars: 0,
      playCount: 0,
      muted: saved ? saved.preferences.muted : false,
      musicVolume: 0.42,
      sfxVolume: 0.72,
      narrationVolume: 0.92,
      autoRead: saved ? saved.preferences.autoRead : false,
      harpMusic: saved ? saved.preferences.harpMusic : true,
      reducedMotion: config.reducedMotion !== void 0 ? Boolean(config.reducedMotion) : Boolean(saved?.preferences.reducedMotion),
      elapsedSec: 0,
      rngState: (config.seed ?? 20261125) >>> 0,
      pendingSounds: [],
      easterSource: "none",
      easterLineIndex: 0,
      easterTimer: 0,
      jesusGlowTimer: 0,
      treeRustleTimer: 0,
      friendHopTimer: 0
    };
  }
  function stepOpening(state, dt) {
    const op = state.opening;
    op.elapsedSec += dt;
    op.stepTimerSec += dt;
    const speed = state.reducedMotion ? 2.4 : 1;
    if (op.step === "dove_landing" && op.stepTimerSec * speed >= 1.6) {
      op.step = "book_opening";
      op.stepTimerSec = 0;
      state.pendingSounds.push("page_turn");
    } else if (op.step === "book_opening" && op.stepTimerSec * speed >= 2.6) {
      op.step = "lake_zoom";
      op.stepTimerSec = 0;
    } else if (op.step === "lake_zoom" && op.stepTimerSec * speed >= 2) {
      op.step = "done";
      op.stepTimerSec = 0;
      state.phase = "title";
    }
  }
  function stepGame(state, dtSec, input = EMPTY_INPUT) {
    const dt = Math.max(0, Math.min(0.08, dtSec));
    state.elapsedSec += dt;
    if (state.easterTimer > 0) {
      state.easterTimer = Math.max(0, state.easterTimer - dt);
      if (state.easterTimer === 0) {
        state.easterSource = "none";
      }
    }
    if (state.jesusGlowTimer > 0) {
      state.jesusGlowTimer = Math.max(0, state.jesusGlowTimer - dt);
    }
    if (state.treeRustleTimer > 0) {
      state.treeRustleTimer = Math.max(0, state.treeRustleTimer - dt);
    }
    if (state.friendHopTimer > 0) {
      state.friendHopTimer = Math.max(0, state.friendHopTimer - dt);
    }
    if (state.phase === "opening") {
      stepOpening(state, dt);
      return state;
    }
    if (state.phase === "music_room") {
      stepMusicRoom(state.musicRoom, dt, state.pendingSounds);
      return state;
    }
    if (state.phase !== "stage_play" || !state.stageState) {
      return state;
    }
    let finished = false;
    if (state.stageState.kind === "loaves_and_fish") {
      finished = stepLoavesStage(
        state.stageState,
        state.ageMode,
        dt,
        input,
        () => nextRng(state),
        state.pendingSounds
      );
    } else if (state.stageState.kind === "run_back_to_jesus") {
      finished = stepRunBackStage(
        state.stageState,
        state.ageMode,
        dt,
        input,
        () => nextRng(state),
        state.pendingSounds
      );
    } else if (state.stageState.kind === "david_harp") {
      finished = stepDavidHarpStage(
        state.stageState,
        state.ageMode,
        dt,
        input,
        () => nextRng(state),
        state.pendingSounds
      );
    } else {
      stepVerseBuilderStage(state.stageState, dt);
    }
    if (finished) {
      finishActiveStage(state);
    }
    return state;
  }
  function applyAction(state, action) {
    switch (action.type) {
      case "SET_AGE_MODE":
        state.ageMode = action.ageMode;
        break;
      case "SET_LANG_MODE":
        state.langMode = action.langMode;
        break;
      case "SET_PLAY_MODE":
        state.playMode = action.playMode;
        if (action.playMode === "solo") {
          state.playerCount = 1;
          state.activePlayerIndex = 0;
        } else {
          const count = action.playerCount ?? Math.max(2, state.playerCount);
          state.playerCount = Math.max(2, Math.min(4, count));
        }
        break;
      case "OPEN_BIBLE":
        if (state.phase === "opening" && state.opening.step === "waiting_gesture") {
          state.opening.step = "dove_landing";
          state.opening.stepTimerSec = 0;
          state.pendingSounds.push("dove_wings");
        }
        break;
      case "SKIP_OPENING":
        if (state.phase === "opening") {
          state.opening.step = "done";
          state.phase = "title";
          state.pendingSounds.push("ui_tap");
        }
        break;
      case "REPLAY_OPENING":
        state.phase = "opening";
        state.opening = {
          step: "dove_landing",
          elapsedSec: 0,
          stepTimerSec: 0
        };
        state.pendingSounds.push("dove_wings");
        break;
      case "START_JOURNEY":
        state.stageIndex = 0;
        state.activePlayerIndex = 0;
        state.directDestination = false;
        state.results = [];
        state.unlockedVerses = [];
        state.prayers = [];
        state.totalStars = 0;
        if (state.playMode === "pass_and_play" && state.playerCount > 1) {
          state.stageState = null;
          state.phase = "pass_banner";
        } else {
          enterCurrentStage(state);
        }
        break;
      case "CONFIRM_PASS":
        if (state.phase === "pass_banner") {
          enterCurrentStage(state);
        }
        break;
      case "BEGIN_STAGE":
        if (state.phase === "stage_intro") {
          state.phase = "stage_play";
        }
        break;
      case "LOAVES_ADVANCE_INTRO":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish" && state.stageState.subPhase === "story_intro") {
          state.stageState.subPhase = "collect_food";
          state.stageState.subPhaseTimer = 0;
          state.pendingSounds.push("page_turn");
        }
        break;
      case "COLLECT_FOOD_ITEM":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          collectFoodItem(state.stageState, action.itemId, state.pendingSounds);
        }
        break;
      case "OFFER_BASKET":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          offerLoavesBasket(state.stageState, state.pendingSounds);
        }
        break;
      case "PRAY_WITH_JESUS":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          resolveLoavesThanks(state.stageState, true, state.pendingSounds);
        }
        break;
      case "SKIP_PRAYER_LISTEN":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          resolveLoavesThanks(state.stageState, false, state.pendingSounds);
        }
        break;
      case "SELECT_FAMILY":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          state.stageState.selectedFamilyId = action.familyId;
        }
        break;
      case "DELIVER_TO_FAMILY":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          deliverFoodToFamily(state.stageState, state.ageMode, action.familyId, state.pendingSounds);
        }
        break;
      case "COLLECT_LEFTOVER":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          collectLeftoverGroup(state.stageState, action.groupId, state.pendingSounds);
        }
        break;
      case "ADVANCE_LOAVES_REVEAL":
        if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
          if (state.stageState.subPhase === "reveal_miracle") {
            state.stageState.subPhase = "reflection";
            state.stageState.subPhaseTimer = 0;
            state.stageState.reflectionSeen = true;
            state.pendingSounds.push("page_turn");
          } else if (state.stageState.subPhase === "reflection") {
            finishActiveStage(state);
          }
        }
        break;
      case "REPLAY_STAGE_1":
        if (state.stageIndex === 0) {
          state.stageState = createLoavesStageState(state.ageMode);
          state.phase = "stage_play";
        }
        break;
      case "RUNBACK_TURN_AROUND":
        if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "turn_decision") {
          state.stageState.hasTurned = true;
          state.stageState.subPhase = "return_walk";
          state.pendingSounds.push("turn_step");
        }
        break;
      case "RUNBACK_WATCH_STORY":
        if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "turn_decision") {
          state.stageState.hasTurned = true;
          state.stageState.watchedOnly = true;
          state.stageState.footprintsStepped = state.stageState.footprintsTotal;
          state.stageState.turnBackProgress = 100;
          state.stageState.subPhase = "bow_scripture";
          state.pendingSounds.push("pray_blessing");
        }
        break;
      case "RUNBACK_STEP_FOOTPRINT":
        if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "return_walk") {
          state.stageState.footprintsStepped = Math.min(state.stageState.footprintsTotal, state.stageState.footprintsStepped + 1);
          state.stageState.turnBackProgress = Math.round(state.stageState.footprintsStepped / state.stageState.footprintsTotal * 100);
          state.pendingSounds.push("turn_step");
          if (state.stageState.footprintsStepped >= state.stageState.footprintsTotal) {
            state.stageState.subPhase = "bow_scripture";
            state.pendingSounds.push("pray_blessing");
          }
        }
        break;
      case "RUNBACK_FINISH_BOW":
        if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "bow_scripture") {
          finishActiveStage(state);
        }
        break;
      case "REPLAY_STAGE_2":
        if (state.stageIndex === 1) {
          state.stageState = createRunBackStageState(state.ageMode);
          state.phase = "stage_play";
        }
        break;
      case "HARP_BEGIN_TODAY":
        if (state.phase === "stage_play" && state.stageState?.kind === "david_harp" && state.stageState.subPhase === "david_pasture") {
          state.stageState.subPhase = "page_to_today";
          state.pendingSounds.push("page_turn");
        }
        break;
      case "HARP_START_SONG":
        if (state.phase === "stage_play" && state.stageState?.kind === "david_harp") {
          state.stageState.subPhase = "play_song";
        }
        break;
      case "TAP_VERSE_TILE":
        if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder") {
          const done = handleVerseTileTap(
            state.stageState,
            state.ageMode,
            action.tileId,
            () => nextRng(state),
            state.pendingSounds
          );
          if (done) {
            finishActiveStage(state);
          }
        }
        break;
      case "VERSE_ADVANCE_CUE":
        if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder" && state.stageState.subPhase === "listen_reveal") {
          const tiles = getVerseTiles(state.stageState.verseQueue[state.stageState.verseCursor], state.ageMode);
          if (state.stageState.revealedCueCount < tiles.length) {
            state.stageState.revealedCueCount += 1;
            state.pendingSounds.push("tile_place");
          } else {
            state.stageState.subPhase = "tiles";
            state.pendingSounds.push("page_turn");
          }
        }
        break;
      case "ANSWER_QUIZ":
        if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder") {
          const done = handleQuizAnswer(state.stageState, action.choiceIndex, state.pendingSounds);
          if (done) {
            finishActiveStage(state);
          }
        }
        break;
      case "CHOOSE_DAILY_REFLECTION":
        if (state.phase === "stage_play" && state.stageState?.kind === "verse_builder") {
          state.stageState.dailyReflectionChosen = true;
          finishActiveStage(state);
        }
        break;
      case "NEXT_STAGE":
        if (state.phase === "stage_complete") {
          if (state.stageIndex + 1 < STAGE_SEQUENCE.length) {
            state.stageIndex += 1;
            if (state.playMode === "pass_and_play" && state.playerCount > 1) {
              state.activePlayerIndex = (state.activePlayerIndex + 1) % state.playerCount;
              state.stageState = null;
              state.phase = "pass_banner";
            } else {
              enterCurrentStage(state);
            }
          } else {
            state.stageState = null;
            state.gospelSpread = { slideIndex: 0, elapsedSec: 0 };
            state.phase = "gospel_spread";
          }
        }
        break;
      case "GOSPEL_NEXT_SLIDE":
        if (state.phase === "gospel_spread" && state.gospelSpread) {
          if (state.gospelSpread.slideIndex < 2) {
            state.gospelSpread.slideIndex = state.gospelSpread.slideIndex + 1;
            state.pendingSounds.push("page_turn");
          } else {
            state.phase = "prayer_card";
          }
        }
        break;
      case "GOSPEL_PREV_SLIDE":
        if (state.phase === "gospel_spread" && state.gospelSpread && state.gospelSpread.slideIndex > 0) {
          state.gospelSpread.slideIndex = state.gospelSpread.slideIndex - 1;
        }
        break;
      case "GOSPEL_COMPLETE":
        if (state.phase === "gospel_spread") {
          state.phase = "prayer_card";
        }
        break;
      case "OPEN_GARDEN_DIRECT":
        state.directDestination = true;
        state.stageState = null;
        state.phase = "prayer_card";
        break;
      case "OPEN_MUSIC_ROOM":
        state.directDestination = true;
        state.stageState = null;
        if (action.songId) {
          state.musicRoom.songId = action.songId;
          state.musicRoom.songClockSec = 0;
          state.musicRoom.activeNoteIndex = 0;
        }
        state.phase = "music_room";
        break;
      case "OPEN_THANKFUL_BIBLE":
        state.directDestination = true;
        state.stageState = null;
        state.thankfulBible.confirmReset = false;
        state.phase = "thankful_bible";
        break;
      case "SET_THANKFUL_BIBLE_TAB":
        state.thankfulBible.tab = action.tab;
        state.thankfulBible.confirmReset = false;
        if (action.selectedId !== void 0) {
          state.thankfulBible.selectedId = action.selectedId;
        }
        break;
      case "REQUEST_PROGRESS_RESET":
        state.thankfulBible.confirmReset = true;
        break;
      case "CANCEL_PROGRESS_RESET":
        state.thankfulBible.confirmReset = false;
        break;
      case "CONFIRM_PROGRESS_RESET":
        state.unlockedStories = [];
        state.savedVerses = [];
        state.unlockedVerses = [];
        state.unlockedSongs = ["jesus_loves_me"];
        state.gardenDecorations = [];
        state.bestScores = {};
        state.results = [];
        state.prayers = [];
        state.totalStars = 0;
        state.thankfulBible.confirmReset = false;
        state.thankfulBible.selectedId = null;
        break;
      case "RETURN_TO_MENU":
        state.directDestination = false;
        state.stageState = null;
        state.musicRoom.playing = false;
        state.thankfulBible.confirmReset = false;
        state.phase = "title";
        break;
      case "SET_MUSIC_ROOM_MODE":
        state.musicRoom.mode = action.mode;
        if (action.songId) {
          state.musicRoom.songId = action.songId;
        }
        state.musicRoom.songClockSec = 0;
        state.musicRoom.activeNoteIndex = 0;
        break;
      case "TOGGLE_MUSIC_ROOM_PLAY":
        state.musicRoom.playing = !state.musicRoom.playing;
        break;
      case "PLUCK_MUSIC_ROOM_STRING":
        if (action.stringIndex >= 0 && action.stringIndex < state.musicRoom.stringGlow.length) {
          state.musicRoom.stringGlow[action.stringIndex] = 0.45;
          state.pendingSounds.push("harp_" + String(action.stringIndex));
        }
        break;
      case "ADD_PRAYER":
        if (state.phase === "prayer_card") {
          const leaf = createPrayerLeaf(
            state.prayers.length,
            action.stickerId,
            action.leafColor,
            action.customMessage,
            action.authorLabel,
            state.langMode
          );
          if (leaf) {
            state.prayers.push(leaf);
            if (state.gardenDecorations.indexOf(action.stickerId) < 0) {
              state.gardenDecorations.push(action.stickerId);
            }
            state.pendingSounds.push("prayer_hang");
          }
        }
        break;
      case "FINISH_PRAYERS":
        if (state.phase === "prayer_card") {
          state.phase = "journey_finale";
          state.pendingSounds.push("journey_fanfare");
        }
        break;
      case "SHUFFLE_PROMPT":
        state.promptIndex += 1;
        break;
      case "POKE_JESUS":
        state.easterSource = "jesus";
        state.easterLineIndex += 1;
        state.easterTimer = 3.2;
        state.jesusGlowTimer = 2.4;
        state.pendingSounds.push("jesus_chime");
        break;
      case "POKE_TREE":
        state.easterSource = "tree";
        state.easterLineIndex += 1;
        state.easterTimer = 3;
        state.treeRustleTimer = 2.2;
        state.pendingSounds.push("tree_rustle");
        break;
      case "POKE_FRIEND":
        state.easterSource = "friend";
        state.easterLineIndex += 1;
        state.easterTimer = 3;
        state.friendHopTimer = 2.2;
        state.pendingSounds.push("blessing_token");
        break;
      case "TOGGLE_MUTE":
        state.muted = !state.muted;
        break;
      case "SET_CHANNEL_VOLUME":
        if (action.channel === "music") state.musicVolume = Math.max(0, Math.min(1, action.value));
        else if (action.channel === "sfx") state.sfxVolume = Math.max(0, Math.min(1, action.value));
        else state.narrationVolume = Math.max(0, Math.min(1, action.value));
        break;
      case "TOGGLE_AUTO_READ":
        state.autoRead = !state.autoRead;
        break;
      case "TOGGLE_HARP_MUSIC":
        state.harpMusic = !state.harpMusic;
        break;
      case "TOGGLE_REDUCED_MOTION":
        state.reducedMotion = !state.reducedMotion;
        break;
      case "PLAY_AGAIN":
        state.phase = "title";
        state.directDestination = false;
        state.playCount += 1;
        state.stageIndex = 0;
        state.activePlayerIndex = 0;
        state.stageState = null;
        state.gospelSpread = null;
        state.results = [];
        state.unlockedVerses = [];
        state.prayers = [];
        state.totalStars = 0;
        break;
    }
    return state;
  }
  function drainSounds(state) {
    if (state.pendingSounds.length === 0) {
      return [];
    }
    const out = state.pendingSounds.slice();
    state.pendingSounds.length = 0;
    return out;
  }

  // thankful_jesus/ts/music.ts
  function resolveMusicPlan(state) {
    if (state.muted) {
      return { musicId: null, musicGain: 0, ambienceId: null, harpLoop: false, harpFast: false };
    }
    if (state.phase === "opening") {
      return {
        musicId: state.opening.step === "waiting_gesture" ? null : "opening_jesus_loves_me",
        musicGain: 0.9,
        ambienceId: null,
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.phase === "title" || state.phase === "pass_banner" || state.phase === "thankful_bible") {
      return {
        musicId: "morning_galilee",
        musicGain: 0.78,
        ambienceId: "ambience_galilee",
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.phase === "music_room") {
      if (state.musicRoom.playing && (state.musicRoom.mode === "sing_along" || state.musicRoom.mode === "listen")) {
        const song = getHymnScore(state.musicRoom.songId);
        return {
          musicId: song.backingTrackId,
          musicGain: 0.72,
          ambienceId: null,
          harpLoop: false,
          harpFast: false
        };
      }
      return {
        musicId: null,
        musicGain: 0,
        ambienceId: null,
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.phase === "gospel_spread") {
      return {
        musicId: "he_is_risen",
        musicGain: 0.88,
        ambienceId: null,
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.phase === "prayer_card") {
      return {
        musicId: "garden_of_prayer",
        musicGain: 0.72,
        ambienceId: "ambience_garden",
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.phase === "journey_finale") {
      return {
        musicId: "thank_you_jesus_finale",
        musicGain: 0.9,
        ambienceId: "ambience_garden",
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.stageState?.kind === "loaves_and_fish") {
      const sub = state.stageState.subPhase;
      if (sub === "give_thanks") {
        return {
          musicId: "morning_galilee",
          musicGain: 0.35,
          ambienceId: "ambience_galilee",
          harpLoop: false,
          harpFast: false
        };
      }
      if (sub === "share_food" || sub === "gather_leftovers") {
        return {
          musicId: "five_loaves_sharing",
          musicGain: 0.88,
          ambienceId: "ambience_galilee",
          harpLoop: false,
          harpFast: false
        };
      }
      return {
        musicId: "morning_galilee",
        musicGain: 0.85,
        ambienceId: "ambience_galilee",
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.stageState?.kind === "run_back_to_jesus") {
      const sub = state.stageState.subPhase;
      const thin = sub === "bow_scripture";
      return {
        musicId: "thankful_heart_return",
        musicGain: thin ? 0.36 : 0.82,
        ambienceId: "ambience_galilee",
        harpLoop: false,
        harpFast: false
      };
    }
    if (state.stageState?.kind === "david_harp") {
      if (state.phase === "stage_play" && state.stageState.subPhase === "play_song") {
        const song = getHymnScore(state.stageState.songId);
        return {
          musicId: state.harpMusic ? song.backingTrackId : null,
          musicGain: state.harpMusic ? 0.62 : 0,
          ambienceId: null,
          harpLoop: false,
          harpFast: state.ageMode === "adventurer"
        };
      }
      return {
        musicId: "david_little_harp",
        musicGain: 0.8,
        ambienceId: null,
        harpLoop: false,
        harpFast: false
      };
    }
    return {
      musicId: "words_of_light",
      musicGain: 0.82,
      ambienceId: null,
      harpLoop: false,
      harpFast: false
    };
  }
  function syncSceneMusic(audio, state, visible) {
    audio.setHiddenPaused(!visible);
    if (!visible || state.muted) {
      audio.stopHarpAccompaniment();
      audio.stopMusic();
      audio.stopAmbience();
      return;
    }
    const plan = resolveMusicPlan(state);
    if (plan.harpLoop) {
      audio.stopMusic();
      audio.stopAmbience();
      audio.setHarpAccompaniment(true, plan.harpFast);
      return;
    }
    audio.stopHarpAccompaniment();
    if (plan.musicId) {
      audio.playMusicCue(plan.musicId, true, plan.musicGain);
    } else {
      audio.stopMusic();
    }
    if (plan.ambienceId) {
      audio.playAmbienceCue(plan.ambienceId);
    } else {
      audio.stopAmbience();
    }
  }

  // thankful_jesus/ts/narration.ts
  var NarrationController = class {
    constructor(speech, audio) {
      this.activeId = null;
      this.duckTimer = null;
      this.speech = speech;
      this.audio = audio;
    }
    isSupported() {
      return this.speech.isSupported();
    }
    setMuted(muted) {
      this.speech.setMuted(muted);
      if (muted) {
        this.endDuck();
      }
    }
    stop() {
      this.activeId = null;
      this.speech.stop();
      this.endDuck();
    }
    beginDuck(estimatedMs) {
      this.audio.setSpeechDucking(true);
      if (this.duckTimer !== null && typeof clearTimeout === "function") {
        clearTimeout(this.duckTimer);
        this.duckTimer = null;
      }
      if (typeof setTimeout === "function") {
        this.duckTimer = setTimeout(() => {
          this.endDuck();
        }, Math.max(1200, Math.min(18e3, estimatedMs)));
      }
    }
    endDuck() {
      this.audio.setSpeechDucking(false);
      if (this.duckTimer !== null && typeof clearTimeout === "function") {
        clearTimeout(this.duckTimer);
        this.duckTimer = null;
      }
    }
    speakCue(cue, langMode) {
      this.activeId = cue.id;
      if (!this.speech.isSupported()) {
        this.endDuck();
        return false;
      }
      const textLen = langMode === "en" ? cue.text.en.length : langMode === "zh" ? cue.text.zh.length * 2 : cue.text.en.length + cue.text.zh.length * 2;
      this.beginDuck(textLen * 75 + 900);
      const ok = this.speech.speakLocalized(cue.text, langMode);
      if (!ok) {
        this.endDuck();
      }
      return ok;
    }
    speakSequence(id, segments) {
      this.activeId = id;
      if (!this.speech.isSupported()) {
        this.endDuck();
        return false;
      }
      const totalChars = segments.reduce((acc, s) => acc + s.text.length, 0);
      this.beginDuck(totalChars * 85 + 1e3);
      const ok = this.speech.speakSequence(segments);
      if (!ok) {
        this.endDuck();
      }
      return ok;
    }
    getActiveCueId() {
      return this.activeId;
    }
  };

  // thankful_jesus/ts/postcard.ts
  function wrapBilingualText(ctx, text, maxWidth) {
    const chars = Array.from(text);
    const hasSpaces = text.indexOf(" ") >= 0 && chars.every((c) => c.charCodeAt(0) < 256);
    const lines = [];
    if (hasSpaces) {
      const words = text.split(" ");
      let current2 = "";
      for (let i = 0; i < words.length; i++) {
        const candidate = current2 ? current2 + " " + words[i] : words[i];
        if (ctx.measureText(candidate).width <= maxWidth) {
          current2 = candidate;
        } else {
          if (current2) {
            lines.push(current2);
          }
          current2 = words[i];
        }
      }
      if (current2) {
        lines.push(current2);
      }
      return lines.length > 0 ? lines : [text];
    }
    let current = "";
    for (let i = 0; i < chars.length; i++) {
      const candidate = current + chars[i];
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
        }
        current = chars[i];
      }
    }
    if (current) {
      lines.push(current);
    }
    return lines.length > 0 ? lines : [text];
  }
  function renderPostcardCanvas(state) {
    const W = 1080;
    const H = 1440;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return canvas;
    }
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#FFFDF6");
    bg.addColorStop(0.5, "#FCEFD6");
    bg.addColorStop(1, "#F4D5A3");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    drawRoundedRect(ctx, 32, 32, W - 64, H - 64, 34);
    ctx.fillStyle = "rgba(255, 253, 248, 0.84)";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = PALETTE.sandalwood;
    ctx.stroke();
    drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 26);
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.warmGold;
    ctx.stroke();
    drawRoundedRect(ctx, 60, 60, W - 120, H - 120, 22);
    ctx.setLineDash([14, 10]);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.terracotta;
    ctx.stroke();
    ctx.restore();
    drawLeaf(ctx, 98, 98, 30, "gold", -0.4);
    drawLeaf(ctx, 134, 92, 20, "olive", 0.35);
    drawLeaf(ctx, W - 98, 98, 30, "olive", 0.4);
    drawLeaf(ctx, W - 134, 92, 20, "gold", -0.35);
    drawLeaf(ctx, 98, H - 98, 28, "crimson", -2.5);
    drawLeaf(ctx, W - 98, H - 98, 28, "sky", 2.5);
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.ink;
    ctx.font = "800 56px Georgia, serif";
    ctx.fillText(formatPrimary(UI_TEXT.pcTitle, state.langMode), W / 2, 136);
    const secTitle = formatSecondary(UI_TEXT.pcTitle, state.langMode);
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const subLine = (secTitle ? secTitle + "  -  " : "") + formatPrimary(UI_TEXT.pcSubtitle, state.langMode) + " " + String(year);
    ctx.fillText(subLine, W / 2, 184);
    for (let i = 0; i < 3; i++) {
      drawStar(ctx, W / 2 + (i - 1) * 52, 228, 17, PALETTE.sunGold);
    }
    ctx.save();
    drawRoundedRect(ctx, 84, 264, W - 168, 396, 26);
    ctx.clip();
    ctx.translate(84, 264);
    drawGalileeBackdrop(ctx, W - 168, 396, 0.8);
    drawGratitudeOliveTree(ctx, (W - 168) * 0.64, 376, 360, 326, state.prayers, 0.6);
    drawJesus(ctx, (W - 168) * 0.25, 372, 2.05, "celebrate", 0.4);
    drawChildFriend(ctx, (W - 168) * 0.43, 378, 1.35, "#D46A43", true, 0.4);
    ctx.restore();
    drawRoundedRect(ctx, 84, 264, W - 168, 396, 26);
    ctx.lineWidth = 4;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    const verse = getVerseById("thess_5_18");
    drawRoundedRect(ctx, 84, 684, W - 168, 184, 22);
    ctx.fillStyle = "#FFF5DF";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.sandalwood;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "800 26px system-ui, -apple-system, sans-serif";
    const refSec = formatSecondary(verse.reference, state.langMode);
    ctx.fillText(
      formatPrimary(verse.reference, state.langMode) + (refSec ? "  |  " + refSec : ""),
      W / 2,
      724
    );
    ctx.fillStyle = PALETTE.ink;
    ctx.font = "700 24px system-ui, -apple-system, sans-serif";
    const primaryLines = wrapBilingualText(ctx, formatPrimary(verse.text, state.langMode), W - 230);
    ctx.fillText(primaryLines[0], W / 2, 764);
    if (primaryLines[1]) {
      ctx.fillText(primaryLines[1], W / 2, 796);
    }
    const verseZh = formatSecondary(verse.text, state.langMode);
    if (verseZh) {
      ctx.fillStyle = PALETTE.mutedInk;
      ctx.font = "700 23px system-ui, -apple-system, sans-serif";
      const zhLines = wrapBilingualText(ctx, verseZh, W - 230);
      ctx.fillText(zhLines[0], W / 2, 838);
    }
    ctx.fillStyle = PALETTE.terracotta;
    ctx.font = "800 32px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    const headerKey = state.prayers.length > 0 ? UI_TEXT.pcPrayerSection : UI_TEXT.pcVerseOnlySection;
    const prayerHeadSec = formatSecondary(headerKey, state.langMode);
    ctx.fillText(
      formatPrimary(headerKey, state.langMode) + (prayerHeadSec ? "  /  " + prayerHeadSec : ""),
      W / 2,
      924
    );
    if (state.prayers.length === 0) {
      const verse2 = getVerseById("john_6_11");
      drawRoundedRect(ctx, 90, 960, W - 180, 260, 22);
      ctx.fillStyle = PALETTE.robeCream;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 24px system-ui, -apple-system, sans-serif";
      const r2Sec = formatSecondary(verse2.reference, state.langMode);
      ctx.fillText(
        formatPrimary(verse2.reference, state.langMode) + (r2Sec ? "  |  " + r2Sec : ""),
        W / 2,
        1006
      );
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 22px system-ui, -apple-system, sans-serif";
      const p2 = wrapBilingualText(ctx, formatPrimary(verse2.text, state.langMode), W - 240);
      for (let li = 0; li < Math.min(3, p2.length); li++) {
        ctx.fillText(p2[li], W / 2, 1050 + li * 34);
      }
      const s2 = formatSecondary(verse2.text, state.langMode);
      if (s2) {
        ctx.fillStyle = PALETTE.mutedInk;
        ctx.font = "600 20px system-ui, -apple-system, sans-serif";
        const z2 = wrapBilingualText(ctx, s2, W - 240);
        ctx.fillText(z2[0], W / 2, 1170);
      }
    } else {
      const notes = state.prayers.slice(0, 6);
      const cols = notes.length > 3 ? 2 : 1;
      const colW = cols === 2 ? 438 : 880;
      const startX = cols === 2 ? 90 : 100;
      const yStart = 954;
      for (let i = 0; i < notes.length; i++) {
        const leaf = notes[i];
        const col = cols === 2 ? i % 2 : 0;
        const row = cols === 2 ? Math.floor(i / 2) : i;
        const x = startX + col * (colW + 24);
        const y = yStart + row * 116;
        drawRoundedRect(ctx, x, y, colW, 100, 18);
        ctx.fillStyle = PALETTE.robeCream;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = PALETTE.ink;
        ctx.stroke();
        drawLeaf(ctx, x + 36, y + 50, 18, leaf.leafColor, -0.2);
        ctx.textAlign = "left";
        ctx.fillStyle = PALETTE.sandalwood;
        ctx.font = "700 21px system-ui, -apple-system, sans-serif";
        ctx.fillText(leaf.authorLabel, x + 68, y + 32);
        ctx.fillStyle = PALETTE.ink;
        ctx.font = "600 22px system-ui, -apple-system, sans-serif";
        const lines = wrapBilingualText(ctx, leaf.message, colW - 86);
        ctx.fillText(lines[0], x + 68, y + 64);
        if (lines[1]) {
          ctx.font = "600 18px system-ui, -apple-system, sans-serif";
          ctx.fillText(lines[1], x + 68, y + 88);
        }
      }
    }
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.sandalwood;
    ctx.font = "700 22px system-ui, -apple-system, sans-serif";
    const footSec = formatSecondary(UI_TEXT.pcFooter, state.langMode);
    ctx.fillText(
      formatPrimary(UI_TEXT.pcFooter, state.langMode) + (footSec ? "  -  " + footSec : ""),
      W / 2,
      H - 80
    );
    return canvas;
  }
  async function exportPostcard(canvas) {
    const dataUrl = canvas.toDataURL("image/png");
    const blob = await new Promise((resolve) => {
      canvas.toBlob((b) => resolve(b), "image/png");
    });
    if (blob && typeof navigator !== "undefined" && typeof File !== "undefined") {
      const file = new File([blob], "thankful-journey-with-jesus-card.png", { type: "image/png" });
      const nav = navigator;
      if (typeof nav.share === "function" && (!nav.canShare || nav.canShare({ files: [file] }))) {
        try {
          await nav.share({
            files: [file],
            title: "Thankful Journey with Jesus",
            text: "Happy Thanksgiving! Give thanks in all circumstances in Christ Jesus."
          });
          return { method: "share", dataUrl };
        } catch {
        }
      }
    }
    if (typeof document !== "undefined") {
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "thankful-journey-with-jesus-card.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return { method: "download", dataUrl };
    }
    return { method: "preview", dataUrl };
  }

  // thankful_jesus/ts/characters.ts
  function drawBitmapAnchored(ctx, img, cx, baseY, targetH, flipX = false) {
    const natW = img.naturalWidth || img.width || 683;
    const natH = img.naturalHeight || img.height || 1024;
    const w = natW / natH * targetH;
    ctx.save();
    ctx.translate(cx, baseY);
    if (flipX) {
      ctx.scale(-1, 1);
    }
    ctx.drawImage(img, -w * 0.5, -targetH, w, targetH);
    ctx.restore();
  }
  function drawJesusActor(ctx, cx, baseY, heightPx, pose, timeSec, reducedMotion = false, flipX = false) {
    const t = reducedMotion ? 0 : timeSec;
    const breath = reducedMotion ? 1 : 1 + Math.sin(t * 1.9) * 0.012;
    const blinkPhase = t % 4.6;
    const isBlinking = !reducedMotion && blinkPhase > 4.42;
    const spriteId = isBlinking ? "jesus_blink" : pose === "smile" || pose === "welcome" || pose === "receive" || pose === "share_bread" || pose === "bless" ? "jesus_smile" : "jesus_idle";
    const img = sharedAssetStore.getReadyImage(spriteId) || sharedAssetStore.getReadyImage("jesus_idle");
    drawGroundShadow(ctx, cx, baseY + 2, heightPx * 0.24, heightPx * 0.045);
    if (img) {
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(1, breath);
      drawBitmapAnchored(ctx, img, 0, 0, heightPx, flipX);
      if (pose === "raise_bread" || pose === "give_thanks" || pose === "break_bread" || pose === "share_bread") {
        const s = heightPx / 160;
        const breadY = pose === "give_thanks" ? -heightPx * 0.66 : -heightPx * 0.56;
        const breadX = flipX ? 12 * s : -12 * s;
        if (pose === "break_bread" || pose === "share_bread") {
          drawBarleyLoaf(ctx, breadX - 7 * s, breadY, 0.72 * s);
          drawBarleyLoaf(ctx, breadX + (pose === "share_bread" ? -18 * s : 7 * s), breadY + (pose === "share_bread" ? 3 * s : 0), 0.72 * s);
        } else {
          drawBarleyLoaf(ctx, breadX, breadY, 0.92 * s);
        }
      }
      ctx.restore();
      return;
    }
    const procPose = pose === "give_thanks" || pose === "raise_bread" ? "bless" : pose === "bless" ? "celebrate" : "welcome";
    drawJesus(ctx, cx, baseY, heightPx / 92, procPose, t);
    if (pose === "raise_bread" || pose === "give_thanks") {
      drawBarleyLoaf(ctx, cx, baseY - heightPx * 0.65, heightPx / 135);
    }
  }
  function drawBoyActor(ctx, cx, baseY, heightPx, pose, timeSec, reducedMotion = false, flipX = false) {
    const t = reducedMotion ? 0 : timeSec;
    const breath = reducedMotion ? 1 : 1 + Math.sin(t * 2.2 + 0.6) * 0.014;
    const img = sharedAssetStore.getReadyImage("boy_idle");
    drawGroundShadow(ctx, cx, baseY + 2, heightPx * 0.22, heightPx * 0.045);
    if (img) {
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(1, breath);
      drawBitmapAnchored(ctx, img, 0, 0, heightPx, flipX);
      if (pose === "offer") {
        const dir = flipX ? -1 : 1;
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 2.2;
        ctx.fillStyle = "#D79B70";
        ctx.beginPath();
        safeArc(ctx, dir * heightPx * 0.22, -heightPx * 0.44, Math.max(3, heightPx * 0.045), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    drawChildFriend(ctx, cx, baseY, heightPx / 62, "#5A95B8", pose === "smile", t);
  }
  function drawDoveActor(ctx, cx, cy, sizePx, pose, timeSec, reducedMotion = false, flipX = false) {
    const t = reducedMotion ? 0 : timeSec;
    let activePose = pose;
    if (!reducedMotion && pose === "glide" && Math.sin(t * 7.5) > 0.25) {
      activePose = "downstroke";
    }
    const idMap = {
      perch: "dove_perch",
      land: "dove_land",
      glide: "dove_glide",
      downstroke: "dove_downstroke",
      guide: "dove_guide"
    };
    const img = sharedAssetStore.getReadyImage(idMap[activePose]) || sharedAssetStore.getReadyImage("dove_perch");
    const bob = reducedMotion ? 0 : Math.sin(t * 3.5) * 2.5;
    if (img) {
      ctx.save();
      ctx.translate(cx, cy + (pose === "perch" || pose === "guide" ? 0 : bob));
      if (flipX) {
        ctx.scale(-1, 1);
      }
      ctx.drawImage(img, -sizePx * 0.5, -sizePx * 0.5, sizePx, sizePx);
      ctx.restore();
      return;
    }
    drawWhiteDove(ctx, cx, cy + bob, sizePx / 34, t);
  }
  function drawReceivingFamily(ctx, cx, baseY, scale, variant, served, timeSec, reducedMotion = false) {
    const t = reducedMotion ? 0 : timeSec;
    const s = Math.max(0.4, scale);
    const adultTunic = variant === "a" ? "#78965B" : variant === "b" ? "#5A95B8" : "#726495";
    const childTunic = variant === "a" ? "#E5A93B" : variant === "b" ? "#FFF6E5" : "#83C5D8";
    ctx.save();
    drawGroundShadow(ctx, cx, baseY + 3 * s, 32 * s, 6 * s);
    ctx.translate(cx, baseY);
    ctx.scale(s, s);
    ctx.fillStyle = adultTunic;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, -30);
    ctx.lineTo(-4, -30);
    ctx.lineTo(0, 0);
    ctx.lineTo(-28, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#E6B38B";
    ctx.beginPath();
    safeArc(ctx, -14, -40, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (variant !== "b") {
      ctx.fillStyle = variant === "a" ? "#9CB58A" : "#6D5B8A";
      ctx.beginPath();
      safeArc(ctx, -14, -41, 10.2, Math.PI * 0.85, Math.PI * 2.15);
      ctx.fill();
      ctx.stroke();
    }
    const bounce = served && !reducedMotion ? Math.abs(Math.sin(t * 5)) * 2.5 : 0;
    ctx.fillStyle = childTunic;
    ctx.beginPath();
    ctx.moveTo(4, -22 - bounce);
    ctx.lineTo(22, -22 - bounce);
    ctx.lineTo(24, 0 - bounce);
    ctx.lineTo(2, 0 - bounce);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#EAB890";
    ctx.beginPath();
    safeArc(ctx, 13, -31 - bounce, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (served) {
      drawBarleyLoaf(ctx, 12, -13 - bounce, 0.55);
    } else {
      ctx.fillStyle = "#EAB890";
      ctx.beginPath();
      safeArc(ctx, 2, -14, 2.8, 0, Math.PI * 2);
      safeArc(ctx, 24, -14, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawHillsideCrowdBand(ctx, w, yBase) {
    const colors = ["#FFF6E5", "#78965B", "#BD674A", "#83C5D8", "#E5A93B"];
    ctx.save();
    for (let i = 0; i < 16; i++) {
      const norm = i < 8 ? 0.06 + i * 0.042 : 0.64 + (i - 8) * 0.044;
      const x = w * norm;
      const y = yBase + i % 3 * 4;
      ctx.fillStyle = colors[i % colors.length];
      ctx.strokeStyle = "rgba(73, 51, 38, 0.45)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      safeEllipse(ctx, x, y - 5, 5.2, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#D4A37E";
      ctx.beginPath();
      safeArc(ctx, x, y - 13, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
  function drawSamaritanTraveler(ctx, cx, baseY, scale, pose, timeSec, reducedMotion = false) {
    const t = reducedMotion ? 0 : timeSec;
    const s = Math.max(0.4, scale);
    const stepBob = pose === "walk" && !reducedMotion ? Math.abs(Math.sin(t * 7)) * 3 * s : 0;
    ctx.save();
    drawGroundShadow(ctx, cx, baseY + 3 * s, 20 * s, 5 * s);
    ctx.translate(cx, baseY - stepBob);
    ctx.scale(s, s);
    if (pose === "bow") {
      ctx.fillStyle = "#BD674A";
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      safeEllipse(ctx, 2, -16, 18, 12, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#5A7D95";
      ctx.beginPath();
      safeEllipse(ctx, 4, -20, 14, 7, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#D49B72";
      ctx.beginPath();
      safeArc(ctx, -14, -22, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#3B281E";
      ctx.beginPath();
      safeArc(ctx, -12, -25, 9, Math.PI * 0.85, Math.PI * 2.05);
      ctx.fill();
      ctx.restore();
      return;
    }
    const lean = pose === "turn" ? -0.06 : 0;
    ctx.rotate(lean);
    ctx.fillStyle = "#BD674A";
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.1;
    drawRoundedRect(ctx, -13, -44, 26, 40, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#6B8BA4";
    ctx.beginPath();
    ctx.moveTo(-13, -42);
    ctx.lineTo(10, -42);
    ctx.lineTo(13, -18);
    ctx.lineTo(-4, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#D49B72";
    ctx.beginPath();
    safeArc(ctx, 0, -56, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#3B281E";
    ctx.beginPath();
    safeArc(ctx, 0, -59, 10.5, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    safeArc(ctx, -3.5, -56, 1.5, 0, Math.PI * 2);
    safeArc(ctx, 3.5, -56, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawPastureEnsemble(ctx, w, baseY, timeSec, reducedMotion) {
    const t = reducedMotion ? 0 : timeSec;
    drawChildFriend(ctx, w * 0.42, baseY, 1, "#E5A93B", true, t);
    drawLittleSheep(ctx, w * 0.72, baseY + 2, 1.05, t);
    drawLittleSheep(ctx, w * 0.86, baseY + 6, 0.85, t + 1.2);
  }

  // thankful_jesus/ts/effects.ts
  function drawMorningSunbeams(ctx, x, y, radius, timeSec, alpha, reducedMotion) {
    const t = reducedMotion ? 0 : timeSec;
    drawSunRays(ctx, x, y, radius, t, alpha);
  }
  function drawDustMotes(ctx, w, h, timeSec, reducedMotion) {
    if (reducedMotion) {
      return;
    }
    drawLightMotes(ctx, w, h, timeSec);
  }
  function drawWaterGlints(ctx, w, yTop, yBot, timeSec, reducedMotion) {
    const t = reducedMotion ? 0.5 : timeSec;
    ctx.save();
    for (let i = 0; i < 8; i++) {
      const wy = yTop + (i + 0.5) / 8 * (yBot - yTop);
      const wx = w * (0.16 + i * 0.19 % 0.72) + Math.sin(t * 1.4 + i) * 6;
      const rw = 10 + i % 3 * 7 + Math.sin(t * 2.5 + i) * 2.5;
      const alpha = 0.24 + 0.18 * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3));
      ctx.fillStyle = "rgba(255, 244, 198, " + alpha.toFixed(2) + ")";
      ctx.beginPath();
      safeEllipse(ctx, wx, wy, Math.max(2, rw), 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawFireflies(ctx, w, h, timeSec, reducedMotion) {
    const t = reducedMotion ? 0 : timeSec;
    ctx.save();
    for (let i = 0; i < 11; i++) {
      const fx = w * (0.08 + i * 0.17 % 0.84) + Math.sin(t * 0.9 + i * 1.7) * 14;
      const fy = h * (0.28 + i * 0.13 % 0.52) + Math.cos(t * 1.1 + i * 2.1) * 10;
      const glow = reducedMotion ? 0.65 : 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.1 + i * 1.9));
      ctx.fillStyle = "rgba(246, 196, 83, " + (glow * 0.32).toFixed(2) + ")";
      ctx.beginPath();
      safeArc(ctx, fx, fy, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 248, 198, " + glow.toFixed(2) + ")";
      ctx.beginPath();
      safeArc(ctx, fx, fy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawFocusRing(ctx, cx, cy, rx, ry, timeSec, reducedMotion) {
    const pulse = reducedMotion ? 1 : 1 + Math.sin(timeSec * 4.5) * 0.08;
    ctx.save();
    ctx.strokeStyle = PALETTE.sunGold;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    safeEllipse(ctx, cx, cy, Math.max(4, rx * pulse), Math.max(4, ry * pulse), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // thankful_jesus/ts/scenes.ts
  function drawLayeredGalileeScene(ctx, w, h, timeSec, reducedMotion, options = {}) {
    const t = reducedMotion ? 0 : timeSec;
    const skyImg = sharedAssetStore.getReadyImage("galilee_sky");
    const shoreImg = sharedAssetStore.getReadyImage("far_shore");
    if (!skyImg) {
      drawGalileeBackdrop(ctx, w, h, t);
      if (options.showTree !== false) {
        drawGratitudeOliveTree(
          ctx,
          w * 0.8,
          h * 0.72,
          152,
          168,
          options.prayers || [],
          t,
          options.treeRustleTimer || 0
        );
      }
      return;
    }
    ctx.drawImage(skyImg, 0, 0, w, h * 0.65);
    drawMorningSunbeams(ctx, w * 0.14, h * 0.12, 165, t, 0.16 + (options.sunBoost || 0), reducedMotion);
    const c1x = (t * 5.5 + w * 0.2) % (w + 90) - 45;
    const c2x = (t * 3.8 + w * 0.68) % (w + 90) - 45;
    drawSoftCloud(ctx, c1x, h * 0.13, 0.85);
    drawSoftCloud(ctx, c2x, h * 0.21, 0.68);
    const lakeTop = h * 0.43;
    const lakeBot = h * 0.68;
    const lakeGrad = ctx.createLinearGradient(0, lakeTop, 0, lakeBot);
    lakeGrad.addColorStop(0, "#8AC4D6");
    lakeGrad.addColorStop(0.5, "#83C5D8");
    lakeGrad.addColorStop(1, "#6DA7BC");
    ctx.fillStyle = lakeGrad;
    ctx.fillRect(0, lakeTop, w, lakeBot - lakeTop);
    drawWaterGlints(ctx, w, lakeTop + 8, lakeTop + 56, t, reducedMotion);
    if (shoreImg) {
      const shoreH = w * (shoreImg.naturalHeight / Math.max(1, shoreImg.naturalWidth));
      const drawY = h * 0.44 - shoreH * 0.44;
      ctx.drawImage(shoreImg, 0, drawY, w, shoreH);
    }
    if (options.showBoat !== false) {
      drawGalileeBoat(ctx, w * 0.26 + Math.sin(t * 0.35) * 10, h * 0.495, 0.68, t);
    }
    const grassGrad = ctx.createLinearGradient(0, h * 0.54, 0, h);
    grassGrad.addColorStop(0, "#B8C77F");
    grassGrad.addColorStop(0.36, "#91AD67");
    grassGrad.addColorStop(1, "#6E8E4F");
    ctx.fillStyle = grassGrad;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.57);
    ctx.quadraticCurveTo(w * 0.28, h * 0.59, w * 0.55, h * 0.555);
    ctx.quadraticCurveTo(w * 0.8, h * 0.52, w, h * 0.545);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255, 243, 216, 0.24)";
    ctx.beginPath();
    safeEllipse(ctx, w * 0.46, h * 0.72, w * 0.34, h * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    if (options.showTree !== false) {
      drawGratitudeOliveTree(
        ctx,
        w * 0.84,
        h * 0.68,
        148,
        166,
        options.prayers || [],
        t,
        options.treeRustleTimer || 0
      );
    }
    drawWildflower(ctx, w * 0.09, h * 0.88, 0.85, "#FFF3D8", t);
    drawWildflower(ctx, w * 0.16, h * 0.93, 0.75, "#F6C453", t + 0.6);
    drawWildflower(ctx, w * 0.91, h * 0.89, 0.82, "#FFF3D8", t + 1.2);
    drawDustMotes(ctx, w, h, t, reducedMotion);
  }
  function drawLayeredBasket(ctx, cx, cy, widthPx, loavesCount, fishCount) {
    const emptyImg = sharedAssetStore.getReadyImage("basket_empty");
    const frontImg = sharedAssetStore.getReadyImage("basket_front");
    if (!emptyImg) {
      drawWovenBasket(ctx, cx, cy, widthPx / 74, loavesCount + fishCount);
      return;
    }
    const h = widthPx * (emptyImg.naturalHeight / Math.max(1, emptyImg.naturalWidth));
    drawGroundShadow(ctx, cx, cy + h * 0.34, widthPx * 0.38, h * 0.12);
    ctx.drawImage(emptyImg, cx - widthPx * 0.5, cy - h * 0.5, widthPx, h);
    const foodScale = widthPx / 108;
    const maxL = Math.min(5, loavesCount);
    for (let i = 0; i < maxL; i++) {
      const lx = cx + (-0.2 + i * 0.1) * widthPx;
      const ly = cy - h * (0.06 + i % 2 * 0.04);
      drawBarleyLoaf(ctx, lx, ly, foodScale * 0.72);
    }
    const maxF = Math.min(2, fishCount);
    for (let i = 0; i < maxF; i++) {
      const fx = cx + (i === 0 ? -0.11 : 0.12) * widthPx;
      const fy = cy - h * 0.14;
      drawFish(ctx, fx, fy, foodScale * 0.72);
    }
    if (frontImg) {
      ctx.drawImage(frontImg, cx - widthPx * 0.5, cy - h * 0.5, widthPx, h);
    }
  }
  function drawDistinctLoaf(ctx, cx, cy, scale, variantIndex) {
    drawBarleyLoaf(ctx, cx, cy, scale);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.strokeStyle = variantIndex % 2 === 0 ? "#8C4E18" : "rgba(255, 246, 229, 0.78)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (variantIndex === 0) {
      ctx.moveTo(-4, -3);
      ctx.lineTo(4, 2);
    } else if (variantIndex === 2) {
      safeArc(ctx, 0, -2, 6, 3.4, 5.9);
    } else if (variantIndex === 3) {
      safeArc(ctx, 3, -1, 1.4, 0, Math.PI * 2);
    } else if (variantIndex === 4) {
      ctx.moveTo(-8, 1);
      ctx.lineTo(7, -1);
    }
    ctx.stroke();
    ctx.restore();
  }
  function drawDistinctFish(ctx, cx, cy, scale, variantIndex) {
    ctx.save();
    ctx.translate(cx, cy);
    if (variantIndex % 2 === 1) {
      ctx.scale(-1, 1);
    }
    drawFish(ctx, 0, 0, scale);
    ctx.restore();
  }
  function drawPastureSunsetBackdrop(ctx, w, h, timeSec, reducedMotion) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, "#726495");
    sky.addColorStop(0.45, "#D9926E");
    sky.addColorStop(0.85, "#F6C453");
    sky.addColorStop(1, "#FCE6B0");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    drawMorningSunbeams(ctx, w * 0.72, h * 0.34, 150, timeSec, 0.24, reducedMotion);
    const hill = ctx.createLinearGradient(0, h * 0.48, 0, h);
    hill.addColorStop(0, "#9EAB64");
    hill.addColorStop(1, "#627C47");
    ctx.fillStyle = hill;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.56);
    ctx.quadraticCurveTo(w * 0.35, h * 0.46, w * 0.72, h * 0.54);
    ctx.quadraticCurveTo(w * 0.88, h * 0.56, w, h * 0.51);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
  }
  function drawEveningGardenBackdrop(ctx, w, h, timeSec, reducedMotion, prayers, treeRustleTimer) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.7);
    sky.addColorStop(0, "#3D385C");
    sky.addColorStop(0.55, "#726495");
    sky.addColorStop(1, "#D89E7A");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 246, 229, 0.78)";
    const stars = [[0.14, 0.14], [0.29, 0.09], [0.48, 0.16], [0.66, 0.11], [0.84, 0.18]];
    for (let i = 0; i < stars.length; i++) {
      ctx.beginPath();
      safeArc(ctx, w * stars[i][0], h * stars[i][1], 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
    const meadow = ctx.createLinearGradient(0, h * 0.58, 0, h);
    meadow.addColorStop(0, "#5E7B4F");
    meadow.addColorStop(1, "#3E5835");
    ctx.fillStyle = meadow;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.quadraticCurveTo(w * 0.5, h * 0.56, w, h * 0.62);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    drawRoundedRect(ctx, w * 0.12, h * 0.8, w * 0.34, 16, 5);
    ctx.fillStyle = "#D8C8B0";
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawGratitudeOliveTree(
      ctx,
      w * 0.67,
      h - 24,
      218,
      244,
      prayers,
      reducedMotion ? 0 : timeSec,
      treeRustleTimer
    );
    drawFireflies(ctx, w, h, timeSec, reducedMotion);
  }

  // thankful_jesus/ts/cinematics.ts
  function renderOpeningScene(ctx, state, w, h) {
    const t = state.reducedMotion ? 0 : state.elapsedSec;
    const open = state.opening;
    const tableImg = sharedAssetStore.getReadyImage("window_table");
    if (tableImg) {
      const imgRatio = tableImg.naturalWidth / Math.max(1, tableImg.naturalHeight);
      const drawH = h;
      const drawW = drawH * imgRatio;
      ctx.drawImage(tableImg, (w - drawW) * 0.5, 0, drawW, drawH);
    } else {
      const wall = ctx.createLinearGradient(0, 0, 0, h);
      wall.addColorStop(0, "#F2DFC2");
      wall.addColorStop(0.52, "#E3C398");
      wall.addColorStop(1, "#9B6D43");
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, w, h);
      drawRoundedRect(ctx, 24, 24, 110, 140, 8);
      ctx.fillStyle = PALETTE.galileeBlue;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    drawMorningSunbeams(ctx, w * 0.18, h * 0.16, 175, t, 0.24, state.reducedMotion);
    if (open.step === "lake_zoom") {
      const p = Math.min(1, open.stepTimerSec / 2.2);
      ctx.save();
      ctx.globalAlpha = p;
      drawLayeredGalileeScene(ctx, w, h, t, state.reducedMotion);
      ctx.restore();
      return;
    }
    const bx = w * 0.5;
    const by = h * 0.67;
    if (open.step === "waiting_gesture" || open.step === "dove_landing") {
      drawRoundedRect(ctx, bx - 74, by - 88, 148, 176, 10);
      ctx.fillStyle = "rgba(44, 24, 14, 0.24)";
      ctx.fill();
      drawRoundedRect(ctx, bx - 78, by - 92, 148, 176, 10);
      const leather = ctx.createLinearGradient(bx - 78, by - 92, bx + 70, by + 84);
      leather.addColorStop(0, "#8B5434");
      leather.addColorStop(1, "#5C341E");
      ctx.fillStyle = leather;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.fillStyle = "#4A2715";
      ctx.fillRect(bx - 78, by - 92, 16, 176);
      ctx.fillStyle = "#FFF3D8";
      ctx.fillRect(bx + 62, by - 86, 8, 164);
      drawRoundedRect(ctx, bx - 54, by - 76, 110, 144, 6);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = "rgba(246, 196, 83, 0.72)";
      ctx.stroke();
      drawCross(ctx, bx, by - 8, 22, PALETTE.sunGold);
      ctx.fillStyle = "#D4A36A";
      ctx.fillRect(bx + 12, by + 82, 10, 26);
      if (open.step === "waiting_gesture") {
        const pulse = state.reducedMotion ? 0.45 : 0.35 + 0.25 * Math.sin(t * 3);
        ctx.strokeStyle = "rgba(246, 196, 83, " + pulse.toFixed(2) + ")";
        ctx.lineWidth = 4;
        drawRoundedRect(ctx, bx - 84, by - 98, 160, 188, 14);
        ctx.stroke();
        drawDoveActor(ctx, w * 0.78, h * 0.34, 88, "perch", t, state.reducedMotion);
      } else {
        const p = Math.min(1, open.stepTimerSec / 1.8);
        const dx = w * (0.88 - p * 0.22);
        const dy = h * (0.2 + p * 0.26);
        drawDoveActor(ctx, dx, dy, 92, p < 0.75 ? "land" : "perch", t, state.reducedMotion);
      }
    } else {
      const pageP = Math.min(1, open.stepTimerSec / 2.6);
      drawRoundedRect(ctx, bx - 166, by - 96, 332, 184, 12);
      ctx.fillStyle = "#6B3D24";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      drawRoundedRect(ctx, bx - 156, by - 86, 152, 164, 5);
      ctx.fillStyle = PALETTE.parchment;
      ctx.fill();
      ctx.stroke();
      drawRoundedRect(ctx, bx + 4, by - 86, 152, 164, 5);
      ctx.fillStyle = PALETTE.parchment;
      ctx.fill();
      ctx.stroke();
      ctx.save();
      drawRoundedRect(ctx, bx + 12, by - 78, 136, 148, 4);
      ctx.clip();
      ctx.translate(bx + 12, by - 78);
      drawLayeredGalileeScene(ctx, 136, 148, t, state.reducedMotion, { showTree: false });
      ctx.restore();
      const turnW = Math.max(8, Math.abs(1 - pageP * 2) * 144);
      const turnX = pageP < 0.5 ? bx + 4 : bx + 4 - turnW;
      drawRoundedRect(ctx, turnX, by - 84, turnW, 160, 4);
      ctx.fillStyle = "rgba(255, 246, 229, 0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(73, 51, 38, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      drawDoveActor(ctx, w * 0.22, h * 0.38, 86, "guide", t, state.reducedMotion, true);
    }
    if (open.step === "waiting_gesture") {
      drawRoundedRect(ctx, 20, 14, w - 40, 56, 14);
      ctx.fillStyle = "rgba(255, 243, 216, 0.92)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "800 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.openingInvite, state.langMode), w / 2, 38);
      const sec = formatSecondary(UI_TEXT.openingInvite, state.langMode);
      if (sec) {
        ctx.fillStyle = PALETTE.terracottaDark;
        ctx.font = "700 12px system-ui, -apple-system, sans-serif";
        ctx.fillText(sec, w / 2, 58);
      }
    } else {
      drawRoundedRect(ctx, 18, 14, w - 36, 58, 14);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 12px system-ui, -apple-system, sans-serif";
      const line = formatPrimary(UI_TEXT.openingNarration, state.langMode);
      ctx.fillText(line.length > 52 ? line.slice(0, 51) + "..." : line, w / 2, 37);
      const sec = formatSecondary(UI_TEXT.openingNarration, state.langMode);
      if (sec) {
        ctx.fillStyle = PALETTE.terracottaDark;
        ctx.font = "700 11px system-ui, -apple-system, sans-serif";
        ctx.fillText(sec.length > 34 ? sec.slice(0, 33) + "..." : sec, w / 2, 57);
      }
    }
    drawDustMotes(ctx, w, h, t, state.reducedMotion);
    ctx.save();
    ctx.beginPath();
    safeArc(ctx, 0, 0, 0.5, 0, Math.PI * 2);
    ctx.restore();
  }

  // thankful_jesus/ts/renderer.ts
  function drawFloatingLeaves(ctx, w, h, timeSec, reducedMotion) {
    if (reducedMotion) {
      return;
    }
    const colors = ["gold", "olive", "crimson", "sky"];
    for (let i = 0; i < 6; i++) {
      const x = (i * 83 + timeSec * 22) % (w + 40) - 20;
      const y = (i * 71 + timeSec * 30) % (h * 0.72) + 16;
      drawLeaf(ctx, x, y, 8, colors[i % colors.length], Math.sin(timeSec * 2 + i) * 0.6);
    }
  }
  function drawTitleBanner(ctx, state, w) {
    drawRoundedRect(ctx, 22, 19, w - 40, 80, 18);
    ctx.fillStyle = "rgba(58, 38, 22, 0.14)";
    ctx.fill();
    drawRoundedRect(ctx, 20, 16, w - 40, 80, 18);
    const bg = ctx.createLinearGradient(0, 16, 0, 96);
    bg.addColorStop(0, "#FFFDF7");
    bg.addColorStop(1, "#FFF3D8");
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    drawRoundedRect(ctx, 25, 21, w - 50, 70, 14);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "rgba(229, 169, 59, 0.72)";
    ctx.stroke();
    drawStar(ctx, 42, 56, 10, PALETTE.sunGold);
    drawStar(ctx, w - 42, 56, 10, PALETTE.sunGold);
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.ink;
    ctx.font = "800 20px Georgia, serif";
    ctx.fillText(formatPrimary(UI_TEXT.gameTitle, state.langMode), w / 2, 50);
    const sub = formatSecondary(UI_TEXT.gameTitle, state.langMode) || formatPrimary(UI_TEXT.gameSubtitle, state.langMode);
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "700 14px system-ui, -apple-system, sans-serif";
    ctx.fillText(sub, w / 2, 78);
  }
  function drawEasterOverlay(ctx, state, w, jesusX, treeX, friendX, topY) {
    if (state.easterTimer <= 0 || state.easterSource === "none") {
      return;
    }
    const line = getEasterLine(state.easterSource, state.easterLineIndex);
    if (!line) {
      return;
    }
    const anchorX = state.easterSource === "jesus" ? jesusX : state.easterSource === "tree" ? treeX : friendX;
    drawSpeechBubble(
      ctx,
      anchorX,
      topY,
      formatPrimary(line, state.langMode),
      formatSecondary(line, state.langMode),
      w,
      anchorX
    );
  }
  function renderLoavesPlay(ctx, state, stage, w, h, timeSec) {
    const red = state.reducedMotion;
    const sunBoost = stage.subPhase === "give_thanks" || stage.subPhase === "reveal_miracle" ? 0.16 : 0;
    drawLayeredGalileeScene(ctx, w, h, timeSec, red, { showTree: stage.subPhase !== "reveal_miracle", sunBoost });
    if (stage.subPhase === "story_intro") {
      drawHillsideCrowdBand(ctx, w, h * 0.56);
      drawJesusActor(ctx, w * 0.66, h * 0.8, 152, "welcome", timeSec, red);
      drawBoyActor(ctx, w * 0.3, h * 0.83, 108, "idle", timeSec, red);
      drawLayeredBasket(ctx, w * 0.44, h * 0.78, 66, 5, 2);
      drawDoveActor(ctx, w * 0.84, h * 0.3, 74, "perch", timeSec, red);
      drawRoundedRect(ctx, 20, 14, w - 40, 70, 14);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(STAGE_TEXT.loaves_and_fish.title, state.langMode), w / 2, 40);
      const sec = formatSecondary(STAGE_TEXT.loaves_and_fish.title, state.langMode);
      if (sec) {
        ctx.fillStyle = PALETTE.ink;
        ctx.font = "700 13px system-ui, -apple-system, sans-serif";
        ctx.fillText(sec, w / 2, 62);
      }
      return;
    }
    if (stage.subPhase === "collect_food") {
      drawHillsideCrowdBand(ctx, w, h * 0.54);
      drawJesusActor(ctx, w * 0.78, h * 0.59, 98, "idle", timeSec, red);
      drawBoyActor(ctx, w * 0.16, h * 0.61, 82, "idle", timeSec, red);
      drawLayeredBasket(ctx, w * 0.5, h * 0.52, 86, stage.loavesCollected, stage.fishCollected);
      const nextHint = stage.foodItems.find((f) => !f.collected);
      for (let i = 0; i < stage.foodItems.length; i++) {
        const f = stage.foodItems[i];
        if (f.collected) {
          continue;
        }
        const fx = f.x * w;
        const fy = f.y * h;
        if (state.ageMode === "explorer" && nextHint && nextHint.id === f.id) {
          drawFocusRing(ctx, fx, fy, 26, 20, timeSec, red);
        }
        if (f.kind === "loaf") {
          drawDistinctLoaf(ctx, fx, fy, 1.25, f.variantIndex);
        } else {
          drawDistinctFish(ctx, fx, fy, 1.25, f.variantIndex);
        }
      }
      if (stage.doveRescueTimer > 0 && nextHint) {
        drawDoveActor(ctx, nextHint.x * w + 28, nextHint.y * h - 32, 68, "guide", timeSec, red);
      }
      drawRoundedRect(ctx, 20, 14, w - 40, 42, 14);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      drawBarleyLoaf(ctx, 64, 35, 0.72);
      drawFish(ctx, 248, 35, 0.72);
      ctx.textAlign = "left";
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "800 14px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        formatPrimary(UI_TEXT.s1BreadUnit, state.langMode) + " " + String(stage.loavesCollected) + " / 5",
        88,
        40
      );
      ctx.fillText(
        formatPrimary(UI_TEXT.s1FishUnit, state.langMode) + " " + String(stage.fishCollected) + " / 2",
        274,
        40
      );
      return;
    }
    if (stage.subPhase === "offer_basket") {
      drawHillsideCrowdBand(ctx, w, h * 0.55);
      drawBoyActor(ctx, w * 0.31, h * 0.86, 134, "offer", timeSec, red);
      drawJesusActor(ctx, w * 0.69, h * 0.86, 184, "receive", timeSec, red);
      drawLayeredBasket(ctx, w * 0.48, h * 0.67, 88, 5, 2);
      drawFocusRing(ctx, w * 0.48, h * 0.67, 50, 32, timeSec, red);
      drawDoveActor(ctx, w * 0.16, h * 0.3, 72, "perch", timeSec, red, true);
      return;
    }
    if (stage.subPhase === "give_thanks") {
      drawMorningSunbeams(ctx, w * 0.5, 118, 175, timeSec, 0.34, red);
      drawJesusActor(ctx, w * 0.56, h * 0.85, 206, "give_thanks", timeSec, red);
      drawBoyActor(ctx, w * 0.24, h * 0.86, 128, "smile", timeSec, red);
      drawLayeredBasket(ctx, w * 0.4, h * 0.82, 76, 4, 2);
      if (stage.prayGlowTimer > 0) {
        drawHeartBurst(ctx, w * 0.56, 110, stage.prayGlowTimer / 1.6, timeSec);
      }
      const johnRef = getVerseById("john_6_11").reference;
      drawRoundedRect(ctx, 28, 16, w - 56, 66, 14);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(johnRef, state.langMode), w / 2, 41);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.s1TapPrayCanvas, state.langMode), w / 2, 63);
      return;
    }
    if (stage.subPhase === "share_food") {
      drawJesusActor(ctx, w * 0.5, h * 0.54, 102, "share_bread", timeSec, red);
      for (let i = 0; i < stage.families.length; i++) {
        const fam = stage.families[i];
        drawReceivingFamily(
          ctx,
          fam.x * w,
          fam.y * h,
          0.92,
          fam.variant,
          fam.servedCount > 0 || fam.smileTimer > 0,
          timeSec + i,
          red
        );
        if (stage.basketFoodReady > 0 && fam.servedCount === 0) {
          drawFocusRing(ctx, fam.x * w, fam.y * h - 22, 34, 22, timeSec, red);
        }
      }
      for (let i = 0; i < stage.items.length; i++) {
        const it = stage.items[i];
        const ix = it.x * w;
        const iy = it.y * h;
        if (it.itemType === "loaf") {
          drawDistinctLoaf(ctx, ix, iy, 1.05, it.id % 5);
        } else if (it.itemType === "fish") {
          drawDistinctFish(ctx, ix, iy, 1.05, it.id % 2);
        } else if (it.itemType === "gust") {
          drawWindGustLeaf(ctx, ix, iy, 1.05, timeSec);
        } else {
          drawBlessingToken(ctx, ix, iy, 1, timeSec);
        }
      }
      if (stage.doveRescueTimer > 0) {
        const p = 1 - stage.doveRescueTimer / 0.95;
        const dx = stage.doveRescueX * w + (stage.basketX * w - stage.doveRescueX * w) * p;
        const dy = h * (0.82 - Math.sin(p * Math.PI) * 0.14);
        drawDoveActor(ctx, dx, dy, 66, "glide", timeSec * 1.6, red);
      }
      const wobbleX = stage.wobbleTimer > 0 && !red ? Math.sin(timeSec * 44) * 7 : 0;
      drawLayeredBasket(
        ctx,
        stage.basketX * w + wobbleX,
        h * 0.77,
        86,
        Math.min(5, stage.basketFoodReady),
        stage.basketFoodReady > 0 ? 1 : 0
      );
      if (state.ageMode === "adventurer") {
        drawAdventurerTimerAndCombo(ctx, w, stage.timeLeftSec, stage.totalTimeSec, stage.streak);
      }
      if (stage.lastPopTimer > 0 && stage.lastPopKey) {
        const pop = UI_TEXT[stage.lastPopKey];
        drawSpeechBubble(
          ctx,
          stage.basketX * w,
          h * 0.52,
          formatPrimary(pop, state.langMode),
          formatSecondary(pop, state.langMode),
          w,
          stage.basketX * w
        );
      }
      return;
    }
    if (stage.subPhase === "gather_leftovers") {
      drawJesusActor(ctx, w * 0.24, h * 0.62, 114, "smile", timeSec, red);
      drawBoyActor(ctx, w * 0.78, h * 0.64, 88, "smile", timeSec, red, true);
      for (let i = 0; i < stage.leftoverGroups.length; i++) {
        const grp = stage.leftoverGroups[i];
        const gx = grp.x * w;
        const gy = grp.y * h;
        if (!grp.collected) {
          drawFocusRing(ctx, gx, gy, 36, 24, timeSec, red);
          drawDistinctLoaf(ctx, gx - 10, gy, 1, i);
          drawDistinctLoaf(ctx, gx + 10, gy + 4, 1, (i + 1) % 5);
        } else {
          drawWovenBasket(ctx, gx, gy, 0.85, 4);
        }
      }
      drawRoundedRect(ctx, 20, 14, w - 40, 42, 14);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "800 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        formatPrimary(UI_TEXT.s1BasketsUnit, state.langMode) + " " + String(stage.leftoverBaskets) + " / 12",
        w / 2,
        40
      );
      return;
    }
    if (stage.subPhase === "reveal_miracle") {
      drawHillsideCrowdBand(ctx, w, h * 0.52);
      drawJesusActor(ctx, w * 0.44, h * 0.56, 118, "bless", timeSec, red);
      drawBoyActor(ctx, w * 0.26, h * 0.57, 84, "smile", timeSec, red);
      drawReceivingFamily(ctx, w * 0.76, h * 0.56, 0.76, "a", true, timeSec, red);
      for (let i = 0; i < REVEAL_BASKET_GRID.length; i++) {
        const cell = REVEAL_BASKET_GRID[i];
        drawWovenBasket(ctx, cell.xNorm * w, cell.yNorm * h, 0.72, 4);
      }
      drawRoundedRect(ctx, 20, 12, w - 40, 40, 14);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.s1BasketsUnit, state.langMode) + ": 12 / 12", w / 2, 37);
      return;
    }
    drawJesusActor(ctx, w * 0.3, h * 0.62, 134, "smile", timeSec, red);
    drawBoyActor(ctx, w * 0.68, h * 0.63, 96, "smile", timeSec, red, true);
    drawRoundedRect(ctx, 26, 250, w - 52, 152, 16);
    ctx.fillStyle = "rgba(255, 243, 216, 0.96)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    const john = getVerseById("john_6_11");
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "800 16px system-ui, -apple-system, sans-serif";
    ctx.fillText(formatPrimary(john.reference, state.langMode), w / 2, 282);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = "700 14px system-ui, -apple-system, sans-serif";
    ctx.fillText(formatPrimary(UI_TEXT.s1ShareTodayQ, state.langMode), w / 2, 326);
    const secQ = formatSecondary(UI_TEXT.s1ShareTodayQ, state.langMode);
    if (secQ) {
      ctx.fillStyle = PALETTE.mutedInk;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(secQ, w / 2, 354);
    }
  }
  function renderRunBackPlay(ctx, state, stage, w, h, timeSec) {
    const red = state.reducedMotion;
    drawLayeredGalileeScene(ctx, w, h, timeSec, red, { showTree: false });
    if (stage.subPhase === "turn_decision" || stage.subPhase === "return_walk" || stage.subPhase === "bow_scripture") {
      drawMorningSunbeams(ctx, w * 0.5, 130, 180, timeSec, 0.32, red);
      ctx.fillStyle = "#EAD1A6";
      ctx.beginPath();
      ctx.moveTo(w * 0.38, 175);
      ctx.lineTo(w * 0.62, 175);
      ctx.lineTo(w * 0.84, h);
      ctx.lineTo(w * 0.16, h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PALETTE.sandalwood;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const ox = w * (0.64 + i % 3 * 0.07);
        const oy = 165 + Math.floor(i / 3) * 14;
        drawChildFriend(ctx, ox, oy, 0.32, i % 2 === 0 ? "#D8C6A8" : "#B59E7D", false, timeSec);
      }
      const p = stage.turnBackProgress / 100;
      const ty = h - 38 - p * (h - 236);
      const stepCount = stage.footprintsStepped;
      for (let i = 0; i < stage.footprintsTotal; i++) {
        const fy = h - 30 - i * 34;
        const fx = w * 0.5 + (i % 2 === 0 ? -13 : 13);
        if (i < stepCount) {
          drawGoldenFootprint(ctx, fx, fy, 1, i % 2 === 0 ? -0.15 : 0.15);
        } else if (stage.subPhase === "return_walk") {
          drawFocusRing(ctx, fx, fy, 11, 14, timeSec, red);
        }
      }
      drawJesusActor(ctx, w * 0.5, 198, 138, stage.subPhase === "bow_scripture" ? "bless" : "welcome", timeSec, red);
      drawSamaritanTraveler(
        ctx,
        w * 0.5,
        stage.subPhase === "bow_scripture" ? 214 : ty,
        stage.subPhase === "bow_scripture" ? 1 : 1.08 - p * 0.16,
        stage.subPhase === "bow_scripture" ? "bow" : stage.hasTurned ? "turn" : "walk",
        timeSec,
        red
      );
      if (stage.subPhase === "bow_scripture") {
        const luke = getVerseById("luke_17_15_16");
        drawRoundedRect(ctx, 22, 260, w - 44, 152, 16);
        ctx.fillStyle = "rgba(255, 243, 216, 0.95)";
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = PALETTE.ink;
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillStyle = PALETTE.terracottaDark;
        ctx.font = "800 15px system-ui, -apple-system, sans-serif";
        ctx.fillText(formatPrimary(luke.reference, state.langMode), w / 2, 290);
        ctx.fillStyle = PALETTE.ink;
        ctx.font = "700 13px system-ui, -apple-system, sans-serif";
        ctx.fillText(formatPrimary(UI_TEXT.s2BowPrompt, state.langMode).slice(0, 48), w / 2, 330);
      }
      return;
    }
    ctx.fillStyle = "#EAD1A6";
    ctx.beginPath();
    ctx.moveTo(w * 0.28, 105);
    ctx.lineTo(w * 0.72, 105);
    ctx.lineTo(w * 0.92, h);
    ctx.lineTo(w * 0.08, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.sandalwood;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.save();
    ctx.setLineDash([12, 12]);
    ctx.strokeStyle = "#C59D6B";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.43, 110);
    ctx.lineTo(w * 0.36, h);
    ctx.moveTo(w * 0.57, 110);
    ctx.lineTo(w * 0.64, h);
    ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 9; i++) {
      const cx = w * (0.34 + i % 3 * 0.14);
      const cy = 96 + Math.floor(i / 3) * 14;
      drawChildFriend(ctx, cx, cy, 0.34, i % 2 === 0 ? "#D8C6A8" : "#B59E7D", stage.healedOnRoad, timeSec + i);
    }
    const laneX = [w * 0.24, w * 0.5, w * 0.76];
    for (let i = 0; i < stage.items.length; i++) {
      const it = stage.items[i];
      const x = laneX[it.lane];
      const y = 100 + it.y * (h - 115);
      if (it.itemType === "sparkle") {
        drawBlessingToken(ctx, x, y, 0.95, timeSec + i);
      } else if (it.itemType === "cart") {
        drawMarketCart(ctx, x, y, 0.95);
      } else if (it.itemType === "sheep") {
        drawLittleSheep(ctx, x, y, 0.95, red ? 0 : timeSec);
      } else {
        drawToyBlock(ctx, x, y, 0.95);
      }
    }
    const wobbleX = stage.wobbleTimer > 0 && !red ? Math.sin(timeSec * 42) * 7 : 0;
    drawSamaritanTraveler(ctx, laneX[stage.lane] + wobbleX, h - 22, 1, "walk", timeSec, red);
    if (state.ageMode === "adventurer") {
      drawAdventurerTimerAndCombo(ctx, w, stage.timeLeftSec, stage.totalTimeSec, stage.streak);
    }
    if (stage.lastPopTimer > 0 && stage.lastPopKey) {
      const pop = UI_TEXT[stage.lastPopKey];
      drawSpeechBubble(
        ctx,
        laneX[stage.lane],
        h - 156,
        formatPrimary(pop, state.langMode),
        formatSecondary(pop, state.langMode),
        w,
        laneX[stage.lane]
      );
    }
  }
  function renderDavidHarpPlay(ctx, state, stage, w, h, timeSec) {
    const red = state.reducedMotion;
    if (stage.subPhase === "david_pasture") {
      drawPastureSunsetBackdrop(ctx, w, h, timeSec, red);
      drawPastureEnsemble(ctx, w, h * 0.72, timeSec, red);
      drawGoldenHarp(ctx, w * 0.53, h * 0.65, 1.35, red ? 0 : timeSec);
      drawRoundedRect(ctx, 24, 18, w - 48, 68, 16);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.s3PastureNote, state.langMode).slice(0, 52), w / 2, 46);
      const sec = formatSecondary(UI_TEXT.s3PastureNote, state.langMode);
      if (sec) {
        ctx.fillStyle = PALETTE.terracottaDark;
        ctx.font = "700 12px system-ui, -apple-system, sans-serif";
        ctx.fillText(sec.slice(0, 32), w / 2, 68);
      }
      return;
    }
    if (stage.subPhase === "page_to_today") {
      drawLayeredGalileeScene(ctx, w, h, timeSec, red);
      drawJesusActor(ctx, w * 0.32, h * 0.72, 152, "welcome", timeSec, red);
      drawBoyActor(ctx, w * 0.62, h * 0.74, 108, "smile", timeSec, red, true);
      drawGoldenHarp(ctx, w * 0.5, h * 0.66, 1.15, red ? 0 : timeSec);
      const ps = getVerseById("psalm_100_4");
      drawRoundedRect(ctx, 24, 18, w - 48, 66, 16);
      ctx.fillStyle = "rgba(255, 243, 216, 0.95)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 16px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(ps.reference, state.langMode), w / 2, 45);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(getHymnScore(stage.songId).title, state.langMode), w / 2, 68);
      return;
    }
    drawPastureSunsetBackdrop(ctx, w, h, timeSec, red);
    const song = getHymnScore(stage.songId);
    const beatHz = song.tempoBpm / 60;
    const musicPulse = state.harpMusic && !state.muted && !red ? 0.5 + 0.5 * Math.sin(stage.songClockSec * Math.PI * 2 * beatHz) : 0;
    drawSunRays(ctx, w * 0.5, 92, 126 + musicPulse * 18, red ? 0 : timeSec, 0.22 + musicPulse * 0.12);
    drawJesusActor(ctx, w * 0.19, 146, 112, "welcome", timeSec, red);
    drawBoyActor(ctx, w * 0.49, 144, 88, "smile", timeSec, red);
    drawGoldenHarp(ctx, w * 0.61, 114 - musicPulse * 2, 0.88 + musicPulse * 0.04, red ? 0 : timeSec);
    drawLittleSheep(ctx, w * 0.84, 134 - musicPulse * 3, 1, red ? 0 : timeSec);
    const boardX = 24;
    const boardY = 148;
    const boardW = w - 48;
    const boardH = h - 164;
    drawRoundedRect(ctx, boardX + 2, boardY + 4, boardW, boardH, 20);
    ctx.fillStyle = "rgba(56, 36, 20, 0.16)";
    ctx.fill();
    drawRoundedRect(ctx, boardX, boardY, boardW, boardH, 20);
    const boardGrad = ctx.createLinearGradient(boardX, boardY, boardX, boardY + boardH);
    boardGrad.addColorStop(0, "#FFFDF7");
    boardGrad.addColorStop(1, "#F9E7C4");
    ctx.fillStyle = boardGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    drawRoundedRect(ctx, boardX - 4, boardY - 4, boardW + 8, 16, 8);
    const barGrad = ctx.createLinearGradient(boardX, boardY - 4, boardX, boardY + 12);
    barGrad.addColorStop(0, "#E7B454");
    barGrad.addColorStop(1, "#B0732C");
    ctx.fillStyle = barGrad;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    const zoneCenterY = boardY + boardH * 0.78;
    const zoneH = state.ageMode === "explorer" ? 62 : 38;
    drawRoundedRect(ctx, boardX + 10, zoneCenterY - zoneH / 2, boardW - 20, zoneH, 14);
    const zoneGrad = ctx.createLinearGradient(boardX, zoneCenterY - zoneH / 2, boardX, zoneCenterY + zoneH / 2);
    zoneGrad.addColorStop(0, "rgba(255, 236, 158, 0.52)");
    zoneGrad.addColorStop(1, "rgba(246, 196, 83, 0.28)");
    ctx.fillStyle = zoneGrad;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.warmGold;
    ctx.stroke();
    const specs = state.ageMode === "explorer" ? HARP_STRING_SPECS : HARP_FULL_SPECS;
    const numStrings = specs.length;
    const colW = boardW / numStrings;
    for (let i = 0; i < numStrings; i++) {
      const spec = specs[i];
      const sx = boardX + colW * (i + 0.5);
      const glow = stage.stringGlow[i] || 0;
      const vibrate = glow > 0 && !red ? Math.sin(timeSec * 55) * 4 * (glow / 0.45) : 0;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, boardY + 14);
      ctx.quadraticCurveTo(sx + vibrate, boardY + boardH * 0.5, sx, boardY + boardH - 26);
      ctx.strokeStyle = glow > 0 ? PALETTE.sunGold : spec.color;
      ctx.lineWidth = glow > 0 ? 5.2 : 2.8;
      ctx.stroke();
      if (glow > 0) {
        ctx.beginPath();
        safeArc(ctx, sx, zoneCenterY, 20 + (0.45 - glow) * 28, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(246, 196, 83, " + (glow * 1.4).toFixed(2) + ")";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.beginPath();
      safeArc(ctx, sx, zoneCenterY, glow > 0 ? 15 : 11, 0, Math.PI * 2);
      ctx.fillStyle = glow > 0 ? "rgba(246, 196, 83, 0.75)" : "rgba(255, 253, 247, 0.9)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = spec.color;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.ink;
      ctx.font = numStrings > 4 ? "800 10px system-ui, -apple-system, sans-serif" : "800 12px system-ui, -apple-system, sans-serif";
      ctx.fillText(spec.noteLabel, sx, boardY + boardH - 8);
      ctx.restore();
    }
    for (let i = 0; i < stage.notes.length; i++) {
      const n = stage.notes[i];
      if (n.hit || n.missed || n.y < 0.02 || n.y > 0.98) {
        continue;
      }
      const spec = specs[n.stringIndex % numStrings];
      const nx = boardX + colW * (n.stringIndex % numStrings + 0.5);
      const ny = boardY + 14 + n.y * (boardH - 40);
      drawMusicNote(ctx, nx, ny, numStrings > 4 ? 0.85 : 1, spec.color, n.golden);
    }
    if (stage.doveRescueTimer > 0) {
      drawDoveActor(ctx, stage.doveRescueX * w, zoneCenterY - 18, 56, "guide", timeSec * 1.6, red);
    }
    if (state.ageMode === "adventurer") {
      drawAdventurerTimerAndCombo(ctx, w, stage.timeLeftSec, stage.totalTimeSec, stage.streak);
    }
    if (stage.lastPopTimer > 0 && stage.lastPopKey) {
      const pop = UI_TEXT[stage.lastPopKey];
      drawSpeechBubble(
        ctx,
        w * 0.5,
        154,
        formatPrimary(pop, state.langMode),
        formatSecondary(pop, state.langMode),
        w
      );
    }
  }
  function renderMusicRoom(ctx, state, w, h, timeSec) {
    const red = state.reducedMotion;
    drawPastureSunsetBackdrop(ctx, w, h, timeSec, red);
    const song = getHymnScore(state.musicRoom.songId);
    drawJesusActor(ctx, w * 0.19, 146, 110, "smile", timeSec, red);
    drawBoyActor(ctx, w * 0.5, 144, 84, "smile", timeSec, red);
    drawLittleSheep(ctx, w * 0.82, 134, 1, red ? 0 : timeSec);
    const boardX = 22;
    const boardY = 152;
    const boardW = w - 44;
    const boardH = h - 170;
    drawRoundedRect(ctx, boardX, boardY, boardW, boardH, 18);
    ctx.fillStyle = "rgba(255, 250, 236, 0.96)";
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "800 15px system-ui, -apple-system, sans-serif";
    ctx.fillText(formatPrimary(song.title, state.langMode), w / 2, boardY + 26);
    const colW = boardW / 8;
    const activeNote = song.notes[state.musicRoom.activeNoteIndex];
    for (let i = 0; i < 8; i++) {
      const spec = HARP_FULL_SPECS[i];
      const sx = boardX + colW * (i + 0.5);
      const glow = state.musicRoom.stringGlow[i] || 0;
      const isGuided = state.musicRoom.mode === "learn" && activeNote && activeNote.string8 === i;
      const vib = glow > 0 && !red ? Math.sin(timeSec * 52) * 3.5 : 0;
      ctx.beginPath();
      ctx.moveTo(sx, boardY + 42);
      ctx.quadraticCurveTo(sx + vib, boardY + boardH * 0.58, sx, boardY + boardH - 30);
      ctx.strokeStyle = glow > 0 || isGuided ? PALETTE.sunGold : spec.color;
      ctx.lineWidth = glow > 0 || isGuided ? 5 : 2.6;
      ctx.stroke();
      ctx.beginPath();
      safeArc(ctx, sx, boardY + boardH * 0.72, glow > 0 || isGuided ? 14 : 10, 0, Math.PI * 2);
      ctx.fillStyle = isGuided ? "rgba(246, 196, 83, 0.8)" : "rgba(255, 253, 247, 0.92)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = spec.color;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "800 10px system-ui, -apple-system, sans-serif";
      ctx.fillText(spec.noteLabel, sx, boardY + boardH - 12);
    }
  }
  function renderVerseBuilderPlay(ctx, state, stage, w, h, timeSec) {
    const red = state.reducedMotion;
    drawLayeredGalileeScene(ctx, w, h, timeSec, red);
    drawJesusActor(ctx, w * 0.2, 184, 118, "welcome", timeSec, red);
    drawRoundedRect(ctx, 24, 188, w - 44, h - 208, 18);
    ctx.fillStyle = "rgba(56, 36, 20, 0.14)";
    ctx.fill();
    drawRoundedRect(ctx, 22, 184, w - 44, h - 208, 18);
    const scrollGrad = ctx.createLinearGradient(22, 184, 22, h - 24);
    scrollGrad.addColorStop(0, "#FFFDF7");
    scrollGrad.addColorStop(0.5, "#FFF3D8");
    scrollGrad.addColorStop(1, "#F5DFB6");
    ctx.fillStyle = scrollGrad;
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    drawRoundedRect(ctx, 13, 178, 12, h - 196, 6);
    ctx.fillStyle = "#B87A4B";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    drawRoundedRect(ctx, w - 25, 178, 12, h - 196, 6);
    ctx.fillStyle = "#B87A4B";
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 30, 191, w - 60, h - 222, 12);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "rgba(229, 169, 59, 0.65)";
    ctx.stroke();
    if (stage.subPhase === "listen_reveal") {
      const verseId2 = stage.verseQueue[stage.verseCursor];
      const verse2 = getVerseById(verseId2);
      const tiles2 = getVerseTiles(verseId2, state.ageMode);
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 17px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(verse2.reference, state.langMode), w / 2, 218);
      const cueCount = Math.min(tiles2.length, stage.revealedCueCount);
      const colW = (w - 84) / 2;
      for (let i = 0; i < cueCount; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cx = 36 + col * (colW + 12) + colW / 2;
        const cy = 266 + row * 68;
        drawRoundedRect(ctx, cx - colW / 2, cy - 26, colW, 56, 12);
        ctx.fillStyle = "#FFF4D6";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = PALETTE.sandalwood;
        ctx.stroke();
        drawTileIcon(ctx, tiles2[i].icon, cx - colW * 0.34, cy + 2, 24);
        ctx.fillStyle = PALETTE.ink;
        ctx.font = "700 11px system-ui, -apple-system, sans-serif";
        const lbl = formatPrimary(tiles2[i].text, state.langMode);
        ctx.fillText(lbl.length > 18 ? lbl.slice(0, 17) + "..." : lbl, cx + 14, cy + 5);
      }
      return;
    }
    if (stage.subPhase === "daily_life") {
      const sc = DAILY_LIFE_SCENARIOS[stage.dailyScenarioIndex % DAILY_LIFE_SCENARIOS.length];
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 18px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(sc.title, state.langMode), w / 2, 232);
      if (sc.isHardDay) {
        drawHeart(ctx, w / 2, 294, 24, "#83C5D8");
      } else {
        drawChildFriend(ctx, w * 0.4, 336, 0.9, "#78965B", true, red ? 0 : timeSec);
        drawChildFriend(ctx, w * 0.6, 336, 0.9, "#BD674A", true, red ? 0 : timeSec + 0.5);
      }
      return;
    }
    if (stage.subPhase === "quiz") {
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 18px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.s3QuizKicker, state.langMode), w / 2, 224);
      drawStar(ctx, w / 2 - 48, 286, 18, PALETTE.sunGold);
      drawStar(ctx, w / 2, 274, 24, PALETTE.sunGold);
      drawStar(ctx, w / 2 + 48, 286, 18, PALETTE.sunGold);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        String(stage.quizCursor + 1) + " / " + String(stage.quizQueue.length),
        w / 2,
        344
      );
      return;
    }
    const verseId = stage.verseQueue[stage.verseCursor];
    const verse = getVerseById(verseId);
    const tiles = getVerseTiles(verseId, state.ageMode);
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "800 17px system-ui, -apple-system, sans-serif";
    ctx.fillText(formatPrimary(verse.reference, state.langMode), w / 2, 218);
    const secRef = formatSecondary(verse.reference, state.langMode);
    if (secRef) {
      ctx.fillStyle = PALETTE.mutedInk;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(secRef, w / 2, 236);
    }
    const slotCols = 2;
    const slotW = (w - 84) / slotCols;
    const slotH = tiles.length > 4 ? 46 : 62;
    const startY = secRef ? 250 : 242;
    for (let i = 0; i < tiles.length; i++) {
      const col = i % slotCols;
      const row = Math.floor(i / slotCols);
      const sx = 36 + col * (slotW + 12);
      const sy = startY + row * (slotH + 10);
      const isPlaced = i < stage.placedTileIds.length;
      const isNext = i === stage.placedTileIds.length;
      drawRoundedRect(ctx, sx, sy, slotW, slotH, 12);
      ctx.fillStyle = isPlaced ? "#FCE7B2" : isNext && state.ageMode === "explorer" ? "#FFF2CC" : "#F6EBDC";
      ctx.fill();
      ctx.lineWidth = isNext && state.ageMode === "explorer" ? 2.8 : 2;
      ctx.strokeStyle = isNext && state.ageMode === "explorer" ? PALETTE.terracotta : PALETTE.sandalwood;
      ctx.stroke();
      ctx.textAlign = "center";
      if (isPlaced) {
        const t = tiles[i];
        ctx.fillStyle = PALETTE.ink;
        ctx.font = "700 12px system-ui, -apple-system, sans-serif";
        const label = formatPrimary(t.text, state.langMode);
        ctx.fillText(label.length > 22 ? label.slice(0, 21) + "..." : label, sx + slotW / 2, sy + slotH * 0.44);
        const sec = formatSecondary(t.text, state.langMode);
        if (sec) {
          ctx.fillStyle = PALETTE.mutedInk;
          ctx.font = "600 11px system-ui, -apple-system, sans-serif";
          ctx.fillText(sec.length > 14 ? sec.slice(0, 13) + "..." : sec, sx + slotW / 2, sy + slotH * 0.78);
        }
      } else {
        ctx.fillStyle = PALETTE.mutedInk;
        ctx.font = "800 14px system-ui, -apple-system, sans-serif";
        ctx.fillText("#" + String(i + 1), sx + slotW / 2, sy + slotH * 0.58);
      }
    }
  }
  function renderGospelSpread(ctx, state, w, h, timeSec) {
    const red = state.reducedMotion;
    const slide = state.gospelSpread ? state.gospelSpread.slideIndex : 0;
    if (slide === 0) {
      drawLayeredGalileeScene(ctx, w, h, timeSec, red);
      drawMorningSunbeams(ctx, w * 0.5, 130, 165, timeSec, 0.28, red);
      drawJesusActor(ctx, w * 0.42, h * 0.78, 172, "welcome", timeSec, red);
      drawBoyActor(ctx, w * 0.68, h * 0.8, 114, "smile", timeSec, red, true);
    } else if (slide === 1) {
      drawPastureSunsetBackdrop(ctx, w, h, timeSec, red);
      drawCross(ctx, w * 0.5, h * 0.42, 46, "#6E4A2E");
    } else {
      const dawn = ctx.createLinearGradient(0, 0, 0, h);
      dawn.addColorStop(0, "#FFE4A3");
      dawn.addColorStop(0.55, "#FFF3D8");
      dawn.addColorStop(1, "#78965B");
      ctx.fillStyle = dawn;
      ctx.fillRect(0, 0, w, h);
      drawMorningSunbeams(ctx, w * 0.5, h * 0.24, 210, timeSec, 0.42, red);
      ctx.fillStyle = "#B8A58E";
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      safeArc(ctx, w * 0.46, h * 0.66, 98, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#5B4A3C";
      ctx.beginPath();
      safeArc(ctx, w * 0.46, h * 0.66, 42, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#CBBAA2";
      ctx.beginPath();
      safeArc(ctx, w * 0.66, h * 0.63, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    drawRoundedRect(ctx, 24, 16, w - 48, 56, 14);
    ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "800 16px system-ui, -apple-system, sans-serif";
    ctx.fillText(formatPrimary(UI_TEXT.gospelTitle, state.langMode), w / 2, 42);
    ctx.fillStyle = PALETTE.mutedInk;
    ctx.font = "700 11px system-ui, -apple-system, sans-serif";
    ctx.fillText(String(slide + 1) + " / 3", w / 2, 62);
  }
  function renderThankfulBible(ctx, state, w, h, t) {
    const deskImg = sharedAssetStore.getReadyImage("window_table");
    if (deskImg) {
      ctx.drawImage(deskImg, 0, 0, w, h);
      ctx.fillStyle = "rgba(255, 243, 216, 0.22)";
      ctx.fillRect(0, 0, w, h);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, PALETTE.parchment);
      grad.addColorStop(0.55, "#F2DFC0");
      grad.addColorStop(1, "#D6B083");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }
    drawMorningSunbeams(ctx, w * 0.25, 90, 140, t, 0.22, state.reducedMotion);
    drawRoundedRect(ctx, 26, 26, w - 52, h - 52, 22);
    ctx.fillStyle = "#2E4F74";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    drawRoundedRect(ctx, 40, 38, w / 2 - 44, h - 76, 12);
    ctx.fillStyle = PALETTE.robeCream;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "#C8AF88";
    ctx.stroke();
    drawRoundedRect(ctx, w / 2 + 4, 38, w / 2 - 44, h - 76, 12);
    ctx.fillStyle = PALETTE.robeCream;
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#9D805B";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2, 42);
    ctx.lineTo(w / 2, h - 42);
    ctx.stroke();
    ctx.fillStyle = PALETTE.sashCrimson;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 8, 34);
    ctx.lineTo(w / 2 + 8, 34);
    ctx.lineTo(w / 2 + 8, h - 24);
    ctx.lineTo(w / 2, h - 36);
    ctx.lineTo(w / 2 - 8, h - 24);
    ctx.closePath();
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "800 18px system-ui, -apple-system, sans-serif";
    ctx.fillText(formatPrimary(UI_TEXT.bibleTitle, state.langMode), w * 0.27, 74);
    const tab = state.thankfulBible.tab;
    const unlockedVerses = state.savedVerses.length > 0 ? state.savedVerses : state.unlockedVerses;
    if (tab === "stories") {
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.bibleTabStories, state.langMode), w * 0.27, 98);
      drawDoveActor(ctx, w * 0.27, 174, 72, "perch", t, state.reducedMotion, true);
      drawHeart(ctx, w * 0.27, 250, 14, PALETTE.sashCrimson);
      ctx.fillStyle = PALETTE.mutedInk;
      ctx.font = "600 12px system-ui, -apple-system, sans-serif";
      ctx.fillText(String(state.unlockedStories.length) + " / " + String(STAGE_SEQUENCE.length), w * 0.27, 286);
      for (let i = 0; i < STAGE_SEQUENCE.length; i++) {
        const sId = STAGE_SEQUENCE[i];
        const unlocked = state.unlockedStories.indexOf(sId) >= 0;
        const best = state.bestScores[sId];
        const y = 62 + i * 76;
        drawRoundedRect(ctx, w * 0.54, y, w * 0.39, 64, 12);
        ctx.fillStyle = unlocked ? "#FFF7E5" : "#EFE3CC";
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = unlocked ? PALETTE.sunGold : "#B8A58B";
        ctx.stroke();
        ctx.textAlign = "left";
        ctx.fillStyle = unlocked ? PALETTE.ink : PALETTE.mutedInk;
        ctx.font = "800 13px system-ui, -apple-system, sans-serif";
        ctx.fillText(formatPrimary(STAGE_TEXT[sId].shortTitle, state.langMode), w * 0.565, y + 26);
        if (unlocked) {
          const starCount = best ? best.stars : 3;
          for (let st = 0; st < 3; st++) {
            drawStar(ctx, w * 0.575 + st * 22, y + 46, 8, st < starCount ? PALETTE.sunGold : "#D5C5AA");
          }
        } else {
          ctx.fillStyle = PALETTE.mutedInk;
          ctx.font = "600 11px system-ui, -apple-system, sans-serif";
          ctx.fillText(formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode), w * 0.565, y + 48);
        }
      }
    } else if (tab === "verses") {
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.bibleTabVerses, state.langMode), w * 0.27, 98);
      drawTileIcon(ctx, "scroll", w * 0.27, 178, 32);
      ctx.fillStyle = PALETTE.mutedInk;
      ctx.font = "600 12px system-ui, -apple-system, sans-serif";
      ctx.fillText(String(unlockedVerses.length) + " / " + String(VERSE_ORDER.length), w * 0.27, 250);
      for (let i = 0; i < VERSE_ORDER.length; i++) {
        const vId = VERSE_ORDER[i];
        const unlocked = unlockedVerses.indexOf(vId) >= 0;
        const v = getVerseById(vId);
        const y = 58 + i * 62;
        drawRoundedRect(ctx, w * 0.54, y, w * 0.39, 52, 10);
        ctx.fillStyle = unlocked ? "#FFF7E5" : "#EFE3CC";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = unlocked ? PALETTE.oliveGreen : "#B8A58B";
        ctx.stroke();
        ctx.textAlign = "left";
        ctx.fillStyle = unlocked ? PALETTE.oliveDark : PALETTE.mutedInk;
        ctx.font = "800 12px system-ui, -apple-system, sans-serif";
        ctx.fillText(formatPrimary(v.reference, state.langMode), w * 0.565, y + 22);
        ctx.fillStyle = unlocked ? PALETTE.ink : PALETTE.mutedInk;
        ctx.font = "600 10.5px system-ui, -apple-system, sans-serif";
        const snippet = unlocked ? formatPrimary(v.text, state.langMode).slice(0, 28) + "..." : formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode);
        ctx.fillText(snippet, w * 0.565, y + 40);
      }
    } else if (tab === "songs") {
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.bibleTabSongs, state.langMode), w * 0.27, 98);
      drawGoldenHarp(ctx, w * 0.27, 186, 1, t);
      drawMusicNote(ctx, w * 0.21, 134, 9, PALETTE.sunGold);
      drawMusicNote(ctx, w * 0.33, 128, 9, PALETTE.sashCrimson);
      for (let i = 0; i < HYMN_SCORES.length; i++) {
        const song = HYMN_SCORES[i];
        const unlocked = state.unlockedSongs.indexOf(song.id) >= 0;
        const y = 62 + i * 76;
        drawRoundedRect(ctx, w * 0.54, y, w * 0.39, 64, 12);
        ctx.fillStyle = unlocked ? "#FFF7E5" : "#EFE3CC";
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = unlocked ? PALETTE.skyAccent : "#B8A58B";
        ctx.stroke();
        ctx.textAlign = "left";
        ctx.fillStyle = unlocked ? PALETTE.ink : PALETTE.mutedInk;
        ctx.font = "800 12.5px system-ui, -apple-system, sans-serif";
        ctx.fillText(formatPrimary(song.title, state.langMode), w * 0.565, y + 28);
        ctx.fillStyle = unlocked ? PALETTE.skyAccent : PALETTE.mutedInk;
        ctx.font = "600 11px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          unlocked ? String(song.tempoBpm) + " BPM | " + song.meter : formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode),
          w * 0.565,
          y + 48
        );
      }
    } else {
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(UI_TEXT.bibleTabKindness, state.langMode), w * 0.27, 98);
      drawLeaf(ctx, w * 0.22, 168, 16, "gold", -0.35);
      drawLeaf(ctx, w * 0.32, 174, 16, "olive", 0.35);
      drawLeaf(ctx, w * 0.27, 214, 16, "crimson", 0.1);
      ctx.fillStyle = PALETTE.mutedInk;
      ctx.font = "600 11.5px system-ui, -apple-system, sans-serif";
      ctx.fillText(String(state.gardenDecorations.length) + " / 8", w * 0.27, 266);
      for (let i = 0; i < KINDNESS_IDEAS.length; i++) {
        const y = 58 + i * 62;
        drawRoundedRect(ctx, w * 0.54, y, w * 0.39, 52, 10);
        ctx.fillStyle = "#FFF7E5";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = PALETTE.oliveGreen;
        ctx.stroke();
        drawLeaf(ctx, w * 0.568, y + 26, 9, i % 2 === 0 ? "gold" : "olive", 0.2);
        ctx.textAlign = "left";
        ctx.fillStyle = PALETTE.ink;
        ctx.font = "600 11px system-ui, -apple-system, sans-serif";
        ctx.fillText(formatPrimary(KINDNESS_IDEAS[i], state.langMode).slice(0, 32) + "...", w * 0.59, y + 30);
      }
    }
  }
  function renderStageCanvas(ctx, state) {
    const w = STAGE_LOGICAL_W;
    const h = STAGE_LOGICAL_H;
    const t = state.reducedMotion ? 0 : state.elapsedSec;
    ctx.clearRect(0, 0, w, h);
    if (state.phase === "opening") {
      renderOpeningScene(ctx, state, w, h);
      drawStorybookFrame(ctx, w, h);
      return;
    }
    if (state.phase === "music_room") {
      renderMusicRoom(ctx, state, w, h, t);
      drawStorybookFrame(ctx, w, h);
      return;
    }
    if (state.phase === "gospel_spread") {
      renderGospelSpread(ctx, state, w, h, t);
      drawStorybookFrame(ctx, w, h);
      return;
    }
    if (state.phase === "thankful_bible") {
      renderThankfulBible(ctx, state, w, h, t);
      drawStorybookFrame(ctx, w, h);
      return;
    }
    if (state.phase === "title") {
      drawLayeredGalileeScene(ctx, w, h, t, state.reducedMotion, {
        treeRustleTimer: state.treeRustleTimer
      });
      if (state.jesusGlowTimer > 0) {
        drawSunRays(ctx, w * 0.34, h - 120, 120, t, 0.36);
        drawHeartBurst(ctx, w * 0.34, h - 122, state.jesusGlowTimer / 2.4, t);
      }
      drawJesusActor(
        ctx,
        w * 0.32,
        h - 26,
        172,
        state.jesusGlowTimer > 0 ? "bless" : "welcome",
        t,
        state.reducedMotion
      );
      drawBoyActor(
        ctx,
        w * 0.55,
        h - 24,
        118,
        state.friendHopTimer > 0 ? "smile" : "idle",
        t,
        state.reducedMotion
      );
      if (state.friendHopTimer > 0) {
        drawStar(ctx, w * 0.55 - 20, h - 120, 8, PALETTE.sunGold);
        drawStar(ctx, w * 0.55 + 20, h - 116, 8, PALETTE.sunGold);
      }
      drawDoveActor(ctx, w * 0.14, h * 0.33, 66, "perch", t, state.reducedMotion, true);
      drawLayeredBasket(ctx, w * 0.14, h - 42, 68, 3, 1);
      drawFloatingLeaves(ctx, w, h, t, state.reducedMotion);
      drawTitleBanner(ctx, state, w);
      drawEasterOverlay(ctx, state, w, w * 0.32, w * 0.8, w * 0.55, 106);
      drawStorybookFrame(ctx, w, h);
      return;
    }
    if (state.phase === "pass_banner") {
      drawLayeredGalileeScene(ctx, w, h, t, state.reducedMotion);
      drawSunRays(ctx, w * 0.5, 165, 140, t, 0.28);
      drawJesusActor(ctx, w * 0.5, 270, 168, "welcome", t, state.reducedMotion);
      drawFloatingLeaves(ctx, w, h, t, state.reducedMotion);
      drawRoundedRect(ctx, 36, 286, w - 72, 110, 20);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.terracottaDark;
      ctx.font = "800 20px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        formatPrimary(UI_TEXT.friendPrefix, state.langMode) + " " + String(state.activePlayerIndex + 1),
        w / 2,
        332
      );
      const nextStageId = STAGE_SEQUENCE[state.stageIndex];
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 16px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(STAGE_TEXT[nextStageId].title, state.langMode), w / 2, 368);
      return;
    }
    if (state.phase === "stage_intro") {
      drawLayeredGalileeScene(ctx, w, h, t, state.reducedMotion);
      const stageId = STAGE_SEQUENCE[state.stageIndex];
      drawSunRays(ctx, w * 0.5, 175, 145, t, 0.25);
      if (stageId === "loaves_and_fish") {
        drawJesusActor(ctx, w * 0.55, 290, 165, "bless", t, state.reducedMotion);
        drawBoyActor(ctx, w * 0.25, 294, 112, "idle", t, state.reducedMotion);
        drawLayeredBasket(ctx, w * 0.42, 314, 72, 5, 2);
      } else if (stageId === "run_back_to_jesus") {
        drawJesusActor(ctx, w * 0.22, 294, 152, "welcome", t, state.reducedMotion);
        for (let i = 0; i < 9; i++) {
          drawChildFriend(ctx, w * (0.46 + i % 5 * 0.09), 266 + Math.floor(i / 5) * 26, 0.54, i % 2 === 0 ? "#D8C6A8" : "#B59E7D", false, t + i);
        }
        drawSamaritanTraveler(ctx, w * 0.74, 304, 1, "turn", t, state.reducedMotion);
      } else if (stageId === "david_harp") {
        drawJesusActor(ctx, w * 0.25, 292, 152, "welcome", t, state.reducedMotion);
        drawChildFriend(ctx, w * 0.55, 292, 1.02, "#6BA8C9", true, t);
        drawGoldenHarp(ctx, w * 0.68, 266, 1.15, t);
        drawLittleSheep(ctx, w * 0.84, 300, 1.1, t);
        drawMusicNote(ctx, w * 0.56, 178, 1, "#D46A43", true);
        drawMusicNote(ctx, w * 0.72, 162, 0.9, "#6F9463", false);
      } else {
        drawJesusActor(ctx, w * 0.3, 292, 152, "welcome", t, state.reducedMotion);
        drawStar(ctx, w * 0.5, 146, 22, PALETTE.sunGold);
      }
      drawRoundedRect(ctx, 24, 18, w - 48, 66, 16);
      ctx.fillStyle = "rgba(255, 243, 216, 0.94)";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "800 19px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatPrimary(STAGE_TEXT[stageId].title, state.langMode), w / 2, 46);
      const sec = formatSecondary(STAGE_TEXT[stageId].title, state.langMode);
      if (sec) {
        ctx.fillStyle = PALETTE.terracottaDark;
        ctx.font = "700 14px system-ui, -apple-system, sans-serif";
        ctx.fillText(sec, w / 2, 70);
      }
      return;
    }
    if (state.phase === "stage_play" && state.stageState) {
      if (state.stageState.kind === "loaves_and_fish") {
        renderLoavesPlay(ctx, state, state.stageState, w, h, t);
      } else if (state.stageState.kind === "run_back_to_jesus") {
        renderRunBackPlay(ctx, state, state.stageState, w, h, t);
      } else if (state.stageState.kind === "david_harp") {
        renderDavidHarpPlay(ctx, state, state.stageState, w, h, t);
      } else {
        renderVerseBuilderPlay(ctx, state, state.stageState, w, h, t);
      }
      drawStorybookFrame(ctx, w, h);
      return;
    }
    if (state.phase === "stage_complete") {
      drawLayeredGalileeScene(ctx, w, h, t, state.reducedMotion);
      drawSunRays(ctx, w * 0.5, 150, 170, t, 0.34);
      drawJesusActor(ctx, w * 0.5, 278, 168, "bless", t, state.reducedMotion);
      drawFloatingLeaves(ctx, w, h, t, state.reducedMotion);
      const lastRes = state.results[state.results.length - 1];
      const stars = lastRes ? lastRes.stars : 3;
      for (let i = 0; i < 3; i++) {
        drawStar(
          ctx,
          w * 0.5 + (i - 1) * 56,
          74,
          22,
          i < stars ? PALETTE.sunGold : "#E4D7C5"
        );
      }
      if (lastRes) {
        const verse = getVerseById(lastRes.verseUnlocked);
        drawRoundedRect(ctx, 26, 294, w - 52, 118, 18);
        ctx.fillStyle = "rgba(255, 243, 216, 0.95)";
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = PALETTE.ink;
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillStyle = PALETTE.terracottaDark;
        ctx.font = "800 17px system-ui, -apple-system, sans-serif";
        ctx.fillText(formatPrimary(verse.reference, state.langMode), w / 2, 326);
        const sec = formatSecondary(verse.reference, state.langMode);
        if (sec) {
          ctx.fillStyle = PALETTE.mutedInk;
          ctx.font = "700 14px system-ui, -apple-system, sans-serif";
          ctx.fillText(sec, w / 2, 350);
        }
        ctx.fillStyle = PALETTE.ink;
        ctx.font = "700 13px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          formatPrimary(UI_TEXT.starsEarned, state.langMode) + ": " + String(stars) + " / 3",
          w / 2,
          388
        );
      }
      return;
    }
    drawEveningGardenBackdrop(ctx, w, h, t, state.reducedMotion, state.prayers, state.treeRustleTimer);
    if (state.phase === "journey_finale") {
      drawSunRays(ctx, w * 0.5, 128, 185, t, 0.25);
      drawFloatingLeaves(ctx, w, h, t, state.reducedMotion);
    }
    if (state.jesusGlowTimer > 0) {
      drawSunRays(ctx, w * 0.24, h - 118, 115, t, 0.35);
      drawHeartBurst(ctx, w * 0.24, h - 120, state.jesusGlowTimer / 2.4, t);
    }
    drawJesusActor(
      ctx,
      w * 0.22,
      h - 24,
      162,
      state.phase === "journey_finale" || state.jesusGlowTimer > 0 ? "bless" : "listen",
      t,
      state.reducedMotion
    );
    drawBoyActor(
      ctx,
      w * 0.42,
      h - 22,
      108,
      state.friendHopTimer > 0 ? "smile" : "idle",
      t,
      state.reducedMotion
    );
    if (state.friendHopTimer > 0) {
      drawStar(ctx, w * 0.42 - 18, h - 108, 7.5, PALETTE.sunGold);
      drawStar(ctx, w * 0.42 + 18, h - 104, 7.5, PALETTE.sunGold);
    }
    drawEasterOverlay(ctx, state, w, w * 0.22, w * 0.67, w * 0.42, 18);
    drawStorybookFrame(ctx, w, h);
  }

  // thankful_jesus/ts/speech.ts
  function detectLangTag(text, fallback) {
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code >= 19968 && code <= 40959) {
        return "zh-CN";
      }
    }
    return fallback;
  }
  function buildPrayerTreeSegments(prayers, langMode, featuredVerse) {
    const segments = [];
    if (featuredVerse) {
      if (langMode === "en" || langMode === "dual") {
        segments.push({ text: featuredVerse.en, langTag: "en-US" });
      }
      if (langMode === "zh" || langMode === "dual") {
        segments.push({ text: featuredVerse.zh, langTag: "zh-CN" });
      }
    }
    const fallbackTag = langMode === "zh" ? "zh-CN" : "en-US";
    for (let i = 0; i < prayers.length; i++) {
      const p = prayers[i];
      const parts = p.message.split(" / ").map((s) => s.trim()).filter(Boolean);
      if (parts.length === 2) {
        if (langMode === "en" || langMode === "dual") {
          segments.push({ text: p.authorLabel + ": " + parts[0], langTag: detectLangTag(parts[0], "en-US") });
        }
        if (langMode === "zh" || langMode === "dual") {
          segments.push({ text: parts[1], langTag: detectLangTag(parts[1], "zh-CN") });
        }
      } else {
        const combined = p.authorLabel ? p.authorLabel + ": " + p.message : p.message;
        segments.push({ text: combined, langTag: detectLangTag(combined, fallbackTag) });
      }
    }
    return segments;
  }
  function getDefaultHost() {
    if (typeof window === "undefined") {
      return { synth: null, createUtterance: null };
    }
    const win = window;
    if (!win.speechSynthesis || !win.SpeechSynthesisUtterance) {
      return { synth: null, createUtterance: null };
    }
    const UtteranceCtor = win.SpeechSynthesisUtterance;
    return {
      synth: win.speechSynthesis,
      createUtterance: (text) => new UtteranceCtor(text)
    };
  }
  var JourneySpeech = class {
    constructor(host) {
      this.muted = false;
      this.voices = [];
      this.generation = 0;
      this.host = host || getDefaultHost();
      this.refreshVoices();
      if (this.host.synth && "onvoiceschanged" in this.host.synth) {
        this.host.synth.onvoiceschanged = () => {
          this.refreshVoices();
        };
      }
    }
    isSupported() {
      return Boolean(this.host.synth && this.host.createUtterance);
    }
    setMuted(muted) {
      this.muted = muted;
      if (muted) {
        this.stop();
      }
    }
    stop() {
      this.generation += 1;
      if (this.host.synth) {
        try {
          this.host.synth.cancel();
        } catch {
        }
      }
    }
    refreshVoices() {
      if (!this.host.synth || typeof this.host.synth.getVoices !== "function") {
        return;
      }
      try {
        const list = this.host.synth.getVoices();
        if (Array.isArray(list)) {
          this.voices = list;
        }
      } catch {
      }
    }
    speakLocalized(content, langMode) {
      if (this.muted || !this.host.synth || !this.host.createUtterance) {
        return false;
      }
      this.refreshVoices();
      this.stop();
      const token = this.generation;
      if (langMode === "en") {
        return this.speakSingle(content.en, "en-US", 0.92, 1.04, token, null);
      }
      if (langMode === "zh") {
        return this.speakSingle(content.zh, "zh-CN", 0.9, 1.03, token, null);
      }
      return this.speakSingle(content.en, "en-US", 0.92, 1.04, token, () => {
        if (this.muted || this.generation !== token) {
          return;
        }
        this.speakSingle(content.zh, "zh-CN", 0.9, 1.03, token, null);
      });
    }
    speakPlain(text, langTag) {
      return this.speakSequence([{ text, langTag }]);
    }
    speakSequence(segments) {
      if (this.muted || !this.host.synth || !this.host.createUtterance) {
        return false;
      }
      const cleaned = segments.map((s) => ({ text: s.text.trim(), langTag: s.langTag })).filter((s) => s.text.length > 0);
      if (cleaned.length === 0) {
        return false;
      }
      this.refreshVoices();
      this.stop();
      const token = this.generation;
      const runIndex = (idx) => {
        if (this.muted || this.generation !== token || idx >= cleaned.length) {
          return false;
        }
        const seg = cleaned[idx];
        const rate = seg.langTag === "zh-CN" ? 0.9 : 0.92;
        const pitch = seg.langTag === "zh-CN" ? 1.03 : 1.04;
        const hasNext = idx + 1 < cleaned.length;
        return this.speakSingle(
          seg.text,
          seg.langTag,
          rate,
          pitch,
          token,
          hasNext ? () => {
            runIndex(idx + 1);
          } : null
        );
      };
      return runIndex(0);
    }
    pickVoice(langPrefix) {
      if (this.voices.length === 0) {
        return null;
      }
      const preferred = langPrefix === "en" ? ["en-us", "en-gb", "en"] : ["zh-cn", "zh-tw", "zh-hk", "zh"];
      for (let p = 0; p < preferred.length; p++) {
        const prefix = preferred[p];
        let fallbackMatch = null;
        for (let i = 0; i < this.voices.length; i++) {
          const v = this.voices[i];
          const lower = (v.lang || "").toLowerCase();
          if (lower === prefix || lower.startsWith(prefix + "-") || lower.startsWith(prefix + "_")) {
            if (v.localService) {
              return v;
            }
            if (!fallbackMatch) {
              fallbackMatch = v;
            }
          }
        }
        if (fallbackMatch) {
          return fallbackMatch;
        }
      }
      return null;
    }
    speakSingle(text, langTag, rate, pitch, token, onDone) {
      if (!this.host.synth || !this.host.createUtterance) {
        return false;
      }
      const clean = text.trim();
      if (!clean) {
        if (onDone) {
          onDone();
        }
        return false;
      }
      try {
        const utt = this.host.createUtterance(clean);
        utt.lang = langTag;
        utt.rate = rate;
        utt.pitch = pitch;
        const voice = this.pickVoice(langTag === "zh-CN" ? "zh" : "en");
        if (voice) {
          utt.voice = voice;
        }
        utt.onend = () => {
          if (this.generation === token && onDone) {
            onDone();
          }
        };
        utt.onerror = () => {
          if (this.generation === token && onDone) {
            onDone();
          }
        };
        this.host.synth.speak(utt);
        return true;
      } catch {
        return false;
      }
    }
  };

  // thankful_jesus/ts/storage.ts
  var STORAGE_KEY = "thankful_jesus_v2_progress";
  var SCHEMA_VERSION = 2;
  var VALID_STAGES = ["loaves_and_fish", "run_back_to_jesus", "david_harp", "verse_builder"];
  var VALID_VERSES = ["john_6_11", "luke_17_15_16", "psalm_100_4", "psalm_107_1", "thess_5_18"];
  var VALID_SONGS = ["jesus_loves_me", "amazing_grace", "doxology", "what_a_friend"];
  var VALID_DECORATIONS = ["jesus_love", "bible", "family", "church", "food", "healing", "creation", "joy"];
  function createDefaultSavedProgress() {
    return {
      schemaVersion: SCHEMA_VERSION,
      unlockedStories: [],
      unlockedVerses: [],
      unlockedSongs: ["jesus_loves_me"],
      gardenDecorations: [],
      bestScores: {},
      preferences: {
        ageMode: "explorer",
        langMode: "dual",
        muted: false,
        autoRead: false,
        harpMusic: true,
        reducedMotion: false
      }
    };
  }
  function uniqueValid(arr, allowed) {
    if (!Array.isArray(arr)) {
      return [];
    }
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (typeof v === "string" && allowed.indexOf(v) >= 0 && out.indexOf(v) < 0) {
        out.push(v);
      }
    }
    return out;
  }
  function sanitizeLoadedProgress(raw) {
    const def = createDefaultSavedProgress();
    if (!raw || typeof raw !== "object") {
      return def;
    }
    const obj = raw;
    if (obj.schemaVersion !== SCHEMA_VERSION) {
      return def;
    }
    const unlockedStories = uniqueValid(obj.unlockedStories, VALID_STAGES);
    const unlockedVerses = uniqueValid(obj.unlockedVerses, VALID_VERSES);
    const unlockedSongs = uniqueValid(obj.unlockedSongs, VALID_SONGS);
    if (unlockedSongs.indexOf("jesus_loves_me") < 0) {
      unlockedSongs.unshift("jesus_loves_me");
    }
    const gardenDecorations = uniqueValid(obj.gardenDecorations, VALID_DECORATIONS);
    const bestScores = {};
    if (obj.bestScores && typeof obj.bestScores === "object") {
      const bs = obj.bestScores;
      for (let i = 0; i < VALID_STAGES.length; i++) {
        const st = VALID_STAGES[i];
        const rec = bs[st];
        if (rec && typeof rec === "object") {
          const r = rec;
          const stars = typeof r.stars === "number" && Number.isFinite(r.stars) ? Math.max(1, Math.min(3, Math.round(r.stars))) : 1;
          const score = typeof r.score === "number" && Number.isFinite(r.score) ? Math.max(0, Math.round(r.score)) : 0;
          bestScores[st] = { stars, score };
        }
      }
    }
    const prefsObj = obj.preferences && typeof obj.preferences === "object" ? obj.preferences : {};
    return {
      schemaVersion: SCHEMA_VERSION,
      unlockedStories,
      unlockedVerses,
      unlockedSongs,
      gardenDecorations,
      bestScores,
      preferences: {
        ageMode: prefsObj.ageMode === "adventurer" ? "adventurer" : "explorer",
        langMode: prefsObj.langMode === "en" || prefsObj.langMode === "zh" ? prefsObj.langMode : "dual",
        muted: Boolean(prefsObj.muted),
        autoRead: Boolean(prefsObj.autoRead),
        harpMusic: prefsObj.harpMusic === void 0 ? true : Boolean(prefsObj.harpMusic),
        reducedMotion: Boolean(prefsObj.reducedMotion)
      }
    };
  }
  var inMemoryFallback = createDefaultSavedProgress();
  function loadSavedProgress(storageOverride) {
    const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!store) {
      return inMemoryFallback;
    }
    let txt = null;
    try {
      txt = store.getItem(STORAGE_KEY);
    } catch {
      return inMemoryFallback;
    }
    if (!txt) {
      return createDefaultSavedProgress();
    }
    try {
      const parsed = JSON.parse(txt);
      const clean = sanitizeLoadedProgress(parsed);
      inMemoryFallback = clean;
      return clean;
    } catch {
      inMemoryFallback = createDefaultSavedProgress();
      return inMemoryFallback;
    }
  }
  function extractSavedProgress(state) {
    return sanitizeLoadedProgress({
      schemaVersion: SCHEMA_VERSION,
      unlockedStories: state.unlockedStories,
      unlockedVerses: state.savedVerses,
      unlockedSongs: state.unlockedSongs,
      gardenDecorations: state.gardenDecorations,
      bestScores: state.bestScores,
      preferences: {
        ageMode: state.ageMode,
        langMode: state.langMode,
        muted: state.muted,
        autoRead: state.autoRead,
        harpMusic: state.harpMusic,
        reducedMotion: state.reducedMotion
      }
    });
  }
  function saveProgress(progress, storageOverride) {
    const clean = sanitizeLoadedProgress(progress);
    inMemoryFallback = clean;
    const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!store) {
      return false;
    }
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(clean));
      return true;
    } catch {
      return false;
    }
  }
  function resetSavedProgress(storageOverride) {
    inMemoryFallback = createDefaultSavedProgress();
    const store = storageOverride || (typeof localStorage !== "undefined" ? localStorage : null);
    if (store) {
      try {
        store.removeItem(STORAGE_KEY);
      } catch {
      }
    }
    return inMemoryFallback;
  }

  // thankful_jesus/ts/app.ts
  function makeDualButtonContent(text, langMode) {
    const wrap = document.createElement("span");
    wrap.className = "btn-label";
    const main = document.createElement("span");
    main.className = "btn-main";
    main.textContent = formatPrimary(text, langMode);
    wrap.appendChild(main);
    const sec = formatSecondary(text, langMode);
    if (sec) {
      const sub = document.createElement("span");
      sub.className = "btn-sub";
      sub.textContent = sec;
      wrap.appendChild(sub);
    }
    return wrap;
  }
  function makeBilingualBlock(text, langMode, primaryClass = "bi-primary", secondaryClass = "bi-secondary") {
    const box = document.createElement("div");
    box.className = "bi-block";
    const p = document.createElement("div");
    p.className = primaryClass;
    p.textContent = formatPrimary(text, langMode);
    box.appendChild(p);
    const sec = formatSecondary(text, langMode);
    if (sec) {
      const s = document.createElement("div");
      s.className = secondaryClass;
      s.textContent = sec;
      box.appendChild(s);
    }
    return box;
  }
  function canvasEventToNorm(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return { xNorm: 0.5, yNorm: 0.5 };
    }
    const logicalAspect = STAGE_LOGICAL_W / STAGE_LOGICAL_H;
    const rectAspect = rect.width / rect.height;
    let drawW = rect.width;
    let drawH = rect.height;
    let offsetX = 0;
    let offsetY = 0;
    if (rectAspect > logicalAspect) {
      drawW = rect.height * logicalAspect;
      offsetX = (rect.width - drawW) * 0.5;
    } else if (rectAspect < logicalAspect) {
      drawH = rect.width / logicalAspect;
      offsetY = (rect.height - drawH) * 0.5;
    }
    const xNorm = Math.max(0, Math.min(1, (clientX - rect.left - offsetX) / drawW));
    const yNorm = Math.max(0, Math.min(1, (clientY - rect.top - offsetY) / drawH));
    return { xNorm, yNorm };
  }
  function mountThankfulJesusApp() {
    if (typeof document === "undefined") {
      return;
    }
    const canvas = document.getElementById("stage-canvas");
    const deck = document.getElementById("control-deck");
    const hudTitle = document.getElementById("hud-title");
    const hudMeter = document.getElementById("hud-meter");
    const hudListenBtn = document.getElementById("hud-listen-btn");
    const backLink = document.getElementById("back-link");
    const muteBtn = document.getElementById("mute-btn");
    const langEnBtn = document.getElementById("lang-en-btn");
    const langZhBtn = document.getElementById("lang-zh-btn");
    const langDualBtn = document.getElementById("lang-dual-btn");
    const modal = document.getElementById("postcard-modal");
    const modalImg = document.getElementById("postcard-img");
    const modalStatus = document.getElementById("postcard-status");
    const modalShareBtn = document.getElementById("postcard-share-btn");
    const modalCloseBtn = document.getElementById("postcard-close-btn");
    if (!canvas || !deck) {
      return;
    }
    const stageCanvas = canvas;
    const controlDeck = deck;
    const ctx = stageCanvas.getContext("2d");
    if (!ctx) {
      return;
    }
    const stageCtx = ctx;
    const prefersReduced = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const initialSaved = loadSavedProgress();
    const state = createInitialState({
      playMode: "solo",
      seed: Date.now() & 268435455,
      reducedMotion: prefersReduced || initialSaved.preferences.reducedMotion,
      savedProgress: initialSaved
    });
    let lastSavedJson = JSON.stringify(extractSavedProgress(state));
    const audio = new JourneyAudio();
    const speech = new JourneySpeech();
    const narration = new NarrationController(speech, audio);
    void sharedAssetStore.preloadGroup("opening").then(() => {
      void sharedAssetStore.preloadGroup("menu");
    });
    let selectedSticker = "jesus_love";
    let selectedLeafColor = "gold";
    let draftAuthor = "";
    let draftPrayer = "";
    let cachedPostcardCanvas = null;
    let lastDeckKey = "";
    let lastSpokenAutoKey = "";
    const keysHeld = /* @__PURE__ */ new Set();
    let pendingPrimaryTap = false;
    let pendingLanePick = null;
    let pendingHarpString = null;
    let activePointerXNorm = null;
    function unlockAudio() {
      audio.unlock();
    }
    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(STAGE_LOGICAL_W * dpr);
      const targetH = Math.round(STAGE_LOGICAL_H * dpr);
      if (stageCanvas.width !== targetW || stageCanvas.height !== targetH) {
        stageCanvas.width = targetW;
        stageCanvas.height = targetH;
      }
      stageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function getCurrentSpeechPayload() {
      if (state.phase === "opening") {
        return state.opening.step === "waiting_gesture" ? UI_TEXT.openingInvite : UI_TEXT.openingNarration;
      }
      if (state.phase === "title") {
        return {
          en: UI_TEXT.gameTitle.en + ". " + UI_TEXT.gameSubtitle.en,
          zh: UI_TEXT.gameTitle.zh + "\u3002" + UI_TEXT.gameSubtitle.zh
        };
      }
      if (state.phase === "stage_intro") {
        const id = STAGE_SEQUENCE[state.stageIndex];
        return {
          en: STAGE_TEXT[id].title.en + ". " + STAGE_TEXT[id].story.en,
          zh: STAGE_TEXT[id].title.zh + "\u3002" + STAGE_TEXT[id].story.zh
        };
      }
      if (state.phase === "stage_play" && state.stageState) {
        if (state.stageState.kind === "loaves_and_fish") {
          const sub = state.stageState.subPhase;
          if (sub === "story_intro") return UI_TEXT.s1IntroNarration;
          if (sub === "collect_food") return UI_TEXT.s1FindHint;
          if (sub === "offer_basket") return UI_TEXT.s1OfferHint;
          if (sub === "give_thanks") return UI_TEXT.s1ThanksNarration;
          if (sub === "share_food") return UI_TEXT.s1SlideHint;
          if (sub === "gather_leftovers") return UI_TEXT.s1GatherHint;
          if (sub === "reveal_miracle") return UI_TEXT.s1RevealNarration;
          const v = getVerseById("john_6_11");
          return {
            en: v.reference.en + ". " + v.text.en + " " + UI_TEXT.s1ShareTodayQ.en,
            zh: v.reference.zh + "\u3002" + v.text.zh + " " + UI_TEXT.s1ShareTodayQ.zh
          };
        }
        if (state.stageState.kind === "run_back_to_jesus") {
          return getVerseById("luke_17_15_16").text;
        }
        if (state.stageState.kind === "david_harp") {
          return getVerseById("psalm_100_4").text;
        }
        if (state.stageState.subPhase === "quiz") {
          const q = QUIZ_QUESTIONS[state.stageState.quizQueue[state.stageState.quizCursor]];
          return q ? q.question : null;
        }
        const vId = state.stageState.verseQueue[state.stageState.verseCursor];
        return getVerseById(vId).text;
      }
      if (state.phase === "stage_complete") {
        const last = state.results[state.results.length - 1];
        if (last) {
          const v = getVerseById(last.verseUnlocked);
          return {
            en: v.reference.en + ". " + v.text.en,
            zh: v.reference.zh + "\u3002" + v.text.zh
          };
        }
      }
      if (state.phase === "journey_finale") {
        const v = getVerseById("thess_5_18");
        return v.text;
      }
      if (state.phase === "gospel_spread") {
        const slide = state.gospelSpread ? state.gospelSpread.slideIndex : 0;
        const slideTexts = [UI_TEXT.gospelSlide1, UI_TEXT.gospelSlide2, UI_TEXT.gospelSlide3];
        return slideTexts[slide] || UI_TEXT.gospelTitle;
      }
      if (state.phase === "thankful_bible") {
        return UI_TEXT.bibleTitle;
      }
      if (state.phase === "prayer_card") {
        return UI_TEXT.prayerHeader;
      }
      return null;
    }
    function speakCurrentScreen() {
      unlockAudio();
      if (state.phase === "journey_finale") {
        const segs = buildPrayerTreeSegments(
          state.prayers,
          state.langMode,
          getVerseById("thess_5_18").text
        );
        narration.speakSequence("finale", segs);
        return;
      }
      if (state.phase === "prayer_card" && state.prayers.length > 0) {
        const segs = buildPrayerTreeSegments(state.prayers, state.langMode);
        narration.speakSequence("prayer_tree", segs);
        return;
      }
      const payload = getCurrentSpeechPayload();
      if (payload) {
        narration.speakCue({ id: state.phase, speaker: "narrator", text: payload }, state.langMode);
      }
    }
    function maybeAutoRead() {
      if (!state.autoRead || state.muted || !narration.isSupported()) {
        return;
      }
      const subKey = state.stageState && state.stageState.kind === "loaves_and_fish" ? state.stageState.subPhase : state.stageState && state.stageState.kind === "verse_builder" ? state.stageState.subPhase + ":" + String(state.stageState.quizCursor) : "";
      const key = state.phase + ":" + String(state.stageIndex) + ":" + subKey;
      if (key === lastSpokenAutoKey) {
        return;
      }
      if (state.phase === "stage_intro" || state.phase === "stage_complete" || state.phase === "journey_finale" || state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish") {
        lastSpokenAutoKey = key;
        const payload = getCurrentSpeechPayload();
        if (payload) {
          narration.speakCue({ id: key, speaker: "narrator", text: payload }, state.langMode);
        }
      }
    }
    function updateTopBar() {
      if (typeof document !== "undefined") {
        const isCin = state.phase === "opening" || state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish" && (state.stageState.subPhase === "story_intro" || state.stageState.subPhase === "give_thanks" || state.stageState.subPhase === "reveal_miracle");
        document.body.classList.toggle("is-cinematic", Boolean(isCin));
      }
      if (backLink) {
        backLink.textContent = "<- " + formatPrimary(UI_TEXT.backGames, state.langMode);
      }
      if (langEnBtn) {
        langEnBtn.classList.toggle("active", state.langMode === "en");
      }
      if (langZhBtn) {
        langZhBtn.classList.toggle("active", state.langMode === "zh");
      }
      if (langDualBtn) {
        langDualBtn.classList.toggle("active", state.langMode === "dual");
      }
      if (muteBtn) {
        muteBtn.textContent = state.muted ? formatPrimary(UI_TEXT.sfxOff, state.langMode) : formatPrimary(UI_TEXT.sfxOn, state.langMode);
      }
      if (modalShareBtn) {
        modalShareBtn.textContent = formatPrimary(UI_TEXT.modalShare, state.langMode);
      }
      if (modalCloseBtn) {
        modalCloseBtn.textContent = formatPrimary(UI_TEXT.modalClose, state.langMode);
      }
    }
    function updateHud() {
      if (!hudTitle || !hudMeter) {
        return;
      }
      if (hudListenBtn) {
        hudListenBtn.style.display = narration.isSupported() ? "inline-flex" : "none";
        hudListenBtn.textContent = formatPrimary(UI_TEXT.listenBtn, state.langMode);
      }
      if (state.phase === "opening") {
        hudTitle.textContent = formatPrimary(UI_TEXT.gameTitle, state.langMode);
        hudMeter.textContent = formatPrimary(UI_TEXT.openBibleBtn, state.langMode);
        return;
      }
      if (state.phase === "title") {
        hudTitle.textContent = formatPrimary(UI_TEXT.gameTitle, state.langMode);
        hudMeter.textContent = formatPrimary(
          state.ageMode === "explorer" ? UI_TEXT.explorerLabel : UI_TEXT.adventurerLabel,
          state.langMode
        );
        return;
      }
      if (state.phase === "pass_banner") {
        hudTitle.textContent = formatPrimary(UI_TEXT.friendPrefix, state.langMode) + " " + String(state.activePlayerIndex + 1);
        hudMeter.textContent = String(state.stageIndex + 1) + "/" + String(STAGE_SEQUENCE.length);
        return;
      }
      if (state.phase === "music_room") {
        hudTitle.textContent = formatPrimary(UI_TEXT.musicRoomBtn, state.langMode);
        hudMeter.textContent = formatPrimary(getHymnScore(state.musicRoom.songId).title, state.langMode);
        return;
      }
      if (state.phase === "gospel_spread") {
        hudTitle.textContent = formatPrimary(UI_TEXT.gospelTitle, state.langMode);
        hudMeter.textContent = String((state.gospelSpread ? state.gospelSpread.slideIndex : 0) + 1) + " / 3";
        return;
      }
      if (state.phase === "thankful_bible") {
        hudTitle.textContent = formatPrimary(UI_TEXT.bibleTitle, state.langMode);
        hudMeter.textContent = String(state.unlockedStories.length) + " / " + String(STAGE_SEQUENCE.length);
        return;
      }
      if (state.phase === "stage_intro") {
        const stageId = STAGE_SEQUENCE[state.stageIndex];
        hudTitle.textContent = String(state.stageIndex + 1) + "/" + String(STAGE_SEQUENCE.length) + " " + formatPrimary(STAGE_TEXT[stageId].shortTitle, state.langMode);
        hudMeter.textContent = formatPrimary(
          state.ageMode === "explorer" ? UI_TEXT.explorerLabel : UI_TEXT.adventurerLabel,
          state.langMode
        );
        return;
      }
      if (state.phase === "stage_play" && state.stageState) {
        const stageId = state.stageState.kind;
        hudTitle.textContent = formatPrimary(STAGE_TEXT[stageId].shortTitle, state.langMode);
        if (state.stageState.kind === "loaves_and_fish") {
          const s = state.stageState;
          if (s.subPhase === "collect_food") {
            hudMeter.textContent = formatPrimary(UI_TEXT.s1BreadUnit, state.langMode) + " " + String(s.loavesCollected) + "/5 | " + formatPrimary(UI_TEXT.s1FishUnit, state.langMode) + " " + String(s.fishCollected) + "/2";
          } else if (s.subPhase === "share_food") {
            const timerStr = state.ageMode === "adventurer" ? " | " + String(Math.ceil(s.timeLeftSec)) + "s" : "";
            hudMeter.textContent = formatPrimary(UI_TEXT.s1HudUnit, state.langMode) + " " + String(s.sharedCount) + "/" + String(s.targetCount) + timerStr;
          } else if (s.subPhase === "gather_leftovers" || s.subPhase === "reveal_miracle") {
            hudMeter.textContent = formatPrimary(UI_TEXT.s1BasketsUnit, state.langMode) + " " + String(s.subPhase === "reveal_miracle" ? 12 : s.leftoverBaskets) + "/12";
          } else {
            hudMeter.textContent = formatPrimary(STAGE_TEXT.loaves_and_fish.shortTitle, state.langMode);
          }
        } else if (state.stageState.kind === "run_back_to_jesus") {
          const timerStr = state.ageMode === "adventurer" && state.stageState.subPhase === "road" ? " | " + String(Math.ceil(state.stageState.timeLeftSec)) + "s" : "";
          if (state.stageState.subPhase === "road") {
            hudMeter.textContent = formatPrimary(UI_TEXT.s2HudRoad, state.langMode) + " " + String(state.stageState.sparklesCollected) + "/" + String(state.stageState.targetSparkles) + timerStr;
          } else {
            hudMeter.textContent = formatPrimary(UI_TEXT.s2HudTurn, state.langMode) + " " + String(state.stageState.footprintsStepped) + "/" + String(state.stageState.footprintsTotal);
          }
        } else if (state.stageState.kind === "david_harp") {
          const timerStr = state.ageMode === "adventurer" ? " | " + String(Math.ceil(state.stageState.timeLeftSec)) + "s" : "";
          hudMeter.textContent = formatPrimary(UI_TEXT.sHarpHudUnit, state.langMode) + " " + String(state.stageState.notesPlayed) + "/" + String(state.stageState.targetNotes) + timerStr;
        } else {
          if (state.stageState.subPhase === "quiz") {
            hudMeter.textContent = formatPrimary(UI_TEXT.s3QuizKicker, state.langMode) + " " + String(state.stageState.quizCursor + 1) + "/" + String(state.stageState.quizQueue.length);
          } else {
            hudMeter.textContent = String(state.stageState.verseCursor + 1) + "/" + String(state.stageState.verseQueue.length);
          }
        }
        return;
      }
      if (state.phase === "stage_complete") {
        const last = state.results[state.results.length - 1];
        hudTitle.textContent = formatPrimary(UI_TEXT.starsEarned, state.langMode);
        hudMeter.textContent = String(last ? last.stars : 3) + " / 3";
        return;
      }
      if (state.phase === "prayer_card") {
        hudTitle.textContent = formatPrimary(UI_TEXT.pcPrayerSection, state.langMode);
        hudMeter.textContent = String(state.prayers.length) + "/" + String(MAX_PRAYERS);
        return;
      }
      hudTitle.textContent = formatPrimary(UI_TEXT.pcTitle, state.langMode);
      hudMeter.textContent = formatPrimary(UI_TEXT.starsEarned, state.langMode) + ": " + String(state.totalStars) + "/" + String(STAGE_SEQUENCE.length * 3);
    }
    function computeDeckKey() {
      let extra = "";
      if (state.phase === "opening") {
        extra = state.opening.step;
      } else if (state.stageState) {
        if (state.stageState.kind === "loaves_and_fish") {
          extra = state.stageState.subPhase + ":" + String(state.stageState.loavesCollected) + ":" + String(state.stageState.fishCollected) + ":" + String(state.stageState.basketFoodReady) + ":" + String(state.stageState.deliveriesCount) + ":" + String(state.stageState.leftoverBaskets);
        } else if (state.stageState.kind === "run_back_to_jesus") {
          extra = state.stageState.subPhase + ":" + String(state.stageState.footprintsStepped);
        } else if (state.stageState.kind === "david_harp") {
          extra = state.stageState.subPhase;
        } else {
          extra = state.stageState.subPhase + ":" + String(state.stageState.verseCursor) + ":" + String(state.stageState.revealedCueCount) + ":" + String(state.stageState.placedTileIds.length) + ":" + String(state.stageState.wrongShakeTileId || "") + ":" + String(state.stageState.wrongShakeWasDecoy) + ":" + String(state.stageState.quizCursor) + ":" + state.stageState.quizFeedback;
        }
      }
      return [
        state.phase,
        state.langMode,
        state.ageMode,
        state.playMode,
        String(state.playerCount),
        String(state.activePlayerIndex),
        String(state.stageIndex),
        String(state.prayers.length),
        String(state.promptIndex),
        String(state.autoRead),
        String(state.harpMusic),
        String(state.reducedMotion),
        String(state.directDestination),
        String(state.gospelSpread ? state.gospelSpread.slideIndex : -1),
        state.musicRoom.mode,
        state.musicRoom.songId,
        String(state.musicRoom.playing),
        state.thankfulBible.tab,
        String(state.thankfulBible.confirmReset),
        String(state.thankfulBible.selectedId || ""),
        String(state.unlockedStories.length),
        String(state.savedVerses.length),
        String(state.unlockedSongs.length),
        selectedSticker,
        selectedLeafColor,
        extra
      ].join("|");
    }
    function buildDeck(force = false) {
      const key = computeDeckKey();
      if (!force && key === lastDeckKey) {
        return;
      }
      lastDeckKey = key;
      controlDeck.innerHTML = "";
      const stack = document.createElement("div");
      stack.className = "deck-stack";
      if (state.phase === "opening") {
        const card = document.createElement("div");
        card.className = "story-card";
        card.appendChild(
          makeBilingualBlock(
            state.opening.step === "waiting_gesture" ? UI_TEXT.openingInvite : UI_TEXT.openingNarration,
            state.langMode
          )
        );
        stack.appendChild(card);
        if (state.opening.step === "waiting_gesture") {
          const openBtn = document.createElement("button");
          openBtn.type = "button";
          openBtn.className = "primary-btn giant-btn";
          openBtn.appendChild(makeDualButtonContent(UI_TEXT.openBibleBtn, state.langMode));
          openBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "OPEN_BIBLE" });
            syncAll(true);
          });
          stack.appendChild(openBtn);
        }
        const skipBtn = document.createElement("button");
        skipBtn.type = "button";
        skipBtn.className = "ghost-btn";
        skipBtn.appendChild(makeDualButtonContent(UI_TEXT.skipOpeningBtn, state.langMode));
        skipBtn.addEventListener("click", () => {
          unlockAudio();
          narration.stop();
          applyAction(state, { type: "SKIP_OPENING" });
          syncAll(true);
        });
        stack.appendChild(skipBtn);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "title") {
        const ageRow = document.createElement("div");
        ageRow.className = "seg-row";
        const ageModes = [
          { mode: "explorer", text: UI_TEXT.explorerLabel },
          { mode: "adventurer", text: UI_TEXT.adventurerLabel }
        ];
        for (let i = 0; i < ageModes.length; i++) {
          const item = ageModes[i];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "seg-btn" + (state.ageMode === item.mode ? " active" : "");
          btn.appendChild(makeDualButtonContent(item.text, state.langMode));
          btn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "SET_AGE_MODE", ageMode: item.mode });
            syncAll(true);
          });
          ageRow.appendChild(btn);
        }
        stack.appendChild(ageRow);
        const playerRow = document.createElement("div");
        playerRow.className = "seg-row";
        const pOpts = [
          { playMode: "solo", count: 1, text: UI_TEXT.soloLabel },
          { playMode: "pass_and_play", count: 2, text: UI_TEXT.pass2Label },
          { playMode: "pass_and_play", count: 3, text: UI_TEXT.pass3Label },
          { playMode: "pass_and_play", count: 4, text: UI_TEXT.pass4Label }
        ];
        for (let i = 0; i < pOpts.length; i++) {
          const opt = pOpts[i];
          const active = opt.playMode === "solo" && state.playMode === "solo" || opt.playMode === "pass_and_play" && state.playMode === "pass_and_play" && state.playerCount === opt.count;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "seg-btn" + (active ? " active" : "");
          btn.appendChild(makeDualButtonContent(opt.text, state.langMode));
          btn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "SET_PLAY_MODE", playMode: opt.playMode, playerCount: opt.count });
            syncAll(true);
          });
          playerRow.appendChild(btn);
        }
        stack.appendChild(playerRow);
        const modeDesc = document.createElement("div");
        modeDesc.className = "mode-desc " + (state.ageMode === "adventurer" ? "adventurer" : "explorer");
        modeDesc.appendChild(
          makeBilingualBlock(
            state.ageMode === "explorer" ? UI_TEXT.explorerDesc : UI_TEXT.adventurerDesc,
            state.langMode
          )
        );
        stack.appendChild(modeDesc);
        const startBtn = document.createElement("button");
        startBtn.type = "button";
        startBtn.className = "primary-btn giant-btn";
        startBtn.appendChild(makeDualButtonContent(UI_TEXT.startJourney, state.langMode));
        startBtn.addEventListener("click", () => {
          unlockAudio();
          void sharedAssetStore.preloadGroup("stage1");
          applyAction(state, { type: "START_JOURNEY" });
          syncAll(true);
          maybeAutoRead();
        });
        stack.appendChild(startBtn);
        const destRow = document.createElement("div");
        destRow.className = "seg-row";
        const musicRoomBtn = document.createElement("button");
        musicRoomBtn.type = "button";
        musicRoomBtn.className = "secondary-btn";
        musicRoomBtn.appendChild(makeDualButtonContent(UI_TEXT.musicRoomBtn, state.langMode));
        musicRoomBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "OPEN_MUSIC_ROOM" });
          syncAll(true);
        });
        const gardenBtn = document.createElement("button");
        gardenBtn.type = "button";
        gardenBtn.className = "secondary-btn";
        gardenBtn.appendChild(makeDualButtonContent(UI_TEXT.gardenDirectBtn, state.langMode));
        gardenBtn.addEventListener("click", () => {
          unlockAudio();
          draftAuthor = "";
          draftPrayer = "";
          cachedPostcardCanvas = null;
          applyAction(state, { type: "OPEN_GARDEN_DIRECT" });
          syncAll(true);
        });
        destRow.appendChild(musicRoomBtn);
        destRow.appendChild(gardenBtn);
        const bibleBtn = document.createElement("button");
        bibleBtn.type = "button";
        bibleBtn.className = "secondary-btn";
        bibleBtn.appendChild(makeDualButtonContent(UI_TEXT.thankfulBibleBtn, state.langMode));
        bibleBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "OPEN_THANKFUL_BIBLE" });
          syncAll(true);
        });
        destRow.appendChild(bibleBtn);
        stack.appendChild(destRow);
        const utilRow = document.createElement("div");
        utilRow.className = "seg-row";
        if (narration.isSupported()) {
          const autoBtn = document.createElement("button");
          autoBtn.type = "button";
          autoBtn.className = "ghost-btn";
          autoBtn.appendChild(
            makeDualButtonContent(state.autoRead ? UI_TEXT.autoReadOn : UI_TEXT.autoReadOff, state.langMode)
          );
          autoBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "TOGGLE_AUTO_READ" });
            syncAll(true);
          });
          utilRow.appendChild(autoBtn);
        }
        const motionBtn = document.createElement("button");
        motionBtn.type = "button";
        motionBtn.className = "ghost-btn";
        motionBtn.appendChild(
          makeDualButtonContent(state.reducedMotion ? UI_TEXT.reducedMotionOn : UI_TEXT.reducedMotionOff, state.langMode)
        );
        motionBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "TOGGLE_REDUCED_MOTION" });
          syncAll(true);
        });
        utilRow.appendChild(motionBtn);
        const replayOpenBtn = document.createElement("button");
        replayOpenBtn.type = "button";
        replayOpenBtn.className = "ghost-btn";
        replayOpenBtn.appendChild(makeDualButtonContent(UI_TEXT.replayOpeningBtn, state.langMode));
        replayOpenBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "REPLAY_OPENING" });
          syncAll(true);
        });
        utilRow.appendChild(replayOpenBtn);
        stack.appendChild(utilRow);
        const easterHint = document.createElement("div");
        easterHint.className = "deck-note";
        easterHint.textContent = formatLocalized(UI_TEXT.easterHint, state.langMode, " / ");
        stack.appendChild(easterHint);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "music_room") {
        const modeRow = document.createElement("div");
        modeRow.className = "seg-row";
        const modes = [
          { id: "learn", text: UI_TEXT.musicModeLearn },
          { id: "free_play", text: UI_TEXT.musicModeFree },
          { id: "listen", text: UI_TEXT.musicModeListen },
          { id: "sing_along", text: UI_TEXT.musicModeSing }
        ];
        for (let i = 0; i < modes.length; i++) {
          const m = modes[i];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "seg-btn" + (state.musicRoom.mode === m.id ? " active" : "");
          btn.appendChild(makeDualButtonContent(m.text, state.langMode));
          btn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "SET_MUSIC_ROOM_MODE", mode: m.id });
            syncAll(true);
          });
          modeRow.appendChild(btn);
        }
        stack.appendChild(modeRow);
        const songRow = document.createElement("div");
        songRow.className = "seg-row";
        for (let i = 0; i < HYMN_SCORES.length; i++) {
          const song = HYMN_SCORES[i];
          const sBtn = document.createElement("button");
          sBtn.type = "button";
          sBtn.className = "seg-btn" + (state.musicRoom.songId === song.id ? " active" : "");
          sBtn.textContent = formatPrimary(song.title, state.langMode).split(" ").slice(0, 2).join(" ");
          sBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "SET_MUSIC_ROOM_MODE", mode: state.musicRoom.mode, songId: song.id });
            syncAll(true);
          });
          songRow.appendChild(sBtn);
        }
        stack.appendChild(songRow);
        const curSong = getHymnScore(state.musicRoom.songId);
        if (state.musicRoom.mode === "sing_along" || state.musicRoom.mode === "listen") {
          const lyricCard = document.createElement("div");
          lyricCard.className = "verse-card";
          lyricCard.appendChild(makeBilingualBlock(curSong.lyricsPublicDomain, state.langMode, "verse-main", "verse-sub"));
          stack.appendChild(lyricCard);
        }
        const harpGrid = document.createElement("div");
        harpGrid.className = "harp-grid eight-keys";
        for (let i = 0; i < HARP_FULL_SPECS.length; i++) {
          const spec = HARP_FULL_SPECS[i];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "harp-btn";
          btn.style.background = spec.color;
          const noteSpan = document.createElement("span");
          noteSpan.className = "harp-note";
          noteSpan.textContent = spec.noteLabel;
          const keySpan = document.createElement("span");
          keySpan.className = "harp-key";
          keySpan.textContent = spec.keyHint;
          btn.appendChild(noteSpan);
          btn.appendChild(keySpan);
          btn.addEventListener("pointerdown", () => {
            unlockAudio();
            applyAction(state, { type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: spec.index });
            syncAll(false);
          });
          harpGrid.appendChild(btn);
        }
        stack.appendChild(harpGrid);
        const ctrlRow = document.createElement("div");
        ctrlRow.className = "seg-row";
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "secondary-btn";
        playBtn.textContent = state.musicRoom.playing ? "Pause" : "Play Song";
        playBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "TOGGLE_MUSIC_ROOM_PLAY" });
          syncAll(true);
        });
        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.className = "ghost-btn";
        backBtn.appendChild(makeDualButtonContent(UI_TEXT.backMenuBtn, state.langMode));
        backBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "RETURN_TO_MENU" });
          syncAll(true);
        });
        ctrlRow.appendChild(playBtn);
        ctrlRow.appendChild(backBtn);
        stack.appendChild(ctrlRow);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "thankful_bible") {
        const tabRow = document.createElement("div");
        tabRow.className = "seg-row";
        const tabs = [
          { id: "stories", label: UI_TEXT.bibleTabStories },
          { id: "verses", label: UI_TEXT.bibleTabVerses },
          { id: "songs", label: UI_TEXT.bibleTabSongs },
          { id: "kindness", label: UI_TEXT.bibleTabKindness }
        ];
        for (let i = 0; i < tabs.length; i++) {
          const t = tabs[i];
          const tBtn = document.createElement("button");
          tBtn.type = "button";
          tBtn.className = "seg-btn" + (state.thankfulBible.tab === t.id ? " active" : "");
          tBtn.appendChild(makeDualButtonContent(t.label, state.langMode));
          tBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "SET_THANKFUL_BIBLE_TAB", tab: t.id });
            syncAll(true);
          });
          tabRow.appendChild(tBtn);
        }
        stack.appendChild(tabRow);
        const curTab = state.thankfulBible.tab;
        const unlockedVerses = state.savedVerses.length > 0 ? state.savedVerses : state.unlockedVerses;
        if (curTab === "stories") {
          if (state.unlockedStories.length === 0) {
            const hint = document.createElement("div");
            hint.className = "deck-note";
            hint.textContent = formatLocalized(UI_TEXT.bibleLockedHint, state.langMode, " | ");
            stack.appendChild(hint);
          }
          for (let i = 0; i < STAGE_SEQUENCE.length; i++) {
            const sId = STAGE_SEQUENCE[i];
            const unlocked = state.unlockedStories.indexOf(sId) >= 0;
            const card = document.createElement("div");
            card.className = "verse-card";
            const best = state.bestScores[sId];
            const refEl = document.createElement("div");
            refEl.className = "verse-ref";
            refEl.textContent = formatPrimary(STAGE_TEXT[sId].title, state.langMode) + (unlocked && best ? " (" + formatPrimary(UI_TEXT.bibleBestLabel, state.langMode) + ": " + String(best.stars) + "* / " + String(best.score) + ")" : " (" + formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode) + ")");
            card.appendChild(refEl);
            if (unlocked) {
              card.appendChild(makeBilingualBlock(STAGE_TEXT[sId].story, state.langMode, "verse-main", "verse-sub"));
            }
            stack.appendChild(card);
          }
        } else if (curTab === "verses") {
          for (let i = 0; i < VERSE_ORDER.length; i++) {
            const vId = VERSE_ORDER[i];
            const v = getVerseById(vId);
            const unlocked = unlockedVerses.indexOf(vId) >= 0;
            const card = document.createElement("div");
            card.className = "verse-card";
            const refEl = document.createElement("div");
            refEl.className = "verse-ref";
            refEl.textContent = formatLocalized(v.reference, state.langMode, " | ") + (unlocked ? "" : " (" + formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode) + ")");
            card.appendChild(refEl);
            if (unlocked) {
              card.appendChild(makeBilingualBlock(v.text, state.langMode, "verse-main", "verse-sub"));
              if (narration.isSupported()) {
                const rBtn = document.createElement("button");
                rBtn.type = "button";
                rBtn.className = "ghost-btn";
                rBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
                rBtn.addEventListener("click", () => {
                  unlockAudio();
                  narration.speakCue({ id: "bible_verse_" + vId, speaker: "scripture", text: v.text }, state.langMode);
                });
                card.appendChild(rBtn);
              }
            }
            stack.appendChild(card);
          }
        } else if (curTab === "songs") {
          for (let i = 0; i < HYMN_SCORES.length; i++) {
            const song = HYMN_SCORES[i];
            const unlocked = state.unlockedSongs.indexOf(song.id) >= 0;
            const card = document.createElement("div");
            card.className = "verse-card";
            const refEl = document.createElement("div");
            refEl.className = "verse-ref";
            refEl.textContent = formatLocalized(song.title, state.langMode, " | ") + (unlocked ? " (" + String(song.tempoBpm) + " BPM)" : " (" + formatPrimary(UI_TEXT.bibleLockedBadge, state.langMode) + ")");
            card.appendChild(refEl);
            if (unlocked) {
              card.appendChild(makeBilingualBlock(song.lyricsPublicDomain, state.langMode, "verse-main", "verse-sub"));
              const openSongBtn = document.createElement("button");
              openSongBtn.type = "button";
              openSongBtn.className = "secondary-btn";
              openSongBtn.appendChild(makeDualButtonContent(UI_TEXT.biblePlayInMusicRoom, state.langMode));
              openSongBtn.addEventListener("click", () => {
                unlockAudio();
                applyAction(state, { type: "OPEN_MUSIC_ROOM", songId: song.id });
                syncAll(true);
              });
              card.appendChild(openSongBtn);
            }
            stack.appendChild(card);
          }
        } else {
          for (let i = 0; i < KINDNESS_IDEAS.length; i++) {
            const card = document.createElement("div");
            card.className = "verse-card";
            card.appendChild(makeBilingualBlock(KINDNESS_IDEAS[i], state.langMode, "verse-main", "verse-sub"));
            stack.appendChild(card);
          }
        }
        const privNote = document.createElement("div");
        privNote.className = "deck-note";
        privNote.textContent = formatLocalized(UI_TEXT.biblePrivacyNote, state.langMode, " / ");
        stack.appendChild(privNote);
        if (state.thankfulBible.confirmReset) {
          const warnCard = document.createElement("div");
          warnCard.className = "story-card";
          warnCard.appendChild(makeBilingualBlock(UI_TEXT.bibleResetPrompt, state.langMode));
          stack.appendChild(warnCard);
          const cRow = document.createElement("div");
          cRow.className = "seg-row";
          const confirmBtn = document.createElement("button");
          confirmBtn.type = "button";
          confirmBtn.className = "secondary-btn";
          confirmBtn.appendChild(makeDualButtonContent(UI_TEXT.resetConfirmBtn, state.langMode));
          confirmBtn.addEventListener("click", () => {
            unlockAudio();
            resetSavedProgress();
            draftAuthor = "";
            draftPrayer = "";
            cachedPostcardCanvas = null;
            applyAction(state, { type: "CONFIRM_PROGRESS_RESET" });
            lastSavedJson = JSON.stringify(extractSavedProgress(state));
            syncAll(true);
          });
          const cancelBtn = document.createElement("button");
          cancelBtn.type = "button";
          cancelBtn.className = "ghost-btn";
          cancelBtn.appendChild(makeDualButtonContent(UI_TEXT.resetCancelBtn, state.langMode));
          cancelBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "CANCEL_PROGRESS_RESET" });
            syncAll(true);
          });
          cRow.appendChild(confirmBtn);
          cRow.appendChild(cancelBtn);
          stack.appendChild(cRow);
        } else {
          const actRow = document.createElement("div");
          actRow.className = "seg-row";
          const resetBtn = document.createElement("button");
          resetBtn.type = "button";
          resetBtn.className = "ghost-btn";
          resetBtn.appendChild(makeDualButtonContent(UI_TEXT.resetProgressBtn, state.langMode));
          resetBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "REQUEST_PROGRESS_RESET" });
            syncAll(true);
          });
          const backBtn = document.createElement("button");
          backBtn.type = "button";
          backBtn.className = "primary-btn";
          backBtn.appendChild(makeDualButtonContent(UI_TEXT.backMenuBtn, state.langMode));
          backBtn.addEventListener("click", () => {
            unlockAudio();
            narration.stop();
            applyAction(state, { type: "RETURN_TO_MENU" });
            syncAll(true);
          });
          actRow.appendChild(resetBtn);
          actRow.appendChild(backBtn);
          stack.appendChild(actRow);
        }
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "pass_banner") {
        stack.classList.add("center-stack");
        const badge = document.createElement("div");
        badge.className = "pass-badge";
        badge.textContent = formatPrimary(UI_TEXT.passTitlePrefix, state.langMode) + " " + formatPrimary(UI_TEXT.friendPrefix, state.langMode) + " " + String(state.activePlayerIndex + 1) + "!";
        stack.appendChild(badge);
        const readyBtn = document.createElement("button");
        readyBtn.type = "button";
        readyBtn.className = "primary-btn giant-btn";
        readyBtn.appendChild(makeDualButtonContent(UI_TEXT.readyBtn, state.langMode));
        readyBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, { type: "CONFIRM_PASS" });
          syncAll(true);
          maybeAutoRead();
        });
        stack.appendChild(readyBtn);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "stage_intro") {
        const stageId = STAGE_SEQUENCE[state.stageIndex];
        const card = document.createElement("div");
        card.className = "story-card";
        card.appendChild(makeBilingualBlock(STAGE_TEXT[stageId].story, state.langMode));
        stack.appendChild(card);
        if (narration.isSupported()) {
          const listenBtn = document.createElement("button");
          listenBtn.type = "button";
          listenBtn.className = "secondary-btn";
          listenBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
          listenBtn.addEventListener("click", () => speakCurrentScreen());
          stack.appendChild(listenBtn);
        }
        const goBtn = document.createElement("button");
        goBtn.type = "button";
        goBtn.className = "primary-btn big-btn";
        goBtn.appendChild(makeDualButtonContent(UI_TEXT.beginStageBtn, state.langMode));
        goBtn.addEventListener("click", () => {
          unlockAudio();
          narration.stop();
          applyAction(state, { type: "BEGIN_STAGE" });
          syncAll(true);
        });
        stack.appendChild(goBtn);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "stage_play" && state.stageState) {
        if (state.stageState.kind === "loaves_and_fish") {
          const s = state.stageState;
          if (s.subPhase === "story_intro") {
            const card = document.createElement("div");
            card.className = "story-card";
            card.appendChild(makeBilingualBlock(UI_TEXT.s1IntroNarration, state.langMode));
            stack.appendChild(card);
            if (narration.isSupported()) {
              const listenBtn = document.createElement("button");
              listenBtn.type = "button";
              listenBtn.className = "secondary-btn";
              listenBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
              listenBtn.addEventListener("click", () => speakCurrentScreen());
              stack.appendChild(listenBtn);
            }
            const contBtn = document.createElement("button");
            contBtn.type = "button";
            contBtn.className = "primary-btn big-btn";
            contBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
            contBtn.addEventListener("click", () => {
              unlockAudio();
              narration.stop();
              applyAction(state, { type: "LOAVES_ADVANCE_INTRO" });
              syncAll(true);
            });
            stack.appendChild(contBtn);
            controlDeck.appendChild(stack);
            return;
          }
          if (s.subPhase === "collect_food") {
            const hint2 = document.createElement("div");
            hint2.className = "story-card";
            hint2.appendChild(makeBilingualBlock(UI_TEXT.s1FindHint, state.langMode));
            stack.appendChild(hint2);
            const grid = document.createElement("div");
            grid.className = "food-grid";
            for (let i = 0; i < s.foodItems.length; i++) {
              const item = s.foodItems[i];
              const btn = document.createElement("button");
              btn.type = "button";
              btn.disabled = item.collected;
              btn.className = "food-btn" + (item.collected ? " collected" : "");
              const ic = document.createElement("canvas");
              ic.width = 24;
              ic.height = 24;
              const ictx = ic.getContext("2d");
              if (ictx) {
                drawTileIcon(ictx, item.kind === "loaf" ? "bread" : "fish", 12, 12, 20);
              }
              btn.appendChild(ic);
              const lbl = document.createElement("span");
              lbl.textContent = item.kind === "loaf" ? formatPrimary(UI_TEXT.s1BreadUnit, state.langMode) + " " + String(item.variantIndex + 1) : formatPrimary(UI_TEXT.s1FishUnit, state.langMode) + " " + String(item.variantIndex + 1);
              btn.appendChild(lbl);
              btn.addEventListener("click", () => {
                unlockAudio();
                applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: item.id });
                syncAll(true);
              });
              grid.appendChild(btn);
            }
            stack.appendChild(grid);
            controlDeck.appendChild(stack);
            return;
          }
          if (s.subPhase === "offer_basket") {
            const card = document.createElement("div");
            card.className = "story-card";
            card.appendChild(makeBilingualBlock(UI_TEXT.s1OfferHint, state.langMode));
            stack.appendChild(card);
            const offerBtn = document.createElement("button");
            offerBtn.type = "button";
            offerBtn.className = "primary-btn giant-btn";
            offerBtn.appendChild(makeDualButtonContent(UI_TEXT.s1OfferBtn, state.langMode));
            offerBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "OFFER_BASKET" });
              syncAll(true);
            });
            stack.appendChild(offerBtn);
            controlDeck.appendChild(stack);
            return;
          }
          if (s.subPhase === "give_thanks") {
            const card = document.createElement("div");
            card.className = "story-card";
            card.appendChild(makeBilingualBlock(UI_TEXT.s1ThanksNarration, state.langMode));
            stack.appendChild(card);
            const prayerCard = document.createElement("div");
            prayerCard.className = "verse-card";
            prayerCard.appendChild(makeBilingualBlock(UI_TEXT.s1PrayerFood, state.langMode, "verse-main", "verse-sub"));
            stack.appendChild(prayerCard);
            const prayBtn = document.createElement("button");
            prayBtn.type = "button";
            prayBtn.className = "primary-btn big-btn";
            prayBtn.appendChild(makeDualButtonContent(UI_TEXT.s1PrayBtn, state.langMode));
            prayBtn.addEventListener("click", () => {
              unlockAudio();
              narration.speakCue({ id: "prayer_food", speaker: "prayer", text: UI_TEXT.s1PrayerFood }, state.langMode);
              applyAction(state, { type: "PRAY_WITH_JESUS" });
              syncAll(true);
            });
            stack.appendChild(prayBtn);
            const listenSkipBtn = document.createElement("button");
            listenSkipBtn.type = "button";
            listenSkipBtn.className = "secondary-btn";
            listenSkipBtn.appendChild(makeDualButtonContent(UI_TEXT.s1SkipPrayBtn, state.langMode));
            listenSkipBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "SKIP_PRAYER_LISTEN" });
              syncAll(true);
            });
            stack.appendChild(listenSkipBtn);
            controlDeck.appendChild(stack);
            return;
          }
          if (s.subPhase === "share_food") {
            const track = document.createElement("div");
            track.className = "slide-track";
            track.appendChild(makeBilingualBlock(UI_TEXT.s1SlideHint, state.langMode));
            const updateTrackPointer = (ev) => {
              const rect = track.getBoundingClientRect();
              if (rect.width > 0) {
                activePointerXNorm = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
              }
            };
            track.addEventListener("pointerdown", (ev) => {
              unlockAudio();
              try {
                track.setPointerCapture(ev.pointerId);
              } catch {
              }
              updateTrackPointer(ev);
            });
            track.addEventListener("pointermove", (ev) => {
              if (ev.buttons > 0 || ev.pointerType === "touch") updateTrackPointer(ev);
            });
            track.addEventListener("pointerup", () => {
              activePointerXNorm = null;
            });
            track.addEventListener("pointercancel", () => {
              activePointerXNorm = null;
            });
            stack.appendChild(track);
            const famRow = document.createElement("div");
            famRow.className = "seg-row";
            for (let i = 0; i < s.families.length; i++) {
              const fam = s.families[i];
              const fBtn = document.createElement("button");
              fBtn.type = "button";
              fBtn.className = "secondary-btn";
              fBtn.textContent = formatPrimary(UI_TEXT.s1DeliverBtn, state.langMode) + " " + String(i + 1) + " (" + String(fam.servedCount) + ")";
              fBtn.addEventListener("click", () => {
                unlockAudio();
                applyAction(state, { type: "DELIVER_TO_FAMILY", familyId: fam.id });
                syncAll(true);
              });
              famRow.appendChild(fBtn);
            }
            stack.appendChild(famRow);
            controlDeck.appendChild(stack);
            return;
          }
          if (s.subPhase === "gather_leftovers") {
            const card = document.createElement("div");
            card.className = "story-card";
            card.appendChild(makeBilingualBlock(UI_TEXT.s1GatherHint, state.langMode));
            stack.appendChild(card);
            const row = document.createElement("div");
            row.className = "seg-row";
            for (let i = 0; i < s.leftoverGroups.length; i++) {
              const grp = s.leftoverGroups[i];
              const btn = document.createElement("button");
              btn.type = "button";
              btn.disabled = grp.collected;
              btn.className = "primary-btn";
              btn.textContent = grp.collected ? "4/4" : formatPrimary(UI_TEXT.s1GatherBtn, state.langMode) + " +" + String(grp.basketsValue);
              btn.addEventListener("click", () => {
                unlockAudio();
                applyAction(state, { type: "COLLECT_LEFTOVER", groupId: grp.id });
                syncAll(true);
              });
              row.appendChild(btn);
            }
            stack.appendChild(row);
            controlDeck.appendChild(stack);
            return;
          }
          if (s.subPhase === "reveal_miracle") {
            const card = document.createElement("div");
            card.className = "story-card";
            card.appendChild(makeBilingualBlock(UI_TEXT.s1RevealNarration, state.langMode));
            stack.appendChild(card);
            const contBtn = document.createElement("button");
            contBtn.type = "button";
            contBtn.className = "primary-btn big-btn";
            contBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
            contBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
              syncAll(true);
            });
            stack.appendChild(contBtn);
            controlDeck.appendChild(stack);
            return;
          }
          const john = getVerseById("john_6_11");
          const verseCard = document.createElement("div");
          verseCard.className = "verse-card";
          const ref = document.createElement("div");
          ref.className = "verse-ref";
          ref.textContent = formatLocalized(john.reference, state.langMode, " | ");
          verseCard.appendChild(ref);
          verseCard.appendChild(makeBilingualBlock(john.text, state.langMode, "verse-main", "verse-sub"));
          stack.appendChild(verseCard);
          const qCard = document.createElement("div");
          qCard.className = "prompt-card";
          qCard.appendChild(makeBilingualBlock(UI_TEXT.s1ShareTodayQ, state.langMode));
          stack.appendChild(qCard);
          const btnRow = document.createElement("div");
          btnRow.className = "seg-row";
          const replayBtn2 = document.createElement("button");
          replayBtn2.type = "button";
          replayBtn2.className = "ghost-btn";
          replayBtn2.appendChild(makeDualButtonContent(UI_TEXT.s1ReplayStageBtn, state.langMode));
          replayBtn2.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "REPLAY_STAGE_1" });
            syncAll(true);
          });
          const finishBtn = document.createElement("button");
          finishBtn.type = "button";
          finishBtn.className = "primary-btn";
          finishBtn.appendChild(makeDualButtonContent(UI_TEXT.nextStageBtn, state.langMode));
          finishBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
            syncAll(true);
            maybeAutoRead();
          });
          btnRow.appendChild(replayBtn2);
          btnRow.appendChild(finishBtn);
          stack.appendChild(btnRow);
          controlDeck.appendChild(stack);
          return;
        }
        if (state.stageState.kind === "run_back_to_jesus") {
          const rb = state.stageState;
          if (rb.subPhase === "turn_decision") {
            const note = document.createElement("div");
            note.className = "story-card";
            note.appendChild(makeBilingualBlock(UI_TEXT.s2TurnPrompt, state.langMode));
            stack.appendChild(note);
            const turnBtn = document.createElement("button");
            turnBtn.type = "button";
            turnBtn.className = "primary-btn giant-btn pulse-btn";
            turnBtn.appendChild(makeDualButtonContent(UI_TEXT.s2TurnBtn, state.langMode));
            turnBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "RUNBACK_TURN_AROUND" });
              syncAll(true);
            });
            stack.appendChild(turnBtn);
            const watchBtn = document.createElement("button");
            watchBtn.type = "button";
            watchBtn.className = "ghost-btn";
            watchBtn.appendChild(makeDualButtonContent(UI_TEXT.s2WatchBtn, state.langMode));
            watchBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "RUNBACK_WATCH_STORY" });
              syncAll(true);
            });
            stack.appendChild(watchBtn);
          } else if (rb.subPhase === "return_walk") {
            const note = document.createElement("div");
            note.className = "story-card";
            note.appendChild(makeBilingualBlock(UI_TEXT.s2FootprintPrompt, state.langMode));
            stack.appendChild(note);
            const stepBtn = document.createElement("button");
            stepBtn.type = "button";
            stepBtn.className = "primary-btn giant-btn";
            stepBtn.appendChild(makeDualButtonContent(UI_TEXT.s2FootprintBtn, state.langMode));
            stepBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "RUNBACK_STEP_FOOTPRINT" });
              syncAll(true);
            });
            stack.appendChild(stepBtn);
          } else if (rb.subPhase === "bow_scripture") {
            const luke = getVerseById("luke_17_15_16");
            const vCard = document.createElement("div");
            vCard.className = "verse-card";
            const refEl = document.createElement("div");
            refEl.className = "verse-ref";
            refEl.textContent = formatLocalized(luke.reference, state.langMode, " | ");
            vCard.appendChild(refEl);
            vCard.appendChild(makeBilingualBlock(luke.text, state.langMode, "verse-main", "verse-sub"));
            stack.appendChild(vCard);
            const note = document.createElement("div");
            note.className = "prompt-card";
            note.appendChild(makeBilingualBlock(UI_TEXT.s2BowPrompt, state.langMode));
            stack.appendChild(note);
            const row = document.createElement("div");
            row.className = "seg-row";
            const replayBtn2 = document.createElement("button");
            replayBtn2.type = "button";
            replayBtn2.className = "ghost-btn";
            replayBtn2.appendChild(makeDualButtonContent(UI_TEXT.s2ReplayBtn, state.langMode));
            replayBtn2.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "REPLAY_STAGE_2" });
              syncAll(true);
            });
            const contBtn = document.createElement("button");
            contBtn.type = "button";
            contBtn.className = "primary-btn";
            contBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
            contBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "RUNBACK_FINISH_BOW" });
              syncAll(true);
            });
            row.appendChild(replayBtn2);
            row.appendChild(contBtn);
            stack.appendChild(row);
          } else {
            if (rb.healedOnRoad) {
              const healedBanner = document.createElement("div");
              healedBanner.className = "deck-note";
              healedBanner.textContent = formatPrimary(UI_TEXT.s2HealedNote, state.langMode);
              stack.appendChild(healedBanner);
            }
            const laneRow = document.createElement("div");
            laneRow.className = "seg-row";
            const lanes = [
              { idx: 0, text: UI_TEXT.s2LaneLeft },
              { idx: 1, text: UI_TEXT.s2LaneMid },
              { idx: 2, text: UI_TEXT.s2LaneRight }
            ];
            for (let i = 0; i < lanes.length; i++) {
              const ln = lanes[i];
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "primary-btn lane-btn";
              btn.appendChild(makeDualButtonContent(ln.text, state.langMode));
              btn.addEventListener("pointerdown", () => {
                unlockAudio();
                pendingLanePick = ln.idx;
              });
              laneRow.appendChild(btn);
            }
            stack.appendChild(laneRow);
          }
          controlDeck.appendChild(stack);
          return;
        }
        if (state.stageState.kind === "david_harp") {
          const hs = state.stageState;
          if (hs.subPhase === "david_pasture") {
            const card = document.createElement("div");
            card.className = "story-card";
            card.appendChild(makeBilingualBlock(UI_TEXT.s3PastureNote, state.langMode));
            stack.appendChild(card);
            const nextBtn = document.createElement("button");
            nextBtn.type = "button";
            nextBtn.className = "primary-btn big-btn";
            nextBtn.appendChild(makeDualButtonContent(UI_TEXT.s3TurnTodayBtn, state.langMode));
            nextBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "HARP_BEGIN_TODAY" });
              syncAll(true);
            });
            stack.appendChild(nextBtn);
            controlDeck.appendChild(stack);
            return;
          }
          if (hs.subPhase === "page_to_today") {
            const ps = getVerseById("psalm_100_4");
            const card = document.createElement("div");
            card.className = "verse-card";
            card.appendChild(makeBilingualBlock(ps.text, state.langMode, "verse-main", "verse-sub"));
            stack.appendChild(card);
            const playBtn = document.createElement("button");
            playBtn.type = "button";
            playBtn.className = "primary-btn big-btn";
            playBtn.appendChild(makeDualButtonContent(UI_TEXT.beginStageBtn, state.langMode));
            playBtn.addEventListener("click", () => {
              unlockAudio();
              applyAction(state, { type: "HARP_START_SONG" });
              syncAll(true);
            });
            stack.appendChild(playBtn);
            controlDeck.appendChild(stack);
            return;
          }
          const hint2 = document.createElement("div");
          hint2.className = "deck-note";
          hint2.textContent = formatLocalized(UI_TEXT.sHarpHint, state.langMode, " / ");
          stack.appendChild(hint2);
          const specs = state.ageMode === "explorer" ? HARP_STRING_SPECS : HARP_FULL_SPECS;
          const harpRow = document.createElement("div");
          harpRow.className = "harp-grid" + (specs.length > 4 ? " eight-keys" : "");
          for (let i = 0; i < specs.length; i++) {
            const spec = specs[i];
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "harp-btn";
            btn.dataset.harpString = String(spec.index);
            btn.style.background = spec.color;
            const noteSpan = document.createElement("span");
            noteSpan.className = "harp-note";
            noteSpan.textContent = spec.noteLabel;
            const keySpan = document.createElement("span");
            keySpan.className = "harp-key";
            keySpan.textContent = spec.keyHint;
            btn.appendChild(noteSpan);
            btn.appendChild(keySpan);
            btn.addEventListener("pointerdown", () => {
              unlockAudio();
              pendingHarpString = spec.index;
            });
            harpRow.appendChild(btn);
          }
          stack.appendChild(harpRow);
          const bgBtn = document.createElement("button");
          bgBtn.type = "button";
          bgBtn.className = "ghost-btn";
          bgBtn.appendChild(
            makeDualButtonContent(state.harpMusic ? UI_TEXT.harpMusicOn : UI_TEXT.harpMusicOff, state.langMode)
          );
          bgBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "TOGGLE_HARP_MUSIC" });
            syncAll(true);
          });
          stack.appendChild(bgBtn);
          controlDeck.appendChild(stack);
          return;
        }
        const vb = state.stageState;
        if (vb.subPhase === "listen_reveal") {
          const verseId2 = vb.verseQueue[vb.verseCursor];
          const tiles = getVerseTiles(verseId2, state.ageMode);
          const prompt = document.createElement("div");
          prompt.className = "story-card";
          prompt.appendChild(makeBilingualBlock(UI_TEXT.s4ListenPrompt, state.langMode));
          stack.appendChild(prompt);
          const curTile = tiles[Math.min(tiles.length - 1, Math.max(0, vb.revealedCueCount - 1))];
          if (curTile) {
            const phraseCard = document.createElement("div");
            phraseCard.className = "verse-card";
            phraseCard.appendChild(makeBilingualBlock(curTile.text, state.langMode, "verse-main", "verse-sub"));
            stack.appendChild(phraseCard);
          }
          const nextBtn = document.createElement("button");
          nextBtn.type = "button";
          nextBtn.className = "primary-btn big-btn";
          nextBtn.appendChild(
            makeDualButtonContent(
              vb.revealedCueCount < tiles.length ? UI_TEXT.s4NextCueBtn : UI_TEXT.beginStageBtn,
              state.langMode
            )
          );
          nextBtn.addEventListener("click", () => {
            unlockAudio();
            const nextIdx = Math.min(tiles.length - 1, vb.revealedCueCount);
            if (vb.revealedCueCount < tiles.length && tiles[nextIdx]) {
              narration.speakCue({ id: tiles[nextIdx].id, speaker: "scripture", text: tiles[nextIdx].text }, state.langMode);
            }
            applyAction(state, { type: "VERSE_ADVANCE_CUE" });
            syncAll(true);
          });
          stack.appendChild(nextBtn);
          controlDeck.appendChild(stack);
          return;
        }
        if (vb.subPhase === "daily_life") {
          const sc = DAILY_LIFE_SCENARIOS[vb.dailyScenarioIndex % DAILY_LIFE_SCENARIOS.length];
          const card = document.createElement("div");
          card.className = "story-card";
          const kicker2 = document.createElement("div");
          kicker2.className = "verse-ref";
          kicker2.textContent = formatLocalized(UI_TEXT.s4DailyTitle, state.langMode, " | ");
          card.appendChild(kicker2);
          card.appendChild(makeBilingualBlock(sc.prompt, state.langMode));
          stack.appendChild(card);
          if (sc.isHardDay) {
            const hardNote = document.createElement("div");
            hardNote.className = "deck-note";
            hardNote.textContent = formatPrimary(UI_TEXT.s4HardDayPrompt, state.langMode);
            stack.appendChild(hardNote);
          }
          const doneBtn = document.createElement("button");
          doneBtn.type = "button";
          doneBtn.className = "primary-btn big-btn";
          doneBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
          doneBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "CHOOSE_DAILY_REFLECTION" });
            syncAll(true);
          });
          stack.appendChild(doneBtn);
          controlDeck.appendChild(stack);
          return;
        }
        if (vb.subPhase === "quiz") {
          const qId = vb.quizQueue[vb.quizCursor];
          const q = QUIZ_QUESTIONS[qId];
          if (q) {
            const qCard = document.createElement("div");
            qCard.className = "story-card";
            qCard.appendChild(makeBilingualBlock(q.question, state.langMode));
            stack.appendChild(qCard);
            if (vb.quizFeedback === "retry") {
              const fb = document.createElement("div");
              fb.className = "deck-note retry-note";
              fb.textContent = formatLocalized(UI_TEXT.s3QuizRetry, state.langMode, " / ");
              stack.appendChild(fb);
            }
            for (let i = 0; i < q.choices.length; i++) {
              const choiceIdx = i;
              const cBtn = document.createElement("button");
              cBtn.type = "button";
              cBtn.className = "choice-btn";
              cBtn.appendChild(makeDualButtonContent(q.choices[i], state.langMode));
              cBtn.addEventListener("click", () => {
                unlockAudio();
                if (choiceIdx === q.correctIndex) {
                  narration.speakCue({ id: q.id, speaker: "narrator", text: q.encouragement }, state.langMode);
                }
                applyAction(state, { type: "ANSWER_QUIZ", choiceIndex: choiceIdx });
                syncAll(true);
              });
              stack.appendChild(cBtn);
            }
          }
          controlDeck.appendChild(stack);
          return;
        }
        const hint = document.createElement("div");
        hint.className = "deck-note" + (vb.wrongShakeWasDecoy && vb.wrongShakeTimer > 0 ? " retry-note" : "");
        hint.textContent = vb.wrongShakeWasDecoy && vb.wrongShakeTimer > 0 ? formatLocalized(UI_TEXT.s3DecoyHint, state.langMode, " / ") : formatPrimary(UI_TEXT.s3Hint, state.langMode);
        stack.appendChild(hint);
        const verseId = vb.verseQueue[vb.verseCursor];
        const allTiles = getVerseTiles(verseId, state.ageMode);
        const decoyDef = getVerseDecoyTile(verseId, state.ageMode);
        const nextExpected = allTiles[vb.placedTileIds.length];
        const tileGrid = document.createElement("div");
        tileGrid.className = "tile-grid";
        for (let i = 0; i < vb.shuffledTileIds.length; i++) {
          const tid = vb.shuffledTileIds[i];
          const def = allTiles.find((t) => t.id === tid) || (decoyDef && decoyDef.id === tid ? decoyDef : void 0);
          if (!def) {
            continue;
          }
          const alreadyPlaced = vb.placedTileIds.indexOf(tid) >= 0;
          const isExplorerHint = !alreadyPlaced && state.ageMode === "explorer" && nextExpected && nextExpected.id === tid;
          const isShaking = vb.wrongShakeTileId === tid && vb.wrongShakeTimer > 0;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.disabled = alreadyPlaced;
          btn.className = "tile-btn" + (alreadyPlaced ? " placed" : "") + (isExplorerHint ? " hint-glow" : "") + (isShaking ? " shake" : "");
          const iconCanvas = document.createElement("canvas");
          iconCanvas.width = 28;
          iconCanvas.height = 28;
          const ictx = iconCanvas.getContext("2d");
          if (ictx) {
            drawTileIcon(ictx, def.icon, 14, 14, 24);
          }
          btn.appendChild(iconCanvas);
          btn.appendChild(makeDualButtonContent(def.text, state.langMode));
          btn.addEventListener("click", () => {
            unlockAudio();
            narration.speakCue({ id: def.id, speaker: "scripture", text: def.text }, state.langMode);
            applyAction(state, { type: "TAP_VERSE_TILE", tileId: def.id });
            syncAll(true);
          });
          tileGrid.appendChild(btn);
        }
        stack.appendChild(tileGrid);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "stage_complete") {
        const last = state.results[state.results.length - 1];
        const verse = getVerseById(last ? last.verseUnlocked : "john_6_11");
        const verseBox = document.createElement("div");
        verseBox.className = "verse-card";
        const refEl = document.createElement("div");
        refEl.className = "verse-ref";
        refEl.textContent = formatLocalized(verse.reference, state.langMode, " | ");
        verseBox.appendChild(refEl);
        verseBox.appendChild(makeBilingualBlock(verse.text, state.langMode, "verse-main", "verse-sub"));
        stack.appendChild(verseBox);
        if (narration.isSupported()) {
          const readBtn = document.createElement("button");
          readBtn.type = "button";
          readBtn.className = "secondary-btn";
          readBtn.appendChild(makeDualButtonContent(UI_TEXT.listenVerseBtn, state.langMode));
          readBtn.addEventListener("click", () => speakCurrentScreen());
          stack.appendChild(readBtn);
        }
        const hasMore = state.stageIndex + 1 < STAGE_SEQUENCE.length;
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "primary-btn big-btn";
        nextBtn.appendChild(
          makeDualButtonContent(hasMore ? UI_TEXT.nextStageBtn : UI_TEXT.goPrayerBtn, state.langMode)
        );
        nextBtn.addEventListener("click", () => {
          unlockAudio();
          narration.stop();
          applyAction(state, { type: "NEXT_STAGE" });
          syncAll(true);
          maybeAutoRead();
        });
        stack.appendChild(nextBtn);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "gospel_spread") {
        const slide = state.gospelSpread ? state.gospelSpread.slideIndex : 0;
        const slideTexts = [UI_TEXT.gospelSlide1, UI_TEXT.gospelSlide2, UI_TEXT.gospelSlide3];
        const card = document.createElement("div");
        card.className = "verse-card";
        const noteEl = document.createElement("div");
        noteEl.className = "verse-ref";
        noteEl.textContent = formatLocalized(UI_TEXT.gospelNote, state.langMode, " | ");
        card.appendChild(noteEl);
        card.appendChild(makeBilingualBlock(slideTexts[slide] || UI_TEXT.gospelSlide1, state.langMode, "verse-main", "verse-sub"));
        stack.appendChild(card);
        if (narration.isSupported()) {
          const readBtn = document.createElement("button");
          readBtn.type = "button";
          readBtn.className = "secondary-btn";
          readBtn.appendChild(makeDualButtonContent(UI_TEXT.listenBtn, state.langMode));
          readBtn.addEventListener("click", () => {
            unlockAudio();
            narration.speakCue(
              { id: "gospel_" + String(slide), speaker: "narrator", text: slideTexts[slide] || UI_TEXT.gospelSlide1 },
              state.langMode
            );
          });
          stack.appendChild(readBtn);
        }
        const navRow = document.createElement("div");
        navRow.className = "seg-row";
        if (slide > 0) {
          const prevBtn = document.createElement("button");
          prevBtn.type = "button";
          prevBtn.className = "ghost-btn";
          prevBtn.textContent = "<-";
          prevBtn.addEventListener("click", () => {
            unlockAudio();
            applyAction(state, { type: "GOSPEL_PREV_SLIDE" });
            syncAll(true);
          });
          navRow.appendChild(prevBtn);
        }
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "primary-btn";
        nextBtn.appendChild(makeDualButtonContent(UI_TEXT.continueBtn, state.langMode));
        nextBtn.addEventListener("click", () => {
          unlockAudio();
          narration.stop();
          applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
          syncAll(true);
        });
        navRow.appendChild(nextBtn);
        stack.appendChild(navRow);
        controlDeck.appendChild(stack);
        return;
      }
      if (state.phase === "prayer_card") {
        const head = document.createElement("div");
        head.className = "gratitude-head";
        head.appendChild(makeBilingualBlock(UI_TEXT.prayerHeader, state.langMode));
        stack.appendChild(head);
        const colorRow = document.createElement("div");
        colorRow.className = "color-row";
        for (let i = 0; i < LEAF_COLOR_ORDER.length; i++) {
          const color = LEAF_COLOR_ORDER[i];
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "color-dot" + (selectedLeafColor === color ? " active" : "");
          dot.style.background = LEAF_COLORS[color].fill;
          dot.setAttribute("aria-label", color);
          dot.addEventListener("click", () => {
            selectedLeafColor = color;
            buildDeck(true);
          });
          colorRow.appendChild(dot);
        }
        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.maxLength = 20;
        nameInput.className = "note-input name-input";
        nameInput.placeholder = formatPrimary(UI_TEXT.prayerNamePh, state.langMode);
        nameInput.value = draftAuthor;
        nameInput.addEventListener("input", () => {
          draftAuthor = nameInput.value;
        });
        colorRow.appendChild(nameInput);
        stack.appendChild(colorRow);
        const stickerGrid = document.createElement("div");
        stickerGrid.className = "sticker-grid";
        for (let i = 0; i < STICKER_PRESETS.length; i++) {
          const st = STICKER_PRESETS[i];
          const sBtn = document.createElement("button");
          sBtn.type = "button";
          sBtn.className = "sticker-btn" + (selectedSticker === st.id ? " active" : "");
          const ic = document.createElement("canvas");
          ic.width = 30;
          ic.height = 30;
          const ictx = ic.getContext("2d");
          if (ictx) {
            drawStickerIcon(ictx, st.id, 15, 15, 26);
          }
          sBtn.appendChild(ic);
          const lbl = document.createElement("span");
          lbl.textContent = formatPrimary(st.label, state.langMode);
          sBtn.appendChild(lbl);
          sBtn.addEventListener("click", () => {
            unlockAudio();
            selectedSticker = st.id;
            narration.speakCue({ id: st.id, speaker: "prayer", text: st.caption }, state.langMode);
            buildDeck(true);
          });
          stickerGrid.appendChild(sBtn);
        }
        stack.appendChild(stickerGrid);
        const noteInput = document.createElement("input");
        noteInput.type = "text";
        noteInput.maxLength = MAX_CUSTOM_NOTE_LEN;
        noteInput.className = "note-input";
        noteInput.placeholder = formatPrimary(UI_TEXT.prayerNotePh, state.langMode);
        noteInput.value = draftPrayer;
        noteInput.addEventListener("input", () => {
          draftPrayer = noteInput.value;
        });
        stack.appendChild(noteInput);
        const actionRow = document.createElement("div");
        actionRow.className = "seg-row";
        const hangBtn = document.createElement("button");
        hangBtn.type = "button";
        hangBtn.className = "secondary-btn";
        hangBtn.disabled = state.prayers.length >= MAX_PRAYERS;
        hangBtn.appendChild(makeDualButtonContent(UI_TEXT.hangPrayerBtn, state.langMode));
        hangBtn.addEventListener("click", () => {
          unlockAudio();
          applyAction(state, {
            type: "ADD_PRAYER",
            stickerId: selectedSticker,
            leafColor: selectedLeafColor,
            customMessage: draftPrayer,
            authorLabel: draftAuthor
          });
          draftPrayer = "";
          draftAuthor = "";
          syncAll(true);
        });
        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "primary-btn";
        doneBtn.appendChild(
          makeDualButtonContent(
            state.prayers.length > 0 ? UI_TEXT.finishJourneyBtn : UI_TEXT.gardenSkipBtn,
            state.langMode
          )
        );
        doneBtn.addEventListener("click", () => {
          unlockAudio();
          draftAuthor = "";
          draftPrayer = "";
          cachedPostcardCanvas = null;
          if (state.directDestination) {
            narration.stop();
            applyAction(state, { type: "RETURN_TO_MENU" });
          } else {
            applyAction(state, { type: "FINISH_PRAYERS" });
          }
          syncAll(true);
          maybeAutoRead();
        });
        actionRow.appendChild(hangBtn);
        actionRow.appendChild(doneBtn);
        stack.appendChild(actionRow);
        const gardenUtilRow = document.createElement("div");
        gardenUtilRow.className = "seg-row";
        if (narration.isSupported()) {
          const listenSampleBtn = document.createElement("button");
          listenSampleBtn.type = "button";
          listenSampleBtn.className = "ghost-btn";
          listenSampleBtn.appendChild(makeDualButtonContent(UI_TEXT.gardenListenBtn, state.langMode));
          listenSampleBtn.addEventListener("click", () => {
            unlockAudio();
            narration.speakCue({ id: "prayer_close", speaker: "prayer", text: UI_TEXT.gardenSamplePrayer }, state.langMode);
          });
          gardenUtilRow.appendChild(listenSampleBtn);
        }
        if (narration.isSupported() && state.prayers.length > 0) {
          const readTreeBtn = document.createElement("button");
          readTreeBtn.type = "button";
          readTreeBtn.className = "ghost-btn";
          readTreeBtn.appendChild(makeDualButtonContent(UI_TEXT.readTreeBtn, state.langMode));
          readTreeBtn.addEventListener("click", () => {
            unlockAudio();
            const segs = buildPrayerTreeSegments(state.prayers, state.langMode);
            narration.speakSequence("prayer_tree", segs);
          });
          gardenUtilRow.appendChild(readTreeBtn);
        }
        if (state.directDestination) {
          const backBtn = document.createElement("button");
          backBtn.type = "button";
          backBtn.className = "ghost-btn";
          backBtn.appendChild(makeDualButtonContent(UI_TEXT.backMenuBtn, state.langMode));
          backBtn.addEventListener("click", () => {
            unlockAudio();
            narration.stop();
            draftAuthor = "";
            draftPrayer = "";
            cachedPostcardCanvas = null;
            applyAction(state, { type: "RETURN_TO_MENU" });
            syncAll(true);
          });
          gardenUtilRow.appendChild(backBtn);
        }
        if (gardenUtilRow.children.length > 0) {
          stack.appendChild(gardenUtilRow);
        }
        controlDeck.appendChild(stack);
        return;
      }
      const promptCard = document.createElement("div");
      promptCard.className = "prompt-card";
      const kicker = document.createElement("div");
      kicker.className = "prompt-kicker";
      kicker.textContent = formatLocalized(UI_TEXT.finaleKicker, state.langMode, " | ");
      promptCard.appendChild(kicker);
      promptCard.appendChild(
        makeBilingualBlock(getChurchPrompt(state.promptIndex), state.langMode, "prompt-text", "prompt-sub")
      );
      stack.appendChild(promptCard);
      if (narration.isSupported()) {
        const readBtn = document.createElement("button");
        readBtn.type = "button";
        readBtn.className = "secondary-btn";
        readBtn.appendChild(makeDualButtonContent(UI_TEXT.listenPrayerBtn, state.langMode));
        readBtn.addEventListener("click", () => speakCurrentScreen());
        stack.appendChild(readBtn);
      }
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "primary-btn big-btn";
      saveBtn.appendChild(makeDualButtonContent(UI_TEXT.saveCardBtn, state.langMode));
      saveBtn.addEventListener("click", async () => {
        unlockAudio();
        cachedPostcardCanvas = renderPostcardCanvas(state);
        const res = await exportPostcard(cachedPostcardCanvas);
        if (modal && modalImg && modalStatus) {
          modalImg.src = res.dataUrl;
          if (res.method === "share") {
            modalStatus.textContent = formatLocalized(UI_TEXT.modalShared, state.langMode, " / ");
          } else if (res.method === "download") {
            modalStatus.textContent = formatLocalized(UI_TEXT.modalDownloaded, state.langMode, " / ");
          } else {
            modalStatus.textContent = formatLocalized(UI_TEXT.modalTipIos, state.langMode, " / ");
          }
          modal.classList.remove("hidden");
        }
      });
      stack.appendChild(saveBtn);
      const bottomRow = document.createElement("div");
      bottomRow.className = "seg-row";
      const shuffleBtn = document.createElement("button");
      shuffleBtn.type = "button";
      shuffleBtn.className = "ghost-btn";
      shuffleBtn.textContent = formatPrimary(UI_TEXT.newPromptBtn, state.langMode);
      shuffleBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "SHUFFLE_PROMPT" });
        syncAll(true);
      });
      const replayBtn = document.createElement("button");
      replayBtn.type = "button";
      replayBtn.className = "ghost-btn";
      replayBtn.textContent = formatPrimary(UI_TEXT.playAgainBtn, state.langMode);
      replayBtn.addEventListener("click", () => {
        unlockAudio();
        narration.stop();
        cachedPostcardCanvas = null;
        draftAuthor = "";
        draftPrayer = "";
        applyAction(state, { type: "PLAY_AGAIN" });
        syncAll(true);
      });
      bottomRow.appendChild(shuffleBtn);
      bottomRow.appendChild(replayBtn);
      stack.appendChild(bottomRow);
      controlDeck.appendChild(stack);
    }
    function flushSounds() {
      const sounds = drainSounds(state);
      for (let i = 0; i < sounds.length; i++) {
        audio.play(sounds[i]);
      }
    }
    function syncAudioState() {
      audio.setMuted(state.muted);
      narration.setMuted(state.muted);
      const visible = typeof document === "undefined" || document.visibilityState !== "hidden";
      syncSceneMusic(audio, state, visible);
    }
    function persistWhitelistedIfChanged() {
      const snap = extractSavedProgress(state);
      const json = JSON.stringify(snap);
      if (json !== lastSavedJson) {
        saveProgress(snap);
        lastSavedJson = json;
      }
    }
    function syncAll(forceDeck = false) {
      persistWhitelistedIfChanged();
      syncAudioState();
      flushSounds();
      updateTopBar();
      updateHud();
      buildDeck(forceDeck);
      renderStageCanvas(stageCtx, state);
    }
    function bindLangBtn(btn, mode) {
      if (!btn) {
        return;
      }
      btn.addEventListener("click", () => {
        unlockAudio();
        narration.stop();
        applyAction(state, { type: "SET_LANG_MODE", langMode: mode });
        syncAll(true);
      });
    }
    bindLangBtn(langEnBtn, "en");
    bindLangBtn(langZhBtn, "zh");
    bindLangBtn(langDualBtn, "dual");
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        unlockAudio();
        applyAction(state, { type: "TOGGLE_MUTE" });
        syncAll(true);
      });
    }
    if (hudListenBtn) {
      hudListenBtn.addEventListener("click", () => speakCurrentScreen());
    }
    if (modalCloseBtn && modal) {
      modalCloseBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
      });
    }
    if (modalShareBtn && modalStatus) {
      modalShareBtn.addEventListener("click", async () => {
        if (!cachedPostcardCanvas) {
          cachedPostcardCanvas = renderPostcardCanvas(state);
        }
        const res = await exportPostcard(cachedPostcardCanvas);
        modalStatus.textContent = res.method === "share" ? formatLocalized(UI_TEXT.modalShared, state.langMode, " / ") : formatLocalized(UI_TEXT.modalTipIos, state.langMode, " / ");
      });
    }
    stageCanvas.addEventListener("pointerdown", (ev) => {
      unlockAudio();
      const { xNorm, yNorm } = canvasEventToNorm(stageCanvas, ev.clientX, ev.clientY);
      if (state.phase === "opening" && state.opening.step === "waiting_gesture") {
        applyAction(state, { type: "OPEN_BIBLE" });
        syncAll(true);
        return;
      }
      if (state.phase === "title" || state.phase === "prayer_card" || state.phase === "journey_finale") {
        const jesusCutoff = state.phase === "title" ? 0.44 : 0.35;
        const friendCutoff = state.phase === "title" ? 0.64 : 0.52;
        if (yNorm > 0.24) {
          if (xNorm < jesusCutoff) {
            applyAction(state, { type: "POKE_JESUS" });
          } else if (xNorm < friendCutoff && yNorm > 0.52) {
            applyAction(state, { type: "POKE_FRIEND" });
          } else {
            applyAction(state, { type: "POKE_TREE" });
          }
          const line = getEasterLine(state.easterSource, state.easterLineIndex);
          if (line) {
            narration.speakCue({ id: "easter", speaker: "narrator", text: line }, state.langMode);
          }
          syncAll(false);
        }
        return;
      }
      if (state.phase === "stage_play" && state.stageState) {
        if (state.stageState.kind === "loaves_and_fish") {
          const s = state.stageState;
          if (s.subPhase === "collect_food") {
            for (let i = 0; i < s.foodItems.length; i++) {
              const f = s.foodItems[i];
              if (!f.collected && Math.hypot(f.x - xNorm, f.y - yNorm) < 0.095) {
                applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: f.id });
                syncAll(true);
                return;
              }
            }
          } else if (s.subPhase === "offer_basket") {
            applyAction(state, { type: "OFFER_BASKET" });
            syncAll(true);
          } else if (s.subPhase === "share_food") {
            if (yNorm > 0.8) {
              for (let i = 0; i < s.families.length; i++) {
                if (Math.abs(s.families[i].x - xNorm) < 0.14) {
                  applyAction(state, { type: "DELIVER_TO_FAMILY", familyId: s.families[i].id });
                  syncAll(true);
                  return;
                }
              }
            }
            try {
              stageCanvas.setPointerCapture(ev.pointerId);
            } catch {
            }
            activePointerXNorm = xNorm;
          } else if (s.subPhase === "gather_leftovers") {
            for (let i = 0; i < s.leftoverGroups.length; i++) {
              const grp = s.leftoverGroups[i];
              if (!grp.collected && Math.hypot(grp.x - xNorm, grp.y - yNorm) < 0.14) {
                applyAction(state, { type: "COLLECT_LEFTOVER", groupId: grp.id });
                syncAll(true);
                return;
              }
            }
          }
        } else if (state.stageState.kind === "run_back_to_jesus") {
          if (state.stageState.subPhase === "turn_decision") {
            applyAction(state, { type: "RUNBACK_TURN_AROUND" });
            syncAll(true);
          } else if (state.stageState.subPhase === "return_walk") {
            applyAction(state, { type: "RUNBACK_STEP_FOOTPRINT" });
            syncAll(true);
          } else if (state.stageState.subPhase === "road") {
            pendingLanePick = xNorm < 0.36 ? 0 : xNorm > 0.64 ? 2 : 1;
          }
        } else if (state.stageState.kind === "david_harp") {
          if (state.stageState.subPhase === "david_pasture") {
            applyAction(state, { type: "HARP_BEGIN_TODAY" });
            syncAll(true);
          } else if (state.stageState.subPhase === "page_to_today") {
            applyAction(state, { type: "HARP_START_SONG" });
            syncAll(true);
          } else {
            const cnt = state.ageMode === "explorer" ? 4 : 8;
            pendingHarpString = Math.min(cnt - 1, Math.max(0, Math.floor(xNorm * cnt)));
          }
        }
      } else if (state.phase === "music_room") {
        const idx = Math.min(7, Math.max(0, Math.floor(xNorm * 8)));
        applyAction(state, { type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: idx });
        syncAll(false);
      }
    });
    stageCanvas.addEventListener("pointermove", (ev) => {
      if ((ev.buttons > 0 || ev.pointerType === "touch") && state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish" && state.stageState.subPhase === "share_food") {
        activePointerXNorm = canvasEventToNorm(stageCanvas, ev.clientX, ev.clientY).xNorm;
      }
    });
    stageCanvas.addEventListener("pointerup", () => {
      activePointerXNorm = null;
    });
    stageCanvas.addEventListener("pointercancel", () => {
      activePointerXNorm = null;
    });
    window.addEventListener("keydown", (ev) => {
      if (document.activeElement && document.activeElement.tagName === "INPUT") {
        return;
      }
      if (ev.repeat) {
        return;
      }
      if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") {
        keysHeld.add("ArrowLeft");
        if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "road") {
          pendingLanePick = state.stageState.lane === 2 ? 1 : 0;
        }
      } else if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") {
        keysHeld.add("ArrowRight");
        if (state.phase === "stage_play" && state.stageState?.kind === "run_back_to_jesus" && state.stageState.subPhase === "road") {
          pendingLanePick = state.stageState.lane === 0 ? 1 : 2;
        }
      } else if (ev.key === " " || ev.key === "Enter") {
        if (ev.target instanceof HTMLButtonElement) {
          return;
        }
        ev.preventDefault();
        unlockAudio();
        if (state.phase === "opening" && state.opening.step === "waiting_gesture") {
          applyAction(state, { type: "OPEN_BIBLE" });
          syncAll(true);
          return;
        }
        pendingPrimaryTap = true;
      } else if (ev.key === "l" || ev.key === "L") {
        speakCurrentScreen();
      } else if (ev.key >= "1" && ev.key <= "8") {
        const num = Number(ev.key);
        if (state.phase === "music_room") {
          unlockAudio();
          applyAction(state, { type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: num - 1 });
          syncAll(false);
        } else if (state.phase === "stage_play" && state.stageState?.kind === "david_harp") {
          const maxKeys = state.ageMode === "explorer" ? 4 : 8;
          if (num <= maxKeys) {
            unlockAudio();
            pendingHarpString = num - 1;
          }
        } else if (state.phase === "stage_play" && state.stageState?.kind === "loaves_and_fish" && state.stageState.subPhase === "share_food" && num <= 3) {
          pendingLanePick = num - 1;
        }
      }
    });
    window.addEventListener("keyup", (ev) => {
      if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") {
        keysHeld.delete("ArrowLeft");
      } else if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") {
        keysHeld.delete("ArrowRight");
      }
    });
    window.addEventListener("resize", () => {
      resizeCanvas();
      renderStageCanvas(stageCtx, state);
    });
    document.addEventListener("visibilitychange", () => {
      syncAudioState();
    });
    resizeCanvas();
    syncAll(true);
    let lastTs = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1e3));
      lastTs = now;
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        window.requestAnimationFrame(tick);
        return;
      }
      const moveDir = (keysHeld.has("ArrowRight") ? 1 : 0) - (keysHeld.has("ArrowLeft") ? 1 : 0);
      const frameInput = {
        primaryTap: pendingPrimaryTap,
        moveDir,
        pointerXNorm: activePointerXNorm,
        lanePick: pendingLanePick,
        harpString: pendingHarpString
      };
      pendingPrimaryTap = false;
      pendingLanePick = null;
      pendingHarpString = null;
      const prevPhase = state.phase;
      const prevSub = state.stageState?.kind === "loaves_and_fish" ? state.stageState.subPhase : "";
      stepGame(state, dt, frameInput);
      flushSounds();
      updateHud();
      buildDeck(false);
      if (state.phase === "stage_play" && state.stageState?.kind === "david_harp") {
        const harpButtons = controlDeck.querySelectorAll(".harp-btn[data-harp-string]");
        for (let i = 0; i < harpButtons.length; i++) {
          const idx = Number(harpButtons[i].dataset.harpString);
          const shouldGlow = state.ageMode === "explorer" && state.stageState.notes.some(
            (n) => n.stringIndex === idx && n.y >= 0.5 && n.y <= 0.96
          );
          harpButtons[i].classList.toggle("guide-glow", shouldGlow);
        }
      }
      const curSub = state.stageState?.kind === "loaves_and_fish" ? state.stageState.subPhase : "";
      if (state.phase !== prevPhase || curSub !== prevSub) {
        syncAudioState();
        maybeAutoRead();
      }
      renderStageCanvas(stageCtx, state);
      window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => mountThankfulJesusApp());
    } else {
      mountThankfulJesusApp();
    }
  }
  return __toCommonJS(app_exports);
})();
  return __ThankfulJesusBundle;
});
