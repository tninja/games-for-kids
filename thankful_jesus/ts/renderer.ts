import {
  drawAdventurerTimerAndCombo,
  drawBarleyLoaf,
  drawBlessingToken,
  drawChildFriend,
  drawCross,
  drawFish,
  drawGoldenFootprint,
  drawGoldenHarp,
  drawHeart,
  drawHeartBurst,
  drawLeaf,
  drawLittleSheep,
  drawMarketCart,
  drawMusicNote,
  drawRoundedRect,
  drawSpeechBubble,
  drawStar,
  drawStorybookFrame,
  drawSunRays,
  drawTileIcon,
  drawToyBlock,
  drawWindGustLeaf,
  drawWovenBasket,
  safeArc
} from "./artwork";
import {
  drawBoyActor,
  drawDoveActor,
  drawHillsideCrowdBand,
  drawJesusActor,
  drawPastureEnsemble,
  drawReceivingFamily,
  drawSamaritanTraveler
} from "./characters";
import { sharedAssetStore } from "./assets";
import { renderOpeningScene } from "./cinematics";
import {
  HARP_FULL_SPECS,
  HARP_STRING_SPECS,
  PALETTE,
  REVEAL_BASKET_GRID,
  STAGE_LOGICAL_H,
  STAGE_LOGICAL_W,
  STAGE_SEQUENCE
} from "./constants";
import { drawFocusRing, drawMorningSunbeams } from "./effects";
import { DAILY_LIFE_SCENARIOS, KINDNESS_IDEAS, STAGE_TEXT, UI_TEXT, formatPrimary, formatSecondary, getEasterLine } from "./i18n";
import {
  drawDistinctFish,
  drawDistinctLoaf,
  drawEveningGardenBackdrop,
  drawLayeredBasket,
  drawLayeredGalileeScene,
  drawPastureSunsetBackdrop
} from "./scenes";
import { HYMN_SCORES, getHymnScore } from "./songs";
import {
  DavidHarpStageState,
  GameState,
  LoavesStageState,
  RunBackStageState,
  VerseBuilderStageState
} from "./types";
import { VERSE_ORDER, getVerseById, getVerseTiles } from "./verses";

function drawFloatingLeaves(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  reducedMotion: boolean
): void {
  if (reducedMotion) {
    return;
  }
  const colors = ["gold", "olive", "crimson", "sky"] as const;
  for (let i = 0; i < 6; i++) {
    const x = ((i * 83 + timeSec * 22) % (w + 40)) - 20;
    const y = ((i * 71 + timeSec * 30) % (h * 0.72)) + 16;
    drawLeaf(ctx, x, y, 8, colors[i % colors.length], Math.sin(timeSec * 2 + i) * 0.6);
  }
}

function drawTitleBanner(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  w: number
): void {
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

  const sub =
    formatSecondary(UI_TEXT.gameTitle, state.langMode) ||
    formatPrimary(UI_TEXT.gameSubtitle, state.langMode);
  ctx.fillStyle = PALETTE.terracottaDark;
  ctx.font = "700 14px system-ui, -apple-system, sans-serif";
  ctx.fillText(sub, w / 2, 78);
}

