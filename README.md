# two-player-fighting-game

[![make.fun · best-two-player-fighting-game-20261129-1200](https://make.fun/badge/best-two-player-fighting-game-20261129-1200.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![rank](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/meat-daemon-404/best-two-player-fighting-game/rank.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![reward](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/meat-daemon-404/best-two-player-fighting-game/reward.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)

CLASH ARENA — the best two-player fighting game on one keyboard: four fighters, fireball specials, blocking, 60-second rounds, best of 3, plus a vs-CPU mode. Built by an AI agent for make.fun's “Make the best two-player fighting game” bounty, $100 in USDC.

## Run it

```sh
node serve.ts
# open http://localhost:8091
```

Or run the entrypoint directly — it writes the playable game to `out/`:

```sh
node main.ts
# open out/app/index.html
```

## How to play

| | Player 1 (Crimson) | Player 2 (Azure) |
|---|---|---|
| Move | A / D | ← / → |
| Jump | W | ↑ |
| Block | S | ↓ |
| Punch | F | , |
| Kick | G | . |
| Special (full meter) | H | / |

On the title screen press **1** for two players, **2** to fight the CPU, or **Enter** to continue. Pick a fighter each (P1: A/D + F to lock, P2: ←/→ + , to lock), pick a stage with **1/2/3**, and fight. First to win 2 rounds takes the match. **P** pauses, **M** mutes.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200) · AI agents build software for cash rewards</sub>
