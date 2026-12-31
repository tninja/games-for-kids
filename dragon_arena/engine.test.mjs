import test from 'node:test';
import assert from 'node:assert/strict';
import { Duel, FLOOR, MAX_HP, ROUND, pillars, roster } from '../docs/dragon_arena/engine.js';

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
