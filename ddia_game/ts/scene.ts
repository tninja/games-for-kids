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

function island(g: Graphics, x: number, y: number, n: number) {
  const s =
    n === 0 ? 0.96 : n === 6 ? 1.33 : n === 1 || n === 14 ? 1.24 : n >= 2 && n <= 13 ? 1.16 : 0.72 + (n % 4) * 0.06;
  const rim = (scale: number, dy: number) => {
    const points: number[] = [];
    for (let i = 0; i < 30; i++) {
      const a = (i * Math.PI) / 15,
        r = (65 + Math.sin(n + i * 4) * 7 + Math.cos(i * 1.3) * 5) * scale * s;
      points.push(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.44 + dy);
    }
    return points;
  };
  g.poly(rim(1.33, 6))
    .fill({ color: 0xc5efda, alpha: 0.6 })
    .stroke({ color: 0xffface, width: 2, alpha: 0.75 });
  shape(g, rim(1.08, 6), 0xb6864e);
  shape(g, rim(1.08, 1), 0xf4d692);
  shape(g, rim(0.9, -5), n > 10 ? 0x91ac61 : 0xa9c960, 1);
  const peak = x - 15 * s,
    top = y - (53 + (n % 4) * 9) * s;
  shape(g, [x - 51 * s, y - 7, peak, top, x + 24 * s, y - 6], 0x7c9984);
  shape(g, [peak, top, peak + 6 * s, y - 21, x + 24 * s, y - 6], 0x536e65, 0);
  shape(
    g,
    [
      peak - 11 * s,
      top + 17 * s,
      peak,
      top,
      peak + 12 * s,
      top + 20 * s,
      peak + 1,
      top + 14 * s,
      peak - 3 * s,
      top + 19 * s,
    ],
    paper,
    1,
  );
  for (const i of [-41, -28, 32, 43, -11])
    tree(g, x + i * s, y + (i % 3) * 6 * s, (0.78 + (i % 3) * 0.15) * s);
  if (n === 0) tower(g, x + 12 * s, y + 4, 0.68 * s, teal);
  else if (n === 6) tower(g, x + 12 * s, y + 6, 0.8 * s);
  else if (n === 1) tower(g, x + 16 * s, y + 4, 0.72 * s, teal);
  else if (n === 2) tower(g, x + 15 * s, y + 5, 0.74 * s, amber);
  else if (n === 3) tower(g, x + 15 * s, y + 5, 0.74 * s, plum);
  else if (n === 4) tower(g, x + 15 * s, y + 5, 0.74 * s, moss);
  else if (n === 5) tower(g, x + 15 * s, y + 5, 0.74 * s, clay);
  else if (n === 7) tower(g, x + 15 * s, y + 5, 0.74 * s, cobalt);
  else if (n === 8) tower(g, x + 15 * s, y + 5, 0.74 * s, crimson);
  else if (n === 9) tower(g, x + 15 * s, y + 5, 0.74 * s, slate);
  else if (n === 10) tower(g, x + 15 * s, y + 5, 0.78 * s, gold);
  else if (n === 11) tower(g, x + 15 * s, y + 5, 0.74 * s, copper);
  else if (n === 12) tower(g, x + 15 * s, y + 5, 0.74 * s, indigo);
  else if (n === 13) tower(g, x + 15 * s, y + 5, 0.74 * s, jade);
  else if (n === 14) tower(g, x + 15 * s, y + 4, 0.84 * s, violet);
  else if (n % 3 !== 2) house(g, x + 12 * s, y + 9, 0.61 * s);
  if (n >= 0 && n <= 14) {
    house(g, x - 17 * s, y + 9, 0.48 * s);
    for (let i = 0; i < 6; i++)
      shape(
        g,
        [
          x + 24 + i * 4,
          y + 12 + i * 4,
          x + 36 + i * 4,
          y + 9 + i * 4,
          x + 40 + i * 4,
          y + 13 + i * 4,
          x + 28 + i * 4,
          y + 16 + i * 4,
        ],
        0xb57441,
        1,
      );
  }
}

function dashedLane(g: Graphics, a: [number, number], b: [number, number], arch: number, alpha = 0.75) {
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
    line(g, [x0, y0, x1, y1], ink, 2.8, alpha);
  }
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

