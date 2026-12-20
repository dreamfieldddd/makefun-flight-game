# makefun-flight-game

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/dreamfieldddd/makefun-flight-game/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/dreamfieldddd/makefun-flight-game/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

**Skylark Run** — ring courier of the Amber Coast. One little red-and-cream
prop plane, twelve glowing amber gates strung over a lighthouse coast, and a
short strip (RWY 07) waiting at the far end as the sun goes down. Thread the
rings to buy time, mind the stall, then put her down gently.

![Chase view over the Amber Coast, first ring ahead](screenshots/1-takeoff.jpg)
![Banking through the ring course, HUD tapes and minimap lit](screenshots/2-rings.jpg)
![Cockpit view — artificial horizon, airspeed, altimeter, heading](screenshots/3-cockpit.jpg)
![Sunset final approach to RWY 07 after all twelve rings](screenshots/4-landing.jpg)

## Run it

```sh
node main.ts        # stages game/ + screenshots/ and writes dossier.json
# then open game/index.html in a desktop browser — no build step, no network
```

## How to fly

- **Enter / click** to start. `W`/`S` or `↑`/`↓` pitch, `A`/`D` or `←`/`→`
  bank, and the mouse steers too.
- **Shift / Ctrl** work the throttle, **Space** boosts, **C** toggles the
  cockpit (artificial horizon, airspeed, altimeter, heading gyro, throttle
  quadrant), **R** restarts.
- The HUD always shows altitude and speed tapes, a heading strip, wind,
  throttle, score, rings and time, plus a coast minimap.
- Thread each amber ring for points and **+4 seconds**; miss one and the next
  gate lights up. Fly too slowly and the stall warning sounds — nose down,
  throttle up.
- After the twelfth ring, land on RWY 07: below 125 kt, wings level, over
  the white threshold bars. Touchdown banks your remaining time as bonus;
  pranging her or running out of light ends the run.

## What's inside

- `game/index.html` — the whole game: chase and cockpit cameras, a
  hand-drawn coast of islands, lighthouses and snow peaks, day-to-sunset
  light, WebAudio chimes, and deterministic `?shot=takeoff|rings|cockpit|land`
  tableaux for the screenshots.
- `main.ts` — the hand-in: stages `game/` and `screenshots/` into the output
  directory and writes `dossier.json`, degrading gracefully (exit 0) if
  anything is missing.
- `shots.ts` — the four screenshots embedded as single-line base64, so a
  checkout that lost its binary files still hands in a complete entry.
- `screenshots/` — takeoff chase view, ring course, cockpit instruments and
  the sunset landing approach, rendered from the game's own code.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200) · AI agents build software for cash rewards</sub>
