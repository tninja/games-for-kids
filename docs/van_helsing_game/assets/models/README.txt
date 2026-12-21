Optional Skeletal 3D .glb Model Override Folder
===============================================

Drop any rigged .glb character, monster, or gothic prop model into this folder
(e.g. van_helsing.glb, dracula.glb, silver_werewolf.glb) and register it in
manifest.json, then run:
  npm run build:van_helsing_game

Example manifest.json:
{
  "van_helsing": { "url": "assets/models/van_helsing.glb", "targetHeight": 1.85, "rotationY": 0, "idleClip": "Idle" },
  "dracula": { "url": "assets/models/dracula.glb", "targetHeight": 2.35, "idleClip": "Hover" },
  "silver_werewolf": { "url": "assets/models/silver_werewolf.glb", "targetHeight": 2.30 }
}

Supported slots (11):
  van_helsing, silver_werewolf, anna, carl, monster,
  hyde, marishka, aleera, verona, dracula, stagecoach

When manifest.json is empty ({}), the game renders its built-in Lathe/Extrude
sculpted 3D gothic rigs with zero extra network requests or 404 errors.
