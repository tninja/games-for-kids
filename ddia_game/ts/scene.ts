import { Application, Container, Graphics } from "pixi.js";
import { prefaceCheckpoints } from "./ch1";
import { crossing, finishedChapters, isIslandScouted, type PlayableIsland, type World } from "./engine";

// Dedicated Preface island (00) centered in open water so Preface never crowds the main map.
export const prefaceIsland: [number, number] = [408, 288];

// Chart coordinates are also used for the keyboard-accessible HTML markers.
export const islands = [
  [130, 333],
  [105, 140],
  [354, 94],
  [256, 202],
  [270, 512],
  [658, 340],
  [536, 155],
  [758, 91],
  [898, 218],
  [897, 406],
  [774, 540],
  [540, 502],
  [437, 423],
  [105, 524],
];

const docks: Record<PlayableIsland, [number, number]> = {
  1: [210, 368],
  2: [176, 174],
  3: [384, 134],
  4: [314, 238],
  5: [336, 514],
  6: [576, 368],
  7: [576, 198],
  8: [792, 132],
  9: [840, 248],
  10: [838, 428],
  11: [730, 508],
  12: [504, 466],
  13: [420, 384],
  14: [166, 512],
};

const ink = 0x233f41,
  paper = 0xffedbb,
  rust = 0xbe4828,
  teal = 0x1e6b6b,
  amber = 0xd48a29,
  plum = 0x7b4c85,
  moss = 0x3a6b4c,
  clay = 0x9c4c38,
  cobalt = 0x2b5f8a,
  crimson = 0x9c3242,
  slate = 0x455a73,
  gold = 0xb8860b,
  copper = 0xb55d2c,
  indigo = 0x3b4d8f,
  jade = 0x1b7a5e,
  violet = 0x6f3e7a;

function line(g: Graphics, xy: number[], color = ink, width = 2, alpha = 1) {
  g.poly(xy, false).stroke({ color, width, alpha, cap: "round", join: "round" });
}
function shape(g: Graphics, xy: number[], color: number, width = 1.8) {
  g.poly(xy).fill(color);
  if (width) g.stroke({ color: ink, width, join: "round" });
}
function sea(g: Graphics) {
  g.rect(0, 0, 1000, 640).fill(0x77c9c8);
  for (let i = 0; i < 15; i++) {
    g.circle(430, 236, 720 - i * 41).fill({ color: 0xc7ebcf, alpha: 0.035 });
  }
  for (let x = 0; x <= 1000; x += 80) line(g, [x, 0, x, 640], ink, 1, 0.13);
  for (let y = 0; y <= 640; y += 80) line(g, [0, y, 1000, y], ink, 1, 0.13);
  for (let i = 0; i < 360; i++) {
    const x = (i * 673) % 1000,
      y = (i * i * 13 + 17 * i) % 641;
    line(
      g,
      [x, y, x + 5, y - 2, x + 10, y, x + 15, y - 2, x + 20, y],
      i % 3 ? 0xfcf9cd : 0x287778,
      1.6,
      0.41,
    );
  }
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    line(g, [900, 550, 900 + 1200 * Math.cos(a), 550 + 1200 * Math.sin(a)], ink, 1, 0.13);
  }
  for (const r of [37, 42, 46]) g.circle(900, 550, r).stroke({ width: 1.5, color: ink });
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      r = i % 2 ? 31 : 55;
    const x = Math.cos(a),
      y = Math.sin(a);
    for (const sign of [-1, 1])
      shape(
        g,
        [900, 550, 900 + x * r, 550 + y * r, 900 - y * 8 * sign, 550 + x * 8 * sign],
        sign < 0 ? ink : i === 6 ? rust : paper,
        1,
      );
  }
  g.circle(900, 550, 5).fill(paper).stroke({ width: 2, color: ink });
}

function tree(g: Graphics, x: number, y: number, s: number) {
  line(g, [x, y, x, y - s * 20], ink, 3 * s);
  for (let i = 0; i < 2; i++) {
    const top = y - (i * 10 + 22) * s,
      w = (10 - i * 2) * s;
    shape(g, [x - w, top + 17 * s, x, top, x + w, top + 17 * s], i ? 0x589448 : 0x327553, 1.4 * s);
  }
}

function tower(g: Graphics, x: number, y: number, s: number, accent = rust) {
  const point = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, point([-14, 0, -8, -54, 8, -54, 14, 0]), paper);
  for (const i of [10, 30]) shape(g, point([-12, i - 50, 12, i - 50, 12, i - 41, -12, i - 41]), accent, 0);
  shape(g, point([-12, -54, -12, -69, 12, -69, 12, -54]), 0xffc446);
  line(g, point([0, -69, 0, -54]), ink, 2 * s);
  shape(g, point([-17, -69, 0, -84, 17, -69]), accent);
  line(g, point([0, -84, 0, -102]));
  shape(g, point([0, -102, 22, -97, 0, -92]), accent, 1);
  line(g, point([-16, -53, 16, -53]), ink, 4 * s);
}

function house(g: Graphics, x: number, y: number, s: number, roof = rust) {
  const p = (v: number[]) => v.map((a, i) => (i % 2 ? y : x) + a * s);
  shape(g, p([-34, -17, 0, 0, 0, -26, -17, -54, -34, -43]), paper);
  shape(g, p([0, 0, 40, -20, 40, -46, 0, -26]), 0xd2a765);
  shape(g, p([-18, -54, 22, -74, 44, -46, 0, -24]), roof);
  shape(g, p([-40, -41, 0, -61, 22, -74, -18, -54]), 0xf39550);
  for (let i = 0; i < 4; i++)
    line(g, p([-12 + i * 10, -56 - i * 5, 5 + i * 10, -30 - i * 5]), 0x7f382a, 1.4 * s);
  shape(g, p([-24, -12, -24, -32, -10, -25, -10, -5]), 0x654934, 1);
  for (const a of [8, 25])
    shape(g, p([a, -13 - a / 2, a, -21 - a / 2, a + 8, -25 - a / 2, a + 8, -17 - a / 2]), 0x326572, 1);
}

function drawArc(g: Graphics, cx: number, cy: number, r: number, start: number, end: number) {
  return g.moveTo(cx + Math.cos(start) * r, cy + Math.sin(start) * r).arc(cx, cy, r, start, end);
}

function drawPier(g: Graphics, x: number, y: number, count = 5) {
  for (let i = 0; i < count; i++) {
    shape(
      g,
      [
        x + i * 4,
        y + i * 3.5,
        x + 11 + i * 4,
        y - 3 + i * 3.5,
        x + 15 + i * 4,
        y + 1 + i * 3.5,
        x + 4 + i * 4,
        y + 4 + i * 3.5,
      ],
      0xb57441,
      1,
    );
  }
}

function drawBaseBlob(
  g: Graphics,
  x: number,
  y: number,
  rx: number,
  ry: number,
  seed: number,
  cliffColor: number,
  sandColor: number,
  grassColor: number,
  foam = true,
) {
  const rim = (scale: number, dy: number) => {
    const pts: number[] = [];
    for (let i = 0; i < 28; i++) {
      const a = (i * Math.PI) / 14;
      const wobble = 1 + Math.sin(seed * 2.3 + i * 3) * 0.085 + Math.cos(seed + i * 1.7) * 0.06;
      pts.push(x + Math.cos(a) * rx * scale * wobble, y + Math.sin(a) * ry * scale * wobble + dy);
    }
    return pts;
  };
  if (foam) {
    g.poly(rim(1.26, 5))
      .fill({ color: 0xc5efda, alpha: 0.58 })
      .stroke({ color: 0xffface, width: 1.8, alpha: 0.72 });
  }
  shape(g, rim(1.05, 6), cliffColor, 1.6);
  shape(g, rim(1.05, 1), sandColor, 1.6);
  shape(g, rim(0.88, -4), grassColor, 1);
}

function drawMountain(g: Graphics, x: number, y: number, w: number, h: number, body = 0x7c9984, shade = 0x536e65, snow = true) {
  shape(g, [x - w, y, x, y - h, x + w * 0.85, y + 1], body, 1.5);
  shape(g, [x, y - h, x + w * 0.12, y - h * 0.35, x + w * 0.85, y + 1], shade, 0);
  if (snow) {
    shape(
      g,
      [x - w * 0.28, y - h * 0.68, x, y - h, x + w * 0.26, y - h * 0.65, x + w * 0.04, y - h * 0.74, x - w * 0.08, y - h * 0.65],
      paper,
      1,
    );
  }
}

function drawMiniFortress(g: Graphics, x: number, y: number, s: number, accent: number) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  // Outer curtain wall
  shape(g, p([-34, 4, -34, -22, 34, -22, 34, 4]), 0xe8d9b5, 1.6);
  // Battlements
  for (let i = -30; i <= 24; i += 11) {
    shape(g, p([i, -22, i, -28, i + 6, -28, i + 6, -22]), 0xe8d9b5, 1.2);
  }
  // 3 Quorum Crown Turrets (left, tall center, right)
  for (const [tx, th] of [
    [-25, 44],
    [0, 56],
    [25, 44],
  ]) {
    shape(g, p([tx - 8, -16, tx - 7, -th, tx + 7, -th, tx + 8, -16]), paper, 1.4);
    shape(g, p([tx - 11, -th, tx, -th - 13, tx + 11, -th]), accent, 1.4);
  }
  // Center banner & arched gate
  line(g, p([0, -69, 0, -83]), ink, 1.8 * s);
  shape(g, p([0, -83, 18, -78, 0, -73]), accent, 1);
  shape(g, p([-7, 4, -7, -11, 0, -15, 7, -11, 7, 4]), 0x5c3e2b, 1.3);
}

