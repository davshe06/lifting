# High Country

A strength-training game for hikers. Each workout climbs one of sixteen real Southern Appalachian summits while a 3D trainer demonstrates every move.

## Put it on your phone

Open the site address, then:

- **iPhone:** in Safari, tap Share, then Add to Home Screen.
- **Android:** in Chrome, tap the menu, then Add to Home screen or Install app.

Install it before your first workout. On iPhone the installed app and the Safari tab keep separate progress.

## Your progress

Progress is saved only on the phone you play on. Nothing is sent anywhere. Use **Log, Save a backup** to keep a copy or move to a new phone.

## Files

- `data.js`: exercises, program rules, peaks, gear and research notes
- `scene.js`: the 3D world and trainer
- `app.js`: game logic and screens
- `index.html`: layout and styles
- `sw.js`: offline support. Raise the number in `CACHE` with every change, or installed phones keep the old version.

There is no build step. Raise the number in `sw.js`, push to `main`, and the site updates.

Uses [three.js](https://threejs.org) (MIT) and the [National Park](https://nationalparktypeface.com) typeface (SIL Open Font License).
