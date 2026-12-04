// Offline synthesized Web Audio API sound effects (no external media files).

export function createAudio() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted || typeof window === 'undefined') return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'sine', volume = 0.06, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    setMuted: (next) => {
      muted = Boolean(next);
    },
    click: () => tone(520, 0.045, 'triangle', 0.045),
    erase: () => tone(340, 0.04, 'triangle', 0.035),
    invalid: () => {
      tone(190, 0.09, 'sawtooth', 0.035, 0);
      tone(160, 0.11, 'sawtooth', 0.035, 0.08);
    },
    submit: (isChain) => {
      tone(440, 0.07, 'sine', 0.05, 0);
      if (isChain) tone(660, 0.11, 'triangle', 0.055, 0.06);
    },
    hint: () => {
      tone(587.33, 0.08, 'sine', 0.05, 0);
      tone(880, 0.13, 'sine', 0.05, 0.07);
    },
    win: () => {
      tone(523.25, 0.11, 'triangle', 0.06, 0);
      tone(659.25, 0.11, 'triangle', 0.06, 0.09);
      tone(783.99, 0.14, 'triangle', 0.06, 0.18);
      tone(1046.5, 0.24, 'triangle', 0.07, 0.27);
    },
    lose: () => {
      tone(330, 0.13, 'sine', 0.05, 0);
      tone(277.18, 0.18, 'sine', 0.05, 0.12);
    },
  };
}