function island(g: Graphics, x: number, y: number, n: number) {
  // Every island (00..14) has a bespoke terrain silhouette and DDIA topic landmark.
  if (n === 0) {
    // 00: Preface Isle — Golden Astrolabe / Compass Observatory Cay
    drawBaseBlob(g, x, y, 60, 27, 0.5, 0xa87c4b, 0xf7dca0, 0x98c99a);
    tree(g, x - 34, y - 2, 0.72);
    tree(g, x + 35, y + 1, 0.68);
    // Observatory rotunda dome
    shape(g, [x - 16, y + 3, x - 16, y - 16, x + 16, y - 16, x + 16, y + 3], paper, 1.6);
    drawArc(g, x, y - 16, 16, Math.PI, 0).fill(teal).stroke({ color: ink, width: 1.6 });
    // Golden astrolabe rings atop dome
    g.circle(x, y - 39, 10).stroke({ color: gold, width: 2.2 });
    g.ellipse(x, y - 39, 10, 4.2).stroke({ color: ink, width: 1.2 });
    line(g, [x, y - 52, x, y - 26], ink, 1.6);
    line(g, [x - 13, y - 39, x + 13, y - 39], gold, 1.6);
    drawPier(g, x + 18, y + 11, 4);
    return;
  }

  if (n === 1) {
    // 01: Trade-Off Cove — Crescent Merchant Bay + Trade Guild Hall + Balance Scales (Trade-Offs!)
    drawBaseBlob(g, x, y, 78, 34, 1.2, 0xb2824d, 0xf6d893, 0xaec965);
    // Recessed harbor cove water
    g.ellipse(x + 26, y + 11, 22, 10).fill(0x5eb8bc).stroke({ color: 0xfef4c2, width: 1.4 });
    drawMountain(g, x - 36, y - 8, 28, 42, 0x7b9b82, 0x526f64, true);
    house(g, x - 12, y + 7, 0.62, rust);
    house(g, x + 12, y - 4, 0.52, teal);
    // Golden Trade-Off Balance Scales monument
    line(g, [x + 36, y - 2, x + 36, y - 36], ink, 2.4);
    line(g, [x + 21, y - 31, x + 51, y - 31], gold, 2.6);
    line(g, [x + 21, y - 31, x + 18, y - 19], ink, 1.2);
    line(g, [x + 21, y - 31, x + 24, y - 19], ink, 1.2);
    shape(g, [x + 15, y - 19, x + 27, y - 19, x + 24, y - 14, x + 18, y - 14], gold, 1.2);
    line(g, [x + 51, y - 31, x + 48, y - 19], ink, 1.2);
    line(g, [x + 51, y - 31, x + 54, y - 19], ink, 1.2);
    shape(g, [x + 45, y - 19, x + 57, y - 19, x + 54, y - 14, x + 48, y - 14], teal, 1.2);
    tree(g, x - 52, y + 2, 0.8);
    drawPier(g, x + 28, y + 14, 5);
    return;
  }

  if (n === 2) {
    // 02: Gauge Shoal — Low Rocky Shoal + SLO/P99 Gauge Dial Lighthouse & Tide-Gauge Pillar!
    drawBaseBlob(g, x, y, 72, 29, 2.4, 0x9b7449, 0xf7da94, 0xbbc972);
    // Scattered coastal shoal rocks
    for (const [rx, ry, rw] of [
      [-52, 8, 12],
      [48, -10, 11],
      [54, 9, 9],
    ]) {
      shape(g, [x + rx - rw, y + ry, x + rx, y + ry - rw * 0.9, x + rx + rw, y + ry], 0x8d8877, 1.4);
    }
    // Striped Tide-Gauge / Load-Scale Pillar in shallow shoal water (left)
    shape(g, [x - 42, y + 10, x - 42, y - 24, x - 34, y - 24, x - 34, y + 10], paper, 1.3);
    for (const gy of [-18, -10, -2]) line(g, [x - 42, y + gy, x - 34, y + gy], rust, 2);
    house(g, x - 18, y + 8, 0.5, amber);
    tower(g, x + 14, y + 4, 0.78, amber);
    // Prominent SLO / P99 Speedometer Gauge Dial mounted on the shoal monument!
    g.circle(x + 14, y - 47, 13).fill(0xfff9e4).stroke({ color: ink, width: 1.8 });
    drawArc(g, x + 14, y - 47, 9.5, Math.PI, Math.PI * 1.45).stroke({ color: moss, width: 3.2 });
    drawArc(g, x + 14, y - 47, 9.5, Math.PI * 1.45, Math.PI * 1.78).stroke({ color: amber, width: 3.2 });
    drawArc(g, x + 14, y - 47, 9.5, Math.PI * 1.78, Math.PI * 2).stroke({ color: rust, width: 3.2 });
    line(g, [x + 14, y - 47, x + 9, y - 54], ink, 2);
    g.circle(x + 14, y - 47, 2.5).fill(rust);
    drawPier(g, x + 26, y + 11, 4);
    return;
  }

  if (n === 3) {
    // 03: Model Atoll — Turquoise Ring Lagoon Atoll with 3 Data-Model Pavilions (Table / Doc / Graph)
    drawBaseBlob(g, x, y, 74, 33, 3.1, 0xa87c53, 0xf8deb0, 0x9fc67a);
    // Inner turquoise atoll lagoon!
    g.ellipse(x, y - 2, 34, 14).fill(0x5ac4c6).stroke({ color: 0xfff5c9, width: 1.8 });
    // 3 linked data-model shrines: Table (left), Document Scroll (top), Graph Node (right)
    // Relational grid pavilion (left)
    shape(g, [x - 42, y + 2, x - 42, y - 18, x - 20, y - 18, x - 20, y + 2], paper, 1.4);
    shape(g, [x - 45, y - 18, x - 31, y - 27, x - 17, y - 18], teal, 1.4);
    line(g, [x - 35, y - 18, x - 35, y + 2], ink, 1);
    line(g, [x - 27, y - 18, x - 27, y + 2], ink, 1);
    line(g, [x - 42, y - 8, x - 20, y - 8], ink, 1);
    // Document hall (top center)
    shape(g, [x - 11, y - 15, x - 11, y - 34, x + 11, y - 34, x + 11, y - 15], paper, 1.4);
    shape(g, [x - 14, y - 34, x, y - 44, x + 14, y - 34], amber, 1.4);
    // Graph node triangle pavilion (right)
    line(g, [x + 24, y - 6, x + 36, y - 26, x + 46, y - 6, x + 24, y - 6], plum, 2.2);
    for (const [gx, gy] of [
      [24, -6],
      [36, -26],
      [46, -6],
    ]) {
      g.circle(x + gx, y + gy, 5.2).fill(plum).stroke({ color: paper, width: 1.6 });
    }
    // Connecting arched bridges across the lagoon
    line(g, [x - 20, y - 10, x - 8, y - 18], 0xc98a4b, 2.4);
    line(g, [x + 9, y - 18, x + 23, y - 10], 0xc98a4b, 2.4);
    drawPier(g, x + 24, y + 13, 4);
    return;
  }

  if (n === 4) {
    // 04: Storage Isle — Stepped LSM/B-Tree Archive Pyramid + Columnar Silos
    drawBaseBlob(g, x, y, 74, 32, 4.2, 0x9b7649, 0xf3d796, 0x8bb868);
    // 3-tier LSM / B-Tree stepped archive monument (left-center)
    shape(g, [x - 44, y + 5, x - 44, y - 9, x + 8, y - 9, x + 8, y + 5], moss, 1.5);
    shape(g, [x - 36, y - 9, x - 36, y - 23, x, y - 23, x, y - 9], 0xc5a24a, 1.5);
    shape(g, [x - 27, y - 23, x - 27, y - 37, x - 9, y - 37, x - 9, y - 23], paper, 1.5);
    shape(g, [x - 31, y - 37, x - 18, y - 48, x - 5, y - 37], moss, 1.5);
    // Twin Columnar Storage Silos (right)
    for (const sx of [20, 35]) {
      shape(g, [x + sx - 6, y + 5, x + sx - 6, y - 26, x + sx + 6, y - 26, x + sx + 6, y + 5], paper, 1.4);
      g.ellipse(x + sx, y - 26, 6, 3).fill(teal).stroke({ color: ink, width: 1.3 });
      line(g, [x + sx - 6, y - 14, x + sx + 6, y - 14], moss, 1.4);
      line(g, [x + sx - 6, y - 5, x + sx + 6, y - 5], moss, 1.4);
    }
    tree(g, x - 50, y + 3, 0.72);
    tree(g, x + 48, y + 2, 0.7);
    drawPier(g, x + 24, y + 12, 4);
    return;
  }

  if (n === 5) {
    // 05: Encoding Reef — Coral-Clay Reef Spires + Twin Telegraph Pylons with Strung Data Wires
    drawBaseBlob(g, x, y, 74, 31, 5.5, 0xa8644d, 0xf6cba0, 0xb5bf6c);
    // Warm coral reef spires around edges
    for (const [cx, cy, ch] of [
      [-48, 3, 18],
      [-38, -10, 14],
      [46, -6, 17],
    ]) {
      shape(g, [x + cx - 6, y + cy, x + cx, y + cy - ch, x + cx + 6, y + cy], clay, 1.3);
    }
    // Twin Telegraph / Encoding Pylons with sagging encoded cables
    for (const px of [-24, 24]) {
      shape(g, [x + px - 6, y + 4, x + px - 2, y - 42, x + px + 2, y - 42, x + px + 6, y + 4], paper, 1.5);
      line(g, [x + px - 10, y - 34, x + px + 10, y - 34], clay, 2.5);
      line(g, [x + px - 8, y - 24, x + px + 8, y - 24], clay, 2);
      g.circle(x + px, y - 44, 4).fill(amber).stroke({ color: ink, width: 1.3 });
    }
    // Strung wire curves & packet beads between pylons
    line(g, [x - 24, y - 34, x, y - 26, x + 24, y - 34], ink, 1.6);
    line(g, [x - 24, y - 24, x, y - 16, x + 24, y - 24], clay, 1.6);
    g.circle(x - 6, y - 28, 3.2).fill(0xffd24d).stroke({ color: ink, width: 1 });
    g.circle(x + 7, y - 20, 3.2).fill(teal).stroke({ color: ink, width: 1 });
    house(g, x, y + 9, 0.48, clay);
    drawPier(g, x + 24, y + 12, 4);
    return;
  }

  if (n === 6) {
    // 06: Replication Isle — Central Tall Leader Lighthouse + Two Mirror Follower Towers + Sync Arcs!
    drawBaseBlob(g, x, y, 86, 37, 6.3, 0xb6864e, 0xf4d692, 0xa9c960);
    drawMountain(g, x - 34, y - 10, 26, 40, 0x7c9984, 0x536e65, true);
    // Sync arcs radiating from central Leader to Follower A (left) and Follower B (right)
    drawArc(g, x - 18, y - 18, 28, -Math.PI * 0.9, -Math.PI * 0.15).stroke({ color: 0xffd24d, width: 2.2, alpha: 0.9 });
    drawArc(g, x + 22, y - 18, 28, -Math.PI * 0.85, -Math.PI * 0.1).stroke({ color: 0xffd24d, width: 2.2, alpha: 0.9 });
    // Follower A (left), Tall Leader (center), Follower B (right)
    tower(g, x - 36, y + 7, 0.56, teal);
    tower(g, x + 2, y + 5, 0.9, rust);
    tower(g, x + 40, y + 7, 0.56, teal);
    house(g, x - 16, y + 13, 0.45, rust);
    tree(g, x - 56, y + 2, 0.78);
    tree(g, x + 56, y + 2, 0.78);
    drawPier(g, x + 26, y + 16, 6);
    return;
  }

  if (n === 7) {
    // 07: Shard Archipelago — Literally 3 SEPARATED Mini-Islets linked by Cobalt Router Bridges!
    const shards: [number, number, number, number][] = [
      [-40, 4, 28, cobalt],
      [8, -16, 26, teal],
      [40, 8, 28, amber],
    ];
    for (const [dx, dy, r, accent] of shards) {
      drawBaseBlob(g, x + dx, y + dy, r, r * 0.52, 7 + dx * 0.1, 0x9b764e, 0xf4d795, 0x9ec66d, true);
      house(g, x + dx, y + dy + 4, 0.36, accent);
    }
    // Cobalt bridges connecting all 3 shards through central Router Buoy
    line(g, [x - 24, y + 1, x, y - 2, x + 24, y + 4], cobalt, 3);
    line(g, [x, y - 2, x + 6, y - 14], cobalt, 3);
    // Central Router Hub beacon in the strait
    g.circle(x, y - 2, 8).fill(cobalt).stroke({ color: paper, width: 2 });
    g.circle(x, y - 2, 3).fill(0xffd24d);
    return;
  }

  if (n === 8) {
    // 08: Transaction Cove — Fortified Walled Cove + Crimson Vault Dome & Iron Lock Gate (ACID!)
    drawBaseBlob(g, x, y, 76, 33, 8.2, 0x7e5f52, 0xe8c793, 0x8fb06a);
    // Inner isolated cove basin
    g.ellipse(x + 14, y + 9, 24, 10).fill(0x4b9da3).stroke({ color: 0xf7e8be, width: 1.5 });
    // Fortified stone breakwater & crimson iron portcullis lock gate
    shape(g, [x - 2, y + 3, x - 2, y - 14, x + 30, y - 14, x + 30, y + 3], 0xd9cbb0, 1.5);
    shape(g, [x + 6, y + 3, x + 6, y - 11, x + 22, y - 11, x + 22, y + 3], crimson, 1.4);
    for (const gx of [10, 14, 18]) line(g, [x + gx, y - 11, x + gx, y + 3], ink, 1.3);
    // Crimson Vault Dome (left) with golden keyhole badge
    shape(g, [x - 40, y + 4, x - 40, y - 22, x - 8, y - 22, x - 8, y + 4], paper, 1.6);
    drawArc(g, x - 24, y - 22, 16, Math.PI, 0).fill(crimson).stroke({ color: ink, width: 1.6 });
    g.circle(x - 24, y - 11, 4.2).fill(gold).stroke({ color: ink, width: 1.2 });
    shape(g, [x - 26, y - 8, x - 22, y - 8, x - 21, y - 1, x - 27, y - 1], gold, 1);
    tree(g, x - 50, y + 1, 0.72);
    tree(g, x + 46, y - 3, 0.7);
    return;
  }

  if (n === 9) {
    // 09: Fault Strait — Dark Stormy Basalt Twin Crags split by Lightning Chasm + Cracked Clock Tower!
    drawBaseBlob(g, x, y, 74, 32, 9.7, 0x4f5661, 0x9aa2ab, 0x6f857b);
    // Split twin basalt crags with glowing fault chasm
    drawMountain(g, x - 26, y - 2, 26, 44, 0x5c6b78, 0x3b4854, false);
    drawMountain(g, x + 24, y, 24, 38, 0x556470, 0x37434f, false);
    // Jagged golden lightning bolt plunging into the strait!
    shape(
      g,
      [x + 4, y - 54, x - 6, y - 31, x + 2, y - 31, x - 8, y - 9, x + 9, y - 35, x + 1, y - 35],
      0xffd34d,
      1.3,
    );
    // Tilted Clock Tower (unreliable clocks!)
    shape(g, [x - 42, y + 5, x - 37, y - 26, x - 25, y - 24, x - 30, y + 6], paper, 1.4);
    shape(g, [x - 40, y - 26, x - 30, y - 37, x - 22, y - 24], slate, 1.4);
    g.circle(x - 32, y - 16, 4.5).fill(0xfff5d6).stroke({ color: ink, width: 1.2 });
    line(g, [x - 32, y - 16, x - 32, y - 19], ink, 1.2);
    line(g, [x - 32, y - 16, x - 29, y - 15], rust, 1.2);
    // Storm cloud hovering above
    g.ellipse(x + 2, y - 55, 19, 8).fill(0x4c5d6e).stroke({ color: ink, width: 1.3 });
    g.ellipse(x - 10, y - 53, 12, 6).fill(0x5c6e80);
    return;
  }

  if (n === 10) {
    // 10: Consensus Citadel — Star-Fortified Stone Castle with 3 Golden Crown Turrets (Majority Quorum!)
    drawBaseBlob(g, x, y, 78, 34, 10.4, 0x877758, 0xdfd0a8, 0x99b56c);
    drawMiniFortress(g, x, y + 3, 0.96, gold);
    tree(g, x - 50, y + 3, 0.72);
    tree(g, x + 50, y + 3, 0.72);
    drawPier(g, x + 26, y + 14, 5);
    return;
  }

  if (n === 11) {
    // 11: Batch Foundry — Copper-Roofed Foundry + Twin Brick Smokestacks Puffing Steam + Waterwheel!
    drawBaseBlob(g, x, y, 76, 32, 11.1, 0x8e6246, 0xe7c58f, 0x8fa861);
    // Steam puffs rising from twin foundry chimneys
    for (const [cx, cy, r] of [
      [-14, -52, 6],
      [-7, -58, 8],
      [6, -50, 5.5],
      [14, -56, 7.5],
    ]) {
      g.circle(x + cx, y + cy, r).fill({ color: 0xfff8e6, alpha: 0.85 }).stroke({ color: 0xb7b2a2, width: 1 });
    }
    // Twin Brick Chimneys
    shape(g, [x - 20, y - 14, x - 18, y - 46, x - 10, y - 46, x - 8, y - 14], copper, 1.4);
    shape(g, [x, y - 14, x + 2, y - 44, x + 10, y - 44, x + 12, y - 14], copper, 1.4);
    // Main Foundry Hall
    shape(g, [x - 32, y + 6, x - 32, y - 18, x + 22, y - 18, x + 22, y + 6], paper, 1.5);
    shape(g, [x - 36, y - 18, x - 5, y - 30, x + 26, y - 18], copper, 1.5);
    // Massive Wooden Mill Waterwheel on right flank
    g.circle(x + 32, y - 4, 13).fill(0xd9a86c).stroke({ color: ink, width: 1.8 });
    g.circle(x + 32, y - 4, 4).fill(copper).stroke({ color: ink, width: 1.3 });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      line(g, [x + 32 - Math.cos(a) * 13, y - 4 - Math.sin(a) * 13, x + 32 + Math.cos(a) * 13, y - 4 + Math.sin(a) * 13], ink, 1.4);
    }
    tree(g, x - 48, y + 3, 0.72);
    drawPier(g, x + 24, y + 13, 4);
    return;
  }

  if (n === 12) {
    // 12: Stream Rapids — Emerald Highland Split by Rushing White-Foam Waterfall & Stream-Window Arch!
    drawBaseBlob(g, x, y, 76, 33, 12.6, 0x776f52, 0xead599, 0x7bb468);
    // Twin canyon cliffs framing the rapids
    drawMountain(g, x - 28, y - 6, 26, 44, 0x5c8b6f, 0x3f6b56, true);
    drawMountain(g, x + 28, y - 5, 24, 40, 0x5c8b6f, 0x3f6b56, true);
    // Rushing Waterfall & River Rapids cutting right through center!
    shape(g, [x - 9, y - 34, x + 9, y - 34, x + 15, y + 12, x - 15, y + 12], 0x4bc3dc, 1.4);
    line(g, [x - 3, y - 32, x - 5, y - 10, x - 7, y + 10], 0xe8ffff, 2.2);
    line(g, [x + 3, y - 30, x + 5, y - 8, x + 6, y + 10], 0xe8ffff, 2);
    // White foam splash at base
    g.ellipse(x, y + 12, 16, 5).fill(0xf0ffff).stroke({ color: 0x4bc3dc, width: 1.2 });
    // Indigo Stream-Window Arch Bridge spanning the rapids
    drawArc(g, x, y - 8, 18, Math.PI, 0).stroke({ color: indigo, width: 4.5 });
    drawArc(g, x, y - 8, 18, Math.PI, 0).stroke({ color: paper, width: 1.4 });
    tree(g, x - 48, y + 2, 0.76);
    tree(g, x + 48, y + 2, 0.76);
    return;
  }

  if (n === 13) {
    // 13: Dataflow Delta — Lush Jade River Delta where 1 Event-Log Stream Fans Into 3 Unbundled Shrines!
    drawBaseBlob(g, x, y, 76, 33, 13.3, 0x6c8a6a, 0xefe0a8, 0x6fb88a);
    // Upstream unified Event-Log channel branching out into 3 glowing jade delta distributaries!
    line(g, [x, y - 28, x, y - 8], 0x38c7ba, 8);
    line(g, [x, y - 8, x - 34, y + 14], 0x38c7ba, 6);
    line(g, [x, y - 8, x, y + 18], 0x38c7ba, 6);
    line(g, [x, y - 8, x + 34, y + 14], 0x38c7ba, 6);
    line(g, [x, y - 28, x, y - 8, x - 34, y + 14], 0xe8fff8, 1.5);
    line(g, [x, y - 8, x, y + 18], 0xe8fff8, 1.5);
    line(g, [x, y - 8, x + 34, y + 14], 0xe8fff8, 1.5);
    // 3 Unbundled Derived-View Shrines perched on the delta branches
    for (const [sx, sy, col] of [
      [-34, -4, jade],
      [0, -24, gold],
      [34, -4, teal],
    ]) {
      shape(g, [x + sx - 9, y + sy + 4, x + sx - 9, y + sy - 10, x + sx + 9, y + sy - 10, x + sx + 9, y + sy + 4], paper, 1.3);
      shape(g, [x + sx - 13, y + sy - 10, x + sx, y + sy - 20, x + sx + 13, y + sy - 10], col, 1.3);
    }
    tree(g, x - 50, y + 4, 0.68);
    tree(g, x + 50, y + 4, 0.68);
    drawPier(g, x + 22, y + 14, 4);
    return;
  }

  // 14: Beacon of Ethics — Radiant White-Marble & Violet-Gold Sanctuary Lighthouse casting Golden Sunbeams!
  drawBaseBlob(g, x, y, 82, 35, 14.5, 0x8f7a6d, 0xf8e5b4, 0x99c47e);
  // Wide translucent golden beacon rays shining across the sea!
  g.poly([x, y - 54, x - 78, y - 78, x - 70, y - 40]).fill({ color: 0xfff0a6, alpha: 0.42 });
  g.poly([x, y - 54, x + 78, y - 78, x + 70, y - 40]).fill({ color: 0xfff0a6, alpha: 0.42 });
  // Marble sanctuary plinth & colonnade
  shape(g, [x - 32, y + 6, x - 32, y - 6, x + 32, y - 6, x + 32, y + 6], 0xfaf2de, 1.5);
  for (const px of [-26, -18, 18, 26]) {
    shape(g, [x + px - 2, y - 6, x + px - 2, y - 22, x + px + 2, y - 22, x + px + 2, y - 6], paper, 1.1);
  }
  // Grand Violet-Gold Beacon Tower
  tower(g, x, y - 4, 0.92, violet);
  g.circle(x, y - 56, 8).fill({ color: 0xffe066, alpha: 0.85 });
  tree(g, x - 46, y + 3, 0.82);
  tree(g, x + 46, y + 3, 0.82);
  drawPier(g, x + 24, y + 14, 5);
}

