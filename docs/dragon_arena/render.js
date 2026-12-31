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
    const s = Math.min(w / 585, h / 224);
    picks.forEach((pick, i) => {
        c.save();
        c.translate(w * (i ? .71 : .29), h * .8);
        c.scale(i ? -s : s, s);
        oval(c, -10, 0, 98, 10, '#531a3345');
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
    const special = a.move === f.dragon.special;
    const kind = f.dragon.effect;
    const age = a.age - a.move.windup;
    const reach = a.move.reach;
    const color = f.dragon.colors[3];
    if (a.move === f.dragon.ranged) {
        const shot = f.dragon.ranged;
        // Show a growing charge at the mouth before the projectile leaves.
        if (age < 0) {
            const r = 4 + (a.age / a.move.windup) * 13;
            c.save();
            c.shadowColor = shot.color;
            c.shadowBlur = 20;
            oval(c, 46, -72, r, r, shot.color);
            oval(c, 46, -72, r * .48, r * .48, '#ffffe5');
            c.restore();
        }
        return;
    }
    if (age < 0) {
        if (special || a.move.windup >= 10)
            label(c, 0, -170, '!', '#ffdb42', 36);
        return;
    }
    if (special && (kind === 'trap' || kind === 'cloak'))
        return;
    const t = age / (a.move.dash ? 19 : 14);
    if (t >= 1)
        return;
    c.save();
    c.globalAlpha = Math.min(1, (1 - t) * 2);
    c.lineCap = 'round';
    c.shadowColor = color;
    c.shadowBlur = 12;
    c.translate(0, -54);
    if (special && kind === 'wave') {
        c.lineWidth = 14;
        c.strokeStyle = '#beffff';
        oval(c, 0, 28, reach * (.6 + .4 * t), 30 + 45 * t, '#1bcbff84');
        c.stroke();
    }
    else if (special && (kind === 'gust' || kind === 'ice')) {
        const flame = kind === 'gust';
        for (let i = 0; i < 45; i++) {
            const u = (i / 45 + t) % 1;
            oval(c, 63 + (reach - 63) * u, Math.sin(i * 43) * u * 65, 14 + u * 20, 10 + u * 12, i % 3 ? (flame ? '#ff6017' : '#78deff') : (flame ? '#ffec69' : '#fff'));
        }
    }
    else if (kind === 'sting' || kind === 'trap') {
        c.strokeStyle = kind === 'sting' ? '#72154a' : '#207046';
        const arc = new Path2D();
        arc.moveTo(-42, 15);
        arc.bezierCurveTo(-135, -164, 58, -172, reach - 6, 0);
        c.lineWidth = 14;
        c.stroke(arc);
        c.lineWidth = 7;
        c.strokeStyle = f.dragon.colors[0];
        c.stroke(arc);
        oval(c, reach, 0, 9, 12, color);
    }
    else {
        for (let i = 0; i < 3; i++) {
            c.strokeStyle = i === 1 ? '#fff7bb' : color;
            c.lineWidth = 9 - i * 2;
            c.beginPath();
            c.arc(30, 0, reach - 31 - i * 10, -1.4 + t * 2, .3 + t * 1.5);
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
    c.scale(r / 20, r / 20);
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
export function render(c, duel) {
    c.setTransform(c.canvas.width / WIDTH, 0, 0, c.canvas.height / HEIGHT, 0, 0);
    c.clearRect(0, 0, WIDTH, HEIGHT);
    scenery(c, duel);
    for (const f of [duel.cpu, duel.player]) {
        const hero = f === duel.player;
        const color = hero ? '#7aebff' : '#ffa298';
        if (f.hidden && !hero)
            continue;
        const floor = pillars.find(p => Math.abs(f.x - p.x) <= HALF_PILLAR && f.y <= p.y)?.y ?? FLOOR;
        // The collision point is near the shoulders. Keep snouts just touching at melee range.
        const offset = 32;
        const center = f.x - f.dir * offset;
        oval(c, center, floor, 68, 8, '#4f1e364d');
        c.save();
        c.translate(f.x, f.y);
        c.scale(f.dir, 1);
        c.globalAlpha = f.hidden ? .38 : f.stun && f.stun % 5 < 3 ? .55 : 1;
        c.save();
        c.translate(-offset, 0);
        c.scale(.84, .84);
        dragon(c, f.dragon, duel.time, f);
        c.restore();
        swing(c, f);
        c.restore();
        const state = f.root ? 'Snared' : f.slow ? 'Chilled' : f.burn ? 'Burn' :
            f.poison ? 'Poison' : f.hidden ? 'Hidden' : hero ? 'YOU' : 'CPU';
        label(c, center, Math.max(102, f.y - 144), state, color);
        if (f.root || f.slow)
            oval(c, center, f.y - 8, 52, 12, f.root ? '#6fbe3fed' : '#81deffe0');
    }
    for (const shot of duel.projectiles)
        projectile(c, shot);
    for (const b of duel.bursts) {
        const u = 1 - b.life / 34;
        for (let i = 0; i < 11; i++)
            oval(c, b.x + Math.sin(i * 4) * u * 100, b.y + Math.cos(i * 4) * u * 90, 6 * (1 - u), 6 * (1 - u), b.color);
        label(c, b.x, Math.max(112, b.y - 109 - u * 68), b.label, b.color, 26);
    }
}
