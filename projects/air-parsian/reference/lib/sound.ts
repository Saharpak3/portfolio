/**
 * Tiny synthesized UI ticks (WebAudio, no assets). Sound is OFF by default;
 * the AudioContext is only created after the user enables it.
 */
import { useAppStore } from '../store/useAppStore';

let ctx: AudioContext | null = null;

export function tick(kind: 'hover' | 'select' = 'hover') {
  if (!useAppStore.getState().sound) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind === 'hover' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(kind === 'hover' ? 1900 : 880, t);
    osc.frequency.exponentialRampToValueAtTime(kind === 'hover' ? 1300 : 1320, t + 0.06);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(kind === 'hover' ? 0.035 : 0.06, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'hover' ? 0.07 : 0.16));
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  } catch {
    /* audio unavailable — stay silent */
  }
}
