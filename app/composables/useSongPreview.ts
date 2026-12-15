import type { SongId } from "#shared/data/songs";

// One 30s song preview at a time, for the hero vinyl and the footer

const volume = 0.6;
const fadeInMs = 400;
const pauseFadeMs = 300;
const endFadeSeconds = 1.5;

let audio: HTMLAudioElement | undefined;
let fadeFrame = 0;
// False from the pause click on, even during the fade-out
let wantsToPlay = false;
let fadingOutEnd = false;

// Ramps the volume each frame
function fadeTo(
  el: HTMLAudioElement,
  to: number,
  ms: number,
  done?: () => void,
) {
  cancelAnimationFrame(fadeFrame);
  const from = el.volume;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    el.volume = from + (to - from) * t;
    if (t < 1) fadeFrame = requestAnimationFrame(step);
    else done?.();
  };
  fadeFrame = requestAnimationFrame(step);
}

export function useSongPreview() {
  const current = useState<SongId | null>("preview-song", () => null);
  const playing = useState("preview-playing", () => false);

  function getAudio() {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = "none";
    audio.addEventListener("playing", () => {
      playing.value = true;
      fadingOutEnd = false;
    });
    audio.addEventListener("timeupdate", () => {
      const el = audio!;
      const left = el.duration - el.currentTime;
      if (
        fadingOutEnd ||
        !wantsToPlay ||
        !Number.isFinite(left) ||
        left > endFadeSeconds
      )
        return;
      fadingOutEnd = true;
      fadeTo(el, 0, left * 1000);
    });
    audio.addEventListener("pause", () => (playing.value = false));
    // Next play starts from the beginning
    audio.addEventListener("ended", () => {
      wantsToPlay = false;
      playing.value = false;
      audio!.currentTime = 0;
    });
    // Link expired during a long pause: get a fresh one once
    let retried = false;
    audio.addEventListener("playing", () => (retried = false));
    audio.addEventListener("error", () => {
      const el = audio!;
      if (retried || !current.value) return (playing.value = false);
      retried = true;
      const at = el.currentTime;
      el.src = `/api/preview/${current.value}?retry=${Date.now()}`;
      el.addEventListener("loadedmetadata", () => (el.currentTime = at), {
        once: true,
      });
      el.play().catch(() => {});
    });
    return audio;
  }

  // Fades out, then pauses; the next play resumes from here
  function pause() {
    if (!audio || !wantsToPlay) return;
    const el = audio;
    wantsToPlay = false;
    playing.value = false;
    fadeTo(el, 0, pauseFadeMs, () => {
      if (!wantsToPlay) el.pause();
    });
  }

  // Click to play, again to pause; another song replaces this one
  function toggle(id: SongId) {
    const el = getAudio();
    if (current.value === id && wantsToPlay) return pause();
    wantsToPlay = true;
    fadingOutEnd = false;
    if (current.value !== id) {
      el.pause();
      el.src = `/api/preview/${id}`;
      current.value = id;
    }
    // Fade in, unless clicked again mid fade-out
    if (el.paused) el.volume = 0;
    // Called inside the click so phones allow the audio
    el.play().then(
      () => {
        // Skip if paused again before the audio started
        if (!wantsToPlay) return;
        playing.value = true;
        fadeTo(el, volume, fadeInMs);
      },
      () => {
        wantsToPlay = false;
        playing.value = false;
      },
    );
  }

  const isPlaying = (id: SongId) => playing.value && current.value === id;

  return {
    current: readonly(current),
    playing: readonly(playing),
    toggle,
    pause,
    isPlaying,
  };
}
