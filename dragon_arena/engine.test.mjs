import test from 'node:test';
import assert from 'node:assert/strict';
import { Duel, FLOOR, MAX_HP, ROUND, pillars, roster } from '../docs/dragon_arena/engine.js';
import { camera, hitStop, recoil } from '../docs/dragon_arena/effects.js';

function fixture(index = 0, distance = 100) {
  const duel = new Duel(roster[index], roster[(index+1)%8], 'Easy', false, () => .5);
  duel.player.x = 420;
  duel.cpu.x = 420 + distance;
  return duel;
}

function wait(duel, ticks) {
  for (let i = 0; i < ticks; i++) duel.step({}, {});
}

function attack(duel, key = 'basic') {
  duel.step({ [key]: true }, {});
  wait(duel,duel.player.dragon[key].windup-1);
}

test('each basic connects once and has a distinct effect', () => {
  const seen = new Set();
  roster.forEach((d,i) => {
    const duel = fixture(i);
    const { cpu, player } = duel;
    seen.add(d.basic.name);
    attack(duel);
    assert.equal(cpu.hp,MAX_HP-d.basic.damage);
    assert.equal(cpu.poison,i === 0 ? 180 : 0);
    assert.equal(cpu.burn,i === 2 ? 60 : 0);
    assert.equal(cpu.slow,i === 5 ? 35 : 0);
    if (i === 6) assert.ok(player.vy < 0 && player.impulse < 0);
    if (i === 7) assert.ok(cpu.impulse > 18);
    wait(duel,8);
    assert.equal(cpu.hp,MAX_HP-d.basic.damage);
  });
  assert.equal(seen.size,8);
});

test('a miss does no damage, and a jump clears a ground strike', () => {
  const duel = fixture(0,230);
  attack(duel);
  wait(duel,50);
  duel.cpu.x = duel.player.x + 100;
  duel.step({}, { jump:true });
  wait(duel,8);
  attack(duel);
  wait(duel,10);
  assert.equal(duel.cpu.hp,MAX_HP);
});

test('poison ticks for three seconds unless cured by touching the cactus', () => {
  for (const cure of [true,false]) {
    const duel = fixture();
    duel.time = 121; // Start just after the spawn tick so only the explicit cactus can cure.
    attack(duel);
    const hp = duel.cpu.hp;
    wait(duel,31);
    assert.equal(duel.cpu.hp,hp-1);
    if (cure) duel.cactus = duel.cpu.x;
    wait(duel,150);
    assert.equal(duel.cpu.poison,0);
    assert.equal(duel.cpu.hp,hp-(cure ? 1 : 6));
  }
});

test('dash, slam, frost and fire reach distant opponents and respect cooldown', () => {
  for (const index of [0,1,2,5,7]) {
    const duel = fixture(index,225);
    attack(duel,'special');
    wait(duel,20);
    assert.ok(duel.cpu.hp < MAX_HP);
    if (index === 5) assert.ok(duel.cpu.slow > 100);
    wait(duel,40);
    duel.step({special:true},{});
    assert.ok(duel.player.cooldown > 0);
    assert.equal(duel.player.attack,undefined);
    wait(duel,220);
    assert.equal(duel.player.cooldown,0);
  }
});

test('ambush, snare and three-hit combo', () => {
  const cloak = fixture(3);
  attack(cloak,'special');
  wait(cloak,20);
  assert.equal(cloak.player.hidden,100);
  attack(cloak);
  assert.equal(cloak.player.hidden,0);
  assert.equal(cloak.cpu.hp,MAX_HP-roster[3].basic.damage-14);

  const trap = fixture(4,145);
  attack(trap,'special');
  const x = trap.cpu.x;
  trap.step({},{move:1,jump:true});
  assert.ok(trap.cpu.root > 0);
  assert.equal(trap.cpu.x,x);
  assert.equal(trap.cpu.y,FLOOR);
  assert.equal(trap.player.root,0);
  wait(trap,70);
  assert.equal(trap.cpu.root,0);

  const zip = fixture(6,234);
  attack(zip,'special');
  wait(zip,28);
  assert.equal(zip.cpu.hp,MAX_HP-roster[6].special.damage*3);
});

