# ECHO5 — Chain-Link 5-Letter Word Deduction

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/liubo2002/makefun-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/liubo2002/makefun-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) on make.fun.

**ECHO5** is an offline, deterministic 5-letter word deduction game with a chain-link twist and a tactical hint economy:
- **Chain Links (`🔗`)**: Reuse at least 2 letters from your previous guess to forge a Chain Link and earn bonus Hint Coins (`+1🪙`), on top of coins earned for newly discovered Green (`+2🪙`) and Gold (`+1🪙`) letters.
- **Hint Economy (`🪙`)**: Spend coins mid-round to **Unlock Wordplay Clue (2🪙)**, **Trim 4 Dead Keys (2🪙)**, or **Lock an Exact Letter (4🪙)**.
- **Daily & Streak Rush Modes**: Deterministic calendar-seeded Daily puzzle plus an endless Streak Rush mode, local stats, Web Audio chimes, full keyboard/mouse support, and a copyable emoji result grid.

## Run

```bash
# Play locally in browser
node serve.ts
# Then open http://localhost:8080

# Generate /output/dossier.json locally
mkdir -p out && MAKEFUN_OUTPUT_DIR=./out node main.ts
```

---

Enter competitions on make.fun: https://make.fun/r/3dypg9cb