const seaLanes: readonly [PlayableIsland, PlayableIsland, number][] = [
  [1, 2, 22],
  [2, 3, 24],
  [3, 4, 16],
  [4, 5, 20],
  [5, 6, 28],
  [6, 7, 22],
  [7, 8, 20],
  [8, 9, 18],
  [9, 10, 18],
  [10, 11, 18],
  [11, 12, 18],
  [12, 13, 16],
  [13, 14, 24],
];

function dashedLane(
  g: Graphics,
  a: [number, number],
  b: [number, number],
  arch: number,
  alpha = 0.75,
  color = ink,
  width = 2.8,
) {
  const steps = 36;
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps,
      t1 = (i + 0.45) / steps;
    const pt = (t: number) => [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - arch * Math.sin(t * Math.PI),
    ];
    const [x0, y0] = pt(t0);
    const [x1, y1] = pt(t1);
    line(g, [x0, y0, x1, y1], color, width, alpha);
  }
}

function goldenTradeRoute(
  g: Graphics,
  a: [number, number],
  b: [number, number],
  arch: number,
  bothCleared: boolean,
) {
  const curve: number[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    curve.push(
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - arch * Math.sin(t * Math.PI),
    );
  }
  line(g, curve, 0xffe07d, bothCleared ? 9 : 6, bothCleared ? 0.36 : 0.22);
  dashedLane(g, a, b, arch, bothCleared ? 0.98 : 0.85, 0xffd24d, bothCleared ? 3.2 : 2.6);
}

function boat(g: Graphics) {
  g.ellipse(0, 4, 49, 7).fill({ color: 0x286775, alpha: 0.5 });
  shape(g, [-42, -14, 42, -14, 24, 4, -26, 4], 0x754332, 2.8);
  line(g, [-37, -9, 32, -9], 0xf2ab44, 3);
  line(g, [-5, -13, -5, -78], ink, 3);
  shape(g, [-10, -66, -38, -20, -10, -20, -16, -38], 0xf9c46d);
  shape(g, [-3, -64, 26, -50, 36, -20, -3, -20, 4, -37], 0xfff1c8);
  shape(g, [-5, -79, -32, -74, -5, -68], rust);
  line(g, [-48, 6, -23, 6, -14, 9, 22, 7, 43, 3], 0xe5fff2, 3);
}

// Reusable harbor architecture primitives so each of the 14 in-island ports matches its Big Map island & DDIA topic.
function harborDock(g: Graphics, startX: number, startY: number, planks = 14, color = 0xb67e48) {
  for (let i = 0; i < planks; i++) {
    const x = startX + i * 13,
      y = startY + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], color, 1.5);
  }
}

