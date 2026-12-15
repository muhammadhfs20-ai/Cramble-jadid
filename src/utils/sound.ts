let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.12,
  delaySec = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export const soundFx = {
  tap(muted: boolean) {
    if (muted) return;
    playTone(520 + Math.random() * 45, 0.07, 'triangle', 0.11);
  },

  remove(muted: boolean) {
    if (muted) return;
    playTone(360, 0.08, 'sine', 0.09);
  },

  hint(muted: boolean) {
    if (muted) return;
    playTone(660, 0.11, 'sine', 0.1, 0);
    playTone(880, 0.14, 'triangle', 0.1, 0.07);
  },

  shuffle(muted: boolean) {
    if (muted) return;
    playTone(420, 0.06, 'triangle', 0.08, 0);
    playTone(510, 0.06, 'triangle', 0.08, 0.05);
  },

  success(muted: boolean, streak = 0) {
    if (muted) return;
    const base = streak >= 2 ? 587.33 : 523.25;
    playTone(base, 0.14, 'triangle', 0.14, 0);
    playTone(base * 1.25, 0.14, 'triangle', 0.14, 0.09);
    playTone(base * 1.5, 0.24, 'sine', 0.16, 0.18);
  },

  tryAgain(muted: boolean) {
    if (muted) return;
    playTone(280, 0.14, 'sine', 0.11, 0);
    playTone(220, 0.18, 'sine', 0.1, 0.1);
  },

  levelFanfare(muted: boolean) {
    if (muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, idx === notes.length - 1 ? 0.36 : 0.14, 'triangle', 0.15, idx * 0.1);
    });
  },
};

export function speakArabicWord(arabicText: string, muted: boolean): void {
  if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(arabicText);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.82;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful fallback if speech synthesis is unavailable
  }
}
