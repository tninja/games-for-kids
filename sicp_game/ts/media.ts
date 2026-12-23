import { Application, Graphics } from "pixi.js";

export const points = [
  [21, 74],
  [50, 84],
  [80, 73],
  [78, 47],
  [50, 38],
];
export async function enchant(canvas: HTMLCanvasElement) {
  const app = new Application();
  await app.init({
    canvas,
    width: 960,
    height: 710,
    backgroundAlpha: 0,
    antialias: true,
    preference: "webgl",
  });
  const dust = new Graphics();
  app.stage.addChild(dust);
  const mage = new Graphics()
    .ellipse(0, 0, 15, 5)
    .fill({ color: 0x10243b, alpha: 0.7 })
    .poly([-13, 0, 0, -29, 13, 0])
    .fill(0xc34c57)
    .stroke({ color: 0xffdb85, width: 2 })
    .circle(0, -23, 8)
    .fill(0xffdaad)
    .poly([-14, -26, 1, -45, 7, -44, 5, -40, 13, -26])
    .fill(0x422862)
    .stroke({ color: 0xffdc88, width: 2 })
    .moveTo(8, -7)
    .lineTo(17, -28)
    .stroke({ color: 0xf8d990, width: 2 })
    .star(17, -28, 4, 7)
    .fill(0xfff4ce);
  app.stage.addChild(mage);
  mage.position.set(270, 510);
  let time = 0;
  app.ticker.maxFPS = 30;
  app.ticker.add((t) => {
    if (canvas.hidden || !canvas.offsetWidth) return;
    time += t.deltaMS / 1000;
    const [x, y] = points[Number(canvas.dataset.year || 1) - 1];
    mage.x += (x * 9.6 + 53 - mage.x) * 0.09;
    mage.y += (y * 7.1 - 22 + 2 * Math.sin(time * 2) - mage.y) * 0.09;
    dust.clear();
    for (let i = 0; i < 70; i++) {
      dust
        .circle((i * 167 + 8 * Math.sin(i + time)) % 960, 700 - ((time * 12 + i * 79) % 700), 1 + (i % 3) / 2)
        .fill({ color: 0xffea99, alpha: 0.4 + 0.36 * Math.sin(i + time * 2) });
    }
  });
}
let ctx: AudioContext | undefined;
let score: GainNode;
let beat = 0;
function tone(bus: AudioNode, n: number, length: number, wave: OscillatorType, gain: number, attack = 0.04) {
  const c = ctx!,
    start = c.currentTime,
    oscillator = c.createOscillator(),
    envelope = c.createGain();
  oscillator.type = wave;
  oscillator.frequency.value = 440 * 2 ** ((n - 69) / 12);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(gain, start + attack);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(envelope).connect(bus);
  oscillator.start();
  oscillator.stop(start + length);
}
export function audio(music: boolean, effect: number) {
  if (!window.AudioContext) return;
  if (!ctx) {
    const c = (ctx = new AudioContext());
    score = c.createGain();
    score.connect(c.destination);
    const play = () => {
      if (document.hidden || c.state === "suspended" || !score.gain.value) return;
      const root = [50, 46, 53, 48][Math.floor(beat / 8) % 4];
      const melody = [
        74, 81, 77, 76, 74, 69, 72, 69, 70, 74, 77, 81, 82, 77, 74, 72, 69, 72, 77, 79, 81, 84, 81, 77, 76,
        72, 67, 72, 76, 79, 74, 69,
      ][beat % 32];
      // Bowed bass, a detuned vowel-like pad and upper bell partials.
      if (beat % 4 === 0) {
        tone(score, root - 12, 3.4, "triangle", 0.085, 0.65);
        for (const n of [root, root + 7, root + 12.08, root + 19]) tone(score, n, 3.8, "sine", 0.026, 1.1);
      }
      tone(score, melody, 1.9, "sine", 0.04);
      tone(score, melody + 19, 0.7, "sine", 0.009);
      beat++;
    };
    setInterval(play, 530);
  }
  void ctx.resume().catch(() => {});
  score.gain.value = music ? 1 : 0;
  if (effect) {
    tone(ctx.destination, effect, 0.3, "sine", 0.06);
    tone(ctx.destination, effect + 7, 0.6, "triangle", 0.03, 0.09);
  }
}