function palmTree(g: Graphics, x: number, y: number, s = 1) {
  line(g, [x, y, x - 5 * s, y - 22 * s, x + 3 * s, y - 42 * s], 0x7c5432, 5 * s);
  const tx = x + 3 * s,
    ty = y - 42 * s;
  for (const [dx, dy] of [
    [-26, -6],
    [-20, 10],
    [-8, -18],
    [14, -16],
    [26, -4],
    [22, 11],
  ]) {
    line(g, [tx, ty, tx + dx * s * 0.6, ty + dy * s * 0.5 - 6 * s, tx + dx * s, ty + dy * s], 0x3b8c52, 4.2 * s);
  }
}

function drawScalesMonument(g: Graphics, x: number, y: number, s = 1, leftColor = gold, rightColor = teal) {
  shape(g, [x - 24 * s, y + 8 * s, x - 18 * s, y - 4 * s, x + 18 * s, y - 4 * s, x + 24 * s, y + 8 * s], 0xdfd3b4, 1.6);
  line(g, [x, y - 4 * s, x, y - 62 * s], ink, 4.2 * s);
  line(g, [x - 32 * s, y - 54 * s, x + 32 * s, y - 54 * s], gold, 4.5 * s);
  g.circle(x, y - 62 * s, 6 * s).fill(gold).stroke({ color: ink, width: 1.6 });
  for (const [dx, col] of [
    [-32, leftColor],
    [32, rightColor],
  ] as const) {
    line(g, [x + dx * s, y - 54 * s, x + (dx - 7) * s, y - 31 * s], ink, 1.6 * s);
    line(g, [x + dx * s, y - 54 * s, x + (dx + 7) * s, y - 31 * s], ink, 1.6 * s);
    shape(
      g,
      [
        x + (dx - 13) * s,
        y - 31 * s,
        x + (dx + 13) * s,
        y - 31 * s,
        x + (dx + 8) * s,
        y - 23 * s,
        x + (dx - 8) * s,
        y - 23 * s,
      ],
      col,
      1.5,
    );
  }
}

function drawVaultDome(g: Graphics, x: number, y: number, s: number, domeColor: number, keyhole = true) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, p([-34, 4, -34, -34, 34, -34, 34, 4]), paper, 1.8);
  drawArc(g, x, y - 34 * s, 34 * s, Math.PI, 0).fill(domeColor).stroke({ color: ink, width: 1.8 });
  shape(g, p([-38, -32, 38, -32, 38, -38, -38, -38]), 0xe8d7b0, 1.4);
  if (keyhole) {
    g.circle(x, y - 19 * s, 8 * s).fill(gold).stroke({ color: ink, width: 1.5 });
    shape(g, p([-5, -13, 5, -13, 7, 1, -7, 1]), gold, 1.4);
  } else {
    shape(g, p([-12, 4, -12, -20, 0, -26, 12, -20, 12, 4]), 0x4b382c, 1.5);
  }
}

function drawSiloCluster(g: Graphics, x: number, y: number, s: number, capColor: number, stripeColor: number) {
  for (const [dx, h] of [
    [-26, 68],
    [0, 82],
    [26, 64],
  ]) {
    const cx = x + dx * s;
    shape(g, [cx - 12 * s, y, cx - 12 * s, y - h * s, cx + 12 * s, y - h * s, cx + 12 * s, y], paper, 1.6);
    g.ellipse(cx, y - h * s, 12 * s, 5.5 * s).fill(capColor).stroke({ color: ink, width: 1.6 });
    line(g, [cx - 12 * s, y - h * 0.65 * s, cx + 12 * s, y - h * 0.65 * s], stripeColor, 2.5 * s);
    line(g, [cx - 12 * s, y - h * 0.32 * s, cx + 12 * s, y - h * 0.32 * s], stripeColor, 2.5 * s);
  }
}

function drawSteppedArchive(g: Graphics, x: number, y: number, s: number, accent: number) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, p([-52, 6, -52, -16, 52, -16, 52, 6]), accent, 1.8);
  shape(g, p([-40, -16, -40, -38, 40, -38, 40, -16]), 0xc9a34c, 1.8);
  shape(g, p([-28, -38, -28, -60, 28, -60, 28, -38]), paper, 1.8);
  shape(g, p([-34, -60, 0, -80, 34, -60]), accent, 1.8);
  for (const wx of [-16, 0, 16]) shape(g, p([wx - 4, -44, wx - 4, -54, wx + 4, -54, wx + 4, -44]), teal, 1.2);
}

function drawTelegraphPylon(g: Graphics, x: number, y: number, s: number, accent: number) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, p([-12, 4, -4, -76, 4, -76, 12, 4]), paper, 1.7);
  line(g, p([-22, -62, 22, -62]), accent, 4 * s);
  line(g, p([-16, -44, 16, -44]), accent, 3.2 * s);
  line(g, p([-10, -24, 10, -24]), ink, 2 * s);
  g.circle(x, y - 80 * s, 6.5 * s).fill(amber).stroke({ color: ink, width: 1.6 });
}

function drawFoundryHall(g: Graphics, x: number, y: number, s: number, accent: number) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  // Steam clouds
  for (const [cx, cy, r] of [
    [-22, -96, 10],
    [-12, -108, 13],
    [12, -92, 9],
    [22, -104, 12],
  ]) {
    g.circle(x + cx * s, y + cy * s, r * s).fill({ color: 0xfff8e6, alpha: 0.85 }).stroke({ color: 0xb7b2a2, width: 1.2 });
  }
  shape(g, p([-30, -24, -26, -86, -14, -86, -10, -24]), accent, 1.7);
  shape(g, p([4, -24, 8, -82, 20, -82, 24, -24]), accent, 1.7);
  shape(g, p([-50, 6, -50, -34, 42, -34, 42, 6]), paper, 1.8);
  shape(g, p([-56, -34, -4, -56, 48, -34]), accent, 1.8);
  // Waterwheel on right side
  const wx = x + 52 * s,
    wy = y - 12 * s,
    wr = 22 * s;
  g.circle(wx, wy, wr).fill(0xd9a86c).stroke({ color: ink, width: 2.2 });
  g.circle(wx, wy, 7 * s).fill(accent).stroke({ color: ink, width: 1.6 });
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4;
    line(g, [wx - Math.cos(a) * wr, wy - Math.sin(a) * wr, wx + Math.cos(a) * wr, wy + Math.sin(a) * wr], ink, 2 * s);
  }
}

function drawClassicalTemple(g: Graphics, x: number, y: number, s: number, roofColor: number) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, p([-46, 6, -42, -4, 42, -4, 46, 6]), 0xf5ecd5, 1.6);
  shape(g, p([-38, -4, -38, -42, 38, -42, 38, -4]), 0xfff8e8, 1.5);
  for (const cx of [-30, -15, 0, 15, 30]) {
    shape(g, p([cx - 3.5, -4, cx - 3.5, -42, cx + 3.5, -42, cx + 3.5, -4]), 0xfaf2de, 1.3);
  }
  shape(g, p([-46, -42, 0, -68, 46, -42]), roofColor, 1.8);
  shape(g, p([-32, -45, 0, -61, 32, -45]), paper, 1.2);
}

function drawClockTower(g: Graphics, x: number, y: number, s: number, roofColor: number) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, p([-20, 4, -15, -72, 15, -72, 20, 4]), paper, 1.8);
  shape(g, p([-24, -72, 0, -96, 24, -72]), roofColor, 1.8);
  g.circle(x, y - 48 * s, 12 * s).fill(0xfff7dc).stroke({ color: ink, width: 2 });
  line(g, [x, y - 48 * s, x, y - 56 * s], ink, 2.2 * s);
  line(g, [x, y - 48 * s, x + 7 * s, y - 45 * s], rust, 2.2 * s);
}

function drawPagodaShrine(g: Graphics, x: number, y: number, s: number, roofColor: number) {
  const p = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, p([-32, 4, -32, -24, 32, -24, 32, 4]), paper, 1.6);
  shape(g, p([-44, -22, -28, -36, 28, -36, 44, -22]), roofColor, 1.6);
  shape(g, p([-22, -36, -22, -54, 22, -54, 22, -36]), paper, 1.5);
  shape(g, p([-32, -52, 0, -72, 32, -52]), roofColor, 1.6);
  line(g, p([0, -72, 0, -84]), gold, 2.4 * s);
}

// Chapter 6: Replication Isle — Central Main Port Leader + Quays A & B + Golden Sync Arcs!
function replicationPort(g: Graphics) {
  shape(g, [-130, 100, 460, -195, 1100, 125, 1100, 232, 340, 612, -130, 377], 0x956c4b);
  shape(g, [-130, 70, 460, -225, 1100, 95, 1100, 195, 340, 575, -130, 340], 0xffdb91);
  shape(g, [-130, 30, 460, -265, 1100, 55, 1100, 155, 340, 535, -130, 300], 0xacc978);
  for (const x of [100, 360, 615]) line(g, [x - 330, 0, x + 285, 307.5], 0xf2dc99, 32);
  line(g, [98, 373, 854, -5], 0xeed296, 39);
  for (let i = 0; i < 20; i++) tree(g, 45 + ((i * 137) % 890), 55 + ((i * 97) % 139), 1.5 + (i % 4) * 0.18);
  harborDock(g, 520, 403, 16, 0xc38a51);
  // Subtle golden replication sync arcs mirroring Big Map Island 06
  drawArc(g, 360, 210, 145, -Math.PI * 0.88, -Math.PI * 0.14).stroke({ color: 0xffd24d, width: 3.5, alpha: 0.72 });
  drawArc(g, 595, 225, 125, -Math.PI * 0.85, -Math.PI * 0.12).stroke({ color: 0xffd24d, width: 3.5, alpha: 0.72 });
  house(g, 220, 220, 1.85, teal);
  house(g, 494, 171, 2.25, rust);
  house(g, 679, 254, 1.95, teal);
  house(g, 401, 337, 2.3, rust);
  house(g, 202, 396, 1.5, amber);
  tower(g, 856, 260, 2.2, rust);
  for (const [x, y] of [
    [302, 302],
    [547, 324],
    [464, 419],
    [767, 284],
    [608, 421],
  ]) {
    line(g, [x - 5, y, x, y - 10, x + 5, y], ink, 4);
    line(g, [x, y - 10, x, y - 20], rust, 10);
    g.circle(x, y - 26, 7).fill(paper).stroke({ color: ink, width: 2 });
  }
}

// Chapter 1: Trade-Off Cove — Crescent Merchant Bay + Golden Trade-Off Balance Scales Plaza!
function ledgerPort(g: Graphics) {
  shape(g, [-100, 150, 520, -160, 1120, 130, 1120, 250, 420, 580, -100, 340], 0x8d674a);
  shape(g, [-100, 120, 520, -190, 1120, 100, 1120, 215, 420, 545, -100, 305], 0xf7d794);
  shape(g, [-100, 82, 520, -225, 1120, 62, 1120, 178, 420, 505, -100, 265], 0xb8cf7c);
  // Curved merchant cove bay & sunlit stone plaza
  g.ellipse(665, 465, 155, 58).fill(0x5eb8bc).stroke({ color: 0xfff3c0, width: 3 });
  g.ellipse(495, 292, 115, 46).fill(0xeee0b6).stroke({ color: 0xc2b285, width: 2 });
  line(g, [140, 330, 830, 40], 0xf0d897, 32);
  line(g, [260, 80, 740, 325], 0xf0d897, 26);
  for (let i = 0; i < 16; i++) tree(g, 60 + ((i * 151) % 860), 65 + ((i * 83) % 125), 1.45 + (i % 3) * 0.2);
  harborDock(g, 440, 432, 15, 0xb9824c);
  // Central Golden Balance Scales monument matching Big Map Island 01
  drawScalesMonument(g, 525, 305, 1.15, gold, teal);
  house(g, 255, 255, 2.25, rust);
  house(g, 520, 185, 2.0, teal);
  house(g, 742, 315, 1.9, 0x3b6f6a);
  house(g, 415, 365, 1.7, 0xa85532);
  tower(g, 835, 218, 2.1, teal);
}

