import test from 'node:test';
import assert from 'node:assert/strict';
import {awakenSeeds, makeSeeds, phase, nearestSleepingSeed, distanceToSegment, randomFrom} from '../docs/world_of_light/engine.js';

test('fresh garden contains twelve distinct sleeping seeds',()=>{
  const seeds=makeSeeds();
  assert.equal(seeds.length,12);
  assert.equal(new Set(seeds.map(s=>s.x+','+s.y)).size,12);
  assert.ok(seeds.every(s=>!s.awake));
  seeds[0].awake=true;
  assert.ok(makeSeeds().every(s=>!s.awake));
});
test('a tap activates a seed at most once',()=>{
  const seeds=makeSeeds(),p=seeds[0];
  assert.deepEqual(awakenSeeds(seeds,p,p,1000,700,20),[p]);
  assert.equal(awakenSeeds(seeds,p,p,1000,700,20).length,0);
});
test('fast drag crosses seeds even without intermediate pointer events',()=>{
  const seeds=makeSeeds(), a={x:0,y:.25},b={x:1,y:.25};
  assert.equal(awakenSeeds(seeds,a,b,1000,500,22).length,4);
  assert.ok(!seeds[4].awake);
});
test('hit radius is measured in screen pixels, not normalized coordinates',()=>{
  const seed={x:.5,y:.5,awake:false};
  const p={x:.5,y:.54};
  assert.equal(awakenSeeds([seed],p,p,400,1000,25).length,0);
  assert.equal(awakenSeeds([seed],p,p,1000,400,25).length,1);
});
test('phase changes only at four, eight and twelve seeds',()=>{
  assert.deepEqual([0,3,4,7,8,11,12].map(phase),[0,0,1,1,2,2,3]);
});
test('keyboard target ignores already awoken seeds and ends when all awake',()=>{
  const seeds=makeSeeds(),p=seeds[0];
  assert.equal(nearestSleepingSeed(seeds,p,500,400),p);
  p.awake=true;
  assert.notEqual(nearestSleepingSeed(seeds,p,500,400),p);
  for(const s of seeds)s.awake=true;
  assert.equal(nearestSleepingSeed(seeds,p,500,400),undefined);
});
test('segment clamps to its ends and handles zero length',()=>{
  assert.equal(distanceToSegment({x:3,y:4},{x:0,y:0},{x:0,y:0}),5);
  assert.equal(distanceToSegment({x:5,y:4},{x:0,y:0},{x:2,y:0}),5);
  assert.equal(distanceToSegment({x:1,y:4},{x:0,y:0},{x:2,y:0}),4);
});
test('procedural random generator is deterministic and bounded',()=>{
  const a=randomFrom(42),b=randomFrom(42);
  for(let i=0;i<100;i++){const v=a();assert.equal(v,b());assert.ok(v>=0&&v<1);}
});
