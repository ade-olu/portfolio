// Pano Scrobbler sends songs here, in the same shape as to ListenBrainz
export default defineEventHandler(async (event) => {
  await requirePanoToken(event);

  const song = newestSentSong(await readBody(event).catch(() => null));
  if (!song) throw createError({ statusCode: 400 });

  const { startedAt, endsAt } = song;
  // A 503 makes Pano try again later
  await saveSentSong(await withCover(song), startedAt, endsAt).catch(() => {
    throw createError({ statusCode: 503 });
  });
  // Pano expects all four fields
  return { code: 200, status: "ok", error: null, recording_msid: null };
});
