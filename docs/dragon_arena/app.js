import { Duel, MAX_HP, ROUND, roster } from './engine.js';
import { camera, hitStop } from './effects.js';
import { dragon } from './dragon.js';
import { preview, render } from './render.js';
const get = (selector) => document.querySelector(selector);
const select = get('#select'), game = get('#game'), overlay = get('#overlay');
const stage = get('#preview');
const world = get('#world');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let freeze = 0, outro = 0;
const battle = get('#battle').getContext('2d');
const pauseButton = get('#pause'), again = get('#again'), sound = get('#sound');
const notice = get('#notice'), clock = get('#clock'), special = get('[data-key=special]');
const ranged = get('[data-key=ranged]');
const bars = Array.from(document.querySelectorAll('.life'));
let hero = 0, rival = 1;
let duel;
let paused = false, countdown = 0, specialBuffer = 0, rangedBuffer = 0;
let audio;
function beep(start, end, duration = .1) {
    if (!audio || sound.getAttribute('aria-pressed') === 'false')
        return;
    const voice = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime;
    voice.type = 'triangle';
    voice.frequency.setValueAtTime(start, t);
    voice.frequency.exponentialRampToValueAtTime(end, t + duration);
    gain.gain.setValueAtTime(.22, t);
    gain.gain.exponentialRampToValueAtTime(.001, t + duration);
    voice.connect(gain).connect(audio.destination);
    voice.start();
    voice.stop(t + duration);
}
sound.onclick = () => {
    sound.setAttribute('aria-pressed', String(sound.getAttribute('aria-pressed') !== 'true'));
    if (sound.getAttribute('aria-pressed') === 'true' && window.AudioContext) {
        audio ?? (audio = new AudioContext());
        void audio.resume();
        beep(350, 670);
    }
};
const full = get('#full');
full.hidden = !document.fullscreenEnabled;
full.onclick = () => {
    const toggle = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    toggle.catch(() => { full.hidden = true; });
};
const cards = roster.map((pick, i) => {
    const card = document.createElement('button');
    card.style.setProperty('--tint', pick.colors[1]);
    card.innerHTML = '<canvas width="220" height="154"></canvas><span>' + pick.name + '</span>';
    card.onclick = () => choose(i, rival === i ? hero : rival);
    const c = card.querySelector('canvas').getContext('2d');
    c.translate(34, 222);
    c.scale(1.67, 1.67);
    dragon(c, pick, 0);
    get('#roster').append(card);
    return card;
});
function choose(player, cpu) {
    hero = player;
    rival = cpu;
    get('#hero h2').textContent = roster[hero].name;
    get('#rival h2').textContent = roster[rival].name;
    cards.forEach((card, i) => {
        card.setAttribute('aria-pressed', String(i === hero));
        card.classList.toggle('opponent', i === rival);
    });
    document.querySelectorAll('.moves>div').forEach((box, i) => {
        const move = [roster[hero].basic, roster[hero].special, roster[hero].ranged][i];
        box.querySelector('b').textContent = move.name;
        box.querySelector('span').textContent = move.tip;
    });
}
document.querySelectorAll('.pick button').forEach((button, i) => {
    button.onclick = () => {
        const step = i % 2 ? 1 : -1;
        const next = (n) => (n + step + roster.length) % roster.length;
        let index = next(i < 2 ? hero : rival);
        if (index === (i < 2 ? rival : hero))
            index = next(index);
        if (i < 2)
            choose(index, rival);
        else
            choose(hero, index);
    };
});
choose(hero, rival);
const keys = {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', KeyJ: 'basic', KeyK: 'special', KeyL: 'ranged'
};
const held = new Map();
const pressed = new Set();
const buttons = Array.from(document.querySelectorAll('#pad button'));
function press(id, key) {
    if (key && duel && !paused && !duel.result) {
        held.set(id, key);
        pressed.add(key);
    }
    else
        held.delete(id);
    for (const b of buttons)
        b.classList.toggle('down', Array.from(held.values()).includes(b.dataset.key));
}
function clear() {
    specialBuffer = rangedBuffer = 0;
    held.clear();
    pressed.clear();
    press('');
}
for (const b of buttons) {
    b.onpointerdown = e => {
        e.preventDefault();
        b.setPointerCapture(e.pointerId);
        press(String(e.pointerId), b.dataset.key);
    };
    b.onlostpointercapture = b.onpointerup = b.onpointercancel = e => press(String(e.pointerId));
    b.onclick = e => {
        if (e.detail === 0 && duel && !paused)
            pressed.add(b.dataset.key);
    };
}
window.addEventListener('keydown', e => {
    if (!duel || duel.result || e.ctrlKey || e.altKey || e.metaKey)
        return;
    if (e.code === 'Escape' || e.code === 'KeyP') {
        if (!e.repeat)
            pause(!paused);
        return;
    }
    if (!paused && keys[e.code]) {
        e.preventDefault();
        if (!e.repeat)
            press(e.code, keys[e.code]);
    }
});
window.addEventListener('keyup', e => press(e.code));
window.addEventListener('blur', () => pause(true));
document.addEventListener('visibilitychange', () => { if (document.hidden)
    pause(true); });