function replicationPort(g: Graphics) {
  shape(g, [-130, 100, 460, -195, 1100, 125, 1100, 232, 340, 612, -130, 377], 0x956c4b);
  shape(g, [-130, 70, 460, -225, 1100, 95, 1100, 195, 340, 575, -130, 340], 0xffdb91);
  shape(g, [-130, 30, 460, -265, 1100, 55, 1100, 155, 340, 535, -130, 300], 0xacc978);
  for (const x of [100, 360, 615]) line(g, [x - 330, 0, x + 285, 307.5], 0xf2dc99, 32);
  line(g, [98, 373, 854, -5], 0xeed296, 39);
  for (let i = 0; i < 22; i++) tree(g, 45 + ((i * 137) % 890), 55 + ((i * 97) % 139), 1.55 + (i % 4) * 0.19);
  for (let i = 0; i < 16; i++) {
    const x = 520 + i * 13,
      y = 403 + i * 6.5;
    shape(g, [x, y, x + 70, y - 35, x + 83, y - 28, x + 13, y + 7], 0xc38a51);
  }
  for (const [x, y, s] of [
    [220, 220, 1.8],
    [494, 171, 2.1],
    [679, 254, 2],
    [401, 337, 2.4],
    [202, 396, 1.5],
  ])
    house(g, x, y, s);
  tower(g, 856, 260, 2.15);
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

function ledgerPort(g: Graphics) {
  shape(g, [-100, 150, 520, -160, 1120, 130, 1120, 250, 420, 580, -100, 340], 0x8d674a);
  shape(g, [-100, 120, 520, -190, 1120, 100, 1120, 215, 420, 545, -100, 305], 0xf7d794);
  shape(g, [-100, 82, 520, -225, 1120, 62, 1120, 178, 420, 505, -100, 265], 0xb8cf7c);
  line(g, [140, 330, 830, 40], 0xf0d897, 34);
  line(g, [260, 80, 740, 325], 0xf0d897, 28);
  for (let i = 0; i < 18; i++) tree(g, 60 + ((i * 151) % 860), 65 + ((i * 83) % 130), 1.45 + (i % 3) * 0.22);
  for (let i = 0; i < 15; i++) {
    const x = 440 + i * 13,
      y = 432 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb9824c);
  }
  house(g, 255, 255, 2.25, rust);
  house(g, 520, 185, 2.0, teal);
  house(g, 742, 315, 1.9, 0x3b6f6a);
  house(g, 415, 365, 1.7, 0xa85532);
  tower(g, 835, 218, 2.1, teal);
}

// Signal Shoal isometric harbor (Chapter 2) with northern broadcast beacon and shipyard.
function signalPort(g: Graphics) {
  shape(g, [-120, 130, 480, -180, 1120, 145, 1120, 255, 380, 595, -120, 355], 0x896449);
  shape(g, [-120, 98, 480, -212, 1120, 112, 1120, 218, 380, 560, -120, 320], 0xf5d68f);
  shape(g, [-120, 62, 480, -245, 1120, 76, 1120, 182, 380, 520, -120, 282], 0xa6c57a);
  line(g, [120, 310, 860, 60], 0xf0d897, 30);
  line(g, [290, 65, 760, 345], 0xf0d897, 28);
  for (let i = 0; i < 16; i++) tree(g, 55 + ((i * 163) % 880), 60 + ((i * 79) % 120), 1.4 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 470 + i * 13,
      y = 420 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb57c45);
  }
  house(g, 210, 245, 2.05, amber);
  tower(g, 490, 225, 2.0, amber);
  house(g, 735, 225, 2.0, rust);
  house(g, 330, 380, 1.9, teal);
  house(g, 745, 375, 1.85, 0x3b6f6a);
}

// Schema Atoll isometric harbor (Chapter 3) with manifest vault, scroll hall, graph chart room, chronicle tower, and matrix lab.
function schemaPort(g: Graphics) {
  shape(g, [-110, 140, 500, -175, 1110, 138, 1110, 248, 395, 592, -110, 350], 0x866147);
  shape(g, [-110, 108, 500, -206, 1110, 104, 1110, 214, 395, 556, -110, 314], 0xf7d893);
  shape(g, [-110, 72, 500, -238, 1110, 68, 1110, 178, 395, 516, -110, 276], 0xb1cb78);
  line(g, [130, 300, 845, 52], 0xf0d897, 30);
  line(g, [275, 70, 755, 340], 0xf0d897, 26);
  for (let i = 0; i < 16; i++) tree(g, 60 + ((i * 149) % 870), 58 + ((i * 89) % 126), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 460 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 215, 245, 2.05, teal);
  house(g, 485, 175, 1.95, amber);
  house(g, 735, 235, 2.0, plum);
  tower(g, 330, 365, 1.95, plum);
  house(g, 748, 375, 1.85, rust);
}

