import { atmosphere, aura, contactShadow, glow, impactFX, recoil, spark, status } from './effects.js';
import { dragon } from './dragon.js';
import { WIDTH, HEIGHT, FLOOR, HALF_PILLAR, pillars } from './engine.js';
function oval(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, 2 * Math.PI);
    c.fill();
}
function label(c, x, y, text, color, size = 19) {
    c.font = '900 ' + size + 'px system-ui';
    c.textAlign = 'center';
    c.lineJoin = 'round';
    c.lineWidth = 5;
    c.strokeStyle = '#221735';
    c.strokeText(text, x, y);
    c.fillStyle = color;
    c.fillText(text, x, y);
}
export function preview(canvas, picks, tick) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
    }
    const c = canvas.getContext('2d');
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.clearRect(0, 0, w, h);
    const s = Math.min(w / 675, h / 249);
    picks.forEach((pick, i) => {
        c.save();
        c.translate(w * (i ? .71 : .29), h * .8);
        c.scale(i ? -s : s, s);
        glow(c, -4, -55, 111, pick.colors[0], .27);
        contactShadow(c, -10, 0, 114);
        oval(c, -8, -1, 65, 5, '#35102c75');
        dragon(c, pick, tick + i * 32);
        c.restore();
    });
}
function scenery(c, duel) {
    for (const p of pillars) {
        c.save();
        c.translate(p.x, p.y);
        oval(c, 0, FLOOR - p.y, 96, 11, '#5c253841');
        const stone = c.createLinearGradient(-78, 0, 78, 0);
        ['#7c4142', '#cc7051', '#ffc177', '#ad5345'].forEach((col, i) => stone.addColorStop(i / 3, col));
        c.lineWidth = 3;
        c.strokeStyle = '#6c3542';
        for (let j = 0; j < 4; j++) {
            const w = j === 0 || j === 3 ? HALF_PILLAR : 67;
            c.fillStyle = stone;
            c.fillRect(-w, j * 31, w * 2, 31);
            c.strokeRect(-w, j * 31, w * 2, 31);
            c.fillStyle = j === 0 ? '#ffefb7' : '#ffcd89';
            c.fillRect(-w + 2, j * 31 + 1, w * 2 - 4, j === 0 ? 7 : 3);
        }
        c.fillStyle = '#64354b';
        c.fillRect(-HALF_PILLAR, 13, HALF_PILLAR * 2, 12);
        c.fillStyle = '#ffdc83';
        for (let i = -4; i <= 4; i++) {
            c.save();
            c.translate(i * 19, 19);
            c.rotate(Math.PI / 4);
            c.fillRect(-4, -4, 8, 8);
            c.restore();
        }
        c.restore();
    }
    if (duel.cactus) {
        c.save();
        c.translate(duel.cactus, FLOOR);
        oval(c, 0, 1, 31, 5, '#661f303d');
        c.lineCap = 'round';
        for (const [color, w] of [['#173347', 22], ['#2a9b70', 16], ['#93e05b', 8]]) {
            c.strokeStyle = color;
            c.lineWidth = w;
            c.stroke(new Path2D('M0 -5V-58M0 -20Q-23 -20 -23 -37M0 -32Q20 -32 20 -46'));
        }
        oval(c, 0, -60, 10, 8, '#ff5673');
        label(c, 0, 24 + 3 * Math.sin(duel.time * .1), '+ CURE', '#deffb3', 16);
        c.restore();
    }
    for (const t of duel.traps) {
        oval(c, t.x, t.y, 52, 8, '#15533e');
        for (let i = -2; i <= 2; i++) {
            c.fillStyle = i % 2 ? '#aeff41' : '#39a845';
            c.beginPath();
            c.moveTo(t.x + i * 17 - 12, t.y);
            c.lineTo(t.x + i * 19, t.y - 34 - 6 * Math.cos(i + duel.time * .13));
            c.lineTo(t.x + i * 17 + 12, t.y);
            c.fill();
        }
    }
    if (duel.rock) {
        c.fillStyle = '#ff220049';
        c.fillRect(duel.rock - 76, 0, 152, FLOOR);
        label(c, duel.rock, 140, 'DODGE!', '#ffbc65', 25);
        const y = FLOOR * Math.max(0, 1 - (1200 - duel.time % 1200) / 36) ** 2;
        oval(c, duel.rock, y, 47, 48, '#572736');
        oval(c, duel.rock - 3, y - 8, 41, 36, '#b26e4c');
    }
}
function swing(c, f) {
    const a = f.attack;
    if (!a)
        return;
    const special = a.move === f.dragon.special, ranged = a.move === f.dragon.ranged;
    const kind = f.dragon.effect, age = a.age - a.move.windup;
    const reach = a.move.reach, color = ranged ? f.dragon.ranged.color : aura(f);
    const breath = special && (kind === 'gust' || kind === 'ice');
    if (age < 0) {
        if (special || a.move.windup >= 10)
            label(c, 0, -176, '!', '#ffdb42', 31);
        if (special || ranged) {
            const t = a.age / a.move.windup;
            const x = ranged || breath ? 48 : 6;
            glow(c, x, -71, 48 + t * 47, color, t * .94);
            glow(c, x, 0, 72, color, t * .42);
            for (let i = 0; i < 8; i++) {
                const angle = i * Math.PI / 4 + t;
                const r = 56 * (1 - t) + 14;
                spark(c, x + r * Math.cos(angle), -71 + r * Math.sin(angle), angle + Math.PI, 7 + 10 * t, 2, color, true);
            }
            oval(c, x, -71, 3 + t * 11, 3 + t * 11, color);
            oval(c, x, -71, 2 + t * 6, 2 + t * 6, '#fffbda');
        }
        return;
    }
    if (ranged)
        return;
    const t = age / (a.move.dash ? 19 : 14);
    if (t >= 1)
        return;
    c.save();
    c.globalAlpha *= Math.min(1, (1 - t) * 2);
    c.lineCap = 'round';
    c.translate(0, -54);
    glow(c, 24, 5, 100, color, special ? .65 : .34);
    if (a.move.dash) {
        for (let i = 0; i < 12; i++) {
            const x = 60 - (i * 31 + age * 18) % 120, y = Math.sin(i * 21) * 49;
            spark(c, x, y, Math.PI, (70 + (i * 51) % 114) * (1 - t * .5), i % 3 ? 3 : 6, color, true);
        }
    }
    if (special && kind === 'wave') {
        for (const side of [-1, 1]) {
            c.save();
            c.scale(side, 1);
            const x = reach * (.54 + .46 * Math.sqrt(t));
            glow(c, x - 50, 20, 116, color, .95);
            const g = c.createLinearGradient(0, -65, 0, 48);
            g.addColorStop(0, '#c6ffff');
            g.addColorStop(1, '#168aeab5');
            c.fillStyle = g;
            c.beginPath();
            c.moveTo(0, 50);
            c.quadraticCurveTo(x * .66, 25, x - 50, -22);
            c.quadraticCurveTo(x - 4, -85, x + 6, -29);
            c.quadraticCurveTo(x - 52, -42, x, 50);
            c.fill();
            c.strokeStyle = '#e6ffff';
            c.lineWidth = 5;
            c.stroke();
            for (let i = 0; i < 12; i++)
                spark(c, x - i * 12, 42, -1.25, 36 + Math.sin(i * 12 + t) * 34, 4, color, true);
            c.restore();
        }
    }
    else if (breath) {
        const end = reach * (.8 + .2 * Math.min(1, t * 4));
        const flame = kind === 'gust';
        const g = c.createLinearGradient(38, 0, end, 0);
        g.addColorStop(0, '#fffff5');
        g.addColorStop(.45, flame ? '#ffbb32' : '#97faff');
        g.addColorStop(1, flame ? '#ff3c1655' : '#388dff44');
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(38, -19);
        c.lineTo(end, -78);
        c.quadraticCurveTo(end + 42, -15, end, 54);
        c.closePath();
        c.fill();
        glow(c, end - 45, -12, 132, flame ? '#ff6416' : color, .84);
        for (let i = 0; i < 28; i++) {
            const u = (i / 28 + t * 1.4) % 1;
            const angle = Math.sin(i * 9) * .31;
            const x = 43 + (end - 52) * u;
            spark(c, x, -18 + (x - 40) * angle, angle, 21 + i % 6 * 8, flame ? 9 : 5, i % 3 ? (flame ? '#ff8a17' : '#52dfff') : '#fff8cb', true);
        }
        spark(c, 40, -17, .015, end - 43, 12, '#ffffff');
    }
    else if (special && (kind === 'cloak' || kind === 'trap')) {
        const x = kind === 'cloak' ? 0 : 145 * t;
        for (let i = 0; i < 12; i++) {
            const angle = i * Math.PI / 6 + t;
            spark(c, x + Math.cos(angle) * 61 * t, Math.sin(angle) * 55 * t - 46 * Math.sin(Math.PI * t), angle, 25, 5, color, true);
        }
    }
    else if (kind === 'sting' || kind === 'trap') {
        const barb = kind === 'sting';
        const arc = new Path2D();
        arc.moveTo(-55, 20);
        arc.bezierCurveTo(-148, -150, 46, -133, reach - 5, 0);
        c.lineWidth = 15;
        c.strokeStyle = barb ? '#751f4b' : '#19552d';
        c.stroke(arc);
        c.lineWidth = 8;
        c.strokeStyle = barb ? '#ffa333' : '#85dc37';
        c.stroke(arc);
        c.lineWidth = 2;
        c.strokeStyle = '#fff7d9';
        c.stroke(arc);
        for (let i = 0; i < 6; i++)
            spark(c, reach - 5, 0, i * Math.PI / 3 + t, 29, 3, color, true);
        spark(c, reach - 20, -21, .87, 46, 10, barb ? '#cd2380' : '#4ccf3e', true);
    }
    else if (kind === 'hop' || kind === 'cloak') {
        // Snapping jaws. Zippy's special closes three times.
        const gap = special ? 20 + 30 * Math.abs(Math.sin(age * Math.PI / 6)) : 58 * t;
        for (const side of [-1, 1]) {
            for (let i = 0; i < 4; i++)
                spark(c, 48 + i * 16, side * (gap + 18 - i * 3), -side * 1.25, 24, 6, color, true);
        }
    }
    else {
        // Claw strikes, wing gusts and heavy tail sweeps have different arcs.
        const sweep = kind === 'wave' || kind === 'gust';
        c.translate(18, sweep ? 24 : 0);
        c.rotate((sweep ? -1 : 1) * (t - .45) * 1.8);
        for (let i = 0; i < (sweep ? 2 : 3); i++) {
            const r = reach - 16 - i * 14;
            c.beginPath();
            c.moveTo(r * .32, -r * .82);
            c.bezierCurveTo(r * 1.24, -r * .37, r * 1.16, r * .44, r * .45, r * .81);
            c.quadraticCurveTo(r * 1.27, 0, r * .32, -r * .82);
            c.fillStyle = i ? color : '#fffdf1';
            c.fill();
            c.strokeStyle = color;
            c.lineWidth = 2;
            c.stroke();
        }
    }
    c.restore();
}
function projectile(c, p) {
    const { radius: r, color } = p.move;
    const kind = p.owner.dragon.effect;
    c.save();
    c.translate(p.x, p.y);
    c.rotate(Math.atan2(p.vy, p.vx));
    c.lineJoin = c.lineCap = 'round';
    glow(c, 0, 0, 56 + 2 * r, color, .85);
    for (let i = 0; i < 6; i++) {
        const offset = (p.age * 8 + i * 29) % 110;
        spark(c, -offset, Math.sin(i * 13) * r, Math.PI, 17 + offset / 3, 1.8, color, true);
    }
    c.shadowColor = color;
    c.shadowBlur = 13;
    // A fading trail shows where a fast projectile came from.
    const trail = c.createLinearGradient(-r * 4, 0, r, 0);
    trail.addColorStop(0, '#ffffff00');
    trail.addColorStop(1, color);
    c.fillStyle = trail;
    c.beginPath();
    c.moveTo(-r * 4, 0);
    c.quadraticCurveTo(-r, -r * .6, 0, -r * .65);
    c.lineTo(r, 0);
    c.lineTo(0, r * .65);
    c.quadraticCurveTo(-r, r * .6, -r * 4, 0);
    c.fill();
    c.fillStyle = color;
    c.strokeStyle = '#ffffeb';
    c.lineWidth = 2;
    const shape = (path) => {
        const art = new Path2D(path);
        c.fill(art);
        c.stroke(art);
    };
    c.save();
    c.scale(Math.max(.75, r / 20), Math.max(.75, r / 20));
    switch (kind) {
        case 'sting':
            shape('M24 0L-12 -10L-5 0L-12 10Z');
            break;
        case 'wave':
            c.fillStyle = '#178edb';
            shape('M-23 18Q-29 -18 0 -22Q26 -20 23 5Q9 -14 -1 -2Q-6 9 11 11L24 19Z');
            c.fillStyle = color;
            shape('M-23 18Q-29 -18 0 -22Q26 -20 23 5Q9 -14 -1 -2Q-14 -7 -17 12Z');
            break;
        case 'burn':
        case 'gust': {
            const g = c.createRadialGradient(6, -4, 1, 0, 0, 23);
            g.addColorStop(0, '#fffbd4');
            g.addColorStop(.4, kind === 'gust' ? '#ffda63' : '#ffb72f');
            g.addColorStop(1, kind === 'gust' ? '#f92a61' : '#c43817');
            c.fillStyle = g;
            shape('M23 0Q23 22 0 22Q-20 20 -20 9L-36 0L-19 -4Q-28 -17 -33 -19Q-12 -14 -8 -21Q22 -27 23 0Z');
            break;
        }
        case 'cloak':
            c.rotate(p.age * .22);
            shape('M0 -24L7 -7L24 0L7 7L0 24L-7 7L-24 0L-7 -7Z');
            break;
        case 'trap':
            c.rotate(p.age * .14);
            shape('M0 -24L6 -13L18 -18L15 -6L25 0L15 6L18 18L6 13L0 24L-6 13L-18 18L-15 6L-25 0L-15 -6L-18 -18L-6 -13Z');
            oval(c, 0, 0, 10, 10, '#258653');
            break;
        case 'ice':
            shape('M35 0L5 -13L-24 -7L-16 0L-24 7L5 13Z');
            c.fillStyle = '#fff';
            shape('M35 0L5 -13L-3 0Z');
            break;
        case 'hop':
            c.rotate(p.age * .45);
            c.fillStyle = '#f7c632';
            shape('M0 -23Q24 -23 24 0Q24 23 0 23Q-24 23 -24 0Q-24 -23 0 -23Z');
            for (let i = 0; i < 3; i++) {
                c.rotate(2 * Math.PI / 3);
                c.fillStyle = '#a83e7d';
                shape('M0 0L-6 -20Q15 -18 14 -5Z');
            }
            oval(c, 0, 0, 5, 5, '#fffac5');
            break;
    }
    c.restore();
    c.restore();
}
export function render(c, duel, extra = 0, reduced = false) {
    const time = duel.time + extra;
    const finish = duel.result && (!duel.player.hp || !duel.cpu.hp) ? Math.min(1, extra / 19) : 0;
    c.setTransform(c.canvas.width / WIDTH, 0, 0, c.canvas.height / HEIGHT, 0, 0);
    c.clearRect(0, 0, WIDTH, HEIGHT);
    atmosphere(c, time);
    scenery(c, duel);
    for (const p of duel.projectiles)
        glow(c, p.x, FLOOR, 96, p.move.color, .46);
    for (const f of [duel.cpu, duel.player]) {
        const hero = f === duel.player;
        const color = hero ? '#7aebff' : '#ffa298';
        if (f.hidden && !hero)
            continue;
        const floor = pillars.find(p => Math.abs(f.x - p.x) <= HALF_PILLAR && f.y <= p.y)?.y ?? FLOOR;
        // The collision point is near the shoulders. Keep snouts just touching at melee range.
        const offset = 32;
        const center = f.x - f.dir * offset;
        contactShadow(c, center, floor, Math.max(51, 101 - (floor - f.y) * .18));
        const kick = recoil(duel.bursts, f, extra);
        const drop = f.hp === 0 ? (floor - f.y) * finish * finish : 0;
        c.save();
        c.translate(f.x, f.y + drop);
        c.scale(f.dir, 1);
        c.globalAlpha = f.hidden ? .38 : 1;
        c.save();
        c.translate(-offset, 0);
        c.scale(.84, .84);
        dragon(c, f.dragon, time, f, kick, finish);
        c.restore();
        if (!finish)
            swing(c, f);
        c.restore();
        const state = f.root ? 'Snared' : f.slow ? 'Chilled' : f.burn ? 'Burn' :
            f.poison ? 'Poison' : f.hidden ? 'Hidden' : hero ? 'YOU' : 'CPU';
        if (!finish) {
            status(c, f, time);
            label(c, center, f.y < 300 ? f.y + 35 : f.y - 158, state, color);
        }
    }
    if (!finish)
        for (const shot of duel.projectiles)
            projectile(c, shot);
    for (const b of duel.bursts) {
        const age = 34 - b.life + extra;
        if (age >= 34)
            continue;
        impactFX(c, b, age, reduced);
        const dir = b.impact?.dir ?? 0;
        label(c, b.x - dir * 36, Math.max(149, b.y - 118 - age * 1.6), b.label, b.color, b.impact?.heavy ? 35 : 25);
    }
}
