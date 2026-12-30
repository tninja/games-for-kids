import { glow, lily, paintPond, palettes, swim } from './pond.js';
import { awakenSeeds, clamp, makeSeeds, nearestSleepingSeed, phase, randomFrom } from './engine.js';
const canvas = document.querySelector('#garden');
const ctx = canvas.getContext('2d', { alpha: false });
if (!ctx) {
    document.querySelector('#fallback').hidden = false;
}
else {
    start(ctx);
}
function start(g) {
    const hud = document.querySelector('.hud');
    const progress = document.querySelector('#progress');
    const countLabel = document.querySelector('#count');
    const goal = document.querySelector('#goal');
    const hint = document.querySelector('#hint');
    const phaseName = document.querySelector('#phaseName');
    const mission = document.querySelector('.mission');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const names = ['First light', 'Petal tide', 'Garden of stars', 'Full bloom'];
    const announcements = ['', 'Petals on the breeze', 'A shower of stars', 'The garden is alive!'];
    const TAU = Math.PI * 2;
    const rnd = randomFrom(12409);
    const range = (a, b) => a + (b - a) * rnd();
    let seeds = makeSeeds(), selected = 0, count = 0, width = 0, height = 0, fieldTop = 0, fieldHeight = 0;
    let horizon = 0, scale = 1, followUntil = 0, lure;
    let background, lastTime = 0, time = 0, toastUntil = 0;
    let dirty = true;
    let lastPlant, pointer, pointerId;
    let keyboardPoint;
    let blooms = [], flowers = [], sparks = [], rings = [];
    const sprites = palettes.map(p => [0, 1, 2].map(v => lily(p, v)));
    const bank = Array.from({ length: 64 }, (_, i) => {
        const x = rnd() ** 1.65 * .52;
        return { x: i % 2 ? x : 1 - x, y: range(.81, 1.04) - .22 * Math.exp(-x / .065),
            size: range(.25, .84), color: i % 4, turn: range(0, TAU), born: -10, sway: range(0, TAU), variant: i % 3 };
    }).sort((a, b) => a.y - b.y);
    const stars = Array.from({ length: 135 }, () => ({ x: rnd(), y: rnd(), r: range(.55, 1.7), phase: range(0, TAU) }));
    const butterflies = Array.from({ length: 8 }, () => ({ x: rnd(), y: range(.15, .85), p: range(0, TAU), s: range(4, 8) }));
    let fish = [];
    function stockPond() {
        fish = ['#ff7946', '#ffbd58', '#ff5a83'].map((color, i) => ({
            x: width * [.31, .69, .53][i], y: (height - horizon) * [.39, .54, .25][i],
            heading: [.5, -2.4, 2.9][i], beat: i * 2, color
        }));
    }
    function resize() {
        dirty = true;
        const box = canvas.getBoundingClientRect();
        width = Math.max(1, box.width);
        height = Math.max(1, box.height);
        const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2600000 / (width * height)));
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        g.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
        // Interactive seed placement stays clear of the overlay on every aspect ratio.
        fieldTop = Math.min(height * .24, 108);
        fieldHeight = Math.max(1, hud.getBoundingClientRect().top - box.top - fieldTop - 8);
        scale = clamp(Math.min(width, height) / 690, .48, 1.22);
        horizon = fieldTop + fieldHeight * .105;
        background = paintPond(width, height, horizon, canvas.width / width);
        stockPond();
    }
    const px = (p) => ({ x: p.x * width, y: fieldTop + p.y * fieldHeight });
    const normalized = (x, y) => ({ x: clamp(x / width, 0, 1), y: clamp((y - fieldTop) / fieldHeight, 0, 1) });
    function plant(p, color, size, bed) {
        bed.push({ ...p, color, size, turn: range(0, TAU), born: time, sway: range(0, TAU), variant: Math.floor(range(0, 3)) });
    }
    function burst(p, color, n) {
        if (reduceMotion.matches)
            return;
        for (let i = 0; i < n; i++) {
            const a = range(0, TAU), speed = range(16, 92);
            sparks.push({ ...p, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, age: 0, life: range(.65, 2.3), color, size: range(.8, 2.8) });
        }
        if (sparks.length > 380)
            sparks.splice(0, sparks.length - 380);
    }
    function updateHud() {
        count = seeds.filter(s => s.awake).length;
        countLabel.textContent = count + ' / ' + seeds.length;
        progress.setAttribute('aria-valuenow', String(count));
        progress.replaceChildren(...seeds.map((_, i) => { const el = document.createElement('span'); if (i < count)
            el.className = 'awake'; return el; }));
        phaseName.textContent = names[phase(count)];
        goal.textContent = count === seeds.length ? 'Your garden is in full bloom' : 'Awaken the sleeping seeds';
        if (!toastUntil)
            showHint();
    }
    function showHint() {
        toastUntil = 0;
        mission.classList.remove('celebrate');
        hint.textContent = count === seeds.length ? 'Tap a flower to recolor it, or keep painting.' : keyboardPoint ? 'Arrows to paint · Space to wake a seed.' : 'Tap the rings or drag to paint with light.';
    }
    function interact(a, b, force = false) {
        const radius = clamp(Math.min(width, fieldHeight) * .085, 24, 45);
        dirty = true;
        const previousPhase = phase(count);
        const awake = awakenSeeds(seeds, a, b, width, fieldHeight, radius);
        lure = b;
        followUntil = time + 2.5;
        for (const s of awake) {
            plant(s, selected, 1, blooms);
            rings.push({ ...s, born: time, color: selected });
            burst(s, selected, 36);
        }
        // A new tap can repaint a lily without replaying its milestone.
        if (force && !awake.length) {
            const lily = blooms.find(f => Math.hypot((b.x - f.x) * width, (b.y - f.y) * fieldHeight) < 38 * scale);
            if (lily) {
                lily.color = selected;
                burst(lily, selected, 14);
                rings.push({ ...lily, born: time });
            }
        }
        // Space the brush by distance, independent of pointer event frequency.
        const spacing = clamp(25 * scale, 15, 28);
        const distance = Math.hypot((b.x - a.x) * width, (b.y - a.y) * fieldHeight);
        const steps = Math.min(160, Math.max(1, Math.ceil(distance / (spacing * .5))));
        for (let i = 1; i <= steps; i++) {
            const p = { x: a.x + (b.x - a.x) * i / steps, y: a.y + (b.y - a.y) * i / steps };
            if (!force && lastPlant && Math.hypot((p.x - lastPlant.x) * width, (p.y - lastPlant.y) * fieldHeight) < spacing)
                continue;
            lastPlant = p;
            force = false;
            if (blooms.some(f => Math.hypot((p.x - f.x) * width, (p.y - f.y) * fieldHeight) < 38 * scale))
                continue;
            plant(p, selected, range(.28, .55), flowers);
            if (flowers.length > 180)
                flowers.shift();
            burst(p, selected, 5);
            rings.push({ ...p, born: time, color: selected });
        }
        if (reduceMotion.matches)
            rings = [];
        else if (rings.length > 40)
            rings.splice(0, rings.length - 40);
        if (awake.length) {
            updateHud();
            if (phase(count) !== previousPhase) {
                hint.textContent = announcements[phase(count)];
                mission.classList.add('celebrate');
                toastUntil = time + 3.6;
            }
        }
    }
    function drawFlower(f, ambient = false) {
        const p = ambient ? { x: f.x * width, y: f.y * height } : px(f);
        const growth = reduceMotion.matches ? 1 : clamp((time - f.born) / .88, 0, 1);
        const size = f.size * (59 + f.y * 19) * scale * (1 - (1 - growth) ** 3);
        if (size < .5)
            return;
        const sway = reduceMotion.matches ? 0 : Math.sin(time * .85 + f.sway);
        g.save();
        g.translate(p.x, p.y + sway * size * .029);
        g.globalAlpha = ambient ? .67 : 1;
        g.scale(1, .72 + growth * .14);
        g.rotate(f.turn + sway * .09 + (1 - growth) * .65);
        g.drawImage(sprites[f.color][f.variant], -size, -size, size * 2, size * 2);
        g.restore();
    }
    function drawWater(dt, clock) {
        g.save();
        g.translate(0, horizon);
        const depth = height - horizon;
        const moonX = width * .56;
        for (let i = 0; i < 48; i++) {
            const y = i * i * .00023 * depth;
            const x = moonX + Math.sin(clock * 1.2 + i * 4) * (9 + y * .25);
            g.fillStyle = '#fff6d7';
            g.globalAlpha = (1 + Math.sin(clock * 2 + i)) * .32 * (1 - i / 48);
            g.fillRect(x, y, scale * (11 + 9 * Math.cos(clock + i)), 1.3);
        }
        const target = lure && (pointer || time < followUntil) ? px(lure) : undefined;
        if (target)
            target.y -= horizon;
        g.globalAlpha = .78;
        for (const koi of fish)
            swim(g, koi, dt, width, depth, target, scale);
        g.restore();
    }
    // Moving strands share a curve with their drifting motes. More strands
    // emerge as the pond wakes, with one last sweep across the whole garden.
    function drawCurrents(clock) {
        const stage = phase(count);
        if (!stage)
            return;
        g.save();
        g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < stage; i++) {
            const color = ['#2fddd9', '#9367ff', '#fa539f'][i];
            const t = clock * .33 + i * 2;
            const curve = (u) => fieldTop + fieldHeight * (.49 + .2 * Math.sin(u * 5 + t) + .13 * Math.cos(u * 9 - t));
            const alpha = reduceMotion.matches ? 1 : clamp((time - blooms[4 * i + 3].born) / 1.6, 0, 1);
            g.strokeStyle = color;
            for (let j = 0; j < 10; j++) {
                g.beginPath();
                for (let k = 0; k <= 72; k++) {
                    const u = k / 72;
                    const offset = (j - 4) * scale * (5 + 5 * Math.cos(u * 7 - t));
                    g.lineTo(width * u, curve(u) + offset);
                }
                g.lineWidth = j === 4 ? scale * 32 : 1;
                g.globalAlpha = alpha * (j === 4 ? .045 : .18);
                g.stroke();
            }
            g.fillStyle = '#c4fff8';
            for (let j = 0; j < 54; j++) {
                const u = (j * .618 + clock * (.042 + .02 * Math.sin(j))) % 1;
                const y = curve(u) + Math.sin(j * 7 + t) * scale * 15;
                g.globalAlpha = alpha * (.46 + .34 * Math.cos(j + clock * 1.7));
                g.beginPath();
                g.arc(width * u, y, (1.5 + Math.sin(j)) * scale, 0, TAU);
                g.fill();
            }
        }
        g.restore();
    }
    function drawLights(clock) {
        const stage = phase(count);
        g.save();
        for (const [i, s] of stars.entries()) {
            const pulse = .5 + .5 * Math.sin(clock * 1.4 + s.phase);
            const x = s.x * width + Math.cos(clock * .46 + s.phase) * 13;
            const y = s.y * height + Math.sin(clock * .54 + s.phase) * 9;
            g.globalAlpha = .22 + pulse * .7;
            if (i % 5 === 0)
                glow(g, x, y, s.r * 7, '#95ffcfb0');
            g.fillStyle = i % 5 ? '#97e5ff' : '#fffcc0';
            g.beginPath();
            g.arc(x, y, s.r, 0, TAU);
            g.fill();
            if (stage >= 1 && i < 18 + stage * 8) {
                const py = (s.y * height + clock * (12 + s.r * 10)) % height;
                g.fillStyle = i % 2 ? '#ffb1e0' : '#ffe1ad';
                g.beginPath();
                g.ellipse(x + Math.sin(clock + s.phase) * 23, py, 5 * scale, (1.5 + Math.cos(clock * 2 + i)) * scale, clock * .8 + i, 0, TAU);
                g.fill();
            }
        }
        if (stage >= 2) {
            g.globalCompositeOperation = 'lighter';
            for (let i = 0; i < (stage === 3 ? 7 : 3); i++) {
                const t = (clock * .21 + i * .381) % 1;
                const x = width * ((.18 + i * .43) % 1 - .25 * t), y = horizon * t;
                g.globalAlpha = Math.sin(t * Math.PI) * .9;
                const trail = g.createLinearGradient(x, y, x + 60, y - 30);
                trail.addColorStop(0, '#ffebcc');
                trail.addColorStop(1, '#f9a5fa00');
                g.beginPath();
                g.moveTo(x, y);
                g.lineTo(x + 60, y - 30);
                g.strokeStyle = trail;
                g.lineWidth = 1.4;
                g.stroke();
                glow(g, x, y, 7, '#ffd394');
            }
        }
        g.restore();
    }
    function drawSeed(s, index) {
        const p = px(s), wave = reduceMotion.matches ? 0 : Math.sin(time * 2 + index);
        g.save();
        g.translate(p.x, p.y);
        const r = clamp(scale * 20, 13, 22) + wave * 1.4;
        glow(g, 0, 0, r * 2.8, '#40ffe775');
        g.fillStyle = '#092c41cd';
        g.strokeStyle = '#aefff0';
        g.lineWidth = 1.1;
        g.beginPath();
        g.arc(0, 0, r, 0, TAU);
        g.fill();
        g.stroke();
        g.strokeStyle = '#80fff785';
        g.beginPath();
        g.arc(0, 0, r * 1.39, 0, TAU);
        g.stroke();
        g.fillStyle = '#e2fff2';
        for (let i = -1; i <= 1; i++) {
            g.beginPath();
            g.ellipse(i * r * .32, i === 0 ? -r * .12 : r * .12, r * .16, r * .42, i * .88, 0, TAU);
            g.fill();
        }
        glow(g, 0, 2, r * .85, '#b3fff5aa');
        g.restore();
    }
    function render(timestamp) {
        const dt = lastTime ? Math.min((timestamp - lastTime) / 1000, .05) : 0;
        lastTime = timestamp;
        time += dt;
        requestAnimationFrame(render);
        if (toastUntil && time > toastUntil)
            showHint();
        if (reduceMotion.matches && !dirty)
            return;
        dirty = false;
        g.drawImage(background, 0, 0, width, height);
        const clock = reduceMotion.matches ? 0 : time;
        drawWater(reduceMotion.matches ? 0 : dt, clock);
        drawCurrents(clock);
        for (const f of bank)
            drawFlower(f, true);
        drawLights(clock);
        for (const f of flowers)
            drawFlower(f);
        for (const f of blooms) {
            const p = px(f);
            const size = scale * (reduceMotion.matches ? 1 : clamp((time - f.born) * 2, 0, 1));
            if (size > 0) {
                g.strokeStyle = palettes[f.color][1] + '72';
                for (let i = 0; i < 3; i++) {
                    const radius = (53 + i * 7 + Math.sin(clock * 1.7 + i + f.sway) * 3) * size;
                    g.beginPath();
                    g.ellipse(p.x, p.y + 13 * size, radius, radius * .52, 0, i * 2, i * 2 + 4);
                    g.stroke();
                }
            }
            drawFlower(f);
        }
        if (!reduceMotion.matches) {
            for (const b of butterflies.slice(0, 2 + phase(count) * 2)) {
                const x = b.x * width + Math.sin(time * .52 + b.p) * width * .065, y = fieldTop + b.y * fieldHeight + Math.cos(time * .73 + b.p) * 25;
                const flap = .25 + .75 * Math.abs(Math.sin(time * 5 + b.p)), s = b.s * scale * 1.45;
                g.save();
                g.translate(x, y);
                g.rotate(Math.sin(time + b.p) * .6);
                glow(g, 0, 0, s * 3, '#79f7ed83');
                g.fillStyle = '#d5f5e4df';
                for (const side of [-1, 1]) {
                    g.beginPath();
                    g.ellipse(side * s * flap, 0, s * flap, s * .56, side * -.5, 0, TAU);
                    g.fill();
                    g.beginPath();
                    g.ellipse(side * s * flap * .73, s * .74, s * flap * .69, s * .39, side * .3, 0, TAU);
                    g.fill();
                }
                g.restore();
            }
        }
        sparks = reduceMotion.matches ? [] : sparks.filter(s => s.age < s.life);
        for (const s of sparks) {
            s.age += dt;
            const p = px(s), alpha = Math.max(0, 1 - s.age / s.life);
            g.globalAlpha = alpha;
            g.fillStyle = palettes[s.color][0];
            g.beginPath();
            g.arc(p.x + s.vx * s.age, p.y + s.vy * s.age - 12 * s.age, s.size * alpha + .3, 0, TAU);
            g.fill();
        }
        g.globalAlpha = 1;
        rings = rings.filter(r => time - r.born < 1.4);
        if (!reduceMotion.matches)
            for (const r of rings) {
                const p = px(r), a = (time - r.born) / 1.4;
                const radius = (12 + 120 * (1 - (1 - a) ** 2)) * scale;
                g.strokeStyle = palettes[r.color][0];
                g.lineWidth = 1.1;
                for (const k of [1, .78]) {
                    g.globalAlpha = (1 - a) ** 2 * .74 * k;
                    g.beginPath();
                    g.ellipse(p.x, p.y, radius * k, radius * k * .62, 0, 0, TAU);
                    g.stroke();
                }
            }
        g.globalAlpha = 1;
        for (let i = 0; i < seeds.length; i++)
            if (!seeds[i].awake)
                drawSeed(seeds[i], i);
        if (keyboardPoint) {
            const p = px(keyboardPoint);
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(p.x, p.y, 10, 0, TAU);
            g.stroke();
        }
    }
    function fromEvent(e) { const b = canvas.getBoundingClientRect(); return normalized(e.clientX - b.left, e.clientY - b.top); }
    canvas.addEventListener('pointerdown', e => {
        if (pointerId !== undefined || (e.pointerType === 'mouse' && e.button !== 0))
            return;
        pointerId = e.pointerId;
        canvas.setPointerCapture(e.pointerId);
        keyboardPoint = undefined;
        pointer = fromEvent(e);
        lastPlant = undefined;
        interact(pointer, pointer, true);
    });
    canvas.addEventListener('pointermove', e => {
        if (pointerId !== e.pointerId || !pointer)
            return;
        const next = fromEvent(e);
        interact(pointer, next);
        pointer = next;
    });
    function end(e) { if (pointerId === e.pointerId) {
        pointerId = undefined;
        pointer = undefined;
        lastPlant = undefined;
    } }
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('lostpointercapture', end);
    canvas.addEventListener('keydown', e => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Enter'].includes(e.key))
            return;
        e.preventDefault();
        keyboardPoint ?? (keyboardPoint = { x: .5, y: .5 });
        if (e.key === ' ' || e.key === 'Enter') {
            const seed = nearestSleepingSeed(seeds, keyboardPoint, width, fieldHeight);
            if (seed)
                keyboardPoint = { x: seed.x, y: seed.y };
            interact(keyboardPoint, keyboardPoint, true);
        }
        else {
            const next = { x: clamp(keyboardPoint.x + (e.key === 'ArrowRight' ? .04 : e.key === 'ArrowLeft' ? -.04 : 0), 0, 1), y: clamp(keyboardPoint.y + (e.key === 'ArrowDown' ? .06 : e.key === 'ArrowUp' ? -.06 : 0), 0, 1) };
            interact(keyboardPoint, next);
            keyboardPoint = next;
        }
    });
    canvas.addEventListener('blur', () => { keyboardPoint = undefined; dirty = true; });
    reduceMotion.addEventListener('change', () => { dirty = true; sparks = []; rings = []; });
    document.querySelectorAll('.color').forEach(btn => btn.addEventListener('click', () => {
        selected = Number(btn.dataset.color);
        document.querySelectorAll('.color').forEach(el => el.setAttribute('aria-pressed', String(el === btn)));
    }));
    document.querySelector('#reset').addEventListener('click', () => {
        dirty = true;
        seeds = makeSeeds();
        blooms = [];
        flowers = [];
        lure = undefined;
        stockPond();
        sparks = [];
        rings = [];
        lastPlant = undefined;
        pointer = undefined;
        pointerId = undefined;
        keyboardPoint = undefined;
        toastUntil = 0;
        mission.classList.remove('celebrate');
        updateHud();
    });
    updateHud();
    resize();
    window.addEventListener('resize', resize);
    new ResizeObserver(resize).observe(hud);
    requestAnimationFrame(render);
}
