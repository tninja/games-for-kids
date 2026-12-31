# Dragon Arena

Pick your dragon from the portraits and use the arrows beside the CPU name to choose a rival. Start on Easy. The first dragon to knock out the other wins. If both dragons survive for 90 seconds, the one with more HP wins. Equal HP is a draw.

![Briar and Reefback on the selection screen](select.webp)

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | A / D or left / right | Hold an arrow |
| Jump or flap again in the air | Space, W or up | Tap Jump |
| Basic attack | J | Tap or hold Attack |
| Special | K | Tap Special when ready |
| Pause or resume | P or Esc | Pause icon or Resume |

Dragons turn to face each other automatically. Jump over your opponent to switch sides. The two stone pillars keep you above ground attacks. A special takes 4.5 seconds to recharge. If you get stung, run to the flowering cactus to cure the poison. With falling rocks enabled, move out of the red warning strip.

![A poisoned CPU dragon near the cure](duel.webp)

## Local development

Run from the repository root with the existing npm dependencies installed.

```sh
npm run typecheck:dragon_arena
npm run test:dragon_arena
python3 -m http.server --directory docs 8000
```

Open [the local arena](http://localhost:8000/dragon_arena/). The test script builds the TypeScript first. After edits, commit the source and the generated modules in `docs/dragon_arena/` together. Run `npm run build:dragon_arena` for just the build.

The engine runs at 60 fixed steps per second. Tests can pass the second fighter's input directly to `Duel.step` or use a seeded random function for the CPU. Canvas draws the fighters and effects over a locally hosted, AI-generated canyon backdrop.