test('jump through a pillar and land on it, double jump but never triple jump', () => {
  const duel = fixture();
  const f = duel.player;
  f.x = pillars[0].x;
  duel.step({jump:true},{});
  wait(duel,32);
  assert.equal(f.y,pillars[0].y);
  assert.equal(f.jumps,0);
  duel.step({jump:true},{});
  wait(duel,8);
  duel.step({jump:true},{});
  const vy = f.vy;
  duel.step({jump:true},{});
  assert.ok(f.vy > vy);
  assert.equal(f.jumps,2);
  wait(duel,60);
  assert.equal(f.jumps,0);
});

test('optional rocks give a warning and can be dodged', () => {
  const duel = fixture();
  duel.hazards = true;
  wait(duel,1110);
  assert.equal(duel.rock,duel.cpu.x);
  for(let n=0;n<90;n++) duel.step({},{move:1});
  assert.equal(duel.cpu.hp,MAX_HP);
  assert.equal(duel.rock,0);
  wait(duel,1200);
  assert.equal(duel.cpu.hp,MAX_HP-14);
});

test('simultaneous KO, timeout and frozen results', () => {
  const duel = fixture();
  duel.cpu.dragon = duel.player.dragon;
  duel.player.hp = duel.cpu.hp = 1;
  duel.step({basic:true},{basic:true});
  wait(duel,6);
  assert.equal(duel.result,'Draw!');
  wait(duel,50);
  assert.equal(duel.time,7);
  const timeout = fixture();
  timeout.cpu.hp--;
  timeout.time = ROUND-1;
  timeout.step({},{});
  assert.equal(timeout.result,'You win!');
});

test('each computer dragon can chase a player on either pillar and win', () => {
  for (const level of ['Easy','Normal','Hard']) {
    for (const cpu of roster) {
      for (const p of pillars) {
        let seed = 42;
        const duel = new Duel(roster[0],cpu,level,false,() => (seed = seed*16807%2147483647)/2147483647);
        duel.player.x = p.x;
        duel.player.y = p.y;
        for(let n=0;n<ROUND && !duel.result;n++) duel.step({});
        assert.equal(duel.cpu.hp,MAX_HP);
        assert.equal(duel.player.hp,0,level+' '+cpu.name+' pillar '+p.x);
        assert.equal(duel.result,'CPU wins!');
      }
    }
  }
});

test('all eight dragons have a unique ranged move that can hit from outside melee reach', () => {
  assert.equal(new Set(roster.flatMap(d => [d.basic.name,d.special.name,d.ranged.name])).size,24);
  roster.forEach((d,i) => {
    // Stay far enough away for every basic attack to miss, including Vine lash.
    const duel = fixture(i,285);
    const { player, cpu } = duel;
    attack(duel,'ranged');
    assert.equal(duel.projectiles.length,d.ranged.vertical.length,d.name);
    assert.equal(cpu.hp,MAX_HP,'the shot takes time to travel');
    assert.ok(player.rangedCooldown > 0);
    assert.equal(player.cooldown,0);
    for (let tick=0; tick<d.ranged.life && cpu.hp===MAX_HP; tick++) wait(duel,1);
    assert.ok(cpu.hp < MAX_HP,d.name);
    if (d.ranged.status) {
      const {key,duration} = d.ranged.status;
      assert.equal(cpu[key],duration,d.name);
    }
    assert.equal(player.hp,MAX_HP,'own projectiles cannot hurt their owner');
  });
});

test('ranged wind-up can be interrupted, but a released shot keeps flying', () => {
  const first = fixture(7);
  first.cpu.dragon = roster[3];
  first.step({ranged:true},{basic:true});
  wait(first,roster[7].ranged.windup);
  assert.equal(first.projectiles.length,0);
  assert.ok(first.player.hp < MAX_HP);
  const second = fixture(5,480);
  attack(second,'ranged');
  second.player.stun = 20;
  wait(second,28);
  assert.ok(second.cpu.hp < MAX_HP);
});

test('separate attack cooldowns, ranged priority over basic, and ranged recharge', () => {
  const duel = fixture(5,570);
  duel.step({ranged:true,basic:true},{});
  assert.equal(duel.player.attack.move,roster[5].ranged);
  wait(duel,45);
  duel.step({ranged:true},{});
  assert.equal(duel.player.attack,undefined);
  duel.step({special:true},{});
  assert.equal(duel.player.attack.move,roster[5].special);
  assert.ok(duel.player.rangedCooldown > 0 && duel.player.cooldown > 0);
  wait(duel,roster[5].ranged.recharge);
  duel.step({ranged:true},{});
  assert.equal(duel.player.attack.move,roster[5].ranged);
  assert.ok(duel.player.cooldown > 0);
});

