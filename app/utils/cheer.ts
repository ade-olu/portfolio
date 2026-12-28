// A crowd shouting "goool", made with Web Audio like the other sounds; times in seconds
const length = 3.4;
const voices = 40;
// Loudness of the finished cheer, level with the short sounds
const loudness = 0.075;

// The mouth shapes of "oh" as it opens: frequency at the start and at its fullest, then volume
const mouth = [
  { from: 380, to: 560, q: 5, volume: 1 },
  { from: 760, to: 980, q: 5, volume: 1 },
  { from: 2350, to: 2600, q: 4, volume: 0.6 },
];

// Noise that fades out, used for the roar, the claps and the stadium's echo
function noise(ctx: BaseAudioContext, seconds: number, fade = 0) {
  const size = Math.ceil(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, size, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < size; i++)
      data[i] = randomBetween(-1, 1) * (fade ? (1 - i / size) ** fade : 1);
  }
  return buffer;
}

function addVoice(ctx: BaseAudioContext, mouths: AudioNode[]) {
  // Mostly low voices with some higher ones; nobody starts at quite the same time
  const pitch =
    Math.random() < 0.7 ? randomBetween(120, 210) : randomBetween(230, 340);
  const start = randomBetween(0, 0.28) ** 1.3;
  const end = randomBetween(1.5, 2.7);
  const voice = ctx.createOscillator();
  voice.type = "sawtooth";
  voice.frequency.setValueAtTime(pitch * 0.82, start);
  voice.frequency.exponentialRampToValueAtTime(pitch * 1.12, start + 0.3);
  voice.frequency.linearRampToValueAtTime(
    pitch * randomBetween(0.98, 1.1),
    end - 0.4,
  );
  voice.frequency.exponentialRampToValueAtTime(pitch * 0.72, end);

  const wobble = ctx.createOscillator();
  const wobbleDepth = ctx.createGain();
  wobble.frequency.value = randomBetween(4, 7);
  wobbleDepth.gain.value = pitch * randomBetween(0.01, 0.03);
  wobble.connect(wobbleDepth).connect(voice.frequency);

  const volume = ctx.createGain();
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(randomBetween(0.5, 1), start + 0.12);
  volume.gain.setTargetAtTime(0, end - 0.5, 0.18);

  const side = ctx.createStereoPanner();
  side.pan.value = randomBetween(-0.8, 0.8);
  voice.connect(volume).connect(side);
  for (const shape of mouths) side.connect(shape);
  for (const source of [voice, wobble]) {
    source.start(start);
    source.stop(Math.min(length, end + 0.4));
  }
}

function addRoar(ctx: BaseAudioContext, out: AudioNode) {
  const roar = ctx.createBufferSource();
  roar.buffer = noise(ctx, length);
  const body = ctx.createBiquadFilter();
  body.type = "bandpass";
  body.Q.value = 0.7;
  body.frequency.setValueAtTime(420, 0);
  body.frequency.linearRampToValueAtTime(950, 0.45);
  body.frequency.linearRampToValueAtTime(600, length);
  const volume = ctx.createGain();
  volume.gain.setValueAtTime(0, 0);
  volume.gain.linearRampToValueAtTime(1.1, 0.3);
  // Swells a little, a crowd is never steady
  for (let time = 0.5; time < 1.8; time += 0.2)
    volume.gain.linearRampToValueAtTime(randomBetween(0.85, 1.2), time);
  volume.gain.setTargetAtTime(0, 1.8, 0.45);
  // The hiss of thousands of people, far above the voices
  const air = ctx.createBiquadFilter();
  const airLevel = ctx.createGain();
  air.type = "bandpass";
  air.frequency.value = 3200;
  air.Q.value = 0.6;
  airLevel.gain.value = 0.3;
  roar.connect(air).connect(airLevel).connect(volume);
  roar.connect(body).connect(volume).connect(out);
  roar.start(0);
}

function addClaps(ctx: BaseAudioContext, out: AudioNode) {
  const clap = noise(ctx, 0.03, 4);
  for (let i = 0; i < 70; i++) {
    const hands = ctx.createBufferSource();
    const tone = ctx.createBiquadFilter();
    const volume = ctx.createGain();
    const time = randomBetween(0.5, 2.6);
    hands.buffer = clap;
    tone.type = "bandpass";
    tone.frequency.value = randomBetween(900, 2000);
    volume.gain.value = randomBetween(0.2, 0.7) * (1 - time / length);
    hands.connect(tone).connect(volume).connect(out);
    hands.start(time);
  }
}

// Evens out the volume, so every cheer is as loud as the last, and ends it in silence
function finish(buffer: AudioBuffer) {
  const channels = [0, 1].map((channel) => buffer.getChannelData(channel));
  const loudest = { sum: 0, count: 0 };
  for (const data of channels)
    for (let i = 0; i < data.length; i++) {
      if (i > buffer.sampleRate * 2) break;
      loudest.sum += data[i]! ** 2;
      loudest.count++;
    }
  const level = loudness / Math.sqrt(loudest.sum / loudest.count || 1);
  const fade = buffer.sampleRate * 0.5;
  for (const data of channels)
    for (let i = 0; i < data.length; i++)
      data[i]! *= level * Math.min(1, (data.length - i) / fade);
  return buffer;
}

// Takes up to a second, so make it before it's needed. A new one every time
export async function makeCheer(sampleRate: number) {
  const ctx = new OfflineAudioContext(2, sampleRate * length, sampleRate);
  const crowd = ctx.createGain();
  const dry = ctx.createGain();
  const stadium = ctx.createConvolver();
  const wet = ctx.createGain();
  stadium.buffer = noise(ctx, 1.4, 3);
  dry.gain.value = 0.65;
  wet.gain.value = 0.7;
  crowd.connect(dry).connect(ctx.destination);
  crowd.connect(stadium).connect(wet).connect(ctx.destination);

  const mouths = mouth.map(({ from, to, q, volume }) => {
    const shape = ctx.createBiquadFilter();
    const level = ctx.createGain();
    shape.type = "bandpass";
    shape.Q.value = q;
    shape.frequency.setValueAtTime(from, 0);
    shape.frequency.linearRampToValueAtTime(to, 0.4);
    // Closes again for the L at the end
    shape.frequency.setValueAtTime(to, 1.7);
    shape.frequency.linearRampToValueAtTime(from, 2.5);
    level.gain.value = (volume * 1.6) / Math.sqrt(voices);
    shape.connect(level).connect(crowd);
    return shape;
  });
  for (let i = 0; i < voices; i++) addVoice(ctx, mouths);

  const behind = ctx.createGain();
  behind.gain.value = 0.3;
  behind.connect(crowd);
  addRoar(ctx, behind);
  addClaps(ctx, behind);
  return finish(await ctx.startRendering());
}
