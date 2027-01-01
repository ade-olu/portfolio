const storageKey = "sound";
const unlockEvents = ["pointerdown", "click", "keydown"] as const;
let ctx: AudioContext | undefined;
let stopCheer: (() => void) | undefined;
// True once the browser lets audio play
const started = ref(false);

function onStateChange() {
  if (ctx?.state !== "running") return;
  started.value = true;
  for (const name of unlockEvents) document.removeEventListener(name, unlock);
}

// Starts right away where the browser allows it, else waits for unlock
function createContext() {
  if (ctx) return;
  try {
    ctx = new AudioContext();
    ctx.addEventListener("statechange", onStateChange);
  } catch {
    // No Web Audio, so no sounds
  }
}

function start() {
  createContext();
  ctx?.resume().then(onStateChange, () => {});
}

// Most browsers block audio until a click, tap or key; a hover doesn't count
function unlock(e: Event) {
  // The Sound toggle starts it itself, or its first click would turn sounds off
  if (e.target instanceof Element && e.target.closest("[data-sound-toggle]"))
    return;
  start();
}

// Navbar Sound toggle + every short sound; off pauses a song too
export function useSound() {
  const enabled = useState("sound-enabled", () => true);
  const preview = useSongPreview();
  // Shows as off until the browser lets sounds play
  const isOn = computed(() => enabled.value && started.value);

  onMounted(() => {
    enabled.value = localStorage.getItem(storageKey) !== "off";
    if (started.value) return;
    for (const name of unlockEvents)
      document.addEventListener(name, unlock, { passive: true });
    createContext();
  });

  function toggle() {
    enabled.value = !isOn.value;
    if (enabled.value) {
      start();
      play("toggle");
    } else {
      preview.pause();
      stopCheer?.();
    }
    localStorage.setItem(storageKey, enabled.value ? "on" : "off");
  }

  // Silent when off, before the first click, in a hidden tab or during a song
  function play(name: SoundName, strength = 1) {
    if (!enabled.value || !ctx) return;
    if (document.hidden || preview.playing.value) return;
    const audio = ctx;
    if (audio.state === "running") return synth(audio, name, strength);
    // A phone's first tap only allows audio once the finger lifts
    if (!navigator.userActivation?.isActive) return;
    audio.resume().then(
      () => synth(audio, name, strength),
      () => {},
    );
  }

  // Gets a crowd cheer ready; the function it returns plays it, under the same rules as play
  function prepareCheer(
    load: (audio: AudioContext) => Promise<AudioBuffer>,
    level = 1,
  ) {
    const audio = ctx;
    if (!audio) return;
    const ready = load(audio).catch(() => undefined);
    return async () => {
      const asked = performance.now();
      const buffer = await ready;
      // Not ready in time: no cheer is better than a late one
      if (performance.now() - asked > 300) return;
      if (!buffer || !enabled.value || audio.state !== "running") return;
      if (document.hidden || preview.playing.value) return;
      stopCheer?.();
      const cheer = audio.createBufferSource();
      const volume = audio.createGain();
      cheer.buffer = buffer;
      volume.gain.value = level;
      cheer.connect(volume).connect(audio.destination);
      cheer.start();
      const stop = () => {
        volume.gain.setTargetAtTime(0, audio.currentTime, 0.04);
        cheer.stop(audio.currentTime + 0.3);
      };
      stopCheer = stop;
      // A newer cheer may have taken over
      cheer.onended = () => {
        if (stopCheer === stop) stopCheer = undefined;
      };
    };
  }

  // Music starting on the next page cuts the cheer short
  watch(preview.playing, (isPlaying) => isPlaying && stopCheer?.());

  return { isOn, toggle, play, prepareCheer };
}