test('a dragon can jump over a horizontal projectile and fire from a pillar', () => {
  const duel = fixture(0,380);
  duel.cpu.x = 780;
  attack(duel,'ranged');
  duel.step({},{jump:true});
  wait(duel,12);
  duel.step({},{jump:true});
  wait(duel,40);
  assert.equal(duel.cpu.hp,MAX_HP);
  assert.equal(duel.projectiles.length,0);

  const air = fixture(5,550);
  air.player.x = pillars[0].x;
  air.cpu.x = pillars[1].x;
  air.player.y = air.cpu.y = pillars[0].y;
  attack(air,'ranged');
  wait(air,30);
  assert.ok(air.cpu.hp < MAX_HP);
});

test('mirage spreads two bolts, bramble arcs, zippy disc returns without self-damage', () => {
  const fan = fixture(3,370);
  attack(fan,'ranged');
  assert.equal(fan.projectiles.length,2);
  wait(fan,6);
  assert.ok(fan.projectiles[0].y < fan.projectiles[1].y);
  const lob = fixture(4,530);
  attack(lob,'ranged');
  assert.ok(lob.projectiles[0].vy < 0);
  wait(lob,21);
  assert.ok(lob.projectiles[0].vy > 0,'gravity makes it fall');
  const disc = fixture(6,550);
  attack(disc,'ranged');
  wait(disc,19);
  assert.ok(disc.projectiles[0].vx < 0);
  wait(disc,25);
  assert.equal(disc.projectiles.length,0);
  assert.equal(disc.player.hp,MAX_HP);
});

test('CPU can fire each of the eight ranged attacks at a visible distant target', () => {
  for (const level of ['Easy','Normal','Hard']) {
    for (const d of roster) {
      const duel = new Duel(roster[0],d,level,false,() => .1);
      duel.player.x = 330;
      duel.cpu.x = 650;
      for (let n=0; n<50 && !duel.projectiles.some(p=>p.owner===duel.cpu); n++) duel.step({});
      assert.ok(duel.projectiles.some(p=>p.owner===duel.cpu),level+' '+d.name);
    }
  }
});

test('hard CPU evades an incoming shot', () => {
  const duel = fixture(0,300);
  duel.level = 'Hard';
  attack(duel,'ranged');
  for (let i=0;i<20 && !duel.cpu.jumps;i++) duel.step({});
  assert.ok(duel.cpu.jumps);
});


test('only direct hits cause recoil and only heavy hits add presentation time', () => {
  const jab = fixture();
  attack(jab);
  assert.equal(jab.bursts[0].impact.element,'sting');
  assert.ok(recoil(jab.bursts,jab.cpu,0) > 0);
  assert.equal(recoil(jab.bursts,jab.player,0),0);
  assert.equal(hitStop(jab.bursts),0);
  wait(jab,30);
  assert.ok(jab.bursts.some(b => !b.impact && b.label === '−1'));
  assert.equal(recoil(jab.bursts,jab.cpu,0),0);
  const heavy = fixture(1);
  attack(heavy,'special');
  assert.equal(hitStop(heavy.bursts),4);
  assert.equal(recoil(heavy.bursts,heavy.cpu,0),1);
  assert.equal(recoil(heavy.bursts,heavy.cpu,20),0);
  const previous = { ...heavy.bursts[0], life: 8 };
  assert.equal(recoil([previous,...heavy.bursts],heavy.cpu,0),1);
  wait(heavy,1);
  assert.equal(hitStop(heavy.bursts),0);
});

test('projectile impact remembers its source after the shot has disappeared', () => {
  const duel = fixture(5,300);
  attack(duel,'ranged');
  wait(duel,15);
  assert.equal(duel.projectiles.length,0);
  assert.equal(duel.bursts[0].impact.element,'ice');
  assert.equal(duel.bursts[0].impact.dir,1);
  assert.equal(duel.bursts[0].impact.target,duel.cpu);
});

test('camera honors reduced motion and never reveals a hidden rival through tracking', () => {
  const duel = fixture(1);
  attack(duel);
  assert.equal(camera(duel,0,true),'none');
  duel.cpu.hidden = 60;
  const pose = camera(duel,0,false);
  duel.cpu.x += 100;
  duel.cpu.y = 202;
  assert.equal(camera(duel,0,false),pose);
  duel.cpu.hidden = 0;
  assert.notEqual(camera(duel,0,false),pose);
});
