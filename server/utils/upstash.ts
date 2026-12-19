// Runs one Redis command on the site's Upstash database
export async function runCommand<T>(command: (string | number)[]) {
  const { upstashUrl, upstashToken } = useRuntimeConfig();
  // Still the placeholder when Upstash isn't connected
  if (!upstashUrl.startsWith("http")) throw new Error("Upstash isn't set up");

  const { result } = await $fetch<{ result: T }>(upstashUrl, {
    method: "POST",
    headers: { Authorization: `Bearer ${upstashToken}` },
    body: command,
    timeout: 4000,
    retry: 0,
  });
  return result;
}
