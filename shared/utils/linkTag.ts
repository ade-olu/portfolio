// The name in ?from=linkedin, or nothing when it isn't a short plain word
export function linkTag(value: unknown) {
  if (typeof value !== "string") return;
  const tag = value.toLowerCase();
  return /^[a-z0-9-]{1,32}$/.test(tag) ? tag : undefined;
}
