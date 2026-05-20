/**
 * Audio Synthesizer using Web Audio API
 * Generates custom sound notifications and interface micro-sounds programmatically.
 */

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a synthesized tone
 * @param {number} frequency - Frequency in Hz
 * @param {string} type - oscillator type ('sine', 'square', 'sawtooth', 'triangle')
 * @param {number} duration - duration in seconds
 * @param {number} volume - gain volume from 0 to 1
 * @param {number} startTimeOffset - time delay to start the sound
 */
export function playTone(frequency, type = 'sine', duration = 0.5, volume = 0.1, startTimeOffset = 0) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.value = frequency;

    // Apply linear/exponential decay envelope to sound less aggressive
    const now = ctx.currentTime + startTimeOffset;
    gain.gain.setValueAtTime(0, now);
    // Attack
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    // Decay/Release
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  } catch (error) {
    console.warn("Web Audio API not supported or interaction required:", error);
  }
}

/**
 * Play subtle feedback tick on click
 */
export function playClickSound() {
  // A brief high pitch triangle wave for tactile click feeling
  playTone(800, 'triangle', 0.05, 0.05);
}

/**
 * Play notification sound when Pomodoro work session finishes
 */
export function playPomodoroFinishSound() {
  // Glassy double chime: C5 -> E5
  playTone(523.25, 'sine', 0.6, 0.15, 0);
  playTone(659.25, 'sine', 0.8, 0.15, 0.15);
}

/**
 * Play notification sound when Break session finishes
 */
export function playBreakFinishSound() {
  // Uplifting triple chime: E5 -> G5 -> C6
  playTone(659.25, 'sine', 0.4, 0.12, 0);
  playTone(783.99, 'sine', 0.4, 0.12, 0.1);
  playTone(1046.50, 'sine', 0.8, 0.15, 0.2);
}