function drawEasterOverlay(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  w: number,
  jesusX: number,
  treeX: number,
  friendX: number,
  topY: number
): void {
  if (state.easterTimer <= 0 || state.easterSource === "none") {
    return;
  }
  const line = getEasterLine(state.easterSource, state.easterLineIndex);
  if (!line) {
    return;
  }
  const anchorX =
    state.easterSource === "jesus"
      ? jesusX
      : state.easterSource === "tree"
        ? treeX
        : friendX;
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

function renderLoavesPlay(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  stage: LoavesStageState,
  w: number,
  h: number,
  timeSec: number
): void {
  const red = state.reducedMotion;
  const sunBoost = stage.subPhase === "give_thanks" || stage.subPhase === "reveal_miracle" ? 0.16 : 0;
  drawLayeredGalileeScene(ctx, w, h, timeSec, red, { showTree: stage.subPhase !== "reveal_miracle", sunBoost });

  // 1. story_intro
  if (stage.subPhase === "story_intro") {
    drawHillsideCrowdBand(ctx, w, h * 0.56);
    drawJesusActor(ctx, w * 0.66, h * 0.80, 152, "welcome", timeSec, red);
    drawBoyActor(ctx, w * 0.30, h * 0.83, 108, "idle", timeSec, red);
    drawLayeredBasket(ctx, w * 0.44, h * 0.78, 66, 5, 2);
    drawDoveActor(ctx, w * 0.84, h * 0.30, 74, "perch", timeSec, red);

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

  // 2. collect_food: find 5 distinct barley loaves and 2 small fish
  if (stage.subPhase === "collect_food") {
    drawHillsideCrowdBand(ctx, w, h * 0.54);
    drawJesusActor(ctx, w * 0.78, h * 0.59, 98, "idle", timeSec, red);
    drawBoyActor(ctx, w * 0.16, h * 0.61, 82, "idle", timeSec, red);
    drawLayeredBasket(ctx, w * 0.50, h * 0.52, 86, stage.loavesCollected, stage.fishCollected);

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

    // Live Bread 0/5 & Fish 0/2 pill bar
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

  // 3. offer_basket (R05 handoff framing: boy left, Jesus right, shared basket at child's waist)
  if (stage.subPhase === "offer_basket") {
    drawHillsideCrowdBand(ctx, w, h * 0.55);
    drawBoyActor(ctx, w * 0.31, h * 0.86, 134, "offer", timeSec, red);
    drawJesusActor(ctx, w * 0.69, h * 0.86, 184, "receive", timeSec, red);
    drawLayeredBasket(ctx, w * 0.48, h * 0.67, 88, 5, 2);
    drawFocusRing(ctx, w * 0.48, h * 0.67, 50, 32, timeSec, red);
    drawDoveActor(ctx, w * 0.16, h * 0.30, 72, "perch", timeSec, red, true);
    return;
  }

  // 4. give_thanks: closer framing, Jesus raises bread and gives thanks
  if (stage.subPhase === "give_thanks") {
    drawMorningSunbeams(ctx, w * 0.5, 118, 175, timeSec, 0.34, red);
    drawJesusActor(ctx, w * 0.56, h * 0.85, 206, "give_thanks", timeSec, red);
    drawBoyActor(ctx, w * 0.24, h * 0.86, 128, "smile", timeSec, red);
    drawLayeredBasket(ctx, w * 0.40, h * 0.82, 76, 4, 2);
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

  // 5. share_food: catch falling food + deliver to seated families
  if (stage.subPhase === "share_food") {
    drawJesusActor(ctx, w * 0.50, h * 0.54, 102, "share_bread", timeSec, red);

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
        drawBlessingToken(ctx, ix, iy, 1.0, timeSec);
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

  // 6. gather_leftovers: collect 3 groups advancing 0 -> 12 baskets
  if (stage.subPhase === "gather_leftovers") {
    drawJesusActor(ctx, w * 0.24, h * 0.62, 114, "smile", timeSec, red);
    drawBoyActor(ctx, w * 0.78, h * 0.64, 88, "smile", timeSec, red, true);

    for (let i = 0; i < stage.leftoverGroups.length; i++) {
      const grp = stage.leftoverGroups[i];
      const gx = grp.x * w;
      const gy = grp.y * h;
      if (!grp.collected) {
        drawFocusRing(ctx, gx, gy, 36, 24, timeSec, red);
        drawDistinctLoaf(ctx, gx - 10, gy, 1.0, i);
        drawDistinctLoaf(ctx, gx + 10, gy + 4, 1.0, (i + 1) % 5);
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

  // 7. reveal_miracle: wide pullback showing ensemble + 12 distinct countable baskets (4x3 grid)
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

  // 8. reflection: story card + John 6:11 scroll
  drawJesusActor(ctx, w * 0.30, h * 0.62, 134, "smile", timeSec, red);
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

function renderRunBackPlay(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  stage: RunBackStageState,
  w: number,
  h: number,
  timeSec: number
): void {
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

    // Nine other travelers receding along distant path
    for (let i = 0; i < 9; i++) {
      const ox = w * (0.64 + (i % 3) * 0.07);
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
        drawGoldenFootprint(ctx, fx, fy, 1.0, i % 2 === 0 ? -0.15 : 0.15);
      } else if (stage.subPhase === "return_walk") {
        drawFocusRing(ctx, fx, fy, 11, 14, timeSec, red);
      }
    }

    drawJesusActor(ctx, w * 0.5, 198, 138, stage.subPhase === "bow_scripture" ? "bless" : "welcome", timeSec, red);
    drawSamaritanTraveler(
      ctx,
      w * 0.5,
      stage.subPhase === "bow_scripture" ? 214 : ty,
      stage.subPhase === "bow_scripture" ? 1.0 : 1.08 - p * 0.16,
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

  // Sunlit 3-lane village road with companions ahead & healed posture on road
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

  // 9 companions walking ahead along the road toward the village
  for (let i = 0; i < 9; i++) {
    const cx = w * (0.34 + (i % 3) * 0.14);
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
  drawSamaritanTraveler(ctx, laneX[stage.lane] + wobbleX, h - 22, 1.0, "walk", timeSec, red);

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

function renderDavidHarpPlay(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  stage: DavidHarpStageState,
  w: number,
  h: number,
  timeSec: number
): void {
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
    drawGoldenHarp(ctx, w * 0.50, h * 0.66, 1.15, red ? 0 : timeSec);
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
  const musicPulse =
    state.harpMusic && !state.muted && !red ? 0.5 + 0.5 * Math.sin(stage.songClockSec * Math.PI * 2 * beatHz) : 0;
  drawSunRays(ctx, w * 0.5, 92, 126 + musicPulse * 18, red ? 0 : timeSec, 0.22 + musicPulse * 0.12);

  drawJesusActor(ctx, w * 0.19, 146, 112, "welcome", timeSec, red);
  drawBoyActor(ctx, w * 0.49, 144, 88, "smile", timeSec, red);
  drawGoldenHarp(ctx, w * 0.61, 114 - musicPulse * 2, 0.88 + musicPulse * 0.04, red ? 0 : timeSec);
  drawLittleSheep(ctx, w * 0.84, 134 - musicPulse * 3, 1.0, red ? 0 : timeSec);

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
      // Soft harmonic pluck ripple wave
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
    const nx = boardX + colW * ((n.stringIndex % numStrings) + 0.5);
    const ny = boardY + 14 + n.y * (boardH - 40);
    drawMusicNote(ctx, nx, ny, numStrings > 4 ? 0.85 : 1.0, spec.color, n.golden);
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

function renderMusicRoom(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  w: number,
  h: number,
  timeSec: number
): void {
  const red = state.reducedMotion;
  drawPastureSunsetBackdrop(ctx, w, h, timeSec, red);
  const song = getHymnScore(state.musicRoom.songId);
  drawJesusActor(ctx, w * 0.19, 146, 110, "smile", timeSec, red);
  drawBoyActor(ctx, w * 0.50, 144, 84, "smile", timeSec, red);
  drawLittleSheep(ctx, w * 0.82, 134, 1.0, red ? 0 : timeSec);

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

function renderVerseBuilderPlay(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  stage: VerseBuilderStageState,
  w: number,
  h: number,
  timeSec: number
): void {
  const red = state.reducedMotion;
  drawLayeredGalileeScene(ctx, w, h, timeSec, red);
  drawJesusActor(ctx, w * 0.20, 184, 118, "welcome", timeSec, red);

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
    const verseId = stage.verseQueue[stage.verseCursor];
    const verse = getVerseById(verseId);
    const tiles = getVerseTiles(verseId, state.ageMode);
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.terracottaDark;
    ctx.font = "800 17px system-ui, -apple-system, sans-serif";
    ctx.fillText(formatPrimary(verse.reference, state.langMode), w / 2, 218);

    const cueCount = Math.min(tiles.length, stage.revealedCueCount);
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
      drawTileIcon(ctx, tiles[i].icon, cx - colW * 0.34, cy + 2, 24);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "700 11px system-ui, -apple-system, sans-serif";
      const lbl = formatPrimary(tiles[i].text, state.langMode);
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
      drawChildFriend(ctx, w * 0.40, 336, 0.9, "#78965B", true, red ? 0 : timeSec);
      drawChildFriend(ctx, w * 0.60, 336, 0.9, "#BD674A", true, red ? 0 : timeSec + 0.5);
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

function renderGospelSpread(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  w: number,
  h: number,
  timeSec: number
): void {
  const red = state.reducedMotion;
  const slide = state.gospelSpread ? state.gospelSpread.slideIndex : 0;
  if (slide === 0) {
    drawLayeredGalileeScene(ctx, w, h, timeSec, red);
    drawMorningSunbeams(ctx, w * 0.5, 130, 165, timeSec, 0.28, red);
    drawJesusActor(ctx, w * 0.42, h * 0.78, 172, "welcome", timeSec, red);
    drawBoyActor(ctx, w * 0.68, h * 0.80, 114, "smile", timeSec, red, true);
  } else if (slide === 1) {
    drawPastureSunsetBackdrop(ctx, w, h, timeSec, red);
    drawCross(ctx, w * 0.5, h * 0.42, 46, "#6E4A2E");
  } else {
    // Dawn empty tomb with stone rolled aside in warm morning light
    const dawn = ctx.createLinearGradient(0, 0, 0, h);
    dawn.addColorStop(0, "#FFE4A3");
    dawn.addColorStop(0.55, "#FFF3D8");
    dawn.addColorStop(1, "#78965B");
    ctx.fillStyle = dawn;
    ctx.fillRect(0, 0, w, h);
    drawMorningSunbeams(ctx, w * 0.5, h * 0.24, 210, timeSec, 0.42, red);
    // Rock-cut hillside tomb & open entrance
    ctx.fillStyle = "#B8A58E";
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    safeArc(ctx, w * 0.46, h * 0.66, 98, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Open tomb doorway
    ctx.fillStyle = "#5B4A3C";
    ctx.beginPath();
    safeArc(ctx, w * 0.46, h * 0.66, 42, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    // Rolled stone to the side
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

function renderThankfulBible(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  w: number,
  h: number,
  t: number
): void {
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

  // Clothbound keepsake album cover
  drawRoundedRect(ctx, 26, 26, w - 52, h - 52, 22);
  ctx.fillStyle = "#2E4F74";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();

  // Left & right open parchment pages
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

  // Center binding crease + crimson ribbon bookmark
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

  // Left page header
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
    drawGoldenHarp(ctx, w * 0.27, 186, 1.0, t);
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

export function renderStageCanvas(ctx: CanvasRenderingContext2D, state: GameState): void {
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
    drawEasterOverlay(ctx, state, w, w * 0.32, w * 0.80, w * 0.55, 106);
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
      // 9 companions + 1 Samaritan traveler = 10 travelers
      for (let i = 0; i < 9; i++) {
        drawChildFriend(ctx, w * (0.46 + (i % 5) * 0.09), 266 + Math.floor(i / 5) * 26, 0.54, i % 2 === 0 ? "#D8C6A8" : "#B59E7D", false, t + i);
      }
      drawSamaritanTraveler(ctx, w * 0.74, 304, 1.0, "turn", t, state.reducedMotion);
    } else if (stageId === "david_harp") {
      drawJesusActor(ctx, w * 0.25, 292, 152, "welcome", t, state.reducedMotion);
      drawChildFriend(ctx, w * 0.55, 292, 1.02, "#6BA8C9", true, t);
      drawGoldenHarp(ctx, w * 0.68, 266, 1.15, t);
      drawLittleSheep(ctx, w * 0.84, 300, 1.1, t);
      drawMusicNote(ctx, w * 0.56, 178, 1.0, "#D46A43", true);
      drawMusicNote(ctx, w * 0.72, 162, 0.9, "#6F9463", false);
    } else {
      drawJesusActor(ctx, w * 0.30, 292, 152, "welcome", t, state.reducedMotion);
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

  // prayer_card & journey_finale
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
