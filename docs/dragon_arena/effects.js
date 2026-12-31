import { FLOOR, HEIGHT, WIDTH } from './engine.js';
const palette = {
    sting: '#bbff3a', wave: '#21cfff', burn: '#ff6b18', cloak: '#e268ff',
    trap: '#88ed27', ice: '#55eaff', hop: '#ffdb27', gust: '#ff5541', rock: '#ffb568'
};
export function glow(c, x, y, radius, color, alpha) {
    c.save();
    c.globalCompositeOperation = 'screen';
    c.globalAlpha *= alpha;
    const g = c.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, color);
    g.addColorStop(.42, color + '8a');
    g.addColorStop(1, color + '00');
    c.fillStyle = g;
    c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    c.restore();
}
// A tapered streak (or a two-tone shard) pointing along the local x axis.
export function spark(c, x, y, angle, length, width, color, facet = false) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(length * .32, -width);
    c.lineTo(length, 0);
    c.lineTo(length * .27, width);
    c.fill();
    if (facet) {
        c.fillStyle = '#ffffffbc';
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(length * .32, -width);
        c.lineTo(length, 0);
        c.fill();
    }
    c.restore();
}
function dust(c, x, y, dir, t, size) {
    c.save();
    c.translate(x, y);
    c.scale(dir * size, size);
    c.globalAlpha *= (1 - t) * .84;
    for (let i = 0; i < 10; i++) {
        const dx = (28 + i * 12) * t;
        const dy = -(14 + 13 * Math.sin(i * 17)) * Math.sin(t * Math.PI);
        spark(c, dx, dy, -.18 - i % 3 * .24, 26 + i % 5 * 9, 5 * (1 - t), '#fff4c9');
        c.fillStyle = i % 2 ? '#f4ae6a' : '#ffdda0';
        c.beginPath();
        c.ellipse(dx, dy, 6 + t * 21, 3 + t * 10, 0, 0, Math.PI * 2);
        c.fill();
    }
    c.restore();
}
export function atmosphere(c, tick) {
    const shade = c.createLinearGradient(0, 0, 0, HEIGHT);
    shade.addColorStop(0, '#242c5d44');
    shade.addColorStop(.53, '#fecc830b');
    shade.addColorStop(1, '#75392827');
    c.fillStyle = shade;
    c.fillRect(0, 0, WIDTH, HEIGHT);
    glow(c, 550, 140, 255, '#ffcb7a', .37);
    for (let i = 0; i < 32; i++) {
        const x = (i * 179 + tick * (.22 + i % 4 * .2)) % WIDTH;
        const y = 155 + i * 113 % 298 + 12 * Math.sin(i + tick * .025);
        spark(c, x, y, -.3, 4 + i % 4, 1.4, '#ffedb795');
    }
}
export function contactShadow(c, x, y, radius) {
    c.save();
    c.translate(x, y);
    c.scale(1, .14);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, radius);
    g.addColorStop(0, '#2a1937c9');
    g.addColorStop(.58, '#60263e60');
    g.addColorStop(1, '#47163900');
    c.fillStyle = g;
    c.fillRect(-radius, -radius, 2 * radius, 2 * radius);
    c.restore();
}
export function status(c, f, time) {
    const x = f.x - f.dir * 30;
    c.save();
    c.translate(x, f.y);
    if (f.burn || f.poison) {
        const poison = !!f.poison;
        const color = poison ? palette.sting : palette.burn;
        glow(c, 0, -44, 65, color, .36);
        for (let j = 0; j < 10; j++) {
            const t = (time + j * 19) % 39 / 39;
            const px = 55 * Math.sin(j * 17) + Math.sin(t * 8) * 6, py = -16 - t * 102;
            c.globalAlpha = 1 - t * t;
            if (poison) {
                c.beginPath();
                c.arc(px, py, 2 + j % 5, 0, Math.PI * 2);
                c.fillStyle = '#8cce13ca';
                c.fill();
                c.strokeStyle = '#eaff93';
                c.lineWidth = 1.5;
                c.stroke();
            }
            else
                spark(c, px, py, -1.4, 26 * (1 - t), 4, color, true);
        }
        c.globalAlpha = 1;
    }
    if (f.slow) {
        glow(c, 0, -20, 85, palette.ice, .48);
        for (let j = 0; j < 8; j++) {
            const px = j * 14 - 52;
            spark(c, px, 0, -1.6 + px * .01, 15 + 13 * (j % 3), 8, '#4fc8f2', true);
        }
    }
    if (f.root) {
        for (let i = 0; i < 3; i++) {
            c.beginPath();
            c.ellipse(0, -10 - i * 10, 60 - i * 4, 9, .16 * (i - 1), 0, Math.PI * 2);
            c.lineWidth = 5;
            c.strokeStyle = i % 2 ? '#9fe23c' : '#267844';
            c.stroke();
            spark(c, 48 - i * 43, -14 - i * 9, -1.1, 23, 6, '#5fac28', true);
        }
    }
    c.restore();
}
export function impactFX(c, b, age, reduced) {
    const hit = b.impact;
    if (!hit || age >= 27)
        return;
    const color = palette[hit.element];
    const size = (hit.heavy ? 1.28 : .89) * (reduced ? .67 : 1);
    const t = age / 27;
    const x = b.x - hit.dir * 8, y = b.y;
    if (hit.heavy && b.y + 65 >= FLOOR - 3)
        dust(c, x + hit.dir * 54, FLOOR, hit.dir, t, size);
    c.save();
    c.translate(x, y);
    c.scale(size * hit.dir, size);
    const flash = Math.max(0, 1 - age / 11);
    glow(c, 6, 0, 130, color, flash * .86);
    glow(c, 38, 64, 84, color, flash * .65);
    if (flash) {
        c.globalAlpha = Math.sqrt(flash);
        for (let i = 0; i < 11; i++) {
            const angle = .28 + i * 2 * Math.PI / 11;
            const length = (i % 3 === 0 ? 92 : 45 + i % 4 * 6) * (.6 + flash * .4);
            spark(c, 0, 0, angle, length, 12, color);
            spark(c, 0, 0, angle, length * .81, 6, '#fffef1');
        }
        glow(c, 0, 0, 35, '#fffffa', 1);
    }
    // Fragments scatter forward, then fall under gravity.
    const count = hit.heavy ? 21 : 13;
    for (let i = 0; i < count; i++) {
        const angle = i * 2.4 + .5;
        const speed = (55 + (i * 47) % 105) * (1 - (1 - t) ** 2);
        const px = (Math.cos(angle) + .36) * speed, py = Math.sin(angle) * speed * .84 + 73 * t * t;
        const shard = hit.element === 'ice' || hit.element === 'rock';
        c.globalAlpha = 1 - t * t;
        spark(c, px, py, angle + (shard ? t * 3 : 0), (1 - t) * (i % 3 ? 22 : 50), shard ? 5 : 2.5, i % 4 ? color : '#fffadd', true);
    }
    c.restore();
}
// A second hit can land before the previous damage number fades.
function latestHit(hits, matches) {
    for (let i = hits.length - 1; i >= 0; i--) {
        if (matches(hits[i]))
            return hits[i];
    }
}
export function recoil(hits, f, extra) {
    const hit = latestHit(hits, b => b.impact?.target === f);
    if (!hit)
        return 0;
    return Math.max(0, 1 - (34 - hit.life + extra) / 16) * (hit.impact?.heavy ? 1 : .72);
}
export function hitStop(bursts) {
    return bursts.some(b => b.life === 34 && b.impact?.heavy) ? 4 : 0;
}
// Zoom around the midpoint of visible fighters with enough clearance at both edges.
// Transform the stage and canvas together. Health bars and touch controls stay still.
export function camera(duel, extra, reduced) {
    if (reduced)
        return 'none';
    const { player: a, cpu: b } = duel;
    const hit = latestHit(duel.bursts, b => !!b.impact?.heavy);
    const age = hit ? 34 - hit.life + extra : 99;
    const jolt = Math.max(0, 1 - age / 10);
    const proximity = Math.max(0, 1 - Math.abs(a.x - b.x) / 710);
    const center = b.hidden ? a.x : (a.x + b.x) / 2;
    const zoom = 1.025 + .22 * (b.hidden ? .3 : proximity) + .025 * jolt;
    const clamp = (v, max) => Math.max(0, Math.min(v, max));
    const x = clamp(center * zoom - WIDTH / 2 + Math.cos(age * 2.6) * jolt * 5, WIDTH * (zoom - 1));
    // Follow a jumping dragon up so its wings clear the top of the frame.
    const highest = b.hidden ? a.y : Math.min(a.y, b.y);
    const focus = .81 * clamp((highest - 245) / 160, 1);
    const y = clamp(HEIGHT * (zoom - 1) * focus + Math.sin(age * 2) * jolt * 4, HEIGHT * (zoom - 1));
    return 'translate(' + (-100 * x / WIDTH) + '%,' + (-100 * y / HEIGHT) + '%) scale(' + zoom + ')';
}
export function aura(f) {
    return palette[f.dragon.effect];
}
