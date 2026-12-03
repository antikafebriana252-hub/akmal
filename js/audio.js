/**
 * AudioManager: Web Audio API synthesizer for SFX & cheerful BGM.
 * Works 100% offline with zero external audio files.
 */
const AudioManager = (() => {
  let ctx = null;
  let sfxEnabled = true;
  let bgmEnabled = true;
  let bgmTimer = null;
  let bgmStep = 0;

  // Cheerful pentatonic adventure loop (notes in Hz)
  const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    523.25, 659.25, 783.99, 1046.50,
    783.99, 659.25, 587.33, 523.25
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.15, type = 'sine', volume = 0.12, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function click() {
    if (!sfxEnabled) return;
    playTone(620, 0.06, 'triangle', 0.09);
  }

  function correct() {
    if (!sfxEnabled) return;
    playTone(523.25, 0.12, 'triangle', 0.14, 0);
    playTone(659.25, 0.12, 'triangle', 0.14, 0.08);
    playTone(783.99, 0.22, 'triangle', 0.16, 0.16);
  }

  function wrong() {
    if (!sfxEnabled) return;
    playTone(300, 0.14, 'sawtooth', 0.07, 0);
    playTone(220, 0.22, 'sawtooth', 0.07, 0.12);
  }

  function coin() {
    if (!sfxEnabled) return;
    playTone(987.77, 0.08, 'sine', 0.12, 0);
    playTone(1318.51, 0.18, 'sine', 0.12, 0.07);
  }

  function bossHit() {
    if (!sfxEnabled) return;
    playTone(180, 0.12, 'square', 0.12, 0);
    playTone(440, 0.1, 'triangle', 0.12, 0.05);
    playTone(880, 0.16, 'triangle', 0.14, 0.1);
  }

  function victory() {
    if (!sfxEnabled) return;
    const fanfare = [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50];
    const delays = [0, 0.1, 0.2, 0.3, 0.45, 0.58];
    fanfare.forEach((n, i) => {
      playTone(n, i === fanfare.length - 1 ? 0.38 : 0.14, 'triangle', 0.16, delays[i]);
    });
  }

  function startBGM() {
    if (!bgmEnabled || bgmTimer) return;
    ensureContext();
    bgmTimer = setInterval(() => {
      if (!bgmEnabled || !ctx || ctx.state !== 'running') return;
      const note = melody[bgmStep % melody.length];
      playTone(note * 0.5, 0.28, 'sine', 0.032, 0);
      if (bgmStep % 2 === 0) {
        playTone(note * 0.25, 0.35, 'triangle', 0.025, 0);
      }
      bgmStep++;
    }, 380);
  }

  function stopBGM() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function setSettings({ sfx, bgm }) {
    if (typeof sfx === 'boolean') sfxEnabled = sfx;
    if (typeof bgm === 'boolean') {
      bgmEnabled = bgm;
      if (bgmEnabled) startBGM();
      else stopBGM();
    }
  }

  function unlock() {
    ensureContext();
    if (bgmEnabled) startBGM();
  }

  return {
    click,
    correct,
    wrong,
    coin,
    bossHit,
    victory,
    startBGM,
    stopBGM,
    setSettings,
    unlock,
    isSfxEnabled: () => sfxEnabled,
    isBgmEnabled: () => bgmEnabled
  };
})();
