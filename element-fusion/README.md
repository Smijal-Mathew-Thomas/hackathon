# Element Fusion Lab — illustrated 20-card edition

An educational browser game for the **Byte-Sized Hackathon: Inglorious Coderz**. Click floating element creatures, fuse two inventory cards, watch the merge/flash/flip animation, and answer a chemistry quiz. Collect **10 elements and 10 compounds** in the Creature Dex.

This version follows the supplied **Element Fusion Lab Build Spec and Game Guide** and `game-assets.zip`, with the latest supplied Oxygen card and fusion-place image used directly in the game. The Oxygen card keeps the uploaded full-resolution artwork. The fusion screen uses the uploaded illustrated lab with live ingredient slots, a working Fuse button, and a discovery panel. The ten recipes, facts, and quiz answers are preserved.

## Run on your computer

Use **Node.js 26 or newer** and **pnpm**. Development checks use Node.js **26.14.0** and pnpm **12.26.0**. Download and extract **`Element-Fusion-Lab-Illustrated.zip`**. On Windows, open its `hackathon` folder and double-click **`START-GAME.cmd`**. The launcher installs dependencies when needed and starts the game with your browser.

To start manually, open a terminal in that same `hackathon` folder—the folder containing `package.json`:

```sh
pnpm install
pnpm dev
```

For Windows PowerShell:

```powershell
pnpm.cmd install
pnpm.cmd dev
```

Open the **localhost URL printed by that terminal**. Keep the terminal open while playing. Press **Ctrl+C** to stop the server. Opening `index.html` directly does not run this Vite project.

The source archive must be downloaded onto your computer before `Expand-Archive` can extract it. If your download has a different name or location, use its actual path.

## Play

1. **Lab:** click or tap a floating creature to catch it. The first four spawns are Hydrogen, Oxygen, Sodium, and Chlorine so the first two experiments are easy to demonstrate.
2. **Fuse:** select two inventory cards and press **FUSE!**. Cards slide into their slots, merge, flash, and flip into the compound card.
3. **Learn:** read the fact and choose A, B, or C. **A wrong answer still unlocks the creature.** The correct choice turns green; a wrong choice turns red. Continue returns to the game.
4. **Dex:** inspect the 20-card collection. Click a discovered card to read it at a larger size. Unknown cards show a card back.
5. Collect all 10 elements and all 10 compounds to complete the Dex. After acknowledging the final quiz, view the completed collection or start again.

The game needs only a mouse or touch input. There is no overall time limit. Up to five creatures drift around the lab, appearing about every 1.2 seconds. A creature leaves after seven seconds of Lab time; its lifetime pauses while another screen or dialog is open. Spawn rarity is 60% common, 30% uncommon, and 10% rare after the fixed opening sequence.

The inventory holds **eight samples**. A successful fusion uses its two ingredients; their Dex entries remain collected. An unsupported pair shows **No reaction**, returns both cards, and clears the selection. If your tray is full, select unwanted cards on the Fuse screen and use **Release selected** to make room. This also prevents a full inventory of incompatible elements from blocking the game.

Click a selected inventory card or its filled cauldron slot to deselect it. The remaining ingredient moves into the first slot. Click the discovery panel at the top of the fusion screen to open the Dex. The Sound button mutes optional synthesized sounds. Reduced-motion preferences are respected. Restart begins a new session; finish the current fusion/quiz before restarting.

## Recipes

| Ingredients         | Discovery         | Display formula |
| ------------------- | ----------------- | --------------- |
| Hydrogen + oxygen   | Water             | H₂O             |
| Sodium + chlorine   | Salt              | NaCl            |
| Carbon + oxygen     | Carbon dioxide    | CO₂             |
| Iron + oxygen       | Rust              | Fe₂O₃           |
| Silicon + oxygen    | Sand (silica)     | SiO₂            |
| Carbon + hydrogen   | Methane           | CH₄             |
| Hydrogen + chlorine | Hydrochloric acid | HCl             |
| Nitrogen + hydrogen | Ammonia           | NH₃             |
| Calcium + oxygen    | Quicklime         | CaO             |
| Hydrogen + sulfur   | Hydrogen sulfide  | H₂S             |

