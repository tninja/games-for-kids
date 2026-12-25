export const points = [
  [21, 74],
  [50, 84],
  [80, 73],
  [78, 47],
  [50, 38],
];

// Draw the animated apprentice wizard and floating magic sparkles on Canvas 2D.
// Pure Canvas 2D keeps the bundle small, crisp, and reliable across all browsers.
export function enchant(canvas: HTMLCanvasElement): Promise<void> {
  canvas.width = 960;
  canvas.height = 710;
  const ctx = canvas.getContext("2d");
  if (!ctx) return Promise.resolve();
  const c: CanvasRenderingContext2D = ctx;

  let mageX = 270;
  let mageY = 510;
  let last = performance.now();
  let time = 0;

  function drawStar(x: number, y: number, r: number, alpha: number) {
    c.save();
    c.translate(x, y);
    c.fillStyle = `rgba(255, 232, 138, ${alpha.toFixed(3)})`;
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r : r * 0.42;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawWizard(x: number, y: number, bob: number) {
    c.save();
    c.translate(x, y + bob);

    // Soft floating shadow
    c.fillStyle = "rgba(38, 86, 114, 0.25)";
    c.beginPath();
    c.ellipse(0, 6 - bob * 0.4, 18, 6, 0, 0, Math.PI * 2);
    c.fill();

    // Cheerful berry-coral wizard cloak with gold trim
    c.fillStyle = "#e05a5a";
    c.strokeStyle = "#ffd97d";
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(-15, 0);
    c.lineTo(0, -32);
    c.lineTo(15, 0);
    c.closePath();
    c.fill();
    c.stroke();

    // Face
    c.fillStyle = "#ffe0bd";
    c.beginPath();
    c.arc(0, -25, 9, 0, Math.PI * 2);
    c.fill();

    // Friendly smiling eyes
    c.fillStyle = "#2b3a55";
    c.beginPath();
    c.arc(-3, -25, 1.3, 0, Math.PI * 2);
    c.arc(3, -25, 1.3, 0, Math.PI * 2);
    c.fill();

    // Starry teal wizard hat
    c.fillStyle = "#2a6f97";
    c.strokeStyle = "#ffd97d";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-16, -29);
    c.lineTo(2, -50);
    c.lineTo(9, -48);
    c.lineTo(7, -42);
    c.lineTo(16, -29);
    c.closePath();
    c.fill();
    c.stroke();

    // Wand + glowing star tip
    c.strokeStyle = "#9c6644";
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(10, -8);
    c.lineTo(22, -31);
    c.stroke();

    drawStar(22, -31, 8 + Math.sin(time * 4) * 1.4, 0.96);
    c.restore();
  }

  function frame(now: number) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (canvas.hidden || !canvas.offsetWidth) return;
    time += dt;

    const idx = Math.max(0, Math.min(points.length - 1, Number(canvas.dataset.year || 1) - 1));
    const [tx, ty] = points[idx];
    mageX += (tx * 9.6 + 50 - mageX) * 0.09;
    mageY += (ty * 7.1 - 24 - mageY) * 0.09;

    c.clearRect(0, 0, 960, 710);

    // Floating warm golden fireflies and storybook sun-motes
    for (let i = 0; i < 42; i++) {
      const px = (i * 173 + 12 * Math.sin(i + time * 1.2)) % 960;
      const py = 700 - ((time * 14 + i * 83) % 700);
      const radius = 1.6 + (i % 3) * 0.9;
      const alpha = 0.35 + 0.35 * Math.sin(i * 1.7 + time * 2.2);
      if (i % 5 === 0) {
        drawStar(px, py, radius * 2.2, alpha);
      } else {
        c.fillStyle = `rgba(255, 245, 196, ${alpha.toFixed(3)})`;
        c.beginPath();
        c.arc(px, py, radius, 0, Math.PI * 2);
        c.fill();
      }
    }

    drawWizard(mageX, mageY, 3 * Math.sin(time * 2.4));
  }

  requestAnimationFrame(frame);
  return Promise.resolve();
}

let audioCtx: AudioContext | undefined;
let score: GainNode;
let beat = 0;

function tone(
  c: AudioContext,
  bus: AudioNode,
  n: number,
  length: number,
  wave: OscillatorType,
  gain: number,
  attack = 0.04,
) {
  const start = c.currentTime,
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

// Gentle, warm F-Lydian / Major storybook harp-and-celesta melody (~75 BPM).
export function audio(music: boolean, effect: number) {
  if (!window.AudioContext) return;
  if (!audioCtx) {
    const c = (audioCtx = new AudioContext());
    score = c.createGain();
    score.connect(c.destination);
    const play = () => {
      if (document.hidden || c.state === "suspended" || !score.gain.value) return;
      const roots = [53, 55, 57, 53]; // F3, G3, A3, F3 — warm sunlit progression
      const root = roots[Math.floor(beat / 8) % 4];
      const melody = [
        77, 81, 0, 84, 79, 0, 77, 74,
        72, 77, 0, 79, 81, 0, 77, 0,
        81, 84, 0, 86, 84, 81, 79, 0,
        77, 79, 77, 0, 72, 0, 0, 0,
      ][beat % 32];
      if (beat % 4 === 0) {
        tone(c, score, root - 12, 3.6, "triangle", 0.045, 0.55);
        for (const n of [root, root + 7, root + 12]) tone(c, score, n, 3.4, "sine", 0.018, 0.9);
      }
      if (melody) {
        tone(c, score, melody, 1.8, "sine", 0.032, 0.03);
        tone(c, score, melody + 12, 0.55, "triangle", 0.008, 0.02);
      }
      beat++;
    };
    setInterval(play, 780);
  }
  const c = audioCtx;
  void c.resume().catch(() => {});
  score.gain.value = music ? 1 : 0;
  if (effect) {
    tone(c, c.destination, effect, 0.25, "sine", 0.055, 0.02);
    tone(c, c.destination, effect + 4, 0.35, "triangle", 0.032, 0.06);
    tone(c, c.destination, effect + 7, 0.55, "sine", 0.028, 0.11);
  }
}
