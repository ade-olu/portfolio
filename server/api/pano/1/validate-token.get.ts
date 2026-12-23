// Pano asks this once, when the account is added
export default definePanoHandler((event) => {
  const { listenbrainzUser } = useRuntimeConfig(event);
  return { valid: true, user_name: listenbrainzUser || "portfolio" };
});
