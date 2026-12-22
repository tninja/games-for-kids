import type { CircuitNodeId, EmpireReport, Language, SimFrame, TierId } from "../types";

export interface SceneSnapshot {
  mode: "empire" | "workbench";
  lang: Language;
  empire: EmpireReport;
  frames: readonly SimFrame[];
  cursor: number;
}

export type CanvasHit =
  | { kind: "wing"; tier: TierId }
  | { kind: "node"; nodeId: CircuitNodeId }
  | null;

const LOGICAL_W = 780;
const LOGICAL_H = 300;
const WING_X = [52, 198, 344, 490, 636] as const;

const TRACK_POINTS: Record<CircuitNodeId, readonly [x: number, y: number]> = {
  intake: [95, 108],
  context: [285, 108],
  spec: [475, 108],
  core: [665, 108],
  tools: [665, 224],
  security: [475, 224],
  verifier: [285, 224],
  vault: [95, 224],
};

const CIRCUIT_ORDER: readonly CircuitNodeId[] = [
  "intake",
  "context",
  "spec",
  "core",
  "tools",
  "security",
  "verifier",
  "vault",
];

const WING_TITLES: readonly [en: string, zh: string][] = [
  ["I · Foundations", "一阶·基础闭环"],
  ["II · Harness", "二阶·项目挽具"],
  ["III · Squad/Sec", "三阶·编队与安全"],
  ["IV · Dark Line", "四阶·暗灯工厂"],
  ["V · Maestro", "五阶·大师尖塔"],
];

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  teeth: number,
  angle: number,
  fillStyle: string,
): void {
  const step = (Math.PI * 2) / (teeth * 2);
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = angle + i * step;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.strokeStyle = "#101c24";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR * 0.44, 0, Math.PI * 2);
  ctx.fillStyle = "#12202a";
  ctx.fill();
  ctx.strokeStyle = "#ffd479";
  ctx.lineWidth = 1.6;
  ctx.stroke();
}

function drawAutomatonSprite(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  accent: string,
  phase: number,
): void {
  const bob = Math.sin(phase * 4.5) * 3.5;
  const y = cy + bob;
  // Torso chassis
  drawRoundRect(ctx, cx - 12, y - 6, 24, 18, 5);
  ctx.fillStyle = "#1e3a4c";
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Headvisor & glowing optics
  drawRoundRect(ctx, cx - 9, y - 19, 18, 12, 4);
  ctx.fillStyle = "#132734";
  ctx.fill();
  ctx.strokeStyle = "#ffd479";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.fillRect(cx - 5, y - 14, 4, 3);
  ctx.fillRect(cx + 1, y - 14, 4, 3);
  // Antenna spark
  ctx.beginPath();
  ctx.moveTo(cx, y - 19);
  ctx.lineTo(cx, y - 26);
  ctx.strokeStyle = "#ffd479";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, y - 27, 2.8, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();
}

function drawGremlinSprite(ctx: CanvasRenderingContext2D, cx: number, cy: number, phase: number): void {
  const angle = -phase * 4.2;
  const gx = cx + Math.cos(angle) * 34;
  const gy = cy + Math.sin(angle) * 26;
  // Imp body
  ctx.beginPath();
  ctx.arc(gx, gy, 8, 0, Math.PI * 2);
  ctx.fillStyle = "#ff5a4f";
  ctx.fill();
  // Horns
  ctx.beginPath();
  ctx.moveTo(gx - 5, gy - 6);
  ctx.lineTo(gx - 9, gy - 13);
  ctx.lineTo(gx - 1, gy - 8);
  ctx.moveTo(gx + 5, gy - 6);
  ctx.lineTo(gx + 9, gy - 13);
  ctx.lineTo(gx + 1, gy - 8);
  ctx.fillStyle = "#ffd479";
  ctx.fill();
  // Snipping scissors trying to delete assertions
  const snip = Math.sin(phase * 14) * 0.35;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(gx + 7, gy);
  ctx.lineTo(gx + 15, gy - 5 + snip * 8);
  ctx.moveTo(gx + 7, gy);
  ctx.lineTo(gx + 15, gy + 5 - snip * 8);
  ctx.stroke();
}

