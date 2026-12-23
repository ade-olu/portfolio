// Tracks the first section inside a band of the screen, set with an IntersectionObserver margin
export function useActiveSection<Id extends string>(
  ids: readonly Id[],
  active: Ref<Id | undefined>,
  rootMargin: string,
  // Active while the page is above every section
  aboveAll?: Id,
) {
  const visible = new Set<string>();
  // A jump scrolls past other sections; don't let them steal the highlight
  let jumping = false;
  let observer: IntersectionObserver | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function endJump() {
    jumping = false;
    clearTimeout(timer);
    window.removeEventListener("scrollend", endJump);
  }

  function jumpTo(id: Id) {
    endJump();
    active.value = id;
    jumping = true;
    window.addEventListener("scrollend", endJump);
    timer = setTimeout(endJump, 1000);
  }

  onMounted(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        if (jumping) return;
        const first = ids.find((id) => visible.has(id));
        if (first) active.value = first;
        else if ((sections[0]?.getBoundingClientRect().top ?? 0) > 0)
          active.value = aboveAll;
      },
      { rootMargin },
    );
    for (const section of sections) observer.observe(section);
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    endJump();
  });

  return { jumpTo };
}
