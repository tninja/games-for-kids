import { Application, Container, Graphics } from "pixi.js";
import { crossing, type World } from "./engine";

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

const ink = 0x233f41,
  paper = 0xffedbb,
  rust = 0xbe4828;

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

function tower(g: Graphics, x: number, y: number, s: number) {
  const point = (arr: number[]) => arr.map((v, i) => (i % 2 ? y : x) + v * s);
  shape(g, point([-14, 0, -8, -54, 8, -54, 14, 0]), paper);
  for (const i of [10, 30]) shape(g, point([-12, i - 50, 12, i - 50, 12, i - 41, -12, i - 41]), rust, 0);
  shape(g, point([-12, -54, -12, -69, 12, -69, 12, -54]), 0xffc446);
  line(g, point([0, -69, 0, -54]), ink, 2 * s);
  shape(g, point([-17, -69, 0, -84, 17, -69]), rust);
  line(g, point([0, -84, 0, -102]));
  shape(g, point([0, -102, 22, -97, 0, -92]), rust, 1);
  line(g, point([-16, -53, 16, -53]), ink, 4 * s);
}

// Isometric storehouse with a gabled roof, shaded facade and plank doors.
function house(g: Graphics, x: number, y: number, s: number) {
  const p = (v: number[]) => v.map((a, i) => (i % 2 ? y : x) + a * s);
  shape(g, p([-34, -17, 0, 0, 0, -26, -17, -54, -34, -43]), paper);
  shape(g, p([0, 0, 40, -20, 40, -46, 0, -26]), 0xd2a765);
  shape(g, p([-18, -54, 22, -74, 44, -46, 0, -24]), rust);
  shape(g, p([-40, -41, 0, -61, 22, -74, -18, -54]), 0xf39550);
  for (let i = 0; i < 4; i++)
    line(g, p([-12 + i * 10, -56 - i * 5, 5 + i * 10, -30 - i * 5]), 0x7f382a, 1.4 * s);
  shape(g, p([-24, -12, -24, -32, -10, -25, -10, -5]), 0x654934, 1);
  for (const a of [8, 25])
    shape(g, p([a, -13 - a / 2, a, -21 - a / 2, a + 8, -25 - a / 2, a + 8, -17 - a / 2]), 0x326572, 1);
}

function island(g: Graphics, x: number, y: number, n: number) {
  const s = n === 6 ? 1.33 : n === 1 ? 1.06 : 0.72 + (n % 4) * 0.06;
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
  if (n === 6 || n === 10) tower(g, x + 12 * s, y + 6, 0.8 * s);
  else if (n % 3 !== 2) house(g, x + 12 * s, y + 9, 0.61 * s);
  if (n === 1 || n === 6) {
    house(g, x - 17 * s, y + 9, 0.44 * s);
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

function port(g: Graphics) {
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
    g.circle(x, y - 26, 7)
      .fill(paper)
      .stroke({ color: ink, width: 2 });
  }
}

export async function createScene(canvas: HTMLCanvasElement) {
  const app = new Application();
  await app.init({ canvas, width: 1000, height: 640, resolution: 1.5, antialias: true, autoDensity: false });
  const chart = new Container(),
    harbor = new Container();
  const water = new Graphics(),
    map = new Graphics(),
    town = new Graphics();
  const cargo = new Graphics(),
    ship = new Graphics();
  sea(water);
  for (let i = 0; i < 48; i++) {
    const x = 219 + i * 7.5;
    line(
      map,
      [x, 365 - 51 * Math.sin((i * Math.PI) / 48), x + 3.5, 365 - 51 * Math.sin(((i + 0.45) * Math.PI) / 48)],
      ink,
      3,
    );
  }
  islands.forEach(([x, y], i) => island(map, x, y, i + 1));
  port(town);
  boat(ship);
  chart.addChild(map);
  harbor.addChild(town, cargo);
  // Keep static cartography out of the per-frame vector tessellation path.
  water.cacheAsTexture({ resolution: 1.5, antialias: true });
  map.cacheAsTexture({ resolution: 1.5, antialias: true });
  town.cacheAsTexture({ resolution: 1.5, antialias: true });
  app.stage.addChild(water, chart, harbor, ship);
  let progress = 0,
    target = 0,
    count = -1;
  app.ticker.maxFPS = 30;
  app.ticker.add((tick) => {
    progress += (target - progress) * Math.min(1, tick.deltaMS / 220);
    const bob = Math.sin(performance.now() / 620);
    ship.position.set(
      harbor.visible ? 618 : 226 + progress * 345,
      (harbor.visible ? 510 : 378 - 51 * Math.sin(progress * Math.PI)) + bob * 3,
    );
    ship.rotation = bob * 0.035;
  });
  return (world: World, view: string) => {
    chart.visible = view === "map";
    harbor.visible = view === "port";
    target = world.voyage / crossing;
    if (!chart.visible && !harbor.visible) app.stop();
    else app.start();
    const stacks = Math.min(20, Math.ceil(world.backlog / 5));
    if (count === stacks) return;
    count = stacks;
    cargo.clear();
    for (let i = 0; i < stacks; i++) {
      const x = 335 + (i % 5) * 30,
        y = 484 - (i % 5) * 15 - Math.floor(i / 5) * 25;
      cargo.rect(x, y, 29, 25).fill(0xcc8143).stroke({ width: 2, color: ink });
      line(cargo, [x, y, x + 29, y + 25, x + 29, y, x, y + 25], ink, 1.6);
    }
  };
}
