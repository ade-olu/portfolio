// Whether a media query matches, kept up to date; false on the server
export function useMediaQuery(query: string) {
  const matches = ref(false);
  let list: MediaQueryList | undefined;
  const update = () => (matches.value = !!list?.matches);

  onMounted(() => {
    list = matchMedia(query);
    update();
    list.addEventListener("change", update);
  });
  onBeforeUnmount(() => list?.removeEventListener("change", update));

  return matches;
}
