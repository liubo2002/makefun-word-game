// Accessible DOM rendering for ECHO5 board, clue strip, hint shop, keyboard, and modals.

import {
  buildShareGrid,
  COST_CLUE,
  COST_LOCK,
  COST_TRIM,
  KEYBOARD_ROWS,
  MAX_GUESSES,
  WORD_LENGTH,
} from './engine.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function createRenderer(root, handlers) {
  let toastText = '';
  let toastTimer = null;

  function showToast(text) {
    toastText = text;
    if (toastTimer) clearTimeout(toastTimer);
    const toastEl = root.querySelector('.toast');
    if (toastEl) {
      toastEl.textContent = text;
      toastEl.classList.add('visible');
    }
    toastTimer = setTimeout(() => {
      toastText = '';
      const current = root.querySelector('.toast');
      if (current) current.classList.remove('visible');
    }, 2000);
  }

  function render(state) {
    const { round, stats, modal, muted, shakeRow } = state;
    root.innerHTML = '';

    const shell = el('div', 'app-shell');

    // --- Header Bar ---
    const header = el('header', 'topbar');
    const brand = el('div', 'brand-group');
    const logo = el('div', 'logo-mark', 'E5');
    const titles = el('div', 'brand-titles');
    titles.appendChild(el('h1', 'brand-title', 'ECHO5'));
    titles.appendChild(el('span', 'brand-sub', 'Chain-Link Word Deduction'));
    brand.append(logo, titles);

    const modeTabs = el('div', 'mode-tabs');
    const dailyBtn = el('button', `mode-btn${round.mode === 'daily' ? ' active' : ''}`, 'Daily');
    dailyBtn.type = 'button';
    dailyBtn.onclick = () => handlers.onMode('daily');
    const rushBtn = el('button', `mode-btn${round.mode === 'rush' ? ' active' : ''}`, 'Streak Rush');
    rushBtn.type = 'button';
    rushBtn.onclick = () => handlers.onMode('rush');
    modeTabs.append(dailyBtn, rushBtn);

    const hud = el('div', 'hud-pills');
    hud.appendChild(el('span', 'hud-pill round-pill', round.label));
    hud.appendChild(el('span', 'hud-pill streak-pill', `🔥 ${stats.streak}`));
    hud.appendChild(el('span', 'hud-pill coin-pill', `🪙 ${round.coins}`));

    const soundBtn = el('button', 'icon-btn', muted ? '🔇' : '🔊');
    soundBtn.type = 'button';
    soundBtn.title = muted ? 'Unmute sound' : 'Mute sound';
    soundBtn.setAttribute('aria-label', soundBtn.title);
    soundBtn.onclick = handlers.onToggleMute;

    const helpBtn = el('button', 'icon-btn', '?');
    helpBtn.type = 'button';
    helpBtn.title = 'How to Play';
    helpBtn.setAttribute('aria-label', 'How to Play');
    helpBtn.onclick = handlers.onToggleHelp;

    hud.append(soundBtn, helpBtn);
    header.append(brand, modeTabs, hud);
    shell.appendChild(header);

    // --- Main Two-Column Playfield ---
    const workspace = el('main', 'workspace');

    // Left/Center: Echo Anchor Strip + 6x5 Board + Keyboard
    const stage = el('section', 'board-stage');

    const anchorCard = el('div', 'anchor-bar');
    const anchorLeft = el('div', 'anchor-left');
    anchorLeft.appendChild(el('span', 'anchor-tag', 'ECHO ANCHOR'));
    anchorLeft.appendChild(el('strong', 'anchor-word', round.anchor));
    anchorLeft.appendChild(el('span', 'anchor-note', 'Shares 2 letters with secret'));
    const anchorRight = el('div', 'anchor-right');
    anchorRight.appendChild(el('span', 'category-badge', round.category));
    anchorCard.append(anchorLeft, anchorRight);
    stage.appendChild(anchorCard);

    if (round.clueUnlocked) {
      const clueStrip = el('div', 'clue-banner');
      clueStrip.appendChild(el('span', 'clue-label', '💡 CLUE'));
      clueStrip.appendChild(el('span', 'clue-text', round.clue));
      stage.appendChild(clueStrip);
    }

    const statusLine = el('div', 'status-line', round.message || 'Type a 5-letter word to begin.');
    stage.appendChild(statusLine);

    // 6x5 Grid
    const board = el('div', 'board-grid');
    board.setAttribute('role', 'grid');
    board.setAttribute('aria-label', 'ECHO5 guess grid');

    for (let r = 0; r < MAX_GUESSES; r += 1) {
      const rowWrap = el('div', `board-row-wrap${shakeRow === r ? ' shake' : ''}`);
      const tilesRow = el('div', 'board-row');
      const submitted = round.guesses[r];
      const isActive = !submitted && r === round.guesses.length && round.status === 'playing';

      for (let c = 0; c < WORD_LENGTH; c += 1) {
        const tile = el('div', 'tile');
        if (submitted) {
          tile.textContent = submitted.word[c];
          tile.classList.add('filled', submitted.statuses[c]);
        } else if (isActive) {
          const typed = round.currentGuess[c];
          const locked = round.lockedPositions[c];
          if (typed) {
            tile.textContent = typed;
            tile.classList.add('typing');
          } else if (locked) {
            tile.textContent = locked;
            tile.classList.add('ghost-lock');
          }
          if (c === Math.min(round.currentGuess.length, WORD_LENGTH - 1)) {
            tile.classList.add('cursor');
          }
        }
        tilesRow.appendChild(tile);
      }

      const badge = el('div', 'row-badge');
      if (submitted) {
        if (submitted.isChain) {
          badge.classList.add('chained');
          badge.textContent = `🔗 +${submitted.coinsEarned}🪙`;
          badge.title = `${submitted.linkLabel}: ${submitted.chainShared} shared letters (+1 bonus coin)`;
        } else {
          badge.classList.add('plain');
          badge.textContent = submitted.coinsEarned > 0 ? `+${submitted.coinsEarned}🪙` : `${submitted.chainShared} link`;
        }
      } else if (isActive) {
        badge.classList.add('active-hint');
        badge.textContent = r === 0 ? '🔗 Anchor' : '🔗 Chain';
      } else {
        badge.classList.add('empty');
        badge.textContent = '·';
      }

      rowWrap.append(tilesRow, badge);
      board.appendChild(rowWrap);
    }
    stage.appendChild(board);

    // Virtual QWERTY Keyboard
    const keyboard = el('div', 'keyboard');
    for (const rowKeys of KEYBOARD_ROWS) {
      const keyRow = el('div', 'kb-row');
      for (const k of rowKeys) {
        const btn = el('button', 'kb-key');
        btn.type = 'button';
        if (k === 'ENTER') {
          btn.classList.add('wide', 'action-enter');
          btn.textContent = 'ENTER';
          btn.onclick = handlers.onEnter;
        } else if (k === 'BACK') {
          btn.classList.add('wide', 'action-back');
          btn.textContent = '⌫';
          btn.setAttribute('aria-label', 'Backspace');
          btn.onclick = handlers.onBackspace;
        } else {
          btn.textContent = k;
          const st = round.keyStates[k];
          if (st) btn.classList.add(st);
          btn.onclick = () => handlers.onLetter(k);
        }
        keyRow.appendChild(btn);
      }
      keyboard.appendChild(keyRow);
    }
    stage.appendChild(keyboard);

    // Right Side Rail: Rules + Hint Economy + Pattern/Stats
    const rail = el('aside', 'side-rail');

    // Rules & Twist Card
    const rulesCard = el('section', 'panel-card rules-card');
    rulesCard.appendChild(el('h2', 'panel-title', 'How to Play & Twist'));
    const ruleList = el('ul', 'rule-list');
    ruleList.innerHTML = [
      '<li><strong>Echo Anchor:</strong> The top word shares <strong>2 letters</strong> with the secret word.</li>',
      '<li><strong>Echo Chain 🔗:</strong> Reuse <strong>2+ letters</strong> from your previous row (or Anchor on row 1) for <strong>+1🪙 bonus</strong>.</li>',
      '<li><strong>Coin Rewards:</strong> New <span class="chip green">Exact +2🪙</span> &amp; <span class="chip gold">In-word +1🪙</span>.</li>',
      '<li><strong>Controls:</strong> Type A–Z, Enter, Backspace, or keys <code>1</code>–<code>3</code> for Hints.</li>',
    ].join('');
    rulesCard.appendChild(ruleList);
    rail.appendChild(rulesCard);

    // Hint Shop Card
    const shopCard = el('section', 'panel-card shop-card');
    const shopHead = el('div', 'shop-head');
    shopHead.appendChild(el('h2', 'panel-title', 'Hint Shop'));
    shopHead.appendChild(el('span', 'coin-balance', `🪙 ${round.coins}`));
    shopCard.appendChild(shopHead);

    const hintButtons = [
      {
        id: 'clue',
        key: '1',
        title: '💡 Wordplay Clue',
        desc: round.clueUnlocked ? 'Unlocked above' : 'Reveal secret definition',
        cost: COST_CLUE,
        disabled: round.status !== 'playing' || round.clueUnlocked || round.coins < COST_CLUE,
      },
      {
        id: 'trim',
        key: '2',
        title: '✂️ Trim 4 Keys',
        desc: 'Grey out 4 absent letters',
        cost: COST_TRIM,
        disabled: round.status !== 'playing' || round.coins < COST_TRIM,
      },
      {
        id: 'lock',
        key: '3',
        title: '🎯 Lock Letter',
        desc: 'Reveal 1 exact spot on board',
        cost: COST_LOCK,
        disabled:
          round.status !== 'playing' ||
          round.coins < COST_LOCK ||
          round.lockedPositions.every(Boolean),
      },
    ];

    const shopGrid = el('div', 'shop-list');
    for (const h of hintButtons) {
      const btn = el('button', 'hint-btn');
      btn.type = 'button';
      btn.disabled = h.disabled;
      btn.onclick = () => handlers.onHint(h.id);

      const left = el('div', 'hint-meta');
      left.appendChild(el('span', 'hint-name', `[${h.key}] ${h.title}`));
      left.appendChild(el('span', 'hint-desc', h.desc));

      const cost = el('span', 'hint-cost', `${h.cost}🪙`);
      btn.append(left, cost);
      shopGrid.appendChild(btn);
    }
    shopCard.appendChild(shopGrid);
    rail.appendChild(shopCard);

    // Pattern & Stats Card
    const statsCard = el('section', 'panel-card stats-card');
    statsCard.appendChild(el('h2', 'panel-title', 'Known Pattern & Stats'));
    const patternRow = el('div', 'pattern-row');
    for (let i = 0; i < WORD_LENGTH; i += 1) {
      const ch = round.lockedPositions[i];
      patternRow.appendChild(el('span', `pattern-slot${ch ? ' known' : ''}`, ch || '_'));
    }
    statsCard.appendChild(patternRow);

    const winRate = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
    const statsGrid = el('div', 'mini-stats');
    statsGrid.append(
      makeStatBox(String(stats.played), 'Played'),
      makeStatBox(`${winRate}%`, 'Win %'),
      makeStatBox(String(stats.streak), 'Streak'),
      makeStatBox(String(stats.bestStreak), 'Best'),
    );
    statsCard.appendChild(statsGrid);
    rail.appendChild(statsCard);

    workspace.append(stage, rail);
    shell.appendChild(workspace);

    // Toast Notification
    const toast = el('div', `toast${toastText ? ' visible' : ''}`, toastText);
    shell.appendChild(toast);

    // Modals (Start/How-To-Play or End-of-Round Summary)
    if (modal === 'start') {
      shell.appendChild(buildStartModal(round, handlers));
    } else if (modal === 'end') {
      shell.appendChild(buildEndModal(round, stats, handlers, showToast));
    }

    root.appendChild(shell);
  }

  return { render, showToast };
}

