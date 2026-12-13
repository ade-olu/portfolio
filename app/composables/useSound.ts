const storageKey = "sound";

// Sound on/off for the hero sticker sounds, starts on and is remembered
export function useSound() {
  const enabled = useState("sound-enabled", () => true);

  onMounted(() => {
    enabled.value = localStorage.getItem(storageKey) !== "off";
  });

  function toggle() {
    enabled.value = !enabled.value;
    localStorage.setItem(storageKey, enabled.value ? "on" : "off");
  }

  return { enabled: readonly(enabled), toggle };
}
