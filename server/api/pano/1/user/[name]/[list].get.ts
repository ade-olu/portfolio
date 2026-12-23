const lists = ["listens", "playing-now", "listen-count"];

// Pano opens the account's history; it's kept on ListenBrainz, so this one is empty
export default definePanoHandler((event) => {
  if (!lists.includes(getRouterParam(event, "list") ?? ""))
    throw createError({ statusCode: 404, message: "Only on ListenBrainz" });
  return {
    payload: {
      count: 0,
      listens: [],
      latest_listen_ts: null,
      oldest_listen_ts: null,
    },
  };
});