function makeStatBox(value, label) {
  const box = el('div', 'stat-box');
  box.appendChild(el('strong', 'stat-val', value));
  box.appendChild(el('span', 'stat-lbl', label));
  return box;
}

function buildStartModal(round, handlers) {
  const backdrop = el('div', 'modal-backdrop');
  const card = el('div', 'modal-card start-modal');

  card.appendChild(el('div', 'modal-kicker', `TODAY'S ECHO ANCHOR: ${round.anchor}`));
  card.appendChild(el('h2', 'modal-heading', 'Welcome to ECHO5'));
  card.appendChild(
    el(
      'p',
      'modal-lead',
      'Crack the hidden 5-letter word in 6 guesses. Chain letters across rows to mint Hint Coins and outsmart tough words.',
    ),
  );

  const steps = el('div', 'modal-steps');
  steps.innerHTML = [
    '<div class="step-item"><span class="step-badge">1</span><div><strong>Echo Anchor Twist:</strong> Your starting clue word shares <em>2 distinct letters</em> with the hidden target.</div></div>',
    '<div class="step-item"><span class="step-badge">2</span><div><strong>Chain Links 🔗:</strong> Reuse <em>2+ letters</em> from the previous row (or Anchor on Row 1) for a <strong>+1🪙 Chain Bonus</strong>.</div></div>',
    '<div class="step-item"><span class="step-badge">3</span><div><strong>Hint Economy 🪙:</strong> Spend coins on <em>Clue (2🪙)</em>, <em>Trim 4 Dead Keys (2🪙)</em>, or <em>Lock Exact Letter (4🪙)</em>.</div></div>',
  ].join('');
  card.appendChild(steps);

  const controls = el(
    'p',
    'modal-controls',
    'Controls: Type A–Z · Enter to submit · Backspace to erase · Keys 1 / 2 / 3 for Hints · Click anywhere on keyboard.',
  );
  card.appendChild(controls);

  const actions = el('div', 'modal-actions');
  const playBtn = el('button', 'primary-btn', 'Start Playing');
  playBtn.type = 'button';
  playBtn.onclick = handlers.onCloseModal;
  actions.appendChild(playBtn);
  card.appendChild(actions);

  backdrop.appendChild(card);
  return backdrop;
}

