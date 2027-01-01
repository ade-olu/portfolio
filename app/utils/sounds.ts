// Hover, toggle and footer ball sounds made with Web Audio, no audio files; times in seconds

// A tone or filtered noise
type Source = { tone: OscillatorType } | { noise: BiquadFilterType; q: number };

// Pitch, with an optional glide to a second one, then start delay, rise to peak volume, fade out
type Layer = Source & {
  hz: number;
  toHz?: number;
  glide?: number;
  offset?: number;
  attack: number;
  decay: number;
  peak: number;
  // Only joins in on hits harder than this, from 0 to 1
  hitsOver?: number;
};

interface Recipe {
  layers: Layer[];
  // How far the pitch can drift, so repeats don't sound the same
  drift?: number;
  echo?: { delay: number; feedback: number; wet: number; lowpass: number };
}

export const recipes: Record<SoundName, Recipe> = {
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
  // Navbar toggles: two bright clicks, a low note would sound like the ball's kick
  toggle: {
    layers: [
      {
        noise: "bandpass",
        hz: 3600,
        q: 1.8,
        attack: 0.001,
        decay: 0.009,
        peak: 0.26,
      },
      { tone: "triangle", hz: 1900, attack: 0.001, decay: 0.02, peak: 0.065 },
      {
        noise: "bandpass",
        hz: 4800,
        q: 1.8,
        offset: 0.045,
        attack: 0.001,
        decay: 0.008,
        peak: 0.18,
      },
      {
        tone: "triangle",
        hz: 2500,
        offset: 0.045,
        attack: 0.001,
        decay: 0.018,
        peak: 0.045,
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
  // A tap when soft, a deep thud with a slap when hard
  kick: {
    drift: 0.04,
    layers: [
      {
        tone: "sine",
        hz: 150,
        toHz: 85,
        glide: 0.05,
        attack: 0.002,
        decay: 0.09,
        peak: 0.16,
      },
      {
        noise: "bandpass",
        hz: 480,
        q: 0.9,
        attack: 0.001,
        decay: 0.05,
        peak: 0.24,
      },
      {
        tone: "sine",
        hz: 108,
        toHz: 56,
        glide: 0.08,
        attack: 0.002,
        decay: 0.16,
        peak: 0.18,
        hitsOver: 0.25,
      },
      {
        noise: "bandpass",
        hz: 1700,
        q: 0.8,
        attack: 0.001,
        decay: 0.028,
        peak: 0.2,
        hitsOver: 0.35,
      },
    ],
  },
  // Air rushing past: swells up, then falls away, brighter on fast throws
  throw: {
    drift: 0.06,
    layers: [
      {
        noise: "bandpass",
        hz: 420,
        toHz: 1300,
        glide: 0.09,
        q: 0.9,
        attack: 0.05,
        decay: 0.09,
        peak: 0.3,
      },
      {
        noise: "bandpass",
        hz: 1300,
        toHz: 450,
        glide: 0.2,
        q: 0.9,
        offset: 0.05,
        attack: 0.04,
        decay: 0.2,
        peak: 0.3,
      },
      {
        noise: "bandpass",
        hz: 2600,
        toHz: 1400,
        glide: 0.14,
        q: 1,
        offset: 0.02,
        attack: 0.05,
        decay: 0.12,
        peak: 0.12,
        hitsOver: 0.4,
      },
    ],
  },
  // The kick without its slap, softer on every landing
  bounce: {
    drift: 0.05,
    layers: [
      {
        tone: "sine",
        hz: 135,
        toHz: 78,
        glide: 0.05,
        attack: 0.002,
        decay: 0.08,
        peak: 0.12,
      },
      {
        noise: "bandpass",
        hz: 420,
        q: 0.8,
        attack: 0.002,
        decay: 0.045,
        peak: 0.15,
      },
    ],
  },
  // Muffled like rope, brighter noise sounds like a chain
  net: {
    drift: 0.06,
    layers: [
      {
        noise: "lowpass",
        hz: 1100,
        toHz: 320,
        glide: 0.15,
        q: 0.4,
        attack: 0.018,
        decay: 0.17,
        peak: 0.34,
      },
      {
        tone: "sine",
        hz: 120,
        toHz: 70,
        glide: 0.08,
        attack: 0.006,
        decay: 0.12,
        peak: 0.1,
      },
    ],
  },
  // Starts after the net
  goal: {
    layers: [
      {
        tone: "sine",
        hz: 784,
        offset: 0.16,
        attack: 0.005,
        decay: 0.2,
        peak: 0.085,
      },
      {
        tone: "sine",
        hz: 1175,
        offset: 0.25,
        attack: 0.005,
        decay: 0.34,
        peak: 0.08,
      },
    ],
    echo: { delay: 0.11, feedback: 0.22, wet: 0.16, lowpass: 4000 },
  },
  // A hollow metal tube, higher tones on harder hits
  post: {
    drift: 0.02,
    layers: [
      { tone: "sine", hz: 587, attack: 0.001, decay: 0.3, peak: 0.1 },
      {
        tone: "sine",
        hz: 1618,
        attack: 0.001,
        decay: 0.2,
        peak: 0.06,
        hitsOver: 0.1,
      },
      {
        tone: "sine",
        hz: 3171,
        attack: 0.001,
        decay: 0.09,
        peak: 0.034,
        hitsOver: 0.3,
      },
      {
        noise: "bandpass",
        hz: 2400,
        q: 1.5,
        attack: 0.001,
        decay: 0.014,
        peak: 0.1,
      },
    ],
  },
};

// Master volume for every sound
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

const randomAround = (amount: number) => 1 + (Math.random() * 2 - 1) * amount;

// Plays one sound now; strength is how hard the hit was, from 0 to 1
export function synth(ctx: AudioContext, name: SoundName, strength = 1) {
  const recipe = recipes[name];
  const pitch = randomAround(recipe.drift ?? 0);
  const volume = randomAround(recipe.drift ? 0.1 : 0);
  const t0 = ctx.currentTime + 0.005;
  const out = ctx.createGain();
  out.gain.value = master * volume * (0.3 + 0.7 * strength);
  out.connect(ctx.destination);
  const bus = withEcho(ctx, out, recipe.echo);

  for (const layer of recipe.layers) {
    const { hitsOver } = layer;
    // Fades in from its threshold up to a full-strength hit
    const amount = hitsOver ? (strength - hitsOver) / (1 - hitsOver) : 1;
    if (amount <= 0) continue;
    const start = t0 + (layer.offset ?? 0);
    const end = start + layer.attack + layer.decay;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(
      layer.peak * amount,
      start + layer.attack,
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    gain.connect(bus);

    let source: AudioScheduledSourceNode;
    let frequency: AudioParam;
    if ("tone" in layer) {
      const osc = ctx.createOscillator();
      osc.type = layer.tone;
      osc.connect(gain);
      source = osc;
      frequency = osc.frequency;
    } else {
      const buffer = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      buffer.buffer = noise(ctx);
      filter.type = layer.noise;
      filter.Q.value = layer.q;
      buffer.connect(filter);
      filter.connect(gain);
      source = buffer;
      frequency = filter.frequency;
    }
    frequency.setValueAtTime(layer.hz * pitch, start);
    if (layer.toHz && layer.glide)
      frequency.exponentialRampToValueAtTime(
        layer.toHz * pitch,
        start + layer.glide,
      );
    source.start(start);
    source.stop(end + 0.05);
  }
}
