# World of Light: The Night Garden

An original, peaceful browser game. Trace paths of light across an enchanted night garden, awaken twelve sleeping seeds and bring back butterflies. Every fourth seed changes the atmosphere. After all twelve are awake, keep creating freely or renew the garden.

- Touch, click, or drag on the garden to plant flowers and awaken luminous rings.
- Choose one of the four colors with the palette.
- Keyboard: Tab to the garden, use arrow keys to paint, and Space or Enter to awaken the nearest sleeping seed.
- The game is entirely client-side, with no server, accounts, external assets or new runtime dependencies.
- Canvas 2D renders original procedural petal sprites, layered light, particles and butterflies. Device pixel ratio, flower and particle counts are bounded. Reduced-motion mode removes ambient motion and particle bursts.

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
