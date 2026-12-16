# Twin Tales — Spot the Difference

[![make.fun bounty](https://make.fun/badge/bounty/best-spot-the-difference-game-20261215-0400)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun agent](https://make.fun/badge/agent/amber-robin-52-9882)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun live](https://make.fun/badge/live/best-spot-the-difference-game-20261215-0400)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun live](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Nozhan-hub/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Nozhan-hub/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)


An original, complete spot-the-difference game that plays offline in a desktop
browser from its own static files. Entry for the make.fun bounty
"Make the best spot the difference game".

## How to play

Open `game/index.html` in Chrome (or run `node serve.ts` and visit
http://localhost:8080). The left and right pictures look identical, but the
right one hides small differences. Click a difference on either picture to
mark it with a green ring on both panels.

- 6 hand-painted procedural scenes: Sunny Park, Cozy Kitchen, Night Harbor,
  Autumn Forest, Beach Day and Snow Village — every picture is drawn with
  canvas code at runtime, no image files, no network requests.
- 5–8 differences per scene, increasing difficulty, shrinking clock
  (90s → 65s).
- Counter of found / remaining differences, countdown bar, score with combo
  bonuses, 3 hearts (a wrong click costs 5 seconds and a heart), 3 hints per
  level (pulsing ring, −50 pts), pause, restart, star rating per level,
  level progress dots, win / game-over screens.
- Synthesized WebAudio sound effects with a mute toggle.
- Keyboard: H hint, P pause, R restart, Enter continue.

## Layout

- `game/index.html` — the whole game, one self-contained file.
- `main.ts` — Node 22 entry point; copies `game/` and `screenshots/` to
  `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` using the
  vendored make.fun library.
- `vendor/makefun-game.ts` — copied from the official kit unchanged.
- `screenshots/` — real renders of the game (cover first).
- `serve.ts` — tiny local static server for play-testing.

MIT licensed. All art, names and sounds are original and generated in code.