Recipes select element types; they are not balanced reaction equations. Facts and quiz answers come from the supplied data. In particular, the rust fact includes water, and hydrochloric acid is described as dilute in the stomach, not as a weak acid. **Stability, special moves, weaknesses, and rarity are game flavour.**

## Scoring

- Catch a sample: **+10 points**.
- Discover a compound for the first time: **+50 points**, once per compound.
- Correct quiz answer: **+100**, plus **20** for each preceding correct answer in the current streak. Consecutive bonuses are 100, 120, 140, and so on.
- Wrong answer: no quiz points; streak resets. The compound stays unlocked.
- Repeat fusions offer another quiz, without another discovery award.

Progress is kept for the current session. **Refreshing the page resets the game.** There are no accounts, backend, database, or offline/PWA configuration.

## Supplied artwork and fallbacks

This edition uses only the supplied image assets:

- **20 active collectible card images**: the latest Oxygen card at `public/cards/oxygen.webp`, plus the other 19 supplied JPG cards.
- `public/creatures/`: **14 supplied JPG creature portraits**.
- `public/art/fusion-reference.webp`: the latest supplied fusion-place illustration.

Both newly supplied WebP files are copied unchanged. Card filenames match the data IDs, such as `carbon-dioxide.jpg`, `hydrochloric-acid.jpg`, and `oxygen.webp`. The six creatures without separate portraits—calcium, sulfur, ammonia, sand, quicklime, and hydrogen sulfide—use colored circles with their symbols or formulas. Every entry still has a supplied card image.

If any image is missing, broken, or loading, the game draws its fallback immediately. A missing card is drawn from the same game data. Image loading does not block play.

## Checks and production build

```sh
pnpm test
pnpm lint
pnpm build
pnpm preview --host 127.0.0.1
```

`pnpm build` writes production files to `dist/`; the preview command prints a separate local URL for that build. Use `.cmd` for these commands in PowerShell if necessary.

Tests exercise the real Inglorious game state and the canvas click/touch coordinates, including all recipes, fusion phases, scoring, inventory limits, recovery from a full tray, invalid events, all 20 discoveries, and reset. See `VALIDATION.md` for the checks actually completed. Automated tests and direct canvas rendering are not a live browser playthrough: play the game in your localhost browser before pushing or submitting.

## Changes from the supplied starter

The gameplay, data, and animation pattern follow the supplied guide. Fusion slots and button hit areas now line up with the latest supplied fusion-place image; the other screens retain the guide's geometry. Changes include:

- Use the exact uploaded Oxygen card and fusion-place image, with interactive controls aligned to the illustrated cauldron.
- Allow clearing a filled cauldron slot and opening the Dex through the illustrated discovery panel.
- Release selected samples so a full incompatible inventory cannot trap the player.
- Validate inventory IDs, quiz answers, and development helper inputs.
- Block navigation and state changes during fusions and quizzes.
- Keep the unique-ID counter inside the Lab state, and bound frame movement.
- Pause creature lifetimes away from the Lab.
- Add a larger card view in the Dex, a complete-collection result, and restart.
- Limit `devGive` and the browser console engine handle to development builds.
- Keep drawing in `src/screens.js` and shared canvas dimensions in `src/layout.js` to make the event logic easier to maintain.

For a development demo only, `pnpm dev` exposes the engine in the browser console:

```js
engine.notify("devGive", ["hydrogen", "oxygen"])
```

The helper accepts valid element IDs and respects the eight-sample inventory limit. Normal gameplay does not depend on it.

## Structure and license

`src/main.js` starts **Inglorious Engine + renderer-2d**. One **Lab** entity in `src/game.js` holds gameplay state; a small Game entity provides renderer dimensions. `src/data.js` owns the supplied chemistry data, `src/anim.js` owns animation helpers, `src/cards.js` handles images and card fallbacks, and `src/screens.js` draws the screens. No additional game framework is used.

The project started from the official **`@inglorious/create-game` 1.6.2 JavaScript template**. Its original **MIT LICENSE** remains intact, including **Copyright © 2025 Inglorious Coderz Srl.** See [LICENSE](LICENSE). Framework documentation: [inglorious.dev](https://inglorious.dev/).
