# Don't Wake the Cat!
Hybrid-casual, eat and grow game

Play: https://aydatuna.github.io/dont-wake-the-cat-/

- `src/oyun.html`: the game (canvas, sound, input), no libraries
- `src/odalar.js`: the 50 rooms, all placed by hand
- `src/yazi.css`: the embedded Baloo 2 font (SIL OFL)
- `node build.js`: joins them into `docs/index.html`, a single file
- `src/eski/`: earlier versions, kept for reference
- `?oda=28` at the end of the link opens a room directly

Tests (need Playwright):
- `test/oda-kontrol.js`: every spot and toy can be reached
- `test/surucu.js`: simulated drivers of four speeds play every room
- `test/otomatik-gecis.js`: the robot finds all 45 doors by itself
- `test/guclendirici.js`: boosters, continue offer and stars
- `test/simge.js`: draws the icon and share image with the game's own art
