import type { H3Event } from "h3";

// Compared as hashes, so response times give nothing away
async function hash(text: string) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return new Uint8Array(bytes).join();
}

// Only my own Pano Scrobbler knows the token; without one set, nobody gets in
export async function requirePanoToken(event: H3Event) {
  const { panoToken } = useRuntimeConfig(event);
  const sent = getRequestHeader(event, "authorization")
    ?.replace(/^token\s+/i, "")
    .trim();
  if (!panoToken || !sent || (await hash(sent)) !== (await hash(panoToken)))
    throw createError({ statusCode: 401, message: "Wrong token" });
}
