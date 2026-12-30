// Coordinates are normalized, so progress survives resizing and rotation.
export interface Point { x: number; y: number }
export interface Seed extends Point { awake: boolean }
export const SEED_POSITIONS: readonly Point[] = [
  {x:.14,y:.25}, {x:.39,y:.22}, {x:.65,y:.25}, {x:.85,y:.28},
  {x:.23,y:.43}, {x:.51,y:.39}, {x:.78,y:.45}, {x:.10,y:.62},
  {x:.36,y:.60}, {x:.63,y:.59}, {x:.88,y:.65}, {x:.49,y:.78}
];
export const makeSeeds = (): Seed[] => SEED_POSITIONS.map(p => ({...p, awake:false}));
export const clamp = (v:number, min:number, max:number) => Math.max(min,Math.min(max,v));
export function distanceToSegment(p:Point, a:Point, b:Point):number {
  const dx=b.x-a.x, dy=b.y-a.y;
  const t = dx || dy ? clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy),0,1) : 0;
  return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);
}
export function awakenSeeds(seeds:Seed[], a:Point, b:Point, width:number, height:number, radius:number):Seed[] {
  const scale = (p:Point) => ({x:p.x*width,y:p.y*height});
  const start=scale(a), end=scale(b);
  return seeds.filter(seed => {
    if(seed.awake || distanceToSegment(scale(seed), start, end)>radius) return false;
    seed.awake=true;
    return true;
  });
}
export function phase(count:number):number { return count>=12?3:count>=8?2:count>=4?1:0; }
export function nearestSleepingSeed(seeds:Seed[], p:Point, width:number,height:number):Seed|undefined {
  let result:Seed|undefined, best=Infinity;
  for(const s of seeds) if(!s.awake) {
    const d=Math.hypot((s.x-p.x)*width,(s.y-p.y)*height);
    if(d<best){best=d;result=s;}
  }
  return result;
}
export function randomFrom(seed:number):()=>number {
  return () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
}
