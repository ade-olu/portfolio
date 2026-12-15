// Hover sounds made with Web Audio, no audio files; times in seconds

// A tone that can glide to a second pitch, or filtered noise
type Source =
  | { tone: OscillatorType; hz: number; toHz?: number; glide?: number }
  | { noise: BiquadFilterType; hz: number; q: number };

// Start delay, rise to peak volume, fade out
type Layer = Source & {
  offset?: number;
  attack: number;
  decay: number;
  peak: number;
};

interface Recipe {
  layers: Layer[];
  echo?: { delay: number; feedback: number; wet: number; lowpass: number };
}

export const recipes: Record<HoverSound, Recipe> = {
  pop: {
    layers: [
      {
        tone: "sine",
        hz: 190,
        toHz: 80,
        glide: 0.09,
        attack: 0.003,
        decay: 0.14,
        peak: 0.16,
      },
      {
        noise: "lowpass",
        hz: 1400,
        q: 0.7,
        attack: 0.001,
        decay: 0.02,
        peak: 0.07,
      },
    ],
  },
  tick: {
    layers: [
      {
        noise: "bandpass",
        hz: 4200,
        q: 2,
        attack: 0.001,
        decay: 0.018,
        peak: 0.14,
      },
      { tone: "triangle", hz: 2300, attack: 0.001, decay: 0.03, peak: 0.03 },
    ],
  },
  click: {
    layers: [
      {
        noise: "bandpass",
        hz: 2600,
        q: 2.2,
        attack: 0.001,
        decay: 0.02,
        peak: 0.12,
      },
      { tone: "triangle", hz: 880, attack: 0.002, decay: 0.045, peak: 0.05 },
      {
        noise: "bandpass",
        hz: 3400,
        q: 2.2,
        offset: 0.07,
        attack: 0.001,
        decay: 0.015,
        peak: 0.08,
      },
    ],
  },
  chime: {
    layers: [
      { tone: "sine", hz: 660, attack: 0.004, decay: 0.14, peak: 0.07 },
      {
        tone: "sine",
        hz: 880,
        offset: 0.06,
        attack: 0.004,
        decay: 0.16,
        peak: 0.065,
      },
      {
        tone: "sine",
        hz: 1320,
        offset: 0.12,
        attack: 0.004,
        decay: 0.22,
        peak: 0.06,
      },
    ],
    echo: { delay: 0.1, feedback: 0.25, wet: 0.18, lowpass: 4200 },
  },
  success: {
    layers: [
      { tone: "sine", hz: 784, attack: 0.005, decay: 0.18, peak: 0.08 },
      {
        tone: "sine",
        hz: 1175,
        offset: 0.08,
        attack: 0.005,
        decay: 0.26,
        peak: 0.075,
      },
    ],
    echo: { delay: 0.11, feedback: 0.22, wet: 0.16, lowpass: 4000 },
  },
  shutter: {
    layers: [
      {
        noise: "bandpass",
        hz: 1900,
        q: 1.4,
        attack: 0.001,
        decay: 0.03,
        peak: 0.14,
      },
      {
        noise: "bandpass",
        hz: 1200,
        q: 1.2,
        offset: 0.06,
        attack: 0.001,
        decay: 0.045,
        peak: 0.11,
      },
    ],
  },
  sparkle: {
    // Boosted, high tones sound quieter
    layers: [
      { tone: "sine", hz: 1760, attack: 0.003, decay: 0.09, peak: 0.072 },
      {
        tone: "sine",
        hz: 2217,
        offset: 0.045,
        attack: 0.003,
        decay: 0.09,
        peak: 0.064,
      },
      {
        tone: "sine",
        hz: 2637,
        offset: 0.09,
        attack: 0.003,
        decay: 0.12,
        peak: 0.058,
      },
    ],
    echo: { delay: 0.07, feedback: 0.33, wet: 0.2, lowpass: 6000 },
  },
  // Thump, needle click, two crackles, surface hiss
  needle: {
    layers: [
      {
        tone: "sine",
        hz: 110,
        toHz: 55,
        glide: 0.06,
        attack: 0.002,
        decay: 0.1,
        peak: 0.12,
      },
      {
        noise: "highpass",
        hz: 2500,
        q: 0.7,
        attack: 0.001,
        decay: 0.012,
        peak: 0.1,
      },
      {
        noise: "bandpass",
        hz: 3200,
        q: 1.5,
        offset: 0.03,
        attack: 0.001,
        decay: 0.006,
        peak: 0.07,
      },
      {
        noise: "bandpass",
        hz: 2400,
        q: 1.5,
        offset: 0.085,
        attack: 0.001,
        decay: 0.006,
        peak: 0.06,
      },
      {
        noise: "lowpass",
        hz: 5000,
        q: 0.5,
        attack: 0.01,
        decay: 0.14,
        peak: 0.02,
      },
    ],
  },
};

// Master volume for every hover sound
const master = 0.45 * 2.2;
let noiseBuffer: AudioBuffer | undefined;

// Half a second of white noise, made once and reused
function noise(ctx: AudioContext) {
  if (noiseBuffer) return noiseBuffer;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return (noiseBuffer = buffer);
}

// Routes the sound through a filtered echo when the recipe has one
function withEcho(ctx: AudioContext, out: AudioNode, echo: Recipe["echo"]) {
  if (!echo) return out;
  const dry = ctx.createGain();
  const delay = ctx.createDelay(1);
  const feedback = ctx.createGain();
  const lowpass = ctx.createBiquadFilter();
  const wet = ctx.createGain();
  delay.delayTime.value = echo.delay;
  feedback.gain.value = echo.feedback;
  lowpass.type = "lowpass";
  lowpass.frequency.value = echo.lowpass;
  wet.gain.value = echo.wet;
  dry.connect(out);
  dry.connect(delay);
  delay.connect(lowpass);
  lowpass.connect(feedback);
  feedback.connect(delay);
  lowpass.connect(wet);
  wet.connect(out);
  // Break the feedback loop once the echo has died out
  setTimeout(() => feedback.disconnect(), 2000);
  return dry;
}

// Plays one hover sound now
export function synth(ctx: AudioContext, name: HoverSound) {
  const recipe = recipes[name];
  const t0 = ctx.currentTime + 0.005;
  const out = ctx.createGain();
  out.gain.value = master;
  out.connect(ctx.destination);
  const bus = withEcho(ctx, out, recipe.echo);

  for (const layer of recipe.layers) {
    const start = t0 + (layer.offset ?? 0);
    const end = start + layer.attack + layer.decay;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(layer.peak, start + layer.attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    gain.connect(bus);

    let source: AudioScheduledSourceNode;
    if ("tone" in layer) {
      const osc = ctx.createOscillator();
      osc.type = layer.tone;
      osc.frequency.setValueAtTime(layer.hz, start);
      if (layer.toHz && layer.glide)
        osc.frequency.exponentialRampToValueAtTime(
          layer.toHz,
          start + layer.glide,
        );
      osc.connect(gain);
      source = osc;
    } else {
      const buffer = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      buffer.buffer = noise(ctx);
      filter.type = layer.noise;
      filter.frequency.value = layer.hz;
      filter.Q.value = layer.q;
      buffer.connect(filter);
      filter.connect(gain);
      source = buffer;
    }
    source.start(start);
    source.stop(end + 0.05);
  }
}
