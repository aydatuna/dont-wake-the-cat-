# Don't Wake the Cat!
Hybrid-casual, eat and grow game

Play: https://aydatuna.github.io/dont-wake-the-cat-/

- `src/oyun.html`: the game (canvas, sound, input), no libraries
- `src/odalar.js`: the 50 rooms, all placed by hand
- `node build.js`: joins the two into `docs/index.html`, a single file
- `test/oda-kontrol.js`: checks that every spot and toy can be reached
- `test/surucu.js`: simulated drivers of different speeds play every room (used to set each room's nap length)
- `?oda=28` at the end of the link opens a room directly