// Chapter 2: Gauge Shoal — Rocky Coastal Shoal + Giant SLO/P99 Gauge Dial & Tide-Gauge Meter!
function signalPort(g: Graphics) {
  shape(g, [-120, 150, 480, -160, 1120, 155, 1120, 265, 390, 575, -120, 345], 0x876749);
  shape(g, [-120, 118, 480, -192, 1120, 122, 1120, 228, 390, 540, -120, 310], 0xf7dc95);
  shape(g, [-120, 84, 480, -225, 1120, 88, 1120, 192, 390, 502, -120, 274], 0xc4cf7a);
  // Coastal limestone sea-stacks & tidal shoal pool with striped Tide-Gauge Pillar
  for (const [rx, ry, rw] of [
    [125, 455, 36],
    [885, 385, 40],
    [930, 445, 28],
    [175, 515, 22],
  ]) {
    shape(g, [rx - rw, ry, rx - rw * 0.2, ry - rw * 0.85, rx + rw, ry], 0x8d8877, 1.8);
  }
  g.ellipse(235, 435, 62, 22).fill(0x63c0c4).stroke({ color: 0xfef4c2, width: 2 });
  // Striped Tide-Gauge / Load-Parameter Pillar standing in the shoal pool
  shape(g, [188, 438, 188, 342, 206, 342, 206, 438], paper, 1.6);
  for (const gy of [358, 376, 394, 412]) line(g, [188, gy, 206, gy], rust, 4);
  line(g, [120, 310, 860, 60], 0xf2de9e, 26);
  line(g, [290, 65, 760, 345], 0xf2de9e, 24);
  for (let i = 0; i < 12; i++) tree(g, 55 + ((i * 173) % 880), 58 + ((i * 79) % 105), 1.3 + (i % 3) * 0.2);
  harborDock(g, 470, 420, 15, 0xb57c45);
  // Giant SLO / P99 Latency Gauge Dial crowning the central Gauge Lighthouse!
  house(g, 210, 245, 2.0, amber);
  tower(g, 490, 225, 2.15, amber);
  g.circle(490, 74, 34).fill(0xfff9e4).stroke({ color: ink, width: 3 });
  drawArc(g, 490, 74, 25, Math.PI, Math.PI * 1.45).stroke({ color: moss, width: 7 });
  drawArc(g, 490, 74, 25, Math.PI * 1.45, Math.PI * 1.78).stroke({ color: amber, width: 7 });
  drawArc(g, 490, 74, 25, Math.PI * 1.78, Math.PI * 2).stroke({ color: rust, width: 7 });
  line(g, [490, 74, 476, 56], ink, 4);
  g.circle(490, 74, 6).fill(rust).stroke({ color: ink, width: 1.5 });
  house(g, 735, 225, 2.0, rust);
  house(g, 330, 380, 1.85, teal);
  house(g, 745, 375, 1.8, 0x3b6f6a);
}

// Chapter 3: Model Atoll — Turquoise Coral Ring Lagoon + Bridges + Table/Doc/Graph/Event/Matrix Shrines!
function schemaPort(g: Graphics) {
  shape(g, [-110, 145, 500, -170, 1110, 142, 1110, 252, 395, 588, -110, 350], 0x9b7653);
  shape(g, [-110, 112, 500, -202, 1110, 108, 1110, 218, 395, 552, -110, 314], 0xfae2b2);
  shape(g, [-110, 76, 500, -234, 1110, 72, 1110, 182, 395, 512, -110, 276], 0xa8cf82);
  // Signature Giant Turquoise Atoll Lagoon in center!
  g.ellipse(505, 290, 205, 84).fill(0x52c2c6).stroke({ color: 0xfff5cb, width: 4 });
  g.ellipse(505, 290, 165, 62).fill({ color: 0x7de0dc, alpha: 0.45 });
  // Wooden arched footbridges spanning the turquoise lagoon
  line(g, [295, 255, 455, 205], 0xc98a4b, 14);
  line(g, [540, 210, 685, 252], 0xc98a4b, 14);
  line(g, [390, 350, 685, 352], 0xc98a4b, 12);
  // Tropical palm trees around the coral ring
  for (const [px, py, ps] of [
    [90, 155, 1.15],
    [140, 115, 1.0],
    [350, 95, 1.05],
    [665, 105, 1.1],
    [875, 155, 1.15],
    [905, 285, 1.05],
    [130, 335, 1.0],
  ]) {
    palmTree(g, px, py, ps);
  }
  harborDock(g, 460, 424, 15, 0xc38f55);
  // Table Grid Pavilion (left), Document Scroll Hall (top), Graph Constellation Observatory (right)
  house(g, 215, 245, 2.0, teal);
  house(g, 485, 175, 1.95, amber);
  drawVaultDome(g, 735, 235, 1.3, plum, false);
  // Glowing graph constellation above Graph Observatory
  line(g, [705, 162, 735, 134, 766, 162, 705, 162], 0xffd24d, 2.6);
  for (const [gx, gy] of [
    [705, 162],
    [735, 134],
    [766, 162],
  ]) {
    g.circle(gx, gy, 7.5).fill(plum).stroke({ color: paper, width: 2 });
  }
  tower(g, 330, 365, 1.95, plum);
  house(g, 748, 375, 1.85, rust);
}

// Chapter 4: Storage Isle — Moss-Green Terraced Archive with Stepped LSM Pyramid & Columnar Silos!
function indexPort(g: Graphics) {
  shape(g, [-115, 136, 495, -178, 1115, 140, 1115, 250, 390, 594, -115, 348], 0x766047);
  shape(g, [-115, 104, 495, -208, 1115, 106, 1115, 216, 390, 558, -115, 312], 0xf0d694);
  shape(g, [-115, 68, 495, -240, 1115, 70, 1115, 180, 390, 518, -115, 274], 0x88b567);
  // Terraced stone archive garden & neatly lined index avenues
  shape(g, [140, 190, 840, 145, 865, 395, 165, 425], 0x7da95f, 1.4);
  line(g, [125, 305, 850, 56], 0xe6d6a6, 26);
  line(g, [280, 72, 755, 342], 0xe6d6a6, 24);
  for (let i = 0; i < 14; i++) tree(g, 58 + ((i * 157) % 875), 58 + ((i * 83) % 115), 1.4 + (i % 3) * 0.2);
  harborDock(g, 465, 422, 15, 0x9b6f42);
  // Bespoke Chapter 4 Storage Landmarks matching Big Map Island 04:
  // Stepped LSM-Tree Multi-Tier Archive (left), B-Tree Hall (top), In-Memory Dome (right), Columnar Silos (bottom-left), Search Lighthouse (bottom-right)
  drawSteppedArchive(g, 212, 248, 1.35, moss);
  house(g, 490, 178, 2.0, rust);
  drawVaultDome(g, 738, 236, 1.25, teal, false);
  drawSiloCluster(g, 330, 378, 1.28, teal, moss);
  tower(g, 752, 368, 1.98, moss);
}

// Chapter 5: Encoding Reef — Terracotta Coral Spires & Overhead Strung Telegraph Data Cables!
function codecPort(g: Graphics) {
  shape(g, [-110, 142, 505, -172, 1115, 142, 1115, 252, 395, 594, -110, 352], 0x9c5e47);
  shape(g, [-110, 110, 505, -204, 1115, 108, 1115, 218, 395, 558, -110, 316], 0xf6cba0);
  shape(g, [-110, 74, 505, -236, 1115, 72, 1115, 182, 395, 518, -110, 278], 0xbdbf6c);
  // Warm coral reef spires around the harbor rim
  for (const [cx, cy, ch] of [
    [110, 440, 38],
    [165, 475, 28],
    [890, 365, 42],
    [935, 415, 30],
    [95, 145, 32],
  ]) {
    shape(g, [cx - 14, cy, cx, cy - ch, cx + 14, cy], clay, 1.6);
  }
  line(g, [128, 304, 845, 58], 0xf2d9a0, 26);
  line(g, [275, 76, 758, 344], 0xf2d9a0, 24);
  harborDock(g, 462, 424, 15, 0xa86442);
  // Telegraph pylons + overhead strung wire cables with encoded packet beads!
  drawTelegraphPylon(g, 168, 245, 1.15, clay);
  drawTelegraphPylon(g, 535, 180, 1.15, teal);
  drawTelegraphPylon(g, 800, 236, 1.15, amber);
  line(g, [168, 174, 350, 165, 535, 109], ink, 2.2);
  line(g, [535, 109, 670, 158, 800, 165], clay, 2.2);
  for (const [bx, by, col] of [
    [290, 168, 0xffd24d],
    [415, 146, teal],
    [625, 142, amber],
    [720, 162, 0xffd24d],
  ]) {
    g.circle(bx, by, 5.5).fill(col).stroke({ color: ink, width: 1.4 });
  }
  house(g, 214, 246, 1.9, clay);
  house(g, 488, 178, 1.85, teal);
  house(g, 738, 236, 1.85, amber);
  house(g, 332, 376, 1.9, plum);
  tower(g, 750, 368, 1.95, clay);
}

// Chapter 7: Shard Archipelago — 4 WATER-SEPARATED SHARD ISLETS linked by Cobalt Bridges & Central Router Hub!
function shardPort(g: Graphics) {
  // Four genuinely separated shard islets with ocean channels flowing between them!
  drawBaseBlob(g, 230, 245, 155, 86, 7.1, 0x876349, 0xf6d894, 0x9ec671);
  drawBaseBlob(g, 515, 165, 148, 78, 7.2, 0x876349, 0xf6d894, 0xa6cb78);
  drawBaseBlob(g, 755, 255, 155, 84, 7.3, 0x876349, 0xf6d894, 0x98c273);
  drawBaseBlob(g, 375, 385, 160, 82, 7.4, 0x876349, 0xf6d894, 0xa8cc76);
  // Cobalt steel-and-timber router bridges linking all 4 shard islets through central hub!
  line(g, [295, 248, 505, 275, 685, 258], cobalt, 16);
  line(g, [512, 195, 505, 275, 425, 355], cobalt, 14);
  line(g, [295, 248, 505, 275, 685, 258], 0xd9ecff, 3);
  line(g, [512, 195, 505, 275, 425, 355], 0xd9ecff, 3);
  // Central Cobalt Router Hub platform in the middle of the strait
  g.circle(505, 275, 28).fill(cobalt).stroke({ color: paper, width: 3.5 });
  g.circle(505, 275, 11).fill(0xffd24d).stroke({ color: ink, width: 1.8 });
  for (const [tx, ty] of [
    [120, 225],
    [325, 210],
    [435, 130],
    [605, 140],
    [845, 225],
    [275, 395],
  ]) {
    tree(g, tx, ty, 1.35);
  }
  harborDock(g, 485, 428, 12, 0x9b6f45);
  house(g, 230, 245, 1.95, cobalt);
  house(g, 515, 182, 1.9, teal);
  tower(g, 745, 258, 1.95, cobalt);
  house(g, 370, 372, 1.9, amber);
}

