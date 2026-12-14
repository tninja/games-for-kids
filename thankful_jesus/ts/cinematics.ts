import { drawCross, drawRoundedRect, safeArc } from "./artwork";
import { sharedAssetStore } from "./assets";
import { PALETTE } from "./constants";
import { drawDoveActor } from "./characters";
import { drawDustMotes, drawMorningSunbeams } from "./effects";
import { drawLayeredGalileeScene } from "./scenes";
import { UI_TEXT, formatPrimary, formatSecondary } from "./i18n";
import { GameState } from "./types";

export function renderOpeningScene(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  w: number,
  h: number
): void {
  const t = state.reducedMotion ? 0 : state.elapsedSec;
  const open = state.opening;
  const tableImg = sharedAssetStore.getReadyImage("window_table");

  // 1. Interior olive-wood table & window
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

  // If zooming into the lake illustration, crossfade into Galilee
  if (open.step === "lake_zoom") {
    const p = Math.min(1, open.stepTimerSec / 2.2);
    ctx.save();
    ctx.globalAlpha = p;
    drawLayeredGalileeScene(ctx, w, h, t, state.reducedMotion);
    ctx.restore();
    return;
  }

  // 2. Leather children's Bible on table
  const bx = w * 0.5;
  const by = h * 0.67;
  if (open.step === "waiting_gesture" || open.step === "dove_landing") {
    // Closed leather Bible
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

    // Spine & page block
    ctx.fillStyle = "#4A2715";
    ctx.fillRect(bx - 78, by - 92, 16, 176);
    ctx.fillStyle = "#FFF3D8";
    ctx.fillRect(bx + 62, by - 86, 8, 164);

    // Gold embossed border & cross
    drawRoundedRect(ctx, bx - 54, by - 76, 110, 144, 6);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "rgba(246, 196, 83, 0.72)";
    ctx.stroke();
    drawCross(ctx, bx, by - 8, 22, PALETTE.sunGold);

    // Sand bookmark ribbon
    ctx.fillStyle = "#D4A36A";
    ctx.fillRect(bx + 12, by + 82, 10, 26);

    if (open.step === "waiting_gesture") {
      // Gentle invitation glow
      const pulse = state.reducedMotion ? 0.45 : 0.35 + 0.25 * Math.sin(t * 3);
      ctx.strokeStyle = "rgba(246, 196, 83, " + pulse.toFixed(2) + ")";
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, bx - 84, by - 98, 160, 188, 14);
      ctx.stroke();

      // Perched dove at upper right edge of window/table
      drawDoveActor(ctx, w * 0.78, h * 0.34, 88, "perch", t, state.reducedMotion);
    } else {
      const p = Math.min(1, open.stepTimerSec / 1.8);
      const dx = w * (0.88 - p * 0.22);
      const dy = h * (0.20 + p * 0.26);
      drawDoveActor(ctx, dx, dy, 92, p < 0.75 ? "land" : "perch", t, state.reducedMotion);
    }
  } else {
    // Open Bible + illustrated Galilee page + animated page curl
    const pageP = Math.min(1, open.stepTimerSec / 2.6);
    drawRoundedRect(ctx, bx - 166, by - 96, 332, 184, 12);
    ctx.fillStyle = "#6B3D24";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();

    // Left & right ivory pages
    drawRoundedRect(ctx, bx - 156, by - 86, 152, 164, 5);
    ctx.fillStyle = PALETTE.parchment;
    ctx.fill();
    ctx.stroke();

    drawRoundedRect(ctx, bx + 4, by - 86, 152, 164, 5);
    ctx.fillStyle = PALETTE.parchment;
    ctx.fill();
    ctx.stroke();

    // Galilee miniature inside the right page
    ctx.save();
    drawRoundedRect(ctx, bx + 12, by - 78, 136, 148, 4);
    ctx.clip();
    ctx.translate(bx + 12, by - 78);
    drawLayeredGalileeScene(ctx, 136, 148, t, state.reducedMotion, { showTree: false });
    ctx.restore();

    // Animated turning page leaf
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

  // Opening caption ribbon at top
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
