import { fade } from "./symphony";

// Tool states count down from 1. Sampling their phase keeps rendering independent
// of frame rate and never postpones the simulation's hit or projectile.
export function actionPose(remaining: number, dig: boolean) {
  const t = 1-remaining;
  const press = fade(t,0,0.25)*(1-fade(t,0.26,0.68));
  const release = fade(t,0.22,0.56)*(1-fade(t,0.58,1));
  return dig ? { lean: 0.24*press-0.055*release, arm: 0.42*press-1.08*release, hop: 0 } :
    { lean: -0.09*press+0.14*release, arm: -1.38*press-0.52*release, hop: 0.09*release };
}
