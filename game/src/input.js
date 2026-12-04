// Keyboard and pointer input handling for ECHO5.

export function bindInput(handlers) {
  function onKeyDown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key;

    if (key === 'Escape') {
      handlers.onEscape();
      return;
    }
    if (key === '?') {
      event.preventDefault();
      handlers.onToggleHelp();
      return;
    }
    if (key === '1') {
      handlers.onHint('clue');
      return;
    }
    if (key === '2') {
      handlers.onHint('trim');
      return;
    }
    if (key === '3') {
      handlers.onHint('lock');
      return;
    }
    if (key === 'Enter') {
      event.preventDefault();
      handlers.onEnter();
      return;
    }
    if (key === 'Backspace') {
      event.preventDefault();
      handlers.onBackspace();
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) {
      handlers.onLetter(key.toUpperCase());
    }
  }

  window.addEventListener('keydown', onKeyDown);

  return () => {
    window.removeEventListener('keydown', onKeyDown);
  };
}
