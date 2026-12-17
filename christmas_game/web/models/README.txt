Optional 3D .glb Model Override Folder
======================================

Drop any .glb character or prop model into this folder (for example saber.glb)
and add an entry to manifest.json, then run:
  npm run build:christmas_game

Example manifest.json:
{
  "saber": { "url": "models/saber.glb", "targetHeight": 1.35, "rotationY": 0 },
  "santa": { "url": "models/santa.glb", "targetHeight": 3.0 },
  "sleigh": { "url": "models/sleigh.glb", "targetHeight": 2.4 }
}

Supported slots:
  saber, rudolph, hippo, santa, sleigh, grinch,
  sonic, tails, knuckles, amy,
  charmander, jigglypuff, mewtwo, tom, jerry

When manifest.json is empty ({}), the game uses its built-in sculpted 3D models
with zero extra network requests or 404 errors.
