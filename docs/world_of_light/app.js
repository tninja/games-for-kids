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
    const message = document.querySelector('#message');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const palettes = [['#ffe0f0', '#ff8cc9', '#9a3d92'], ['#e4ffff', '#74e3f7', '#3274b9'], ['#fff8d7', '#ffc879', '#b66b48'], ['#f3e2ff', '#b99bff', '#6b50c7'], ['#ddffee', '#91dcb5', '#367c79']];
    const names = ['First light', 'Petal tide', 'Garden of stars', 'The garden is alive'];
    const announcements = ['', 'A tide of color awakens', 'The stars come down to bloom', 'The garden is alive!'];
    const TAU = Math.PI * 2;
    const rnd = randomFrom(12409);
    const range = (a, b) => a + (b - a) * rnd();
    let seeds = makeSeeds(), selected = 0, count = 0, width = 0, height = 0, fieldTop = 0, fieldHeight = 0;
    let background, lastTime = 0, time = 0, toastUntil = 0;
    let lastPlant, pointer, pointerId;
    let keyboardPoint;
    let flowers = [], sparks = [], rings = [];
    const landscape = Array.from({ length: 230 }, () => ({
        x: range(-.06, 1.06), y: Math.pow(rnd(), .7) * .95 + .05, size: range(.65, 1.35),
        color: Math.floor(range(0, 5)), turn: range(0, TAU), born: -10, sway: range(0, TAU), variant: Math.floor(range(0, 3))
    })).sort((a, b) => a.y - b.y);
    const stars = Array.from({ length: 165 }, () => ({ x: rnd(), y: rnd(), r: range(.4, 2.1), phase: range(0, TAU) }));
    const butterflies = Array.from({ length: 11 }, () => ({ x: rnd(), y: range(.15, .85), p: range(0, TAU), s: range(3, 7) }));
    // Prepaint layered luminous petals once. The live scene reuses these sprites,
    // avoiding hundreds of gradient and shadow allocations on mobile.
    const sprites = palettes.map(palette => [0, 1, 2].map(variant => {
        const c = document.createElement('canvas');
        c.width = c.height = 192;
        const s = c.getContext('2d');
        s.translate(96, 96);
        const glow = s.createRadialGradient(0, 0, 7, 0, 0, 90);
        glow.addColorStop(0, palette[1] + '68');
        glow.addColorStop(.47, palette[2] + '2e');
        glow.addColorStop(1, palette[2] + '00');
        s.fillStyle = glow;
        s.fillRect(-96, -96, 192, 192);
        const petal = (angle, length, breadth, alpha) => {
            s.save();
            s.rotate(angle);
            s.globalAlpha = alpha;
            const grad = s.createLinearGradient(0, 0, 0, -length);
            grad.addColorStop(0, palette[2] + 'b8');
            grad.addColorStop(.48, palette[1] + 'e8');
            grad.addColorStop(.85, palette[0] + 'fc');
            grad.addColorStop(1, '#ffffff65');
            s.beginPath();
            s.moveTo(0, 4);
            s.bezierCurveTo(-breadth, -length * .30, -breadth * 1.15, -length * .86, 0, -length);
            s.bezierCurveTo(breadth * 1.15, -length * .86, breadth, -length * .30, 0, 4);
            s.fillStyle = grad;
            s.fill();
            s.strokeStyle = palette[0] + '70';
            s.lineWidth = .9;
            s.stroke();
            s.beginPath();
            s.moveTo(0, 0);
            s.quadraticCurveTo(-breadth * .13, -length * .48, 0, -length * .87);
            s.strokeStyle = palette[0] + '8a';
            s.lineWidth = .7;
            s.stroke();
            s.restore();
        };
        const n = [7, 12, 5][variant];
        for (let layer = 0; layer < 3; layer++) {
            for (let i = 0; i < n; i++)
                petal(i * TAU / n + layer * .24, 65 - layer * 14, ([23, 13, 30][variant]) * (1 - layer * .11), .77 + layer * .08);
        }
        const core = s.createRadialGradient(0, 0, 0, 0, 0, 18);
        core.addColorStop(0, '#fff9dc');
        core.addColorStop(.25, '#fffbd5');
        core.addColorStop(.55, palette[1]);
        core.addColorStop(1, palette[2] + '00');
        s.fillStyle = core;
        s.beginPath();
        s.arc(0, 0, 18, 0, TAU);
        s.fill();
        s.fillStyle = '#fff8d5';
        for (let i = 0; i < 14; i++) {
            const a = i * TAU / 14;
            s.beginPath();
            s.arc(Math.cos(a) * 9, Math.sin(a) * 9, 1.25, 0, TAU);
            s.fill();
        }
        return c;
    }));
    function resize() {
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
        background = document.createElement('canvas');
        background.width = Math.round(width);
        background.height = Math.round(height);
        const b = background.getContext('2d');
        const sky = b.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, '#080b21');
        sky.addColorStop(.37, '#17233c');
        sky.addColorStop(.72, '#10283a');
        sky.addColorStop(1, '#080f23');
        b.fillStyle = sky;
        b.fillRect(0, 0, width, height);
        const mist = (x, y, r, color) => {
            const gr = b.createRadialGradient(x, y, 0, x, y, r);
            gr.addColorStop(0, color);
            gr.addColorStop(1, color.slice(0, 7) + '00');
            b.fillStyle = gr;
            b.fillRect(0, 0, width, height);
        };
        mist(width * .23, height * .49, width * .64, '#683f9d4a');
        mist(width * .80, height * .52, width * .55, '#0f9f9c46');
        mist(width * .44, height * .10, width * .60, '#4059a953');
        const br = randomFrom(881);
        for (let i = 0; i < 95; i++) {
            const x = br() * width, y = br() * height * .96, r = 3 + br() * 20;
            const gr = b.createRadialGradient(x, y, 0, x, y, r);
            gr.addColorStop(0, i % 3 === 0 ? '#e7acd51c' : '#94c9ce17');
            gr.addColorStop(1, '#94c9ce00');
            b.fillStyle = gr;
            b.beginPath();
            b.arc(x, y, r, 0, TAU);
            b.fill();
        }
        // Soft ribbon-like auroras curve around the garden.
        for (let j = 0; j < 3; j++)
            for (let i = 0; i < 28; i++) {
                const y = height * (.22 + j * .15) + i * 2.5;
                b.beginPath();
                b.moveTo(-width * .1, y - height * .09);
                b.bezierCurveTo(width * .30, y + height * .22, width * .52, y - height * .34, width * 1.12, y + height * .02);
                b.strokeStyle = j === 0 ? '#8a83d309' : j === 1 ? '#67d9bf0b' : '#d799ee08';
                b.lineWidth = 2;
                b.stroke();
            }
    }
    const px = (p) => ({ x: p.x * width, y: fieldTop + p.y * fieldHeight });
    const normalized = (x, y) => ({ x: clamp(x / width, 0, 1), y: clamp((y - fieldTop) / fieldHeight, 0, 1) });
    function grow(p, color, size = 1) {
        flowers.push({ ...p, color, size, turn: range(0, TAU), born: time, sway: range(0, TAU), variant: Math.floor(range(0, 3)) });
        if (flowers.length > 200)
            flowers.shift();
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
        progress.replaceChildren(...seeds.map(s => { const el = document.createElement('span'); if (s.awake)
            el.className = 'awake'; return el; }));
        phaseName.textContent = names[phase(count)];
        goal.textContent = count === seeds.length ? 'Your garden is in full bloom' : 'Awaken the sleeping seeds';
        hint.textContent = count === seeds.length ? 'Keep painting with light, change colors, or renew your garden.' : 'Touch or drag over the glowing rings. Use arrows + Space on keyboard.';
    }
    function interact(a, b, force = false) {
        const radius = clamp(Math.min(width, fieldHeight) * .085, 24, 45);
        const previousPhase = phase(count);
        const awake = awakenSeeds(seeds, a, b, width, fieldHeight, radius);
        for (const s of awake) {
            grow(s, selected, 1.7);
            rings.push({ ...s, born: time, color: selected });
            for (let i = 0; i < 5; i++) {
                const angle = i * TAU / 5, dist = range(18, 45);
                grow({ x: clamp(s.x + Math.cos(angle) * dist / width, 0, 1), y: clamp(s.y + Math.sin(angle) * dist / fieldHeight, 0, 1) }, (selected + i % 3) % 4, range(.55, 1.05));
            }
            burst(s, selected, 34);
        }
        const start = px(a), end = px(b);
        const distance = Math.hypot(end.x - start.x, end.y - start.y);
        const steps = Math.min(24, Math.max(1, Math.ceil(distance / 18)));
        for (let i = 1; i <= steps; i++) {
            const p = { x: a.x + (b.x - a.x) * i / steps, y: a.y + (b.y - a.y) * i / steps };
            if (force || !lastPlant || Math.hypot((p.x - lastPlant.x) * width, (p.y - lastPlant.y) * fieldHeight) > 16) {
                grow(p, selected, range(.65, 1.15));
                burst(p, selected, 4);
                lastPlant = p;
                force = false;
            }
        }
        if (awake.length) {
            updateHud();
            if (phase(count) !== previousPhase) {
                message.textContent = announcements[phase(count)];
                message.classList.add('show');
                toastUntil = time + 3.6;
            }
        }
    }
    function drawFlower(f, ambient) {
        const p = ambient ? { x: f.x * width, y: f.y * height } : px(f);
        const depth = ambient ? f.y : .7 + f.y * .3;
        const scale = clamp(Math.min(width, height) / 530, .65, 1.40);
        const growth = reduceMotion.matches ? 1 : Math.min(1, Math.max(0, (time - f.born) / .75));
        const ease = 1 - Math.pow(1 - growth, 3);
        const size = f.size * (18 + depth * 45) * scale * ease;
        if (size < .5)
            return;
        const sway = reduceMotion.matches ? 0 : Math.sin(time * .85 + f.sway) * size * .045;
        g.save();
        g.globalAlpha = ambient ? (depth * .24 + .24 + phase(count) * .10) : .95;
        const stem = size * .83;
        g.beginPath();
        g.moveTo(p.x + sway, p.y);
        g.quadraticCurveTo(p.x - size * .15, p.y + stem * .55, p.x + size * .09, p.y + stem);
        g.strokeStyle = ambient ? '#64ae9a65' : '#91dfb7a8';
        g.lineWidth = Math.max(.6, size * .018);
        g.stroke();
        for (const side of [-1, 1]) {
            g.beginPath();
            g.moveTo(p.x, p.y + stem * .55);
            g.quadraticCurveTo(p.x + size * .39 * side, p.y + stem * .30, p.x + size * .29 * side, p.y + stem * .64);
            g.quadraticCurveTo(p.x + size * .14 * side, p.y + stem * .76, p.x, p.y + stem * .55);
            g.fillStyle = ambient ? '#70af9f49' : '#72d3ae78';
            g.fill();
        }
        g.translate(p.x + sway, p.y);
        g.rotate(f.turn + (reduceMotion.matches ? 0 : Math.sin(time * .55 + f.sway) * .08));
        g.drawImage(sprites[f.color][f.variant], -size, -size, size * 2, size * 2);
        g.restore();
    }
    function drawSeed(s, index) {
        const p = px(s), wave = reduceMotion.matches ? 0 : Math.sin(time * 2 + index);
        g.save();
        g.translate(p.x, p.y);
        const gr = g.createRadialGradient(0, 0, 1, 0, 0, 35);
        gr.addColorStop(0, '#efffd17c');
        gr.addColorStop(.35, '#b9eeb442');
        gr.addColorStop(1, '#baf3da00');
        g.fillStyle = gr;
        g.fillRect(-35, -35, 70, 70);
        g.strokeStyle = '#d6f9d5bb';
        g.lineWidth = 1;
        g.beginPath();
        g.arc(0, 0, 15 + wave * 2, 0, TAU);
        g.stroke();
        g.strokeStyle = '#bbf4d04d';
        g.beginPath();
        g.arc(0, 0, 24 + wave * 3, 0, TAU);
        g.stroke();
        g.fillStyle = '#f2ffdf';
        g.beginPath();
        g.moveTo(0, -7);
        g.quadraticCurveTo(6, 0, 0, 7);
        g.quadraticCurveTo(-6, 0, 0, -7);
        g.fill();
        g.restore();
    }
    function render(timestamp) {
        const dt = lastTime ? Math.min((timestamp - lastTime) / 1000, .05) : 0;
        lastTime = timestamp;
        time += dt;
        g.drawImage(background, 0, 0, width, height);
        for (const s of stars) {
            const alpha = reduceMotion.matches ? .45 : .25 + .25 * Math.sin(time * .8 + s.phase);
            g.fillStyle = 'rgba(210,245,255,' + alpha + ')';
            g.beginPath();
            g.arc(s.x * width, s.y * height, s.r, 0, TAU);
            g.fill();
        }
        for (const f of landscape)
            drawFlower(f, true);
        for (const f of flowers)
            drawFlower(f, false);
        if (!reduceMotion.matches) {
            for (const b of butterflies.slice(0, 2 + phase(count) * 3)) {
                const x = b.x * width + Math.sin(time * .52 + b.p) * width * .065, y = fieldTop + b.y * fieldHeight + Math.cos(time * .73 + b.p) * 25;
                const flap = .25 + .75 * Math.abs(Math.sin(time * 5 + b.p)), s = b.s;
                g.save();
                g.translate(x, y);
                g.fillStyle = '#d5f5e4bb';
                g.shadowColor = '#a2f5db';
                g.shadowBlur = 9;
                for (const side of [-1, 1]) {
                    g.beginPath();
                    g.ellipse(side * s * flap, 0, s * flap, s * .56, side * -.5, 0, TAU);
                    g.fill();
                }
                g.restore();
            }
        }
        sparks = sparks.filter(s => s.age < s.life);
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
                g.globalAlpha = (1 - a) * .75;
                g.strokeStyle = palettes[r.color][0];
                g.lineWidth = 1.5;
                g.beginPath();
                g.arc(p.x, p.y, 12 + a * 92, 0, TAU);
                g.stroke();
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
        if (toastUntil && time > toastUntil) {
            message.classList.remove('show');
            toastUntil = 0;
        }
        requestAnimationFrame(render);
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
    canvas.addEventListener('blur', () => { keyboardPoint = undefined; });
    document.querySelectorAll('.color').forEach(btn => btn.addEventListener('click', () => {
        selected = Number(btn.dataset.color);
        document.querySelectorAll('.color').forEach(el => el.setAttribute('aria-pressed', String(el === btn)));
    }));
    document.querySelector('#reset').addEventListener('click', () => {
        seeds = makeSeeds();
        flowers = [];
        sparks = [];
        rings = [];
        lastPlant = undefined;
        pointer = undefined;
        pointerId = undefined;
        keyboardPoint = undefined;
        message.classList.remove('show');
        toastUntil = 0;
        updateHud();
    });
    updateHud();
    resize();
    window.addEventListener('resize', resize);
    new ResizeObserver(resize).observe(hud);
    requestAnimationFrame(render);
}
