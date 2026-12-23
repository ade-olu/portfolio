// Pano Scrobbler sends songs here, in the same shape as to ListenBrainz
export default definePanoHandler(async (event) => {
  const song = newestSentSong(await readBody(event).catch(() => null));
  if (!song) throw createError({ statusCode: 400, message: "No song found" });

  const { startedAt, endsAt } = song;
  // A 503 makes Pano try again later
  await saveSentSong(await withCover(song), startedAt, endsAt).catch(() => {
    throw createError({ statusCode: 503, message: "Couldn't save the song" });
  });
  // Pano expects all four fields
  return { code: 200, status: "ok", error: null, recording_msid: null };
});
