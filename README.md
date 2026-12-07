# Salt and Starlight

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000) [![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/berkahmuse/point-and-click-1206-berkahmuse/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000) [![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/berkahmuse/point-and-click-1206-berkahmuse/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point and click lighthouse adventure at dusk. The great lamp is dark,
the fishing boat Marigold is feeling for the harbour by memory, and June
the keeper has one tin of sardines, a hand lantern, and a crab named
Captain Biscuit who collects brass.

## How to play

- **Click a sparkling hotspot** — June walks over and uses it: the great
  lamp, the tide chart, Captain Biscuit, the pantry cupboard, the boat
  in the dark, and Madam Gull.
- **Click an inventory object, then a hotspot** — trade, unlock, oil,
  light and crank your way back to a working lighthouse.
- **Keyboard** — arrows or A/D walk, Tab cycles hotspots, E uses the
  highlighted one, Esc puts an object back, M mutes, R restarts.

Every step follows from the story: a crab trades brass for sardines, a
tide chart hides a pantry key, a pantry keeps lamp oil and dry matches,
and a lit lamp still needs its crank before it can sweep the sea. The
Captain remembers exactly how far you have got.

## Run locally

```sh
node serve.ts --port 18202
# open http://localhost:18202
```

Static files under `game/`, no build step, no network requests, painted
canvas scene and procedural WebAudio. `main.ts` copies `game/` and
`screenshots/` to the output folder and writes `dossier.json` with the
vendored make.fun library. Screenshot states: `?shot=cover|play|end`.
