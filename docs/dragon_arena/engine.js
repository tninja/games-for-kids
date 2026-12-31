// Distances use arena coordinates. All times are in fixed 1/60 second ticks.
export const WIDTH = 1100, HEIGHT = 540, FLOOR = 464, ROUND = 90 * 60;
export const pillars = [{ x: 275, y: 342 }, { x: 825, y: 342 }];
export const HALF_PILLAR = 85;
export const roster = [
    {
        name: 'Briar', effect: 'sting', colors: ['#ffb533', '#b94a27', '#fff4a3', '#ca3674'], speed: 5.6,
        basic: { name: 'Barb jab', tip: 'Poisons for 3 seconds.', reach: 131, damage: 6, push: 7, windup: 7, recovery: 26 },
        special: { name: 'Scorpion rush', tip: 'Dash in with a long venom sting.', reach: 145, damage: 13, push: 14, windup: 10, recovery: 32, dash: 14 },
        ranged: { name: 'Venom dart', tip: 'Fast dart that poisons for 1.5s.', reach: 510, damage: 5, push: 3, windup: 10, recovery: 18, recharge: 102, speed: 16, radius: 9, life: 30, vertical: [0], status: { key: 'poison', duration: 90 }, color: '#baf84b' }
    },
    {
        name: 'Reefback', effect: 'wave', colors: ['#32d6db', '#245594', '#abffe9', '#3884ff'], speed: 4.7,
        basic: { name: 'Tail whip', tip: 'A slow, powerful sweep.', reach: 159, damage: 13, push: 15, windup: 15, recovery: 32 },
        special: { name: 'Tidal slam', tip: 'Blast both sides with a shockwave.', reach: 255, damage: 19, push: 20, windup: 19, recovery: 32 },
        ranged: { name: 'Breaker wave', tip: 'Wide water surge pushes rivals away.', reach: 525, damage: 9, push: 13, windup: 17, recovery: 22, recharge: 114, speed: 11, radius: 25, life: 44, vertical: [0], color: '#62ecff' }
    },
    {
        name: 'Kiln', effect: 'burn', colors: ['#ff693a', '#a62144', '#ffe174', '#ffb224'], speed: 5.3,
        basic: { name: 'Sear swipe', tip: 'Burns for 1 second.', reach: 115, damage: 7, push: 6, windup: 6, recovery: 27 },
        special: { name: 'Blazing dash', tip: 'Send your rival flying in flames.', reach: 120, damage: 16, push: 21, windup: 11, recovery: 33, dash: 17 },
        ranged: { name: 'Cinder ball', tip: 'Heavy fireball burns on contact.', reach: 460, damage: 7, push: 6, windup: 13, recovery: 20, recharge: 110, speed: 12, radius: 19, life: 36, vertical: [0], status: { key: 'burn', duration: 60 }, color: '#ff9635' }
    },
    {
        name: 'Mirage', effect: 'cloak', colors: ['#be85ff', '#592e9c', '#ffeda5', '#fc63c6'], speed: 6.1,
        basic: { name: 'Fang snap', tip: 'Bite quickly at close range.', reach: 111, damage: 6, push: 5, windup: 4, recovery: 18 },
        special: { name: 'Vanish', tip: 'Hide for 2s. Bite to ambush!', reach: 0, damage: 0, push: 0, windup: 2, recovery: 10 },
        ranged: { name: 'Twin sparks', tip: 'Two magic bolts fan out at different heights.', reach: 475, damage: 5, push: 4, windup: 8, recovery: 16, recharge: 96, speed: 14, radius: 11, life: 32, vertical: [-2.5, 1.4], color: '#e38dff' }
    },
    {
        name: 'Bramble', effect: 'trap', colors: ['#87d83c', '#167363', '#ffffa2', '#fb6174'], speed: 5.2,
        basic: { name: 'Vine lash', tip: 'Whip from far away.', reach: 184, damage: 9, push: 7, windup: 10, recovery: 29 },
        special: { name: 'Snaptrap', tip: 'Plant a snare ahead to pin a rival.', reach: 184, damage: 11, push: 0, windup: 9, recovery: 27 },
        ranged: { name: 'Thorn seed', tip: 'Lob a spiky seed that briefly roots rivals.', reach: 475, damage: 8, push: 0, windup: 15, recovery: 22, recharge: 120, speed: 13, radius: 16, life: 39, vertical: [-4], gravity: .28, status: { key: 'root', duration: 35 }, color: '#c1ff57' }
    },
    {
        name: 'Sleet', effect: 'ice', colors: ['#98dfff', '#5c63c5', '#ffffff', '#92faff'], speed: 5.4,
        basic: { name: 'Chill claw', tip: 'Briefly slows your rival.', reach: 126, damage: 9, push: 7, windup: 8, recovery: 25 },
        special: { name: 'Polar breath', tip: 'Blow a freezing cone of frost.', reach: 274, damage: 13, push: 10, windup: 14, recovery: 31 },
        ranged: { name: 'Ice lance', tip: 'A long, fast shard slows your rival.', reach: 690, damage: 7, push: 4, windup: 13, recovery: 20, recharge: 108, speed: 22, radius: 10, life: 30, vertical: [0], status: { key: 'slow', duration: 85 }, color: '#b8f4ff' }
    },
    {
        name: 'Zippy', effect: 'hop', colors: ['#ffdb42', '#703364', '#fff7c4', '#ef54a4'], speed: 6.5,
        basic: { name: 'Chomp & hop', tip: 'Bite and bounce back.', reach: 114, damage: 9, push: 4, windup: 5, recovery: 21 },
        special: { name: 'Zip combo', tip: 'Zoom in for three quick bites.', reach: 119, damage: 6, push: 4, windup: 6, recovery: 36, dash: 18 },
        ranged: { name: 'Buzz disc', tip: 'Quick spinning disc flies out and comes back.', reach: 370, damage: 8, push: 5, windup: 6, recovery: 15, recharge: 90, speed: 17, radius: 16, life: 40, vertical: [0], returnAt: 19, color: '#ffe163' }
    },
    {
        name: 'Regalia', effect: 'gust', colors: ['#ee4272', '#811955', '#ffdb69', '#ffd15c'], speed: 4.6,
        basic: { name: 'Wing gust', tip: 'Push your rival back.', reach: 172, damage: 10, push: 18, windup: 12, recovery: 32 },
        special: { name: 'Fire sweep', tip: 'Scorch a wide area ahead.', reach: 300, damage: 19, push: 15, windup: 21, recovery: 35 },
        ranged: { name: 'Royal comet', tip: 'Slow, giant blazing orb with strong knockback.', reach: 510, damage: 13, push: 17, windup: 23, recovery: 28, recharge: 145, speed: 9, radius: 30, life: 53, vertical: [0], color: '#ff7373' }
    }
];
export const COOLDOWN = 270, MAX_HP = 160;
export class Fighter {
    constructor(dragon, x, dir) {
        this.dragon = dragon;
        this.x = x;
        this.dir = dir;
        this.hp = MAX_HP;
        this.y = FLOOR;
        this.vy = 0;
        this.impulse = 0;
        this.steps = 0;
        this.jumps = 0;
        this.stun = 0;
        this.poison = 0;
        this.burn = 0;
        this.slow = 0;
        this.root = 0;
        this.hidden = 0;
        this.cooldown = 0;
        this.rangedCooldown = 0;
    }
}
const EDGE = 113, SEPARATION = 87;
const clamp = (x) => Math.min(WIDTH - EDGE, Math.max(EDGE, x));
const delay = { Easy: 30, Normal: 16, Hard: 9 };
export class Duel {
    constructor(player, cpu, level, hazards = false, random = Math.random) {
        this.level = level;
        this.hazards = hazards;
        this.random = random;
        this.time = 0;
        this.result = '';
        this.bursts = [];
        this.traps = [];
        this.projectiles = [];
        this.cactus = 0;
        this.rock = 0;
        this.decision = 0;
        this.direction = 0;
        this.lastSeen = WIDTH / 2;
        this.player = new Fighter(player, 345, 1);
        this.cpu = new Fighter(cpu, 755, -1);
    }
    think() {
        const { player, cpu, level } = this;
        if (this.time < this.decision)
            return { move: this.direction };
        this.decision = this.time + delay[level];
        if (!player.hidden)
            this.lastSeen = player.x;
        const cure = cpu.poison && this.cactus && Math.abs(cpu.x - this.cactus) < 290;
        const dx = (cure ? this.cactus : this.lastSeen) - cpu.x;
        const distance = Math.abs(dx), reach = cpu.dragon.basic.reach;
        const onPillar = pillars.some(p => cpu.y === p.y);
        const above = !player.hidden && player.y < cpu.y - 88;
        const below = !player.hidden && player.y > cpu.y + 88;
        this.direction = distance > (cure ? 10 : reach * .69) ? Math.sign(dx) : 0;
        if ((below || cure) && onPillar)
            this.direction = cpu.x < WIDTH / 2 ? 1 : -1;
        const danger = this.rock && Math.abs(cpu.x - this.rock) < 95;
        if (danger && level !== 'Easy')
            this.direction = cpu.x < WIDTH / 2 ? 1 : -1;
        if (cure || player.hidden)
            return { move: this.direction };
        // Jump over an incoming visible shot when there's enough time to react.
        const shot = this.projectiles.find(p => p.owner === player && (cpu.x - p.x) * p.vx > 0
            && Math.abs(cpu.x - p.x) < Math.abs(p.vx) * 16 + 42
            && Math.abs(cpu.y - 58 - p.y) < p.move.radius + 45);
        if (shot && !cpu.jumps && !cpu.attack && level !== 'Easy'
            && this.random() < (level === 'Hard' ? .84 : .42)) {
            return { move: this.direction, jump: true };
        }
        // Read a visible wind-up, then stay out of reach until the recovery window.
        const incoming = player.attack;
        if (level !== 'Easy' && incoming && !incoming.hits && !cpu.attack && !above && !below
            && incoming.move !== player.dragon.ranged && incoming.age < incoming.move.windup + 5 && distance < incoming.move.reach + 75
            && this.random() < (level === 'Hard' ? .86 : .4)) {
            this.direction = -Math.sign(dx);
            return { move: this.direction, jump: !cpu.jumps && (distance < incoming.move.reach || !!incoming.move.dash) };
        }
        const dodge = level === 'Hard' && player.attack && distance < 155 && this.random() < .12;
        const jump = (above || dodge) && cpu.jumps === 0;
        const special = cpu.dragon.special;
        const range = special.dash ? special.reach + special.dash * 10 : special.reach || 320;
        const attack = !above && !below && this.random() < ({ Easy: .52, Normal: .78, Hard: 1 })[level];
        const ranged = attack && !cpu.rangedCooldown && !cpu.hidden && !cpu.attack
            && distance > reach + 45 && distance <= cpu.dragon.ranged.reach
            && Math.abs(player.y - cpu.y) < 65
            && this.random() < ({ Easy: .3, Normal: .6, Hard: .86 })[level];
        return {
            move: ranged ? 0 : this.direction, jump: jump && !ranged, ranged,
            special: !ranged && attack && !cpu.cooldown && distance <= range && this.random() < .72,
            basic: attack && distance <= reach
        };
    }
    advance(f, other, input) {
        for (const key of ['cooldown', 'rangedCooldown', 'poison', 'burn', 'slow', 'root', 'hidden', 'stun']) {
            if (f[key] > 0) {
                f[key]--;
                if ((key === 'poison' || key === 'burn') && f[key] % 30 === 0)
                    this.damage(f, key === 'poison' ? 1 : 2, key === 'poison' ? '#bcff57' : '#ff9d56');
            }
        }
        if (!f.attack && !f.stun) {
            if (!other.hidden && other.x !== f.x)
                f.dir = Math.sign(other.x - f.x);
            if (input.jump && f.jumps < 2 && !f.root) {
                f.vy = -14;
                f.jumps++;
            }
            const special = input.special && !f.cooldown;
            const ranged = !special && input.ranged && !f.rangedCooldown;
            if (special || ranged || input.basic) {
                const move = special ? f.dragon.special : ranged ? f.dragon.ranged : f.dragon.basic;
                f.attack = { move, age: 0, hits: 0, ambush: f.hidden > 0 };
                if (special)
                    f.cooldown = COOLDOWN;
                if (ranged)
                    f.rangedCooldown = f.dragon.ranged.recharge;
                f.hidden = 0;
            }
        }
        const attack = f.attack;
        let vx = (input.move || 0) * f.dragon.speed * (f.slow ? .45 : 1);
        if (attack) {
            const { move, hits } = attack;
            const active = ++attack.age - move.windup;
            vx *= .3;
            if (move.dash && !hits && active >= 0 && active < 13)
                vx = move.dash * f.dir;
            // A missed strike takes longer to recover from.
            if (active >= move.recovery + (hits ? 0 : 10))
                f.attack = undefined;
        }
        if (f.stun || f.root)
            vx = 0;
        f.steps = vx;
        f.x = clamp(f.x + vx + f.impulse);
        f.impulse *= .87;
        const previous = f.y;
        f.vy += .68;
        f.y += f.vy;
        if (f.y < 202) {
            f.y = 202;
            f.vy = 0;
        }
        const platform = pillars.find(p => Math.abs(f.x - p.x) <= HALF_PILLAR && previous <= p.y && f.y >= p.y);
        if (platform || f.y >= FLOOR) {
            f.y = platform?.y ?? FLOOR;
            f.vy = f.jumps = 0;
        }
        else if (!f.jumps)
            f.jumps = 1;
    }
    damage(target, amount, color = '#fff7d1', impact) {
        target.hp = Math.max(0, target.hp - amount);
        this.bursts.push({ x: target.x, y: target.y - 65, color, label: '−' + amount, life: 34, impact });
    }
    strike(f, target) {
        const attack = f.attack;
        if (!attack)
            return;
        const { move, age, hits, ambush } = attack;
        const active = age - move.windup;
        const effect = f.dragon.effect, special = move === f.dragon.special;
        const combo = special && effect === 'hop';
        if (active < 0 || active > (combo ? 26 : move.dash ? 12 : 5) || hits >= (combo ? 3 : 1))
            return;
        if (move === f.dragon.ranged) {
            const shot = f.dragon.ranged;
            for (const vy of shot.vertical) {
                this.projectiles.push({ owner: f, move: shot, x: f.x + f.dir * 46, y: f.y - 72,
                    vx: f.dir * shot.speed, vy, age: 0 });
            }
            attack.hits++;
            return;
        }
        if (special && effect === 'cloak') {
            f.hidden = 120;
            attack.hits++;
            return;
        }
        if (special && effect === 'trap') {
            const x = clamp(f.x + f.dir * 145);
            const pillar = pillars.find(p => Math.abs(x - p.x) <= HALF_PILLAR && f.y <= p.y);
            this.traps.push({ x, y: pillar?.y ?? FLOOR, owner: f, life: 205 });
            attack.hits++;
            return;
        }
        if (combo && hits && active % 6 !== 0)
            return;
        const dx = (target.x - f.x) * f.dir;
        const wave = special && effect === 'wave';
        if (Math.abs(target.y - f.y) > (special ? 102 : 78) || Math.abs(dx) > move.reach || (!wave && dx < -24))
            return;
        attack.hits++;
        this.damage(target, move.damage + (ambush ? 14 : 0), '#fff7d1', {
            target, element: effect, dir: Math.sign(target.x - f.x || f.dir),
            heavy: ambush || (special && (!combo || attack.hits === 3)) || move.push >= 14
        });
        target.hidden = 0;
        target.stun = combo ? 8 : 11;
        target.impulse = combo && attack.hits < 3 ? 0 : Math.sign(target.x - f.x || f.dir) * (ambush ? 19 : move.push * 1.25);
        if (move.push >= 14 || ambush)
            target.vy = -6;
        if (effect === 'sting')
            target.poison = 180;
        if (effect === 'burn')
            target.burn = 60;
        if (effect === 'ice')
            target.slow = special ? 135 : 35;
        if (effect === 'hop' && !special) {
            f.impulse = -10 * f.dir;
            f.vy = -5;
        }
    }
    flyProjectiles() {
        this.projectiles = this.projectiles.filter(p => {
            const { move } = p;
            if (p.age++ >= move.life)
                return false;
            if (p.age === move.returnAt)
                p.vx = -p.vx;
            const target = p.owner === this.player ? this.cpu : this.player;
            // Test the whole flight segment in the target's normalized body ellipse.
            const rx = 42 + move.radius, ry = 42 + move.radius;
            const x = (p.x - (target.x - target.dir * 20)) / rx;
            const y = (p.y - (target.y - 58)) / ry;
            const dx = p.vx / rx, dy = p.vy / ry;
            const t = Math.max(0, Math.min(1, -(x * dx + y * dy) / (dx * dx + dy * dy)));
            p.x += p.vx;
            p.y += p.vy;
            p.vy += move.gravity || 0;
            if ((x + dx * t) ** 2 + (y + dy * t) ** 2 <= 1) {
                this.damage(target, move.damage, move.color, {
                    target, element: p.owner.dragon.effect, dir: Math.sign(p.vx), heavy: move.push >= 12
                });
                target.hidden = 0;
                target.stun = Math.max(target.stun, 7);
                target.impulse = Math.sign(p.vx) * move.push;
                if (move.status) {
                    const { key, duration } = move.status;
                    target[key] = Math.max(target[key], duration);
                    if (key === 'root')
                        target.impulse = 0;
                }
                return false;
            }
            // Pillars are pass-through platforms, but a shot expires at the arena edge/floor.
            return p.x >= 0 && p.x <= WIDTH && p.y >= 0 && p.y < FLOOR;
        });
    }
    step(input, opponent) {
        if (this.result)
            return;
        opponent ?? (opponent = this.think());
        this.time++;
        this.bursts = this.bursts.filter(b => --b.life > 0);
        const a = this.player, b = this.cpu;
        this.advance(a, b, input);
        this.advance(b, a, opponent);
        // Keep bodies apart on the same level, but allow jumping over a rival.
        if (Math.abs(a.y - b.y) < 73 && Math.abs(a.x - b.x) < SEPARATION) {
            const left = a.x <= b.x ? a : b, right = left === a ? b : a;
            left.x = Math.max(EDGE, Math.min(WIDTH - EDGE - SEPARATION, (left.x + right.x - SEPARATION) / 2));
            right.x = left.x + SEPARATION;
        }
        this.strike(a, b);
        this.strike(b, a);
        this.flyProjectiles();
        // Resolve both strikes before interrupting a wind-up so simultaneous KOs are fair.
        for (const f of [a, b]) {
            if (f.stun)
                f.attack = undefined;
            if (this.cactus && f.poison && Math.abs(f.x - this.cactus) < 47 && f.y > FLOOR - 60) {
                f.poison = this.cactus = 0;
                this.bursts.push({ x: f.x, y: f.y - 90, label: 'Cured!', color: '#beff76', life: 34 });
            }
        }
        this.traps = this.traps.filter(t => {
            const victim = t.owner === a ? b : a;
            if (Math.abs(victim.x - t.x) < 60 && Math.abs(victim.y - t.y) < 58) {
                this.damage(victim, t.owner.dragon.special.damage, '#cbfa68', {
                    target: victim, element: 'trap', dir: t.owner.dir, heavy: false
                });
                victim.root = 68;
                victim.impulse = 0;
                return false;
            }
            return --t.life > 0;
        });
        if (this.time % 420 === 120)
            this.cactus = Math.round(120 + this.random() * 860);
        if (this.hazards && this.time % 1200 === 1110)
            this.rock = this.random() < .5 ? a.x : b.x;
        if (this.rock && this.time % 1200 === 0) {
            for (const f of [a, b])
                if (Math.abs(f.x - this.rock) < 76)
                    this.damage(f, 14, '#ffe8bf', { target: f, element: 'rock', dir: -f.dir, heavy: true });
            this.rock = 0;
        }
        if (!a.hp || !b.hp || this.time >= ROUND)
            this.result = a.hp === b.hp ? 'Draw!' : a.hp > b.hp ? 'You win!' : 'CPU wins!';
    }
}
