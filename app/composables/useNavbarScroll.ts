// Tracks when the page is scrolled past the top so the navbar can switch to its blurred bar
export function useNavbarScroll(threshold = 80) {
  const scrolled = ref(false);
  let ticking = false;

  function update() {
    ticking = false;
    scrolled.value = window.scrollY > threshold;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  onMounted(() => {
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
  });
  onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

  return { scrolled };
}