// Index Isle isometric harbor (Chapter 4) with append wharf, B-tree vault, fast counter, column silo, and search tower.
function indexPort(g: Graphics) {
  shape(g, [-115, 136, 495, -178, 1115, 140, 1115, 250, 390, 594, -115, 348], 0x876247);
  shape(g, [-115, 104, 495, -208, 1115, 106, 1115, 216, 390, 558, -115, 312], 0xf6d892);
  shape(g, [-115, 68, 495, -240, 1115, 70, 1115, 180, 390, 518, -115, 274], 0xa9c776);
  line(g, [125, 305, 850, 56], 0xf0d897, 30);
  line(g, [280, 72, 755, 342], 0xf0d897, 26);
  for (let i = 0; i < 16; i++) tree(g, 58 + ((i * 157) % 875), 58 + ((i * 83) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 465 + i * 13,
      y = 422 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 212, 244, 2.05, moss);
  house(g, 490, 178, 2.0, rust);
  house(g, 738, 236, 1.95, teal);
  house(g, 330, 375, 1.95, amber);
  tower(g, 752, 368, 1.95, moss);
}

// Codec Reef isometric harbor (Chapter 5) with wire desk, tag vault, archive pier, mesh gate, and flow tower.
function codecPort(g: Graphics) {
  shape(g, [-110, 142, 505, -172, 1115, 142, 1115, 252, 395, 594, -110, 352], 0x896449);
  shape(g, [-110, 110, 505, -204, 1115, 108, 1115, 218, 395, 558, -110, 316], 0xf7da96);
  shape(g, [-110, 74, 505, -236, 1115, 72, 1115, 182, 395, 518, -110, 278], 0xb2cd7b);
  line(g, [128, 304, 845, 58], 0xf0d897, 30);
  line(g, [275, 76, 758, 344], 0xf0d897, 26);
  for (let i = 0; i < 16; i++) tree(g, 62 + ((i * 151) % 865), 60 + ((i * 89) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 214, 246, 2.0, clay);
  house(g, 488, 178, 1.95, teal);
  house(g, 738, 236, 1.95, amber);
  house(g, 332, 376, 1.95, plum);
  tower(g, 750, 368, 1.95, clay);
}

// Shard Archipelago isometric harbor (Chapter 7) with 4 cluster stations.
function shardPort(g: Graphics) {
  shape(g, [-115, 138, 495, -176, 1115, 140, 1115, 250, 390, 594, -115, 348], 0x836149);
  shape(g, [-115, 106, 495, -206, 1115, 106, 1115, 216, 390, 558, -115, 312], 0xf6d894);
  shape(g, [-115, 70, 495, -238, 1115, 70, 1115, 180, 390, 518, -115, 274], 0xa5c87e);
  line(g, [130, 304, 845, 58], 0xf0d897, 30);
  line(g, [280, 74, 755, 342], 0xf0d897, 26);
  for (let i = 0; i < 16; i++) tree(g, 58 + ((i * 157) % 870), 60 + ((i * 83) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 465 + i * 13,
      y = 422 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 230, 245, 2.05, cobalt);
  house(g, 515, 182, 2.0, teal);
  tower(g, 745, 258, 2.0, cobalt);
  house(g, 370, 372, 1.95, amber);
}

// Isolation Cove isometric harbor (Chapter 8) with 5 transaction stations.
function isolationPort(g: Graphics) {
  shape(g, [-112, 140, 498, -174, 1112, 140, 1112, 250, 392, 594, -112, 350], 0x865d4a);
  shape(g, [-112, 108, 498, -206, 1112, 106, 1112, 216, 392, 558, -112, 314], 0xf6d893);
  shape(g, [-112, 72, 498, -238, 1112, 70, 1112, 180, 392, 518, -112, 276], 0xaec97a);
  line(g, [128, 304, 848, 56], 0xf0d897, 30);
  line(g, [278, 74, 756, 342], 0xf0d897, 26);
  for (let i = 0; i < 16; i++) tree(g, 60 + ((i * 151) % 868), 58 + ((i * 89) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 214, 246, 2.0, crimson);
  house(g, 488, 178, 1.95, teal);
  house(g, 738, 236, 1.95, cobalt);
  house(g, 332, 376, 1.95, amber);
  tower(g, 750, 368, 1.95, crimson);
}

function faultPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0xc1985a, 0);
  shape(g, shore, 0xe8d094);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x99b96b, 1.5);
  for (let i = 0; i < 16; i++) tree(g, 60 + ((i * 157) % 868), 58 + ((i * 83) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 214, 246, 2.0, slate);
  tower(g, 488, 186, 1.9, amber);
  house(g, 738, 236, 1.95, crimson);
  house(g, 332, 376, 1.95, teal);
  house(g, 750, 374, 1.95, cobalt);
}

function quorumPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0xc1985a, 0);
  shape(g, shore, 0xf2d99a);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0xa9ca62, 1.5);
  for (let i = 0; i < 16; i++) tree(g, 60 + ((i * 163) % 868), 58 + ((i * 97) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 214, 246, 2.0, gold);
  house(g, 488, 178, 1.95, teal);
  house(g, 738, 236, 1.95, plum);
  house(g, 332, 376, 1.95, cobalt);
  tower(g, 750, 368, 2.0, gold);
}

function batchPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0xc1985a, 0);
  shape(g, shore, 0xf0d696);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x9ec464, 1.5);
  for (let i = 0; i < 14; i++) tree(g, 60 + ((i * 167) % 868), 58 + ((i * 89) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 232, 248, 2.0, copper);
  house(g, 512, 184, 1.95, cobalt);
  tower(g, 745, 242, 1.95, copper);
  house(g, 378, 376, 1.95, teal);
}

function streamPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0xc1985a, 0);
  shape(g, shore, 0xf2d99a);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0xa5c872, 1.5);
  for (let i = 0; i < 15; i++) tree(g, 60 + ((i * 157) % 868), 58 + ((i * 93) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 214, 246, 2.0, indigo);
  house(g, 488, 178, 1.95, teal);
  house(g, 738, 236, 1.95, amber);
  house(g, 332, 376, 1.95, cobalt);
  tower(g, 750, 368, 2.0, indigo);
}

function dataflowPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0xc1985a, 0);
  shape(g, shore, 0xf2db9e);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0x9cc876, 1.5);
  for (let i = 0; i < 15; i++) tree(g, 60 + ((i * 173) % 868), 58 + ((i * 87) % 124), 1.38 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  house(g, 214, 246, 2.0, jade);
  house(g, 488, 178, 1.95, indigo);
  house(g, 738, 236, 1.95, gold);
  house(g, 332, 376, 1.95, teal);
  tower(g, 750, 368, 2.0, jade);
}

function ethicsPort(g: Graphics) {
  const shore = [0, 355, 68, 395, 224, 424, 444, 434, 622, 412, 818, 386, 945, 344, 1000, 315, 1000, 0, 0, 0];
  shape(g, shore.map((v, i) => (i % 2 ? v + 22 : v)), 0xbfe7d8, 0);
  shape(g, shore.map((v, i) => (i % 2 ? v + 11 : v)), 0xc1985a, 0);
  shape(g, shore, 0xf6de9f);
  shape(g, [0, 0, 1000, 0, 1000, 294, 832, 346, 514, 374, 214, 388, 0, 326], 0xb1cf78, 1.5);
  for (let i = 0; i < 16; i++) tree(g, 60 + ((i * 149) % 868), 58 + ((i * 91) % 124), 1.4 + (i % 3) * 0.2);
  for (let i = 0; i < 15; i++) {
    const x = 462 + i * 13,
      y = 424 + i * 6.2;
    shape(g, [x, y, x + 68, y - 34, x + 81, y - 27, x + 13, y + 7], 0xb67e48);
  }
  tower(g, 260, 268, 2.15, violet);
  house(g, 520, 198, 2.0, jade);
  house(g, 742, 290, 2.0, gold);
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
  dashedLane(map, docks[1], docks[2], 22, 0.85);
  dashedLane(map, docks[2], docks[3], 24, 0.85);
  dashedLane(map, docks[3], docks[4], 16, 0.85);
  dashedLane(map, docks[4], docks[5], 20, 0.85);
  dashedLane(map, docks[5], docks[6], 28, 0.85);
  dashedLane(map, docks[6], docks[7], 22, 0.85);
  dashedLane(map, docks[7], docks[8], 20, 0.85);
  dashedLane(map, docks[8], docks[9], 18, 0.85);
  dashedLane(map, docks[9], docks[10], 18, 0.85);
  dashedLane(map, docks[10], docks[11], 18, 0.85);
  dashedLane(map, docks[11], docks[12], 18, 0.85);
  dashedLane(map, docks[12], docks[13], 16, 0.85);
  dashedLane(map, docks[13], docks[14], 24, 0.85);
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
      const drawStar = (ix: number, iy: number, dx = 44, dy = -42) => {
        const bx = ix + dx,
          by = iy + dy;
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