function buildEndModal(round, stats, handlers, showToast) {
  const backdrop = el('div', 'modal-backdrop');
  const card = el('div', 'modal-card end-modal');

  const won = round.status === 'won';
  card.appendChild(el('div', `modal-kicker${won ? ' win' : ' loss'}`, won ? `SOLVED IN ${round.guesses.length}/${MAX_GUESSES}` : 'OUT OF GUESSES'));
  card.appendChild(el('h2', 'modal-heading', `${round.target} — ${round.category}`));
  card.appendChild(el('p', 'modal-lead', round.clue));

  const summary = el('div', 'end-summary');
  summary.append(
    makeStatBox(`🔥 ${stats.streak}`, 'Current Streak'),
    makeStatBox(`🔗 ${round.chainsCount}`, 'Echo Chains'),
    makeStatBox(`🪙 ${round.coins}`, 'Coins Banked'),
  );
  card.appendChild(summary);

  const shareText = buildShareGrid(round, stats.streak);
  const gridPreview = el('pre', 'share-preview', shareText);
  card.appendChild(gridPreview);

  const actions = el('div', 'modal-actions');
  const copyBtn = el('button', 'primary-btn', 'Copy Share Grid');
  copyBtn.type = 'button';
  copyBtn.onclick = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      showToast('Share grid copied!');
    } catch {
      showToast('Share grid ready above!');
    }
  };

  const nextBtn = el('button', 'secondary-btn', 'Next Streak Round →');
  nextBtn.type = 'button';
  nextBtn.onclick = handlers.onNextRound;

  const closeBtn = el('button', 'ghost-btn', 'View Board');
  closeBtn.type = 'button';
  closeBtn.onclick = handlers.onCloseModal;

  actions.append(copyBtn, nextBtn, closeBtn);
  card.appendChild(actions);

  backdrop.appendChild(card);
  return backdrop;
}
