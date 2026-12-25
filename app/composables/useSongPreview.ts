// One 30s preview at a time for the hero vinyl and footer, by /api/preview/<id>

const volume = 0.6;
const fadeInMs = 400;
const pauseFadeMs = 300;
const endFadeSeconds = 4;

let audio: HTMLAudioElement | undefined;
// Web Audio gain, so fades also work on iPhones (audio.volume is fixed there)
let context: AudioContext | undefined;
let gain: GainNode | undefined;
let fadeFrame = 0;
let fadeTimer: ReturnType<typeof setTimeout> | undefined;
// False from the pause click on, even during the fade-out
let wantsToPlay = false;
// Where a clip picks up after loading again
let resumeAt = 0;
let fadingOutEnd = false;
let progressFrame = 0;

// Routes the audio through a gain node; runs inside a click so phones allow it
function connectGain(el: HTMLAudioElement) {
  if (gain || !window.AudioContext) return;
  try {
    // Keeps playing with the silent switch on, like plain audio
    const session = (navigator as { audioSession?: { type: string } })
      .audioSession;
    if (session) session.type = "playback";
    context = new AudioContext();
    gain = context.createGain();
    context
      .createMediaElementSource(el)
      .connect(gain)
      .connect(context.destination);
    el.volume = 1;
  } catch {
    context = undefined;
    gain = undefined;
  }
}

// Ramps the gain (or the volume without Web Audio) to `to`
function fadeTo(
  el: HTMLAudioElement,
  to: number,
  ms: number,
  done?: () => void,
) {
  cancelAnimationFrame(fadeFrame);
  clearTimeout(fadeTimer);
  if (context && gain) {
    const level = gain.gain;
    const now = context.currentTime;
    level.cancelScheduledValues(now);
    level.setValueAtTime(ms > 0 ? level.value : to, now);
    if (ms > 0) level.linearRampToValueAtTime(to, now + ms / 1000);
    if (done) fadeTimer = setTimeout(done, ms);
    return;
  }
  if (ms <= 0) {
    el.volume = to;
    return done?.();
  }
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
  const current = useState<string | null>("preview-song", () => null);
  const playing = useState("preview-playing", () => false);
  // 0 to 1 through the clip, for the footer's progress ring
  const progress = useState("preview-progress", () => 0);

  function trackProgress() {
    cancelAnimationFrame(progressFrame);
    const step = () => {
      const el = audio!;
      if (el.duration > 0) progress.value = el.currentTime / el.duration;
      if (!el.paused) progressFrame = requestAnimationFrame(step);
    };
    step();
  }

  function markStopped() {
    wantsToPlay = false;
    playing.value = false;
  }

  function getAudio() {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = "none";
    // Web Audio needs it; both preview hosts allow any origin
    audio.crossOrigin = "anonymous";
    audio.addEventListener("playing", () => {
      playing.value = true;
      fadingOutEnd = false;
      trackProgress();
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
      // Silent a moment before the last frame, so the cut can't be heard
      fadeTo(el, 0, Math.max(0, left - 0.2) * 1000);
    });
    audio.addEventListener("pause", () => (playing.value = false));
    // Next play starts from the beginning
    audio.addEventListener("ended", () => {
      markStopped();
      audio!.currentTime = 0;
    });
    audio.addEventListener("loadedmetadata", () => {
      if (resumeAt) audio!.currentTime = resumeAt;
    });
    // The request failed, or the link expired during a long pause:
    // get a fresh one once, then leave it to the next click
    let retried = false;
    audio.addEventListener("playing", () => (retried = false));
    audio.addEventListener("error", () => {
      const el = audio!;
      if (retried || !wantsToPlay) {
        retried = false;
        return markStopped();
      }
      retried = true;
      load(el, current.value!, el.currentTime);
      play(el);
    });
    return audio;
  }

  // A new address each time, so a failed one isn't reused
  function load(el: HTMLAudioElement, id: string, from = 0) {
    resumeAt = from;
    el.src = `/api/preview/${id}?v=${Date.now()}`;
  }

  // Called inside the click so phones allow the audio
  function play(el: HTMLAudioElement) {
    // Fade in, unless clicked again mid fade-out
    if (el.paused) fadeTo(el, 0, 0);
    el.play().then(
      () => {
        // Skip if paused again before the audio started
        if (!wantsToPlay) return;
        playing.value = true;
        fadeTo(el, volume, fadeInMs);
      },
      (error: DOMException) => {
        // Failed loads are handled above; this is the browser blocking the sound
        if (error.name === "NotAllowedError") markStopped();
      },
    );
  }

  // Fades out, then pauses; the next play resumes from here
  function pause() {
    if (!audio || !wantsToPlay) return;
    const el = audio;
    markStopped();
    fadeTo(el, 0, pauseFadeMs, () => {
      if (!wantsToPlay) el.pause();
    });
  }

  const isPlaying = (id: string) => playing.value && current.value === id;

  // Click to play, again to pause; another song replaces this one
  function toggle(id: string) {
    const el = getAudio();
    if (isPlaying(id)) return pause();
    wantsToPlay = true;
    fadingOutEnd = false;
    if (current.value !== id) {
      el.pause();
      load(el, id);
      current.value = id;
      progress.value = 0;
    } else if (el.error) load(el, id, el.currentTime);
    connectGain(el);
    void context?.resume();
    play(el);
  }

  return {
    current: readonly(current),
    playing: readonly(playing),
    progress: readonly(progress),
    toggle,
    pause,
    isPlaying,
  };
}
