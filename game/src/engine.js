// Pure game rules for ECHO5: evaluation, Echo Chain link detection, Hint Economy, and share grid.

import { countSharedDistinctLetters } from './words.js';

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export const COST_CLUE = 2;
export const COST_TRIM = 2;
export const COST_LOCK = 4;

export const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

/** Score a 5-letter guess against target using standard duplicate-safe Wordle coloring. */
export function scoreGuess(guess, target) {
  const statuses = Array(WORD_LENGTH).fill('absent');
  const remaining = {};

  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (guess[i] === target[i]) {
      statuses[i] = 'correct';
    } else {
      remaining[target[i]] = (remaining[target[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (statuses[i] === 'correct') continue;
    const ch = guess[i];
    if (remaining[ch] > 0) {
      statuses[i] = 'present';
      remaining[ch] -= 1;
    }
  }

  return statuses;
}

/** Merge letter states so correct > present > absent. */
export function upgradeKeyStatus(current, next) {
  const rank = { unused: 0, absent: 1, present: 2, correct: 3 };
  return (rank[next] || 0) > (rank[current] || 0) ? next : current;
}

export function createInitialRound({ mode, roundNumber, label, puzzle, anchor, startingCoins = 2 }) {
  return {
    mode,
    roundNumber,
    label,
    target: puzzle.word,
    category: puzzle.category,
    clue: puzzle.clue,
    anchor,
    guesses: [], // { word, statuses, chainShared, isChain, coinsEarned }
    currentGuess: '',
    keyStates: {},
    lockedPositions: Array(WORD_LENGTH).fill(null), // filled via Lock Letter hint
    clueUnlocked: false,
    trimmedCount: 0,
    coins: startingCoins,
    totalCoinsEarned: startingCoins,
    chainsCount: 0,
    status: 'playing', // 'playing' | 'won' | 'lost'
    message: '',
    showHelp: false,
  };
}

/** Submit the active 5-letter guess and return updated round + event metadata. */
export function applyGuess(round, validWords) {
  if (round.status !== 'playing') return { ok: false, reason: 'Round finished.' };
  const word = round.currentGuess.toUpperCase();
  if (word.length !== WORD_LENGTH) {
    return { ok: false, reason: 'Need 5 letters.' };
  }
  if (!validWords.has(word)) {
    return { ok: false, reason: `${word} is not in the word list.` };
  }

  const statuses = scoreGuess(word, round.target);

  // Track newly discovered greens/golds for coin rewards.
  let coinsEarned = 0;
  const prevKeys = { ...round.keyStates };
  const nextKeys = { ...round.keyStates };
  for (let i = 0; i < WORD_LENGTH; i += 1) {
    const ch = word[i];
    const nextState = statuses[i];
    const before = prevKeys[ch] || 'unused';
    const upgraded = upgradeKeyStatus(before, nextState);
    if (upgraded === 'correct' && before !== 'correct') {
      coinsEarned += 2;
    } else if (upgraded === 'present' && before === 'unused') {
      coinsEarned += 1;
    }
    nextKeys[ch] = upgraded;
  }

  // Echo Chain: share >= 2 distinct letters with the previous guess (or with the Echo Anchor on row 1).
  const linkSource = round.guesses.length > 0 ? round.guesses[round.guesses.length - 1].word : round.anchor;
  const chainShared = countSharedDistinctLetters(word, linkSource);
  const isChain = chainShared >= 2;
  if (isChain) coinsEarned += 1;

  const entry = {
    word,
    statuses,
    chainShared,
    isChain,
    linkLabel: round.guesses.length === 0 ? 'Anchor' : 'Chain',
    coinsEarned,
  };

  round.guesses.push(entry);
  round.currentGuess = '';
  round.keyStates = nextKeys;
  round.coins += coinsEarned;
  round.totalCoinsEarned += coinsEarned;
  if (isChain) round.chainsCount += 1;

  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (statuses[i] === 'correct') {
      round.lockedPositions[i] = word[i];
    }
  }

  const isWin = word === round.target;
  if (isWin) {
    round.status = 'won';
    const clearBonus = Math.max(0, MAX_GUESSES - round.guesses.length);
    round.coins += clearBonus;
    round.message = `Solved in ${round.guesses.length}/${MAX_GUESSES}!`;
  } else if (round.guesses.length >= MAX_GUESSES) {
    round.status = 'lost';
    round.message = `Answer: ${round.target}`;
  } else if (isChain) {
    round.message = `Echo Chain! +${coinsEarned} coins`;
  } else if (coinsEarned > 0) {
    round.message = `+${coinsEarned} coin${coinsEarned === 1 ? '' : 's'} earned`;
  } else {
    round.message = 'Keep probing!';
  }

  return { ok: true, entry, isWin };
}

export function buyClueHint(round) {
  if (round.status !== 'playing') return { ok: false, reason: 'Round already over.' };
  if (round.clueUnlocked) return { ok: false, reason: 'Clue already unlocked.' };
  if (round.coins < COST_CLUE) return { ok: false, reason: `Need ${COST_CLUE} coins.` };
  round.coins -= COST_CLUE;
  round.clueUnlocked = true;
  round.message = 'Wordplay clue unlocked!';
  return { ok: true };
}

export function buyTrimHint(round, rng) {
  if (round.status !== 'playing') return { ok: false, reason: 'Round already over.' };
  if (round.coins < COST_TRIM) return { ok: false, reason: `Need ${COST_TRIM} coins.` };
  const targetSet = new Set(round.target);
  const candidates = [];
  for (let code = 65; code <= 90; code += 1) {
    const ch = String.fromCharCode(code);
    if (!targetSet.has(ch) && !round.keyStates[ch]) {
      candidates.push(ch);
    }
  }
  if (candidates.length === 0) return { ok: false, reason: 'No dead keys left to trim.' };

  // Deterministic shuffle with rng
  for (let i = candidates.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const picked = candidates.slice(0, Math.min(4, candidates.length));
  for (const ch of picked) {
    round.keyStates[ch] = 'absent';
  }
  round.coins -= COST_TRIM;
  round.trimmedCount += picked.length;
  round.message = `Trimmed ${picked.join(', ')}`;
  return { ok: true, trimmed: picked };
}

export function buyLockHint(round, rng) {
  if (round.status !== 'playing') return { ok: false, reason: 'Round already over.' };
  if (round.coins < COST_LOCK) return { ok: false, reason: `Need ${COST_LOCK} coins.` };
  const openSpots = [];
  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (!round.lockedPositions[i]) openSpots.push(i);
  }
  if (openSpots.length === 0) return { ok: false, reason: 'All 5 spots already known!' };

  const spot = openSpots[Math.floor(rng() * openSpots.length)];
  const letter = round.target[spot];
  round.lockedPositions[spot] = letter;
  round.keyStates[letter] = upgradeKeyStatus(round.keyStates[letter] || 'unused', 'correct');
  round.coins -= COST_LOCK;
  round.message = `Locked #${spot + 1}: ${letter}`;
  return { ok: true, spot, letter };
}

export function buildShareGrid(round, streak) {
  const scoreLabel = round.status === 'won' ? `${round.guesses.length}/${MAX_GUESSES}` : `X/${MAX_GUESSES}`;
  const header = `ECHO5 ${round.label} • ${scoreLabel} • 🔗${round.chainsCount} • 🔥${streak}`;
  const rows = round.guesses.map((g) => {
    const squares = g.statuses
      .map((s) => (s === 'correct' ? '🟩' : s === 'present' ? '🟨' : '⬛'))
      .join('');
    return `${squares}${g.isChain ? ' 🔗' : ''}`;
  });
  return [header, ...rows].join('\n');
}
