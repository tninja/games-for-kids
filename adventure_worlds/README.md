# Adventure Worlds

A small, illustrated with original SVG scenes, playable 2D bilingual story RPG. Five worlds (including *The Flames of Hope*), twelve scenes each; beginner Chinese with tone-marked pinyin above words, English on request, optional Mandarin browser speech. Players steer their hero and companion across live 2D story maps (tap-to-move, virtual joystick, or WASD/Arrows), collect Chinese vocabulary stardust, fly into the Scout NPC to unlock the Chinese clue right below the map, fly straight into their chosen portal to auto-trigger funny slapstick traps or flamesilk victories, and earn ⭐ Chinese Master Stars for first-try pure-Chinese solves (with a one-tap Classic mode toggle). Fixed 25 XP is awarded once per scene, regardless of help or retries, and help never prevents treasure collection. Local saves only; no server.

Run `npm ci`, `npm run typecheck:adventure_worlds`, `npm run build:adventure_worlds`, `npm run test:adventure_worlds`. Serve `docs/` over HTTP for browser play. Test Mandarin speech on the target device; voices depend on OS/browser. Add scenes in `ts/content.ts` using `汉字|pinyin/词语|pinyin` tokens; punctuation uses an empty pinyin field. The initial version uses emoji and color-themed cards, not free-roaming maps or full battle simulation.

Easy (default) starts with very short clues; Normal uses longer contextual sentences with the same story and actions. Choose difficulty in the world hub. Progress and treasures are separate per difficulty, with shared XP and reading practice. Both have all pinyin and English help available.

Each four-scene chapter has a milestone treasure and a break option. Hero levels increase every 100 XP. Tap clue words to hear them, reveal pinyin, use slow sentence or choice speech. Device Mandarin voices vary. Existing first four scenes and saves are retained. Art is original vector scenery with recurring illustrated characters and scene-specific props. The illustrations set the mood rather than depict exact puzzle positions.

Story depth: every main scene now has three distinct action choices, contextual Chinese clues, and character dialogue. At scenes 5 and 9 each world offers two routes; both are legitimate, with different scene text, challenges and a callback in the following scene. Route choices persist independently for Easy and Normal; replay can explore alternate routes without duplicate XP or changing saved route history.

Artwork: vector scene props replace the circular emoji overlays, with original illustrated food, gates, lamps, books, creatures, crystals, trophies and alternate-route objects. World cards now preview the art. Illustrations remain stylized and reusable rather than full bespoke painted backgrounds.

Both modes use contrast, order and spatial relationships; Normal adds richer multi-condition clues.

Reading comprehension update: all 70 main and alternate challenges across five worlds use revised clues and actions, including same-vocabulary contrasts and reversed action order. Both difficulties share the action sets; Normal includes richer context and explicit conditions. Choices shuffle once at scene entry and stay fixed through hints and retries. After solving, a short English explanation explains why the action follows from the clue. The automated keyword-overlap check is a heuristic, not a substitute for actual reading tests with children.
