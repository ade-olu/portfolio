const storageKey = "sound";
let ctx: AudioContext | undefined;

// Browsers block audio until a click, tap or key, so the first one starts it
function unlock() {
  if (!ctx) {
    try {
      ctx = new AudioContext();
    } catch {
      return;
    }
  }
  ctx.resume().then(
    () => {
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
    },
    () => {},
  );
}

// Navbar Sound toggle + every short sound; off pauses a song too
export function useSound() {
  const enabled = useState("sound-enabled", () => true);
  const preview = useSongPreview();

  onMounted(() => {
    enabled.value = localStorage.getItem(storageKey) !== "off";
    document.addEventListener("pointerdown", unlock, { passive: true });
    document.addEventListener("keydown", unlock);
  });

  function toggle() {
    enabled.value = !enabled.value;
    if (!enabled.value) preview.pause();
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

  return { enabled: readonly(enabled), toggle, play };
}
