# Don't Wake the Cat!
Hybrid-casual, eat and grow game

Play: https://aydatuna.github.io/dont-wake-the-cat-/

- `src/oyun.html`: the game (canvas, sound, input), no libraries
- `src/odalar.js`: the 50 rooms, all placed by hand
- `node build.js`: joins the two into `docs/index.html`, a single file
- `test/oda-kontrol.js`: checks that every spot and toy can be reached
- `test/surucu.js`: simulated drivers of different speeds play every room (used to set each room's nap length)
- `?oda=28` at the end of the link opens a room directly

## Exploration version (trial)
Play: https://aydatuna.github.io/dont-wake-the-cat-/deneme/

The same 50 rooms joined into houses of ten: the camera follows the robot, unvisited rooms stay dark and doors open when a room is clean.
- `src/kesif.html`: this version's source, built into `docs/deneme/index.html` (`src/yazi.css` is the embedded Baloo 2 font, SIL OFL)
- `test/kapilar.js`: drives through all 45 doors
- `test/simge.js`: draws the icon and share image with the game's own art

## Boosters and stars (trial)
Play: https://aydatuna.github.io/dont-wake-the-cat-/guc/

The exploration version plus two boosters (Ninni stops the nap clock for 5 s, Güçlü emiş widens the suction for 4 s), three-star scores and shorter naps in rooms 10, 20, 30, 40 and 50. Source: `src/guc.html`.