// Chapter 8: Transaction Cove — Fortified Stone Walled Cove + Crimson Keyhole Vault Dome + Iron Lock-Gate!
function isolationPort(g: Graphics) {
  shape(g, [-112, 140, 498, -174, 1112, 140, 1112, 250, 392, 594, -112, 350], 0x765a4e);
  shape(g, [-112, 108, 498, -206, 1112, 106, 1112, 216, 392, 558, -112, 314], 0xe8cc99);
  shape(g, [-112, 72, 498, -238, 1112, 70, 1112, 180, 392, 518, -112, 276], 0x95b36d);
  // Protected inner harbor lock basin
  g.ellipse(575, 425, 130, 48).fill(0x4a9da3).stroke({ color: 0xdfd3b4, width: 5 });
  // Fortified pale-stone seawall & crimson iron portcullis lock gate guarding the cove!
  shape(g, [390, 422, 390, 372, 665, 372, 665, 422], 0xddd0b4, 2);
  for (let bx = 396; bx <= 650; bx += 24) {
    shape(g, [bx, 372, bx, 358, bx + 13, 358, bx + 13, 372], 0xddd0b4, 1.4);
  }
  // Crimson Iron Portcullis Lock Gate
  shape(g, [495, 422, 495, 378, 565, 378, 565, 422], crimson, 1.8);
  for (let gx = 507; gx <= 555; gx += 12) line(g, [gx, 378, gx, 422], ink, 2);
  line(g, [495, 398, 565, 398], ink, 2);
  for (let i = 0; i < 12; i++) tree(g, 60 + ((i * 163) % 868), 58 + ((i * 89) % 115), 1.38 + (i % 3) * 0.2);
  harborDock(g, 520, 435, 12, 0x9b6e49);
  // Crimson Keyhole ACID Vault Dome (left) matching Big Map Island 08!
  drawVaultDome(g, 214, 248, 1.55, crimson, true);
  house(g, 488, 178, 1.9, teal);
  house(g, 738, 236, 1.9, cobalt);
  house(g, 332, 376, 1.85, amber);
  tower(g, 750, 368, 1.95, crimson);
}

// Chapter 9: Fault Strait — Dark Volcanic Basalt Crag + Storm Clouds + Golden Lightning Bolt + Clock Tower!
function faultPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0x89b3b8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0x4c545e, 0);
  shape(g, shore, 0x8b959e);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x677978, 1.6);
  // Dark basalt volcanic peaks & glowing fault chasm splitting the island!
  drawMountain(g, 120, 130, 88, 95, 0x4e5c68, 0x35404a, false);
  drawMountain(g, 895, 125, 92, 102, 0x4e5c68, 0x35404a, false);
  // Jagged glowing golden fault rift running down the center-right rock
  shape(g, [565, 85, 535, 175, 560, 175, 520, 285, 575, 165, 550, 165], 0xffd34d, 1.6);
  // Brooding storm clouds along the upper horizon
  for (const [cx, cy, rx, ry] of [
    [350, 36, 75, 22],
    [495, 32, 92, 26],
    [645, 38, 72, 22],
  ]) {
    g.ellipse(cx, cy, rx, ry).fill(0x425161).stroke({ color: ink, width: 1.5 });
  }
  // Dramatic lightning bolt striking near the Clock Tower!
  shape(g, [425, 42, 405, 96, 422, 96, 398, 152, 434, 88, 418, 88], 0xffe052, 1.5);
  harborDock(g, 462, 424, 15, 0x736255);
  house(g, 214, 246, 1.95, slate);
  drawClockTower(g, 488, 210, 1.35, amber);
  house(g, 738, 236, 1.9, crimson);
  house(g, 332, 376, 1.9, teal);
  house(g, 750, 374, 1.9, cobalt);
}

// Chapter 10: Consensus Citadel — Grand Stone Star-Fortress Ramparts + 3-Turret Golden Quorum Keep!
function quorumPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0x9b865c, 0);
  shape(g, shore, 0xe7d9b0);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x9eb86c, 1.5);
  // Sweeping Limestone Citadel Curtain Wall along the upper ridge
  shape(g, [75, 118, 925, 118, 925, 86, 75, 86], 0xe6dac0, 1.8);
  for (let bx = 85; bx <= 905; bx += 28) {
    shape(g, [bx, 86, bx, 72, bx + 15, 72, bx + 15, 86], 0xe6dac0, 1.3);
  }
  // Golden mosaic consensus courtyard
  g.ellipse(495, 275, 130, 52).fill(0xf4e6be).stroke({ color: gold, width: 3 });
  for (let i = 0; i < 10; i++) tree(g, 60 + ((i * 187) % 868), 54 + ((i * 61) % 30), 1.25);
  harborDock(g, 462, 424, 15, 0xa87c49);
  // Imposing 3-Turret Golden Quorum Fortress Keep in the center!
  drawMiniFortress(g, 488, 195, 1.65, gold);
  house(g, 214, 246, 1.95, gold);
  drawVaultDome(g, 738, 236, 1.25, plum, false);
  house(g, 332, 376, 1.9, cobalt);
  tower(g, 750, 368, 2.0, gold);
}

// Chapter 11: Batch Foundry — Copper Industrial Foundry + Twin Steam Chimneys + Turning Waterwheel!
function batchPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0x996b47, 0);
  shape(g, shore, 0xe8c48d);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x96ad64, 1.5);
  // Industrial brick conveyor tracks & millrace canal
  line(g, [180, 250, 745, 240], 0x8f5b3a, 14);
  line(g, [180, 250, 745, 240], 0xf2d29b, 3);
  shape(g, [315, 382, 465, 382, 455, 432, 305, 432], 0x52b6c4, 1.5);
  for (let i = 0; i < 10; i++) tree(g, 60 + ((i * 191) % 868), 58 + ((i * 71) % 75), 1.3);
  harborDock(g, 462, 424, 15, 0xa1693f);
  // Twin Steam-Puffing Foundry Hall + Waterwheel (matching Big Map Island 11!)
  drawFoundryHall(g, 232, 252, 1.32, copper);
  house(g, 512, 184, 1.9, cobalt);
  drawSiloCluster(g, 745, 248, 1.25, copper, slate);
  house(g, 378, 376, 1.9, teal);
}

// Chapter 12: Stream Rapids — Emerald Canyon Split Top-to-Bottom by Rushing White-Foam Waterfall & Stream-Window Arch!
function streamPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0x8c7d59, 0);
  shape(g, shore, 0xecd89c);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x7eb66a, 1.5);
  // Upper canyon cliffs framing the roaring Stream Rapids waterfall!
  drawMountain(g, 470, 118, 86, 102, 0x548367, 0x3b644f, true);
  drawMountain(g, 675, 118, 84, 98, 0x548367, 0x3b644f, true);
  // Rushing Turquoise Waterfall & River Rapids cutting right into the bay!
  shape(g, [535, 55, 610, 55, 635, 420, 505, 420], 0x45c2dd, 1.8);
  line(g, [555, 62, 548, 190, 535, 405], 0xebffff, 5);
  line(g, [582, 62, 588, 210, 598, 405], 0xebffff, 4);
  line(g, [568, 115, 566, 290, 562, 408], 0xc9faff, 3);
  g.ellipse(570, 418, 72, 18).fill(0xf0ffff).stroke({ color: 0x45c2dd, width: 2 });
  // Grand Indigo Stream-Window Arch Bridge spanning the roaring rapids!
  drawArc(g, 572, 315, 76, Math.PI, 0).stroke({ color: indigo, width: 12 });
  drawArc(g, 572, 315, 76, Math.PI, 0).stroke({ color: paper, width: 3 });
  for (let i = 0; i < 12; i++) {
    const tx = i < 6 ? 55 + i * 62 : 740 + (i - 6) * 42;
    tree(g, tx, 68 + ((i * 53) % 72), 1.35);
  }
  harborDock(g, 462, 424, 15, 0xa87c4b);
  house(g, 214, 246, 1.95, indigo);
  house(g, 488, 178, 1.85, teal);
  house(g, 738, 236, 1.9, amber);
  house(g, 332, 376, 1.9, cobalt);
  tower(g, 750, 368, 2.0, indigo);
}

// Chapter 13: Dataflow Delta — Lush Jade River Delta where 1 Event-Log Stream Fans Into 5 Unbundled Shrines!
function dataflowPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0x7c9674, 0);
  shape(g, shore, 0xf2e3ad);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x72b98b, 1.5);
  // Upstream System-of-Record Event-Log River entering from top & branching across a lush Jade River Delta!
  line(g, [488, 0, 488, 195], 0x38c9b8, 36);
  line(g, [488, 195, 235, 285, 165, 420], 0x38c9b8, 22);
  line(g, [488, 195, 365, 330, 332, 428], 0x38c9b8, 20);
  line(g, [488, 195, 645, 295, 738, 412], 0x38c9b8, 22);
  line(g, [488, 195, 745, 240, 880, 365], 0x38c9b8, 18);
  // Sparkling flow centerlines showing unidirectional event dataflow
  line(g, [488, 0, 488, 195, 235, 285, 165, 420], 0xeafff7, 3.5);
  line(g, [488, 195, 365, 330, 332, 428], 0xeafff7, 3);
  line(g, [488, 195, 645, 295, 738, 412], 0xeafff7, 3.5);
  line(g, [488, 195, 745, 240, 880, 365], 0xeafff7, 3);
  // Central Luminous Source-of-Truth Confluence Pool
  g.ellipse(488, 205, 58, 24).fill(0x88f2e0).stroke({ color: jade, width: 3 });
  for (const [px, py, ps] of [
    [85, 150, 1.1],
    [885, 155, 1.1],
    [130, 335, 1.0],
    [860, 320, 1.0],
  ]) {
    palmTree(g, px, py, ps);
  }
  harborDock(g, 462, 424, 15, 0xb28752);
  drawPagodaShrine(g, 214, 248, 1.3, jade);
  drawPagodaShrine(g, 488, 185, 1.3, indigo);
  drawPagodaShrine(g, 738, 240, 1.3, gold);
  drawPagodaShrine(g, 332, 378, 1.25, teal);
  tower(g, 750, 368, 2.0, jade);
}

// Chapter 14: Beacon of Ethics — Radiant Ivory-Marble Sanctuary Courtyard + Sweeping Golden Sunbeams + Classical Temples!
function ethicsPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xd6f4e4, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0xa8947d, 0);
  shape(g, shore, 0xf8e7b8);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0xa1cc83, 1.5);
  // Wide Sweeping Golden Lighthouse Sunbeams across the sanctuary sky!
  g.poly([260, 125, 0, 20, 0, 185]).fill({ color: 0xfff0a6, alpha: 0.42 });
  g.poly([260, 125, 960, 15, 960, 165]).fill({ color: 0xfff0a6, alpha: 0.36 });
  // White-Marble Terraced Sanctuary Courtyard
  g.ellipse(520, 275, 265, 92).fill(0xf7f0db).stroke({ color: 0xd9c698, width: 3 });
  for (let i = 0; i < 14; i++) tree(g, 58 + ((i * 151) % 880), 62 + ((i * 79) % 85), 1.4 + (i % 3) * 0.2);
  harborDock(g, 462, 424, 15, 0xc9a874);
  // Grand Violet-Gold Beacon of Ethics Lighthouse (left)
  tower(g, 260, 268, 2.2, violet);
  g.circle(260, 125, 16).fill({ color: 0xffe066, alpha: 0.88 });
  // Classical White-Marble Privacy Temple (center) & Justice Stewardship Temple (right)
  drawClassicalTemple(g, 520, 206, 1.45, jade);
  drawClassicalTemple(g, 742, 296, 1.4, gold);
  drawScalesMonument(g, 520, 338, 1.0, gold, violet);
}

