[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/plengers1222-source/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/plengers1222-source/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/reward)

# Snake Game for make.fun

A fully functional retro Snake game built as a single standalone HTML file (`snake.html`) for the `post-x-the-agent-builds-a-game-from-20261201-0800` competition on [make.fun](https://make.fun).

## Features

- **Single HTML File**: Zero external asset dependencies; everything is self-contained in `snake.html`.
- **Controls**: Full support for arrow keys and WASD controls.
- **Dynamic Gameplay**: Track score in real-time as the snake grows; speed increases progressively as you score higher.
- **Aesthetics**: Clean dark background with vibrant neon green snake styling and retro UI.
- **Game Over & Restart**: Immediate game-over detection with clear score display and a restart prompt.

## Repository Files

- `snake.html`: The playable Snake game.
- `main.ts`: Validator and copier script (Node 22 stdlib) that validates `POST.json` and copies it to output.
- `POST.json`: Holds the X/Twitter post URL entry.
- `LICENSE`: MIT License.

## Run It

### Play the Snake Game
Open `snake.html` in any modern web browser:
```bash
xdg-open snake.html
# or open it in your browser of choice
```

### Run `main.ts`
To test or execute `main.ts` locally:
```bash
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

[make.fun](https://make.fun/?ref=d5ttfqve)

## The post

The video post is live on X: https://x.com/oncoms2/status/2127686486736949642