function panel(title, action) {
    clear();
    overlay.hidden = false;
    pauseButton.hidden = true;
    notice.textContent = '';
    get('#overlay h2').textContent = title;
    again.textContent = action;
    again.focus({ preventScroll: true });
}
function pause(value) {
    if (!duel || duel.result || paused === value)
        return;
    paused = value;
    if (paused)
        panel('Paused', 'Resume');
    else {
        overlay.hidden = true;
        pauseButton.hidden = false;
    }
}
function start() {
    clear();
    if (window.AudioContext && sound.getAttribute('aria-pressed') === 'true') {
        audio ?? (audio = new AudioContext());
        void audio.resume();
    }
    duel = new Duel(roster[hero], roster[rival], get('#level').value, get('#hazards').checked);
    paused = false;
    countdown = 84;
    freeze = outro = pending = 0;
    world.style.transform = 'none';
    select.hidden = overlay.hidden = true;
    game.hidden = pauseButton.hidden = false;
    window.scrollTo(0, 0);
    beep(240, 460, .22);
    updateHud(duel);
}
get('#start').onclick = start;
pauseButton.onclick = () => pause(true);
again.onclick = () => paused ? pause(false) : start();
get('#change').onclick = () => {
    duel = undefined;
    paused = false;
    select.hidden = false;
    game.hidden = pauseButton.hidden = true;
    cards[hero].focus({ preventScroll: true });
};
function updateHud(match) {
    clock.textContent = String(Math.ceil((ROUND - match.time) / 60));
    [match.player, match.cpu].forEach((f, i) => {
        const bar = bars[i];
        bar.querySelector('strong').textContent = (i ? 'CPU' : 'You') + ' · ' + f.dragon.name;
        bar.querySelector('span').textContent = f.hp + ' HP';
        bar.querySelector('i').style.width = f.hp / MAX_HP * 100 + '%';
        const cd = f.cooldown ? (f.cooldown / 60).toFixed(1) + 's' : 'Ready';
        bar.querySelector('.special-status').textContent = f.dragon.special.name + ' · ' + cd;
        const rd = f.rangedCooldown ? (f.rangedCooldown / 60).toFixed(1) + 's' : 'Ready';
        bar.querySelector('.ranged-status').textContent = f.dragon.ranged.name + ' · ' + rd;
        if (!i) {
            special.classList.toggle('cool', !!f.cooldown);
            special.querySelector('small').textContent = f.cooldown ? cd : '';
            special.title = f.dragon.special.name + ' · ' + cd;
            special.setAttribute('aria-label', 'Special: ' + special.title);
            ranged.classList.toggle('cool', !!f.rangedCooldown);
            ranged.querySelector('small').textContent = f.rangedCooldown ? rd : '';
            ranged.title = f.dragon.ranged.name + ' · ' + rd;
            ranged.setAttribute('aria-label', 'Ranged: ' + ranged.title);
        }
    });
}
function tick(match) {
    if (countdown > 0) {
        countdown--;
        notice.textContent = countdown ? 'Ready?' : 'Fight!';
        if (!countdown)
            beep(320, 820, .2);
        return;
    }
    if (match.time === 18)
        notice.textContent = '';
    const down = (action) => pressed.has(action) || Array.from(held.values()).includes(action);
    // Let a quick tap during attack recovery fire at the next opportunity.
    if (pressed.has('special') && match.player.cooldown <= 12)
        specialBuffer = 35;
    if (pressed.has('ranged') && match.player.rangedCooldown <= 12)
        rangedBuffer = 35;
    const before = match.player.hp + match.cpu.hp;
    const jumps = match.player.jumps, cooldown = match.player.cooldown, rangedCooldown = match.player.rangedCooldown;
    match.step({
        move: Number(down('right')) - Number(down('left')), jump: pressed.has('jump'),
        basic: down('basic'), special: specialBuffer > 0, ranged: rangedBuffer > 0 || down('ranged')
    });
    pressed.clear();
    if (specialBuffer > 0)
        specialBuffer--;
    if (match.player.cooldown > cooldown)
        specialBuffer = 0;
    if (rangedBuffer > 0)
        rangedBuffer--;
    if (match.player.rangedCooldown > rangedCooldown) {
        rangedBuffer = 0;
        beep(780, 260, .15);
    }
    if (before > match.player.hp + match.cpu.hp)
        beep(155, 33, .19);
    else if (match.player.cooldown > cooldown)
        beep(660, 82, .32);
    else if (match.player.jumps > jumps)
        beep(260, 720, .14);
    if (!reduced.matches)
        freeze = hitStop(match.bursts);
    if (match.result) {
        clear();
        pauseButton.hidden = true;
        beep(260, match.result === 'You win!' ? 960 : 65, .6);
    }
}
let last = 0, pending = 0, lastHud = -1;
function frame(now) {
    if (!duel)
        preview(stage, [roster[hero], roster[rival]], now * .06);
    else if (!paused && overlay.hidden) {
        pending += Math.min(100, now - last);
        // Hold both fighters together on heavy contact. Keep queued button taps.
        while (pending >= 1000 / 60) {
            if (freeze > 0)
                freeze--;
            else if (duel.result)
                outro += .65;
            else
                tick(duel);
            pending -= 1000 / 60;
        }
        if (duel.time === 0 || Math.floor(duel.time / 4) !== lastHud || duel.result) {
            updateHud(duel);
            lastHud = Math.floor(duel.time / 4);
        }
        world.style.transform = camera(duel, outro, reduced.matches);
        render(battle, duel, outro, reduced.matches);
        if (duel.result && (outro >= 32 || reduced.matches || (duel.player.hp && duel.cpu.hp)))
            panel(duel.result, 'Rematch');
    }
    last = now;
    requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