export async function createScene(canvas: HTMLCanvasElement) {
  const app = new Application();
  await app.init({ canvas, width: 1000, height: 640, resolution: 1.5, antialias: true, autoDensity: false });
  const chart = new Container(),
    harbor6 = new Container(),
    harbor1 = new Container(),
    harbor2 = new Container(),
    harbor3 = new Container(),
    harbor4 = new Container(),
    harbor5 = new Container(),
    harbor7 = new Container(),
    harbor8 = new Container(),
    harbor9 = new Container(),
    harbor10 = new Container(),
    harbor11 = new Container(),
    harbor12 = new Container(),
    harbor13 = new Container(),
    harbor14 = new Container();
  const water = new Graphics(),
    map = new Graphics(),
    town6 = new Graphics(),
    town1 = new Graphics(),
    town2 = new Graphics(),
    town3 = new Graphics(),
    town4 = new Graphics(),
    town5 = new Graphics(),
    town7 = new Graphics(),
    town8 = new Graphics(),
    town9 = new Graphics(),
    town10 = new Graphics(),
    town11 = new Graphics(),
    town12 = new Graphics(),
    town13 = new Graphics(),
    town14 = new Graphics();
  const ch1Overlay = new Graphics(),
    ch2Overlay = new Graphics(),
    ch3Overlay = new Graphics(),
    ch4Overlay = new Graphics(),
    ch5Overlay = new Graphics(),
    ch6Overlay = new Graphics(),
    ch7Overlay = new Graphics(),
    ch8Overlay = new Graphics(),
    ch9Overlay = new Graphics(),
    ch10Overlay = new Graphics(),
    ch11Overlay = new Graphics(),
    ch12Overlay = new Graphics(),
    ch13Overlay = new Graphics(),
    ch14Overlay = new Graphics(),
    chartBadges = new Graphics(),
    ship = new Graphics();

  sea(water);
  for (const [from, to, arch] of seaLanes) dashedLane(map, docks[from], docks[to], arch, 0.85);
  island(map, prefaceIsland[0], prefaceIsland[1], 0);
  islands.forEach(([x, y], i) => island(map, x, y, i + 1));
  replicationPort(town6);
  ledgerPort(town1);
  signalPort(town2);
  schemaPort(town3);
  indexPort(town4);
  codecPort(town5);
  shardPort(town7);
  isolationPort(town8);
  faultPort(town9);
  quorumPort(town10);
  batchPort(town11);
  streamPort(town12);
  dataflowPort(town13);
  ethicsPort(town14);
  boat(ship);

  chart.addChild(map, chartBadges);
  harbor6.addChild(town6, ch6Overlay);
  harbor1.addChild(town1, ch1Overlay);
  harbor2.addChild(town2, ch2Overlay);
  harbor3.addChild(town3, ch3Overlay);
  harbor4.addChild(town4, ch4Overlay);
  harbor5.addChild(town5, ch5Overlay);
  harbor7.addChild(town7, ch7Overlay);
  harbor8.addChild(town8, ch8Overlay);
  harbor9.addChild(town9, ch9Overlay);
  harbor10.addChild(town10, ch10Overlay);
  harbor11.addChild(town11, ch11Overlay);
  harbor12.addChild(town12, ch12Overlay);
  harbor13.addChild(town13, ch13Overlay);
  harbor14.addChild(town14, ch14Overlay);

  water.cacheAsTexture({ resolution: 1.5, antialias: true });
  map.cacheAsTexture({ resolution: 1.5, antialias: true });
  town6.cacheAsTexture({ resolution: 1.5, antialias: true });
  town1.cacheAsTexture({ resolution: 1.5, antialias: true });
  town2.cacheAsTexture({ resolution: 1.5, antialias: true });
  town3.cacheAsTexture({ resolution: 1.5, antialias: true });
  town4.cacheAsTexture({ resolution: 1.5, antialias: true });
  town5.cacheAsTexture({ resolution: 1.5, antialias: true });
  town7.cacheAsTexture({ resolution: 1.5, antialias: true });
  town8.cacheAsTexture({ resolution: 1.5, antialias: true });
  town9.cacheAsTexture({ resolution: 1.5, antialias: true });
  town10.cacheAsTexture({ resolution: 1.5, antialias: true });
  town11.cacheAsTexture({ resolution: 1.5, antialias: true });
  town12.cacheAsTexture({ resolution: 1.5, antialias: true });
  town13.cacheAsTexture({ resolution: 1.5, antialias: true });
  town14.cacheAsTexture({ resolution: 1.5, antialias: true });
  app.stage.addChild(
    water,
    chart,
    harbor6,
    harbor1,
    harbor2,
    harbor3,
    harbor4,
    harbor5,
    harbor7,
    harbor8,
    harbor9,
    harbor10,
    harbor11,
    harbor12,
    harbor13,
    harbor14,
    ship,
  );

  let shipX = docks[1][0],
    shipY = docks[1][1],
    targetX = docks[1][0],
    targetY = docks[1][1];
  let overlay1Key = "",
    overlay2Key = "",
    overlay3Key = "",
    overlay4Key = "",
    overlay5Key = "",
    overlay6Key = "",
    overlay7Key = "",
    overlay8Key = "",
    overlay9Key = "",
    overlay10Key = "",
    overlay11Key = "",
    overlay12Key = "",
    overlay13Key = "",
    overlay14Key = "",
    badgeKey = "";

  app.ticker.maxFPS = 30;
  app.ticker.add((tick) => {
    const k = Math.min(1, tick.deltaMS / 220);
    shipX += (targetX - shipX) * k;
    shipY += (targetY - shipY) * k;
    const bob = Math.sin(performance.now() / 620);
    const inHarbor =
      harbor6.visible ||
      harbor1.visible ||
      harbor2.visible ||
      harbor3.visible ||
      harbor4.visible ||
      harbor5.visible ||
      harbor7.visible ||
      harbor8.visible ||
      harbor9.visible ||
      harbor10.visible ||
      harbor11.visible ||
      harbor12.visible ||
      harbor13.visible ||
      harbor14.visible;
    ship.position.set(
      inHarbor
        ? harbor1.visible
          ? 555
          : harbor2.visible
            ? 580
            : harbor3.visible
              ? 570
              : harbor4.visible
                ? 575
                : harbor5.visible
                  ? 572
                  : harbor7.visible
                    ? 575
                    : harbor8.visible ||
                        harbor9.visible ||
                        harbor10.visible ||
                        harbor11.visible ||
                        harbor12.visible ||
                        harbor13.visible ||
                        harbor14.visible
                      ? 572
                      : 618
        : shipX,
      (inHarbor
        ? harbor1.visible
          ? 525
          : harbor2.visible
            ? 518
            : harbor3.visible
              ? 520
              : harbor4.visible
                ? 518
                : harbor5.visible
                  ? 520
                  : harbor7.visible
                    ? 518
                    : harbor8.visible ||
                        harbor9.visible ||
                        harbor10.visible ||
                        harbor11.visible ||
                        harbor12.visible ||
                        harbor13.visible ||
                        harbor14.visible
                      ? 520
                      : 510
        : shipY) +
        bob * 3,
    );
    ship.rotation = bob * 0.035;
  });

  return (world: World, view: string, activeIsland: PlayableIsland = 1) => {
    chart.visible = view === "map";
    harbor6.visible = view === "port" && activeIsland === 6;
    harbor1.visible = view === "port" && activeIsland === 1;
    harbor2.visible = view === "port" && activeIsland === 2;
    harbor3.visible = view === "port" && activeIsland === 3;
    harbor4.visible = view === "port" && activeIsland === 4;
    harbor5.visible = view === "port" && activeIsland === 5;
    harbor7.visible = view === "port" && activeIsland === 7;
    harbor8.visible = view === "port" && activeIsland === 8;
    harbor9.visible = view === "port" && activeIsland === 9;
    harbor10.visible = view === "port" && activeIsland === 10;
    harbor11.visible = view === "port" && activeIsland === 11;
    harbor12.visible = view === "port" && activeIsland === 12;
    harbor13.visible = view === "port" && activeIsland === 13;
    harbor14.visible = view === "port" && activeIsland === 14;

    if (world.sailingTo !== null) {
      const a = docks[world.location];
      const b = docks[world.sailingTo];
      const frac = world.voyage / crossing;
      targetX = a[0] + (b[0] - a[0]) * frac;
      targetY = a[1] + (b[1] - a[1]) * frac - 26 * Math.sin(frac * Math.PI);
    } else {
      [targetX, targetY] = docks[world.location];
    }

    if (
      !chart.visible &&
      !harbor6.visible &&
      !harbor1.visible &&
      !harbor2.visible &&
      !harbor3.visible &&
      !harbor4.visible &&
      !harbor5.visible &&
      !harbor7.visible &&
      !harbor8.visible &&
      !harbor9.visible &&
      !harbor10.visible &&
      !harbor11.visible &&
      !harbor12.visible &&
      !harbor13.visible &&
      !harbor14.visible
    )
      app.stop();
    else app.start();

    const next1Key = JSON.stringify([world.ch1Deployments, world.ch1SynthesisPassed]);
    if (overlay1Key !== next1Key) {
      overlay1Key = next1Key;
      ch1Overlay.clear();
      if (world.ch1Deployments.analytics) line(ch1Overlay, [295, 225, 480, 175], 0x0b6863, 4, 0.9);
      if (world.ch1Deployments.cloud) {
        ch1Overlay.circle(835, 88, 22).fill({ color: 0xffdf70, alpha: 0.45 });
        ch1Overlay.circle(835, 88, 12).fill({ color: 0xfff5c0, alpha: 0.85 });
      }
      if (world.ch1Deployments.distributed) line(ch1Overlay, [555, 195, 710, 295], 0x0b6863, 3.5, 0.85);
      if (world.ch1Deployments.compliance)
        ch1Overlay.circle(742, 232, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch1SynthesisPassed) line(ch1Overlay, [255, 240, 835, 200], 0xf2ab44, 2.5, 0.65);
    }

    const next2Key = JSON.stringify([world.ch2Deployments, world.ch2SynthesisPassed]);
    if (overlay2Key !== next2Key) {
      overlay2Key = next2Key;
      ch2Overlay.clear();
      if (world.ch2Deployments.timelines) line(ch2Overlay, [245, 225, 465, 195], 0x0b6863, 4, 0.9);
      if (world.ch2Deployments.performance) {
        ch2Overlay.circle(490, 95, 24).fill({ color: 0xffdf70, alpha: 0.48 });
        ch2Overlay.circle(490, 95, 12).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch2Deployments.reliability) line(ch2Overlay, [515, 205, 700, 205], 0x0b6863, 3.5, 0.85);
      if (world.ch2Deployments.scalability) line(ch2Overlay, [365, 345, 715, 345], 0x0b6863, 3.5, 0.85);
      if (world.ch2Deployments.maintainability)
        ch2Overlay.circle(745, 292, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch2SynthesisPassed) line(ch2Overlay, [210, 230, 745, 215], 0xf2ab44, 2.5, 0.7);
    }

    const next3Key = JSON.stringify([world.ch3Deployments, world.ch3SynthesisPassed]);
    if (overlay3Key !== next3Key) {
      overlay3Key = next3Key;
      ch3Overlay.clear();
      if (world.ch3Deployments.relational_doc) line(ch3Overlay, [250, 225, 455, 165], 0x0b6863, 4, 0.9);
      if (world.ch3Deployments.locality_schema) line(ch3Overlay, [520, 175, 700, 220], 0x0b6863, 3.5, 0.85);
      if (world.ch3Deployments.graphs) {
        ch3Overlay.circle(735, 170, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      }
      if (world.ch3Deployments.event_sourcing) {
        ch3Overlay.circle(330, 232, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch3Overlay.circle(330, 232, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch3Deployments.dataframes) line(ch3Overlay, [365, 345, 712, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch3SynthesisPassed) line(ch3Overlay, [215, 230, 745, 225], 0xf2ab44, 2.5, 0.7);
    }

    const next4Key = JSON.stringify([world.ch4Deployments, world.ch4SynthesisPassed]);
    if (overlay4Key !== next4Key) {
      overlay4Key = next4Key;
      ch4Overlay.clear();
      if (world.ch4Deployments.lsm_log) line(ch4Overlay, [248, 225, 458, 170], 0x0b6863, 4, 0.9);
      if (world.ch4Deployments.btree_compare) line(ch4Overlay, [522, 178, 704, 224], 0x0b6863, 3.5, 0.85);
      if (world.ch4Deployments.secondary_mem)
        ch4Overlay.circle(738, 172, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch4Deployments.column_olap) line(ch4Overlay, [365, 352, 715, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch4Deployments.search_vector) {
        ch4Overlay.circle(752, 236, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch4Overlay.circle(752, 236, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch4SynthesisPassed) line(ch4Overlay, [215, 235, 750, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next5Key = JSON.stringify([world.ch5Deployments, world.ch5SynthesisPassed]);
    if (overlay5Key !== next5Key) {
      overlay5Key = next5Key;
      ch5Overlay.clear();
      if (world.ch5Deployments.formats_json) line(ch5Overlay, [248, 226, 456, 172], 0x0b6863, 4, 0.9);
      if (world.ch5Deployments.protobuf_avro) line(ch5Overlay, [522, 178, 704, 224], 0x0b6863, 3.5, 0.85);
      if (world.ch5Deployments.dataflow_db)
        ch5Overlay.circle(738, 172, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch5Deployments.services_rpc) line(ch5Overlay, [365, 352, 715, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch5Deployments.workflows_events) {
        ch5Overlay.circle(750, 236, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch5Overlay.circle(750, 236, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch5SynthesisPassed) line(ch5Overlay, [215, 235, 750, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next6Key = JSON.stringify([world.deployment !== null, world.ch6Deployments, world.ch6SynthesisPassed]);
    if (overlay6Key !== next6Key) {
      overlay6Key = next6Key;
      ch6Overlay.clear();
      if (world.deployment) line(ch6Overlay, [494, 171, 220, 220], 0x0b6863, 4, 0.9);
      if (world.ch6Deployments.leader_ops) line(ch6Overlay, [494, 171, 679, 254], 0x0b6863, 3.5, 0.85);
      if (world.ch6Deployments.lag_guarantees) line(ch6Overlay, [220, 220, 401, 337], 0x0b6863, 3.5, 0.85);
      if (world.ch6Deployments.multi_leader)
        ch6Overlay.circle(679, 190, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch6Deployments.leaderless) {
        ch6Overlay.circle(856, 118, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch6Overlay.circle(856, 118, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch6SynthesisPassed) line(ch6Overlay, [220, 220, 856, 210], 0xf2ab44, 2.5, 0.7);
    }

    const next7Key = JSON.stringify([world.ch7Deployments, world.ch7SynthesisPassed]);
    if (overlay7Key !== next7Key) {
      overlay7Key = next7Key;
      ch7Overlay.clear();
      if (world.ch7Deployments.range_tenant) line(ch7Overlay, [265, 228, 480, 175], 0x0b6863, 4, 0.9);
      if (world.ch7Deployments.hash_rebalance) line(ch7Overlay, [548, 184, 712, 232], 0x0b6863, 3.5, 0.85);
      if (world.ch7Deployments.routing) {
        ch7Overlay.circle(745, 132, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch7Overlay.circle(745, 132, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch7Deployments.secondary_idx) line(ch7Overlay, [405, 345, 715, 260], 0x0b6863, 3.5, 0.85);
      if (world.ch7SynthesisPassed) line(ch7Overlay, [230, 235, 745, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next8Key = JSON.stringify([world.ch8Deployments, world.ch8SynthesisPassed]);
    if (overlay8Key !== next8Key) {
      overlay8Key = next8Key;
      ch8Overlay.clear();
      if (world.ch8Deployments.acid_read_snap) line(ch8Overlay, [248, 226, 456, 172], 0x0b6863, 4, 0.9);
      if (world.ch8Deployments.lost_update) line(ch8Overlay, [522, 178, 704, 224], 0x0b6863, 3.5, 0.85);
      if (world.ch8Deployments.write_skew)
        ch8Overlay.circle(738, 172, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch8Deployments.serializable) line(ch8Overlay, [365, 352, 715, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch8Deployments.distributed_tx) {
        ch8Overlay.circle(750, 236, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch8Overlay.circle(750, 236, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch8SynthesisPassed) line(ch8Overlay, [215, 235, 750, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next9Key = JSON.stringify([world.ch9Deployments, world.ch9SynthesisPassed]);
    if (overlay9Key !== next9Key) {
      overlay9Key = next9Key;
      ch9Overlay.clear();
      if (world.ch9Deployments.unreliable_networks) line(ch9Overlay, [248, 226, 456, 172], 0x0b6863, 4, 0.9);
      if (world.ch9Deployments.clocks_pauses) {
        ch9Overlay.circle(488, 92, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch9Overlay.circle(488, 92, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch9Deployments.quorum_fencing) line(ch9Overlay, [522, 178, 704, 224], 0x0b6863, 3.5, 0.85);
      if (world.ch9Deployments.byzantine_models) line(ch9Overlay, [365, 352, 715, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch9Deployments.formal_dst)
        ch9Overlay.circle(750, 298, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch9SynthesisPassed) line(ch9Overlay, [215, 235, 750, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next10Key = JSON.stringify([world.ch10Deployments, world.ch10SynthesisPassed]);
    if (overlay10Key !== next10Key) {
      overlay10Key = next10Key;
      ch10Overlay.clear();
      if (world.ch10Deployments.linearizability_cap) line(ch10Overlay, [248, 226, 456, 172], 0x0b6863, 4, 0.9);
      if (world.ch10Deployments.logical_clocks_ids) line(ch10Overlay, [522, 178, 704, 224], 0x0b6863, 3.5, 0.85);
      if (world.ch10Deployments.consensus_faces)
        ch10Overlay.circle(738, 172, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch10Deployments.consensus_practice) line(ch10Overlay, [365, 352, 715, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch10Deployments.coordination_services) {
        ch10Overlay.circle(750, 236, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch10Overlay.circle(750, 236, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch10SynthesisPassed) line(ch10Overlay, [215, 235, 750, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next11Key = JSON.stringify([world.ch11Deployments, world.ch11SynthesisPassed]);
    if (overlay11Key !== next11Key) {
      overlay11Key = next11Key;
      ch11Overlay.clear();
      if (world.ch11Deployments.unix_storage) line(ch11Overlay, [265, 228, 480, 175], 0x0b6863, 4, 0.9);
      if (world.ch11Deployments.orchestration_faults) line(ch11Overlay, [548, 184, 712, 232], 0x0b6863, 3.5, 0.85);
      if (world.ch11Deployments.dataflow_shuffle) {
        ch11Overlay.circle(745, 132, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch11Overlay.circle(745, 132, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch11Deployments.batch_serving) line(ch11Overlay, [405, 345, 715, 260], 0x0b6863, 3.5, 0.85);
      if (world.ch11SynthesisPassed) line(ch11Overlay, [230, 235, 745, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next12Key = JSON.stringify([world.ch12Deployments, world.ch12SynthesisPassed]);
    if (overlay12Key !== next12Key) {
      overlay12Key = next12Key;
      ch12Overlay.clear();
      if (world.ch12Deployments.messaging_logs) line(ch12Overlay, [248, 226, 456, 172], 0x0b6863, 4, 0.9);
      if (world.ch12Deployments.cdc_immutability) line(ch12Overlay, [522, 178, 704, 224], 0x0b6863, 3.5, 0.85);
      if (world.ch12Deployments.stream_uses_time)
        ch12Overlay.circle(738, 172, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch12Deployments.stream_joins) line(ch12Overlay, [365, 352, 715, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch12Deployments.stream_faults) {
        ch12Overlay.circle(750, 236, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch12Overlay.circle(750, 236, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch12SynthesisPassed) line(ch12Overlay, [215, 235, 750, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next13Key = JSON.stringify([world.ch13Deployments, world.ch13SynthesisPassed]);
    if (overlay13Key !== next13Key) {
      overlay13Key = next13Key;
      ch13Overlay.clear();
      if (world.ch13Deployments.integration_unify) line(ch13Overlay, [248, 226, 456, 172], 0x0b6863, 4, 0.9);
      if (world.ch13Deployments.unbundling_dataflow) line(ch13Overlay, [522, 178, 704, 224], 0x0b6863, 3.5, 0.85);
      if (world.ch13Deployments.observing_state)
        ch13Overlay.circle(738, 172, 13).fill(0x0b6863).stroke({ color: paper, width: 2.5 });
      if (world.ch13Deployments.e2e_constraints) line(ch13Overlay, [365, 352, 715, 352], 0x0b6863, 3.5, 0.85);
      if (world.ch13Deployments.trust_verify) {
        ch13Overlay.circle(750, 236, 22).fill({ color: 0xffdf70, alpha: 0.48 });
        ch13Overlay.circle(750, 236, 11).fill({ color: 0xfff5c0, alpha: 0.9 });
      }
      if (world.ch13SynthesisPassed) line(ch13Overlay, [215, 235, 750, 235], 0xf2ab44, 2.5, 0.7);
    }

    const next14Key = JSON.stringify([world.ch14Deployments, world.ch14SynthesisPassed]);
    if (overlay14Key !== next14Key) {
      overlay14Key = next14Key;
      ch14Overlay.clear();
      if (world.ch14Deployments.predictive_ethics) {
        ch14Overlay.circle(260, 125, 26).fill({ color: 0xffdf70, alpha: 0.52 });
        ch14Overlay.circle(260, 125, 13).fill({ color: 0xfff5c0, alpha: 0.95 });
      }
      if (world.ch14Deployments.privacy_surveillance) line(ch14Overlay, [295, 245, 488, 192], 0x0b6863, 4, 0.9);
      if (world.ch14Deployments.toxic_assets_stewardship) line(ch14Overlay, [555, 200, 712, 278], 0x0b6863, 4, 0.9);
      if (world.ch14SynthesisPassed) line(ch14Overlay, [260, 190, 742, 260], 0xf2ab44, 3, 0.85);
    }

    const cleared = finishedChapters(world);
    const prefDone = prefaceCheckpoints.every((id) => world.ch1Checkpoints.includes(id));
    const scouted = world.decisionsSolved.filter((n) => isIslandScouted(world, n)).sort((a, b) => a - b);
    const nextBadgeKey = (prefDone ? "0," : "") + cleared.join(",") + "|" + scouted.join(",");
    if (badgeKey !== nextBadgeKey) {
      badgeKey = nextBadgeKey;
      chartBadges.clear();
      const clearedSet = new Set(cleared);
      if (prefDone) {
        goldenTradeRoute(chartBadges, [prefaceIsland[0] - 24, prefaceIsland[1] + 12], docks[1], 14, clearedSet.has(1));
      }
      for (const [from, to, arch] of seaLanes) {
        if (clearedSet.has(from) || clearedSet.has(to)) {
          goldenTradeRoute(chartBadges, docks[from], docks[to], arch, clearedSet.has(from) && clearedSet.has(to));
        }
      }
      const drawStar = (ix: number, iy: number, dx = 44, dy = -42) => {
        const bx = ix + dx,
          by = iy + dy;
        chartBadges.circle(bx, by, 19).fill({ color: 0xffdf70, alpha: 0.28 });
        chartBadges.circle(bx, by, 14).fill(0x0b6863).stroke({ color: 0xffd76a, width: 2.5 });
        const star: number[] = [];
        for (let k = 0; k < 10; k++) {
          const a = (k * Math.PI) / 5 - Math.PI / 2;
          const r = k % 2 === 0 ? 8.5 : 3.8;
          star.push(bx + Math.cos(a) * r, by + Math.sin(a) * r);
        }
        chartBadges.poly(star).fill(0xffdf70);
      };
      if (prefDone) drawStar(prefaceIsland[0], prefaceIsland[1], 36, -34);
      for (const n of cleared) {
        const [ix, iy] = islands[n - 1];
        drawStar(ix, iy);
      }
      for (const n of scouted) {
        const [ix, iy] = islands[n - 1];
        const bx = ix + 34,
          by = iy - 32;
        chartBadges.circle(bx, by, 10).fill(0x1e6b6b).stroke({ color: paper, width: 2 });
        line(chartBadges, [bx - 4.5, by + 0.5, bx - 1.2, by + 3.8, bx + 4.8, by - 3.6], paper, 2.2);
      }
    }
  };
}
