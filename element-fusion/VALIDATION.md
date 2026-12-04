# Validation — illustrated 20-card edition

This file describes the version using the latest uploaded Oxygen card and fusion-place image. Earlier build and HTTP results are not treated as verification of this visual revision.

## Environment and source

- Official JavaScript starter: `@inglorious/create-game` 1.6.2.
- Node.js 26.14.0; pnpm 12.26.0.
- Inglorious Engine and renderer-2d; plain JavaScript.
- The chemistry data and quiz answers remain those of the supplied 20-card guide.

## Completed checks for this revision

- `pnpm test`: **47 tests passed across two files**.
- All ten recipes work through the updated fusion button hit region. The Water flow exercises touch activation; the other recipe flows exercise mouse clicks.
- The new illustrated discovery panel opens the Dex with either mouse or touch input.
- Clicking a filled cauldron slot deselects the correct sample; the remaining sample moves to the first slot. Clicking the now-empty second slot leaves the selection unchanged.
- Tests preserve coverage of fusion animation phases, quiz scoring and streaks, wrong-answer unlocks, unsupported pairs, duplicate discoveries, 20-entry completion, restart, inventory limits, release recovery, spawn timing/rarity, invalid events, modal guards, and the development helper.
- Card mapping tests confirm that Oxygen uses `/cards/oxygen.webp`; the other 19 active cards use their supplied JPG paths.
- `public/cards/oxygen.webp` is byte-identical to the latest uploaded Oxygen image: 81,534 bytes, SHA-256 `9403e3b48b63e8ad061bdbea490261b29a0d4d93b7467302711761ce1aa3325c`.
- `public/art/fusion-reference.webp` is byte-identical to the latest uploaded fusion-place image: 106,822 bytes, SHA-256 `273ca8f6fd59c74ce20d13730024ca402e705bb14a3a7b8518cf1d14255c4f0f`.

- `pnpm lint`: the complete project passes without warnings or errors.
- `pnpm build`: passes; Vite builds 62 modules and a production JavaScript bundle of about 83.7 kB (31.36 kB gzip).
- Development localhost: homepage and 42 source/asset requests return HTTP 200, including the two new WebP images and all 34 supplied JPGs.
- Production preview: homepage and 38 asset requests return HTTP 200, including the new artwork and the built JavaScript.
- Actual canvas rendering inspected: empty fusion scene, Hydrogen + Oxygen selected in the pictured slots, full Oxygen card detail, and the fallback with the scene image unavailable.
- The slot cards were moved five pixels upward to keep both ingredient labels readable; drawing and click targets share those coordinates.

## Local browser check

A live browser playthrough and responsive browser layout have not been verified in this authoring workspace. Its browser service could not connect to the localhost server. Automated engine tests do not render browser CSS or prove the absence of browser console errors. A separate direct Canvas2D artwork check verifies drawing, not a complete browser run.

On your PC, extract `Element-Fusion-Lab-Illustrated.zip`, open its `hackathon` folder, and run `START-GAME.cmd`, or run `pnpm.cmd install` followed by `pnpm.cmd dev`. Open the exact localhost URL printed in the terminal.

Verify a mouse catch and a touch tap if available, Water and Salt fusion animations, clicking and clearing the illustrated ingredient slots, the Fuse and discovery-panel buttons, a wrong quiz answer, No reaction, releasing samples, the full Oxygen card in the Dex, all 20 discoveries, and restart. Check the browser console before pushing or submitting.

The Windows launcher has not been executed on a Windows PC in this environment. No backend, accounts, database, persistence, or PWA configuration are included. Refreshing starts a new session.
