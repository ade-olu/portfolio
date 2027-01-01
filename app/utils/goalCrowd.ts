// In public, or Nuxt would load it for everyone up front
const goalCrowd = "/sounds/goal-crowd.mp3";

// A bit above the kick and the net
export const goalCrowdLevel = 0.5;

// A real crowd as their team scores, cut from freesound.org/s/196461 by paulw2k (CC BY 4.0)
export async function loadGoalCrowd(audio: AudioContext) {
  const file = await $fetch<ArrayBuffer>(goalCrowd, {
    responseType: "arrayBuffer",
  });
  return audio.decodeAudioData(file);
}