function drawPoisonScrolls(ctx: CanvasRenderingContext2D, cx: number, cy: number, phase: number): void {
  for (let k = 0; k < 3; k++) {
    const a = phase * 3.1 + (k * Math.PI * 2) / 3;
    const sx = cx + Math.cos(a) * 34;
    const sy = cy + Math.sin(a) * 26;
    drawRoundRect(ctx, sx - 6, sy - 4, 12, 8, 2);
    ctx.fillStyle = "#df6bff";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function findLastVisited(frames: readonly SimFrame[], maxIndex: number, nodeId: CircuitNodeId): SimFrame | undefined {
  for (let i = Math.min(maxIndex, frames.length - 1); i >= 0; i--) {
    if (frames[i].node === nodeId) return frames[i];
  }
  return undefined;
}

export function createFoundryScene(canvas: HTMLCanvasElement): {
  update: (snap: SceneSnapshot) => void;
  hitTest: (clientX: number, clientY: number) => CanvasHit;
} {
  const rawCtx = canvas.getContext("2d");
  if (!rawCtx) {
    return { update: () => {}, hitTest: () => null };
  }
  const ctx: CanvasRenderingContext2D = rawCtx;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = LOGICAL_W * dpr;
  canvas.height = LOGICAL_H * dpr;

  let latest: SceneSnapshot = {
    mode: "empire",
    lang: "zh",
    empire: {
      era: 1,
      deployedCount: 0,
      quickShipCount: 0,
      throughput: 12,
      reliabilityNines: 70,
      cfrPercent: 32,
      dailyTokenCost: 90,
      maestroWipLoad: 25,
      comprehensionSurplus: 80,
      avalancheActive: false,
      weakStations: [],
      headline: ["", ""],
    },
    frames: [],
    cursor: -1,
  };

  let lastTime = performance.now();
  let phase = 0;

  function hitTest(clientX: number, clientY: number): CanvasHit {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const lx = ((clientX - rect.left) / rect.width) * LOGICAL_W;
    const ly = ((clientY - rect.top) / rect.height) * LOGICAL_H;

    if (latest.mode === "empire") {
      for (let w = 0; w < 5; w++) {
        const wx = WING_X[w];
        if (lx >= wx && lx <= wx + 108 && ly >= 136 && ly <= 264) {
          return { kind: "wing", tier: (w + 1) as TierId };
        }
      }
      return null;
    }

    for (const nodeId of CIRCUIT_ORDER) {
      const [nx, ny] = TRACK_POINTS[nodeId];
      if (Math.hypot(lx - nx, ly - ny) <= 32) {
        return { kind: "node", nodeId };
      }
    }
    return null;
  }

  function renderFrame(now: number): void {
    const dt = Math.min(0.06, (now - lastTime) / 1000);
    lastTime = now;
    phase += dt * 1.65;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    // 1. Forged Slate & Brass Backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
    bgGrad.addColorStop(0, "#0b161e");
    bgGrad.addColorStop(1, "#152633");
    drawRoundRect(ctx, 0, 0, LOGICAL_W, LOGICAL_H, 18);
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.strokeStyle = "#355163";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = "rgba(95, 140, 165, 0.11)";
    ctx.lineWidth = 1;
    for (let x = 48; x < LOGICAL_W; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_H);
      ctx.stroke();
    }
    for (let y = 44; y < LOGICAL_H; y += 52) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_W, y);
      ctx.stroke();
    }

    const { empire, mode, frames, cursor, lang } = latest;
    const era = empire.era;

    // 2. Rotating Brass Clockwork Gears
    const gearSpeed = 0.45 + Math.min(1.6, empire.deployedCount * 0.08);
    drawGear(ctx, 68, 56, 33, 25, 10, phase * gearSpeed, "#8d6735");
    drawGear(ctx, 118, 78, 21, 15, 8, -phase * gearSpeed * 1.35, "#b88642");
    if (era >= 2) drawGear(ctx, 712, 56, 31, 23, 10, -phase * gearSpeed * 0.9, "#8d6735");
    if (era >= 4) drawGear(ctx, 660, 248, 26, 19, 9, phase * gearSpeed * 1.2, "#a5793d");

    // 3. Drifting Steam Plumes
    for (let i = 0; i < 6; i++) {
      const lift = (phase * 24 + i * 38) % 115;
      const alpha = Math.max(0.03, 0.22 - lift / 480);
      const sx = 175 + i * 94 + Math.sin(phase + i) * 7;
      const sy = 282 - lift;
      ctx.beginPath();
      ctx.arc(sx, sy, 6 + lift * 0.08, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(165, 208, 226, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    if (mode === "empire") {
      const activeEnd = WING_X[Math.min(4, era - 1)] + 54;
      ctx.beginPath();
      ctx.moveTo(106, 114);
      ctx.lineTo(activeEnd, 114);
      ctx.strokeStyle = empire.avalancheActive ? "#ef5b4c" : "#49d49d";
      ctx.lineWidth = 3.5;
      ctx.stroke();

      for (let p = 0; p < 5; p++) {
        const span = Math.max(48, activeEnd - 106);
        const orbX = 106 + ((phase * 68 + p * 98) % span);
        ctx.beginPath();
        ctx.arc(orbX, 114, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = empire.avalancheActive ? "#ff6b5b" : "#ffd479";
        ctx.fill();
      }

      for (let w = 0; w < 5; w++) {
        const unlocked = era >= w + 1;
        const wx = WING_X[w];
        const wy = 138;
        drawRoundRect(ctx, wx, wy, 108, 124, 12);
        ctx.fillStyle = unlocked ? "#15323b" : "#111d25";
        ctx.fill();
        ctx.strokeStyle = unlocked ? "#49d49d" : "#314653";
        ctx.lineWidth = unlocked ? 2.4 : 1.4;
        ctx.stroke();

        const pulse = 0.72 + 0.28 * Math.sin(phase * 2.4 + w);
        if (w === 0) {
          drawAutomatonSprite(ctx, wx + 54, wy + 52, unlocked ? "#49d49d" : "#5a7482", phase);
        } else if (w === 1) {
          drawRoundRect(ctx, wx + 26, wy + 22, 56, 52, 6);
          ctx.fillStyle = unlocked ? "#1f5a52" : "#22323d";
          ctx.fill();
          ctx.strokeStyle = "#ffd479";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = "#bafbe0";
          ctx.fillRect(wx + 34, wy + 34, 40, 3);
          ctx.fillRect(wx + 34, wy + 46, 30, 3);
          ctx.fillRect(wx + 34, wy + 58, 36, 3);
        } else if (w === 2) {
          ctx.beginPath();
          ctx.arc(wx + 54, wy + 50, 26, 0, Math.PI * 2);
          ctx.strokeStyle = unlocked ? "#6ec1e4" : "#334856";
          ctx.lineWidth = 2;
          ctx.stroke();
          for (let f = 0; f < 3; f++) {
            const fa = phase * 2.1 + (f * Math.PI * 2) / 3;
            const fx = wx + 54 + Math.cos(fa) * 24;
            const fy = wy + 50 + Math.sin(fa) * 16;
            ctx.beginPath();
            ctx.arc(fx, fy, 4.4, 0, Math.PI * 2);
            ctx.fillStyle = unlocked ? "#ffd479" : "#465b68";
            ctx.fill();
          }
        } else if (w === 3) {
          drawRoundRect(ctx, wx + 14, wy + 46, 80, 13, 5);
          ctx.fillStyle = "#263946";
          ctx.fill();
          for (let c = 0; c < 4; c++) {
            const cx = wx + 20 + ((phase * 28 + c * 18) % 64);
            drawRoundRect(ctx, cx, wy + 33, 10, 10, 2);
            ctx.fillStyle = unlocked ? "#49d49d" : "#445663";
            ctx.fill();
          }
        } else {
          ctx.beginPath();
          ctx.moveTo(wx + 54, wy + 16);
          ctx.lineTo(wx + 26, wy + 78);
          ctx.lineTo(wx + 82, wy + 78);
          ctx.closePath();
          ctx.fillStyle = unlocked ? "#293d2d" : "#1d2b34";
          ctx.fill();
          ctx.strokeStyle = unlocked ? "#ffd479" : "#3b4f5c";
          ctx.lineWidth = 2;
          ctx.stroke();
          const px = wx + 54 + Math.sin(phase * 2.2) * 13;
          ctx.beginPath();
          ctx.moveTo(wx + 54, wy + 24);
          ctx.lineTo(px, wy + 66);
          ctx.strokeStyle = `rgba(255, 212, 121, ${pulse.toFixed(2)})`;
          ctx.stroke();
        }

        ctx.fillStyle = unlocked ? "#f3ead6" : "#6c8492";
        ctx.font = "700 11.2px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(lang === "zh" ? WING_TITLES[w][1] : WING_TITLES[w][0], wx + 54, wy + 108);
      }

      ctx.fillStyle = "#ffd479";
      ctx.font = "800 13px system-ui, sans-serif";
      ctx.textAlign = "left";
      const banner =
        lang === "zh"
          ? `软件工厂实时总览 · 第 ${era} 阶（${empire.deployedCount}/16 工位 · 点击下方侧翼直达该阶关卡）`
          : `Software Factory Hall · Era ${era} (${empire.deployedCount}/16 Active · Click any wing to jump!)`;
      ctx.fillText(banner, 162, 44);

      ctx.fillStyle = empire.avalancheActive ? "#ff8a7e" : "#9ec4d1";
      ctx.font = "600 11.5px system-ui, sans-serif";
      ctx.fillText(lang === "zh" ? empire.headline[1].slice(0, 50) : empire.headline[0].slice(0, 74), 162, 66);

      if (empire.avalancheActive) {
        const warnAlpha = 0.28 + 0.22 * Math.sin(phase * 4.5);
        drawRoundRect(ctx, 6, 6, LOGICAL_W - 12, LOGICAL_H - 12, 14);
        ctx.strokeStyle = `rgba(239, 91, 76, ${warnAlpha.toFixed(2)})`;
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      ctx.restore();
      requestAnimationFrame(renderFrame);
      return;
    }

    // Workbench Interactive Circuit Mode
    ctx.strokeStyle = "#2b4656";
    ctx.lineWidth = 5;
    for (let i = 0; i < CIRCUIT_ORDER.length - 1; i++) {
      const [x1, y1] = TRACK_POINTS[CIRCUIT_ORDER[i]];
      const [x2, y2] = TRACK_POINTS[CIRCUIT_ORDER[i + 1]];
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    const activeIdx = cursor >= 0 && cursor < frames.length ? cursor : frames.length - 1;
    const activeFrame = activeIdx >= 0 ? frames[activeIdx] : undefined;

    for (const nodeId of CIRCUIT_ORDER) {
      const [nx, ny] = TRACK_POINTS[nodeId];
      const visited = findLastVisited(frames, activeIdx, nodeId);
      let ringColor = "#3c5768";
      if (visited?.severity === "breach") ringColor = "#ef5b4c";
      else if (visited?.severity === "warn") ringColor = "#f2b857";
      else if (visited?.severity === "ok") ringColor = "#49d49d";

      const isCurrent = activeFrame?.node === nodeId;
      ctx.beginPath();
      ctx.arc(nx, ny, isCurrent ? 27 : 21, 0, Math.PI * 2);
      ctx.fillStyle = "#12242f";
      ctx.fill();
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = isCurrent ? 4 : 2.4;
      ctx.stroke();

      ctx.fillStyle = "#b8d0dc";
      ctx.font = "700 10.5px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(nodeId.toUpperCase(), nx, ny + 41);

      if (nodeId === "verifier" && visited) {
        ctx.beginPath();
        ctx.moveTo(nx, ny - 38);
        ctx.lineTo(nx, ny + 38);
        ctx.strokeStyle = visited.severity === "breach" ? "rgba(239,91,76,0.9)" : "rgba(73,212,157,0.9)";
        ctx.lineWidth = 3.2;
        ctx.stroke();
      }
    }

    if (activeFrame) {
      const [tx, ty] = TRACK_POINTS[activeFrame.node];
      let accent = "#49d49d";
      if (activeFrame.severity === "breach") accent = "#ef5b4c";
      else if (activeFrame.severity === "warn") accent = "#ffd479";

      drawAutomatonSprite(ctx, tx, ty, accent, phase);
      if (activeFrame.poisonActive) drawPoisonScrolls(ctx, tx, ty, phase);
      if (activeFrame.gremlinActive) drawGremlinSprite(ctx, tx, ty, phase);

      ctx.fillStyle = "#ffd479";
      ctx.font = "700 12.2px system-ui, sans-serif";
      ctx.textAlign = "left";
      const frameTitle = lang === "zh" ? activeFrame.title[1] : activeFrame.title[0];
      const clickTip = lang === "zh" ? "（点击任意工位节点可跳帧）" : "(Click any node to inspect)";
      ctx.fillText(`[${activeFrame.step}/${frames.length}] ${frameTitle}  ${clickTip}`, 160, 44);
    }

    ctx.restore();
    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);

  return {
    update(snap: SceneSnapshot) {
      latest = snap;
    },
    hitTest,
  };
}
