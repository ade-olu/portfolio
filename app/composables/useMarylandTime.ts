// Local time in Maryland, like "10:24 AM EST", ticking every minute
export function useMarylandTime() {
  const time = ref("");
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
  let timer: ReturnType<typeof setTimeout> | undefined;

  function tick() {
    const now = new Date();
    time.value = format.format(now);
    timer = setTimeout(tick, 60_000 - (now.getTime() % 60_000));
  }

  // Client only, so the server render never disagrees with the visitor's clock
  onMounted(tick);
  onBeforeUnmount(() => clearTimeout(timer));

  return { time };
}
