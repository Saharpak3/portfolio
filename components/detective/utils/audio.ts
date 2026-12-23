// Web Audio API Detective Sound Synthesizer
let audioCtx: AudioContext | null = null;
let isMuted = false;
let ambienceGainNode: GainNode | null = null;
let ambienceRunning = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSoundMuted(muted: boolean) {
  isMuted = muted;
  if (muted && ambienceGainNode && audioCtx) {
    ambienceGainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  } else if (!muted && ambienceGainNode && audioCtx) {
    ambienceGainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
  }
}

export function getSoundMuted(): boolean {
  return isMuted;
}

// Crisp pushpin pop
export function playPinClick() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1200, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.04);

  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.04);
}

// Gentle paper slide / rustle
export function playPaperRustle() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const bufferSize = ctx.sampleRate * 0.12;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(800, ctx.currentTime);
  filter.frequency.linearRampToValueAtTime(1400, ctx.currentTime + 0.08);
  filter.Q.value = 1.2;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start();
  noise.stop(ctx.currentTime + 0.12);
}

// Deep stamp thud
export function playStampSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(140, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.12);

  gain.gain.setValueAtTime(0.35, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.14);
}

// Camera shutter click
export function playShutterClick() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Click 1
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = 'square';
  osc1.frequency.setValueAtTime(1800, ctx.currentTime);
  gain1.gain.setValueAtTime(0.12, ctx.currentTime);
  gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025);
  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start();
  osc1.stop(ctx.currentTime + 0.025);

  // Click 2
  setTimeout(() => {
    if (!ctx) return;
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(900, ctx.currentTime);
    gain2.gain.setValueAtTime(0.18, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start();
    osc2.stop(ctx.currentTime + 0.04);
  }, 40);
}

// Low ambient vinyl crackle & room hum (off by default)
export function toggleNoirAmbience(enable: boolean) {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (!enable && ambienceRunning) {
    if (ambienceGainNode) {
      ambienceGainNode.gain.setValueAtTime(0, ctx.currentTime);
    }
    ambienceRunning = false;
    return;
  }

  if (enable && !ambienceRunning && !isMuted) {
    try {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // occasional vinyl pop
        const isPop = Math.random() < 0.002;
        data[i] = isPop ? (Math.random() - 0.5) * 0.4 : (Math.random() - 0.5) * 0.03;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, ctx.currentTime);

      ambienceGainNode = ctx.createGain();
      ambienceGainNode.gain.setValueAtTime(0.03, ctx.currentTime);

      noise.connect(filter);
      filter.connect(ambienceGainNode);
      ambienceGainNode.connect(ctx.destination);

      noise.start();
      ambienceRunning = true;
    } catch {
      // fallback silent
    }
  }
}
