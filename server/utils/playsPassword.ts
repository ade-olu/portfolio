import type { H3Event } from "h3";

// The browser asks for a name and password; only the password is checked
function sentPassword(event: H3Event) {
  const [scheme, encoded] =
    getRequestHeader(event, "authorization")?.split(" ") ?? [];
  if (scheme?.toLowerCase() !== "basic" || !encoded) return;
  try {
    const login = atob(encoded);
    return login.slice(login.indexOf(":") + 1);
  } catch {
    return;
  }
}

// Only I can open the play log; without a password set, nobody gets in
export async function requirePlaysPassword(event: H3Event) {
  const { playsPassword } = useRuntimeConfig(event);
  if (!playsPassword) throw createError({ statusCode: 404 });

  setResponseHeader(event, "Cache-Control", "no-store");
  const sent = sentPassword(event);
  // Compared as hashes, so response times give nothing away
  if (!sent || (await sha256(sent)) !== (await sha256(playsPassword))) {
    setResponseHeader(event, "WWW-Authenticate", 'Basic realm="Play log"');
    throw createError({ statusCode: 401, message: "Wrong password" });
  }
}
