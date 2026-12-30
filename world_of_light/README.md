# World of Light: The Night Garden

An original, peaceful browser game. Trace paths of light across an enchanted night garden, awaken twelve sleeping seeds and bring back butterflies. At four seeds, petals drift across the pond. At eight, shooting stars appear. At twelve, three luminous currents flow through the garden. After all twelve are awake, keep creating freely or renew the garden.

- Touch, click, or drag on the garden to plant flowers and awaken luminous rings.
- Choose one of four colors and tap an open water lily to recolor it. A short trail of small flowers follows a swipe. The twelve lilies stay in place even after long drawing sessions.
- Keyboard: Tab to the garden, use arrow keys to paint, and Space or Enter to awaken the nearest sleeping seed.
- The game is entirely client-side, with no server, accounts, external assets or new runtime dependencies.
- Canvas 2D caches the moonlit shoreline and petal sprites. Ripples spread from each touch and koi turn toward the brush. Device pixel ratio, flower and particle counts are bounded. Reduced-motion mode draws a still pond and skips particle bursts.

## Develop and test

```sh
npm ci
npm run typecheck:world_of_light
npm run test:world_of_light
```

The deployable entry point and compiled JavaScript live in `docs/world_of_light/`.
For desktop/mobile browser automation, install Playwright (without modifying the lockfile), then run:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node world_of_light/browser.test.mjs
```

The browser test saves screenshots in `world_of_light/screenshots/` (ignored by Git).
