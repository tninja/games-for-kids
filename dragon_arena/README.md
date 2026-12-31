# Dragon Arena

Pick your dragon from the portraits and use the arrows beside the CPU name to choose a rival. Start on Easy. The first dragon to knock out the other wins. If both dragons survive for 90 seconds, the one with more HP wins. Equal HP is a draw.

![Sleet and Briar face off above the eight dragon portraits and three attack descriptions](select.webp)

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | A / D or left / right | Hold an arrow |
| Jump or flap again in the air | Space, W or up | Tap Jump |
| Basic attack | J | Tap or hold Attack |
| Special | K | Tap Special when ready |
| Ranged attack | L | Tap or hold Ranged |
| Pause or resume | P or Esc | Pause icon or Resume |

Dragons turn to face each other automatically. Jump over your opponent to switch sides. The two stone pillars keep you above ground attacks. Specials take 4.5 seconds to recharge. Ranged attacks have a separate, shorter cooldown and travel across the arena. Jump over a projectile or fire from a pillar. If you get stung, run to the flowering cactus to cure the poison. With falling rocks enabled, move out of the red warning strip.

![Sleet fires an ice lance at Briar](duel.webp)

Watch for a glow as your rival charges a shot. A direct hit makes a dragon flinch. A heavy hit briefly freezes both dragons and kicks up sand on the ground. Ice around the feet means a dragon is slowed, and vines mean it is stuck. Poison bubbles and embers show ongoing damage.

Turn on reduced motion in your device settings to keep the camera still, shrink impact flashes and skip the freeze and knockout sequence.

[Watch Sleet land Ice lance and Polar breath (animated preview)](impact.webp)

## Move sets

| Dragon | Basic | Special | Ranged |
| --- | --- | --- | --- |
| Briar | Barb jab | Scorpion rush | Venom dart (short poison) |
| Reefback | Tail whip | Tidal slam | Breaker wave (wide knockback) |
| Kiln | Sear swipe | Blazing dash | Cinder ball (burn) |
| Mirage | Fang snap | Vanish | Twin sparks (two diverging bolts) |
| Bramble | Vine lash | Snaptrap | Thorn seed (arcing root) |
| Sleet | Chill claw | Polar breath | Ice lance (fast, long-range slow) |
| Zippy | Chomp & hop | Zip combo | Buzz disc (returns to launch area) |
| Regalia | Wing gust | Fire sweep | Royal comet (slow, powerful knockback) |

Ranged attacks have a wind-up and can be interrupted before launch. After launch, each projectile continues independently of its owner and can be dodged.

## Local development

Run from the repository root with the existing npm dependencies installed.

```sh
npm run typecheck:dragon_arena
npm run test:dragon_arena
python3 -m http.server --directory docs 8000
```

Open [the local arena](http://localhost:8000/dragon_arena/). The test script builds the TypeScript first. After edits, commit the source and the generated modules in `docs/dragon_arena/` together. Run `npm run build:dragon_arena` for just the build.

The engine runs at 60 fixed steps per second. Tests can pass the second fighter's input directly to `Duel.step` or use a seeded random function for the CPU. Canvas draws the fighters and effects over a locally hosted, AI-generated canyon backdrop.
