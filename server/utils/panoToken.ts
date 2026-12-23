import type { H3Event } from "h3";

// Only my own Pano Scrobbler knows the token; without one set, nobody gets in
export async function requirePanoToken(event: H3Event) {
  const { panoToken } = useRuntimeConfig(event);
  const sent = getRequestHeader(event, "authorization")
    ?.replace(/^token\s+/i, "")
    .trim();
  // Compared as hashes, so response times give nothing away
  if (!panoToken || !sent || (await sha256(sent)) !== (await sha256(panoToken)))
    throw createError({ statusCode: 401, message: "Wrong token" });
}
