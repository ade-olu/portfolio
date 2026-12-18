// Redirects to a fresh preview each time, Deezer links expire after 15 minutes
export default defineEventHandler(async (event) => {
  const song = previewSong(getRouterParam(event, "song") ?? "");
  if (!song) throw createError({ statusCode: 404 });

  const url = await songPreviewUrl(song);
  if (!url) throw createError({ statusCode: 404 });

  setResponseHeader(event, "Cache-Control", "no-store");
  return sendRedirect(event, url, 302);
});
