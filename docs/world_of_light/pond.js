import { clamp, randomFrom } from './engine.js';
const tau = Math.PI * 2;
export function glow(g, x, y, r, color) {
    const light = g.createRadialGradient(x, y, 0, x, y, r);
    light.addColorStop(0, color);
    light.addColorStop(1, color.slice(0, 7) + '00');
    g.fillStyle = light;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// Cache the detailed shoreline and the reflected sky together on resize.
export function paintPond(width, height, horizon, ratio) {
    const layer = document.createElement('canvas');
    layer.width = Math.round(width * ratio);
    layer.height = Math.round(height * ratio);
    const g = layer.getContext('2d');
    g.scale(ratio, ratio);
    const random = randomFrom(448);
    const range = (lo, hi) => lo + random() * (hi - lo);
    const moon = width * .56;
    const moonY = horizon * (width < 600 ? .73 : .54);
    const radius = Math.min(width * .048, horizon * .155);
    const sky = g.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, '#070c25');
    sky.addColorStop(.55, '#233661');
    sky.addColorStop(.88, '#966791');
    sky.addColorStop(1, '#ffbeac');
    g.fillStyle = sky;
    g.fillRect(0, 0, width, horizon + 1);
    glow(g, moon, moonY, horizon * .94, '#ffb9cb75');
    for (let i = 0; i < width * .32; i++) {
        const x = random() * width, y = random() * horizon;
        g.fillStyle = i % 6 ? '#d0f7ff95' : '#fff9cc';
        g.fillRect(x, y, range(.5, 1.8), 1);
        if (i % 11 === 0)
            glow(g, x, y, 6, '#83dfff7a');
    }
    glow(g, moon, moonY, radius * 2.9, '#ffddadac');
    g.fillStyle = '#fff6d9';
    g.beginPath();
    g.arc(moon, moonY, radius, 0, tau);
    g.fill();
    for (let j = 0; j < 3; j++) {
        const color = ['#4f4879', '#223359', '#081c39'][j];
        g.beginPath();
        g.moveTo(0, horizon);
        let noise = 0;
        for (let x = 0; x < width + 3; x += 2) {
            const d = Math.abs(x - moon) / width;
            noise = noise * .91 + range(-1.3, 1.3);
            const ridge = .15 * Math.sin(x * .031 + j * 2) + .25 * Math.sin(x * .013 - j) + noise * .022;
            const y = horizon * (1.015 - (.95 - j * .23 + ridge) * d - .04 + j * .03);
            g.lineTo(x, y);
            if (j === 2 && random() < .35)
                g.lineTo(x + 1, y - range(3, 19) * d * 2);
        }
        g.lineTo(width, horizon + 1);
        g.lineTo(0, horizon + 1);
        g.fillStyle = color;
        g.fill();
    }
    const water = g.createLinearGradient(0, horizon, 0, height);
    water.addColorStop(0, '#354471');
    water.addColorStop(.09, '#10294b');
    water.addColorStop(.45, '#071832');
    water.addColorStop(1, '#02091e');
    g.fillStyle = water;
    g.fillRect(0, horizon, width, height);
    g.save();
    g.beginPath();
    g.rect(0, horizon, width, height);
    g.clip();
    glow(g, width * .12, height * .59, height * .53, '#086e7770');
    glow(g, width * .88, height * .51, height * .47, '#4833948c');
    glow(g, moon, horizon, horizon * 1.3, '#ffa9cf71');
    for (let i = 0; i < width * 2.3; i++) {
        const v = random() ** 2;
        const y = horizon + v * (height - horizon);
        const reflection = i % 3 === 0;
        const x = reflection ? moon + (random() - random()) * (radius * 2.5 + v * width * .42) : random() * width;
        g.globalAlpha = reflection ? .5 * Math.exp(-v * 6) * random() : range(.016, .09);
        g.fillStyle = reflection ? '#ffdab0' : '#90deff';
        g.beginPath();
        g.ellipse(x, y, range(1, 9) * (1 + v), range(.25, 1), 0, 0, tau);
        g.fill();
    }
    g.restore();
    // Curving blades, lily pads and fine veins frame the open water.
    const scale = clamp(Math.min(width, height) / 650, .56, 1.35);
    for (let i = 0; i < width * .38; i++) {
        const x = random() * width;
        const length = range(.08, .35) * height * (.48 + Math.abs(x / width - .5) * 1.6);
        g.beginPath();
        g.moveTo(x, height);
        const bend = range(-80, 80);
        g.quadraticCurveTo(x + bend * .23, height - length * .74, x + bend, height - length);
        g.quadraticCurveTo(x + bend * .23 + 5, height - length * .72, x + 9, height);
        g.fillStyle = i % 5 ? '#12767842' : '#65f1bb4f';
        g.fill();
    }
    for (let i = 0; i < width / (5 * scale); i++) {
        const side = random() < .5 ? 0 : 1;
        const x = (side + (side ? -1 : 1) * random() ** 1.8 * .54) * width;
        const depth = i * 5 * scale / width;
        const y = height * (.81 + depth * .23 - .32 * Math.exp(-Math.min(x, width - x) / (width * .065)) * random());
        const r = range(10, 44) * scale * (.55 + depth);
        g.save();
        g.translate(x, y);
        g.scale(1, .54);
        g.rotate(range(-2.8, 2.8));
        const leaf = g.createRadialGradient(0, 0, 0, 0, 0, r);
        leaf.addColorStop(0, '#06162e');
        leaf.addColorStop(1, i % 4 ? '#0b474f' : '#175b69');
        g.fillStyle = leaf;
        g.strokeStyle = '#72ffe456';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(0, 0);
        g.arc(0, 0, r, .26, tau);
        g.closePath();
        g.fill();
        g.stroke();
        g.strokeStyle = '#72ffe426';
        for (let a = .6; a < tau; a += .4) {
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            g.stroke();
        }
        g.restore();
    }
    // Cascades of wisteria, leaving the title and moon clear.
    for (const side of [0, 1]) {
        g.save();
        g.translate(side * width, 0);
        g.scale(side ? -1 : 1, 1);
        const span = width * (side ? .31 : .14);
        for (let i = 0; i < span / 4; i++) {
            const x = range(-15, span);
            const drop = horizon * (1 - x / span) * range(.28, 1.48);
            const bend = range(-14, 14);
            g.strokeStyle = '#57c6c440';
            g.lineWidth = .7;
            g.beginPath();
            g.moveTo(x, 0);
            g.quadraticCurveTo(x, drop * .6, x + bend, drop);
            g.stroke();
            for (let y = 0; y < drop; y += range(3, 8)) {
                const t = y / drop, dir = random() > .5 ? 1 : -1;
                const size = (1 - t * .64) * range(3, 10) * scale;
                const cx = x + bend * t * t + dir * size * .53;
                g.fillStyle = t < .36 ? '#0d304cdf' : t < .72 ? '#6255b5ac' : '#c69bffcd';
                g.beginPath();
                g.ellipse(cx, y, size * .45, size, dir * -.55, 0, tau);
                g.fill();
                if (t > .65 && random() < .18)
                    glow(g, cx, y, 7, '#cd97ff75');
            }
        }
        g.restore();
    }
    return layer;
}
export const palettes = [
    ['#ffe6f7', '#ff64b3', '#9e145b'], ['#deffff', '#39e4ff', '#1356c2'],
    ['#fffbdc', '#ffb943', '#bf4225'], ['#f9eaff', '#b690ff', '#6621b8']
];
// Reuse the same translucent, folded petals at different depths.
export function lily(palette, variant) {
    const layer = document.createElement('canvas');
    layer.width = layer.height = 256;
    const g = layer.getContext('2d');
    g.translate(128, 128);
    glow(g, 0, 0, 128, palette[1] + '97');
    const n = [9, 14, 7][variant];
    for (let row = 0; row < 3; row++) {
        for (let i = 0; i < n; i++) {
            const length = (85 - row * 21) * (1 + .065 * Math.sin(i * 17));
            const w = [27, 15, 34][variant] * (1 - row * .18);
            g.save();
            g.rotate((i + row * .5) * tau / n);
            const petal = g.createLinearGradient(0, 0, 0, -length);
            petal.addColorStop(0, '#320e48');
            petal.addColorStop(.32, palette[2]);
            petal.addColorStop(.76, palette[1]);
            petal.addColorStop(1, palette[0]);
            g.beginPath();
            g.moveTo(0, 0);
            g.bezierCurveTo(-w, -length * .39, -w, -length * .63, 2, -length);
            g.bezierCurveTo(w * .72, -length * .59, w, -length * .5, 0, 0);
            g.fillStyle = petal;
            g.fill();
            g.lineWidth = 1.4;
            g.strokeStyle = palette[0] + 'cc';
            g.stroke();
            g.beginPath();
            g.moveTo(0, -3);
            g.quadraticCurveTo(-w * .46, -length * .55, 2, -length);
            g.quadraticCurveTo(w * .15, -length * .54, 0, -3);
            g.fillStyle = palette[0] + '65';
            g.fill();
            g.restore();
        }
    }
    glow(g, 0, 0, 33, '#ffdf61');
    for (let i = 0; i < 28; i++) {
        const angle = i * 2.4, distance = 4 + Math.sqrt(i) * 3;
        g.fillStyle = i % 3 ? '#fff7ac' : '#ffbe37';
        g.beginPath();
        g.arc(Math.cos(angle) * distance, Math.sin(angle) * distance, 2, 0, tau);
        g.fill();
    }
    glow(g, 0, 0, 15, '#ffffeb');
    return layer;
}
export function swim(g, fish, dt, width, height, target, scale) {
    const { x, y, heading, beat, color } = fish;
    const length = scale * 84;
    // Turn gradually even when the finger jumps to the other side of the pond.
    const goal = target ? {
        x: clamp(target.x, length * .72, width - length * .72),
        y: clamp(target.y, length * .72, height - length * .72)
    } : { x: width * .5, y: height * .5 };
    const distance = Math.hypot(goal.x - x, goal.y - y);
    const edge = Math.min(x, width - x, y, height - y) < length * .54;
    const chase = target && distance > length * .63;
    const turn = (edge || chase) ? Math.atan2(goal.y - y, goal.x - x) - heading : Math.sin(beat * .37) * .55;
    fish.heading += clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -1, 1) * dt * (edge ? 2.7 : 1.6);
    const speed = length * (chase ? 1.1 : .38);
    fish.x += Math.cos(fish.heading) * speed * dt;
    fish.y += Math.sin(fish.heading) * speed * dt;
    fish.beat += dt * (chase ? 6 : 3.4);
    g.save();
    g.translate(x, y);
    g.rotate(heading);
    g.scale(scale, scale);
    const tail = Math.sin(beat) * 10;
    const tip = Math.sin(beat - .8) * 22;
    glow(g, 0, 0, 52, color + '44');
    g.fillStyle = color + 'b0';
    g.beginPath();
    g.moveTo(-32, tail);
    g.quadraticCurveTo(-50, tail - 14, -70, tip - 12);
    g.quadraticCurveTo(-52, tip, -70, tip + 12);
    g.quadraticCurveTo(-49, tail + 12, -32, tail);
    g.fill();
    g.strokeStyle = '#ffefce7d';
    g.lineWidth = .8;
    for (let ray = -3; ray <= 3; ray++) {
        g.beginPath();
        g.moveTo(-34, tail);
        g.lineTo(-57 - Math.abs(ray) * 3, tip + ray * 3.6);
        g.stroke();
    }
    for (const side of [-1, 1]) {
        g.beginPath();
        g.moveTo(13, side * 6);
        g.quadraticCurveTo(7, side * 24, -10, side * 21);
        g.lineTo(0, side * 6);
        g.fill();
    }
    g.beginPath();
    g.moveTo(30, 0);
    g.bezierCurveTo(27, -19, -5, -13, -36, tail - 2);
    g.lineTo(-36, tail + 2);
    g.bezierCurveTo(-5, 13, 27, 19, 30, 0);
    g.fillStyle = '#e6faff';
    g.fill();
    g.clip();
    g.fillStyle = color;
    for (const [cx, cy, r] of [[20, -3, 8], [4, 5, 10], [-10, -6, 8], [-24, tail * .65, 5]]) {
        g.beginPath();
        g.arc(cx, cy, r, 0, tau);
        g.fill();
    }
    g.beginPath();
    g.moveTo(-30, tail * .75);
    g.quadraticCurveTo(0, -3, 19, 0);
    g.strokeStyle = '#ffffffa1';
    g.lineWidth = 1.7;
    g.stroke();
    g.fillStyle = '#162343';
    for (const side of [-1, 1]) {
        g.beginPath();
        g.arc(23, side * 6, 1.5, 0, tau);
        g.fill();
    }
    g.restore();
}
