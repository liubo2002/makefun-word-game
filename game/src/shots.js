// Deterministic scene stager for screenshots (?shot=start|play|hint|end&seed=N).

import { applyGuess, buyClueHint, buyLockHint, buyTrimHint, createInitialRound } from './engine.js';
import { createRng } from './random.js';
import { countSharedDistinctLetters, selectEchoAnchor, TARGET_PUZZLES, VALID_WORDS } from './words.js';

/** Find real dictionary words with specific overlap characteristics against `target` and `prevWord`. */
function pickProbeWords(target, anchor) {
  const words = [...VALID_WORDS].filter((w) => w !== target);
  const byOverlap = (word, desiredSharedTarget, desiredExact = null) => {
    let exact = 0;
    for (let i = 0; i < 5; i += 1) {
      if (word[i] === target[i]) exact += 1;
    }
    const shared = countSharedDistinctLetters(word, target);
    return shared === desiredSharedTarget && (desiredExact === null || exact === desiredExact);
  };

  // Row 1: shares >= 2 letters with anchor to demonstrate Echo Chain, and gets 1 exact + 1 present on target.
  const guess1 =
    words.find((w) => countSharedDistinctLetters(w, anchor) >= 2 && byOverlap(w, 2, 1)) ||
    words.find((w) => countSharedDistinctLetters(w, anchor) >= 2 && byOverlap(w, 2)) ||
    'STARE';

  // Row 2: chains off guess1 (>= 2 shared letters) and makes progress (2 exact + 1 present).
  const guess2 =
    words.find((w) => w !== guess1 && countSharedDistinctLetters(w, guess1) >= 2 && byOverlap(w, 3, 2)) ||
    words.find((w) => w !== guess1 && countSharedDistinctLetters(w, guess1) >= 2 && byOverlap(w, 3)) ||
    'CRANE';

  // Row 3: chains off guess2 and hits 3 exact + 1 present (dramatic near-solve).
  const guess3 =
    words.find((w) => w !== guess1 && w !== guess2 && countSharedDistinctLetters(w, guess2) >= 2 && byOverlap(w, 4, 3)) ||
    words.find((w) => w !== guess1 && w !== guess2 && countSharedDistinctLetters(w, guess2) >= 2 && byOverlap(w, 3, 2)) ||
    'SLATE';

  return [guess1, guess2, guess3];
}

export function stageShotRound(shotName, seed = 1) {
  const rng = createRng(seed);
  const puzzleIndex = Math.floor(rng() * TARGET_PUZZLES.length);
  const puzzle = TARGET_PUZZLES[puzzleIndex];
  const anchor = selectEchoAnchor(puzzle.word, rng);
  const round = createInitialRound({
    mode: 'daily',
    roundNumber: 1,
    label: 'Daily #14',
    puzzle,
    anchor,
    startingCoins: 2,
  });

  const stats = {
    played: 14,
    won: 12,
    streak: 5,
    bestStreak: 7,
  };

  const [g1, g2, g3] = pickProbeWords(puzzle.word, anchor);

  if (shotName === 'start') {
    // Show one crisp sample guess behind the How-To-Play start overlay or clean board + welcome card.
    round.showHelp = true;
    round.message = 'Crack the 5-letter word in 6 tries';
    return { round, stats, modal: 'start' };
  }

  // Play guesses 1 and 2 for 'play'
  for (const word of [g1, g2]) {
    round.currentGuess = word;
    applyGuess(round, VALID_WORDS);
  }

  if (shotName === 'play') {
    round.currentGuess = g3.slice(0, 3);
    round.message = 'Echo Chain active — 2 shared letters!';
    return { round, stats, modal: null };
  }

  // Advance with guess 3 and demonstrate Hint Economy in action for 'hint'
  round.currentGuess = g3;
  applyGuess(round, VALID_WORDS);
  buyClueHint(round);
  buyTrimHint(round, rng);
  if (round.coins >= 4) buyLockHint(round, rng);
  round.currentGuess = puzzle.word.slice(0, 2);
  round.message = 'Clue unlocked & dead keys trimmed!';

  if (shotName === 'hint') {
    return { round, stats, modal: null };
  }

  // Solve on row 4 for 'end'
  round.currentGuess = puzzle.word;
  applyGuess(round, VALID_WORDS);
  stats.played = 15;
  stats.won = 13;
  stats.streak = 6;
  return { round, stats, modal: 'end' };
}
