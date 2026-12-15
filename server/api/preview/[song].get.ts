import { isSongId, songs } from "#shared/data/songs";

// Redirects to a fresh preview each time, Deezer links expire after 15 minutes
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "song") ?? "";
  if (!isSongId(id)) throw createError({ statusCode: 404 });

  const url = await songPreviewUrl(songs[id]);
  if (!url) throw createError({ statusCode: 404 });

  setResponseHeader(event, "Cache-Control", "no-store");
  return sendRedirect(event, url, 302);
});
