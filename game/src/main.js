// Bootstrap and controller for ECHO5: Daily & Streak Rush modes, localStorage persistence, and shot staging.

import { createAudio } from './audio.js';
import {
  applyGuess,
  buyClueHint,
  buyLockHint,
  buyTrimHint,
  createInitialRound,
  WORD_LENGTH,
} from './engine.js';
import { bindInput } from './input.js';
import { createRng, getDailyKey, getDailyNumber, hashString } from './random.js';
import { createRenderer } from './render.js';
import { stageShotRound } from './shots.js';
import { selectEchoAnchor, TARGET_PUZZLES, VALID_WORDS } from './words.js';

const STORAGE_KEY = 'echo5_save_v1';

function loadSave() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore storage failures in sandboxed/private browsers.
  }
  return {
    stats: { played: 0, won: 0, streak: 0, bestStreak: 0 },
    rushCount: 1,
    dailyDate: null,
    dailyRound: null,
    muted: false,
  };
}

function persistSave(save) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Best-effort persistence only.
  }
}

function buildSeededRound(mode, seedInput, roundNumber, label, startingCoins = 2) {
  const seed = typeof seedInput === 'number' ? seedInput : hashString(String(seedInput));
  const rng = createRng(seed);
  const puzzle = TARGET_PUZZLES[Math.floor(rng() * TARGET_PUZZLES.length)];
  const anchor = selectEchoAnchor(puzzle.word, rng);
  return {
    round: createInitialRound({
      mode,
      roundNumber,
      label,
      puzzle,
      anchor,
      startingCoins,
    }),
    rng,
  };
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const fixedSeed = Number.isInteger(seedParam) ? seedParam : null;

const root = document.getElementById('app');
const liveStatus = document.getElementById('status');
const audio = createAudio();

function announce(msg) {
  if (liveStatus) liveStatus.textContent = msg;
}

if (shot) {
  const staged = stageShotRound(shot, fixedSeed ?? 1);
  const renderer = createRenderer(root, {
    onMode: () => {},
    onToggleMute: () => {},
    onToggleHelp: () => {},
    onCloseModal: () => {},
    onNextRound: () => {},
    onEnter: () => {},
    onBackspace: () => {},
    onLetter: () => {},
    onHint: () => {},
  });
  renderer.render({
    round: staged.round,
    stats: staged.stats,
    modal: staged.modal,
    muted: false,
    shakeRow: -1,
  });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.__shotReady = true;
    });
  });
} else {
  const save = loadSave();
  audio.setMuted(save.muted);

  const todayKey = getDailyKey();
  const dailyNum = getDailyNumber();
  const dailySeedStr = fixedSeed !== null ? String(fixedSeed) : `echo5-daily-${todayKey}`;

  let currentRng;
  let round;
  if (save.dailyDate === todayKey && save.dailyRound && fixedSeed === null) {
    round = save.dailyRound;
    currentRng = createRng(hashString(`${dailySeedStr}-${round.guesses.length}`));
  } else {
    const built = buildSeededRound('daily', dailySeedStr, dailyNum, `Daily #${dailyNum}`, 2);
    round = built.round;
    currentRng = built.rng;
  }

  let modal = round.guesses.length === 0 ? 'start' : null;
  let shakeRow = -1;

  const renderer = createRenderer(root, {
    onMode: switchMode,
    onToggleMute: toggleMute,
    onToggleHelp: toggleHelp,
    onCloseModal: closeModal,
    onNextRound: startNextRushRound,
    onEnter: submitGuess,
    onBackspace: eraseLetter,
    onLetter: typeLetter,
    onHint: useHint,
  });

  function syncAndPaint() {
    if (round.mode === 'daily' && fixedSeed === null) {
      save.dailyDate = todayKey;
      save.dailyRound = round;
    }
    persistSave(save);
    renderer.render({
      round,
      stats: save.stats,
      modal,
      muted: audio.isMuted(),
      shakeRow,
    });
  }

  function triggerShake(rowIndex) {
    shakeRow = rowIndex;
    syncAndPaint();
    setTimeout(() => {
      shakeRow = -1;
      syncAndPaint();
    }, 360);
  }

  function closeModal() {
    modal = null;
    syncAndPaint();
  }

  function toggleHelp() {
    modal = modal === 'start' ? null : 'start';
    syncAndPaint();
  }

  function toggleMute() {
    audio.setMuted(!audio.isMuted());
    save.muted = audio.isMuted();
    syncAndPaint();
  }

  function switchMode(targetMode) {
    if (targetMode === round.mode) return;
    if (targetMode === 'daily') {
      if (save.dailyDate === todayKey && save.dailyRound && fixedSeed === null) {
        round = save.dailyRound;
        currentRng = createRng(hashString(`${dailySeedStr}-${round.guesses.length}`));
      } else {
        const built = buildSeededRound('daily', dailySeedStr, dailyNum, `Daily #${dailyNum}`, 2);
        round = built.round;
        currentRng = built.rng;
      }
      modal = round.status === 'playing' ? null : 'end';
    } else {
      const seedStr = `echo5-rush-${save.rushCount}-${fixedSeed ?? todayKey}`;
      const built = buildSeededRound('rush', seedStr, save.rushCount, `Rush #${save.rushCount}`, Math.max(2, round.coins));
      round = built.round;
      currentRng = built.rng;
      modal = null;
    }
    syncAndPaint();
  }

  function startNextRushRound() {
    save.rushCount += 1;
    const carryCoins = Math.max(2, Math.min(8, round.coins));
    const seedStr = `echo5-rush-${save.rushCount}-${fixedSeed ?? todayKey}`;
    const built = buildSeededRound('rush', seedStr, save.rushCount, `Rush #${save.rushCount}`, carryCoins);
    round = built.round;
    currentRng = built.rng;
    modal = null;
    syncAndPaint();
  }

  function typeLetter(letter) {
    if (modal) return;
    if (round.status !== 'playing') return;
    if (round.currentGuess.length >= WORD_LENGTH) return;
    round.currentGuess += letter;
    audio.click();
    syncAndPaint();
  }

  function eraseLetter() {
    if (modal) return;
    if (round.status !== 'playing') return;
    if (round.currentGuess.length === 0) return;
    round.currentGuess = round.currentGuess.slice(0, -1);
    audio.erase();
    syncAndPaint();
  }

  function submitGuess() {
    if (modal === 'start') {
      closeModal();
      return;
    }
    if (modal || round.status !== 'playing') return;

    const activeRow = round.guesses.length;
    const result = applyGuess(round, VALID_WORDS);
    if (!result.ok) {
      audio.invalid();
      round.message = result.reason;
      renderer.showToast(result.reason);
      triggerShake(activeRow);
      announce(result.reason);
      return;
    }

    audio.submit(result.entry.isChain);
    if (round.status === 'won') {
      save.stats.played += 1;
      save.stats.won += 1;
      save.stats.streak += 1;
      save.stats.bestStreak = Math.max(save.stats.bestStreak, save.stats.streak);
      audio.win();
      modal = 'end';
      announce(`You solved ${round.target} in ${round.guesses.length} tries!`);
    } else if (round.status === 'lost') {
      save.stats.played += 1;
      save.stats.streak = 0;
      audio.lose();
      modal = 'end';
      announce(`Out of guesses. The word was ${round.target}.`);
    } else {
      announce(round.message);
    }
    syncAndPaint();
  }

  function useHint(kind) {
    if (modal || round.status !== 'playing') return;
    let res;
    if (kind === 'clue') res = buyClueHint(round);
    else if (kind === 'trim') res = buyTrimHint(round, currentRng);
    else if (kind === 'lock') res = buyLockHint(round, currentRng);

    if (!res || !res.ok) {
      audio.invalid();
      if (res && res.reason) renderer.showToast(res.reason);
      return;
    }
    audio.hint();
    announce(round.message);
    syncAndPaint();
  }

  bindInput({
    onEnter: submitGuess,
    onBackspace: eraseLetter,
    onLetter: typeLetter,
    onHint: useHint,
    onToggleHelp: toggleHelp,
    onEscape: closeModal,
  });

  syncAndPaint();
}
