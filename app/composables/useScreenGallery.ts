import type { InjectionKey, Ref } from "vue";

interface Entry {
  item: () => LightboxItem;
  element: () => HTMLElement | null;
}

interface ScreenGallery {
  add: (entry: Entry) => void;
  remove: (entry: Entry) => void;
  open: (entry: Entry, origin: HTMLElement | null) => void;
}

const galleryKey = Symbol("screen-gallery") as InjectionKey<ScreenGallery>;

type LightboxInstance = {
  open: (index: number, origin?: EventTarget | null) => void;
};

// One lightbox for every screen on a page, in page order
export function provideScreenGallery(
  lightbox: Readonly<Ref<LightboxInstance | null>>,
) {
  const entries = shallowRef<Entry[]>([]);

  // Sorted by where each screen sits on the page, not the order they mounted
  const sorted = computed(() =>
    [...entries.value].sort((a, b) => {
      const first = a.element();
      const second = b.element();
      if (!first || !second) return 0;
      return first.compareDocumentPosition(second) &
        Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1;
    }),
  );
  const items = computed(() => sorted.value.map((entry) => entry.item()));

  provide(galleryKey, {
    add: (entry) => (entries.value = [...entries.value, entry]),
    remove: (entry) =>
      (entries.value = entries.value.filter((other) => other !== entry)),
    open: (entry, origin) =>
      lightbox.value?.open(sorted.value.indexOf(entry), origin),
  });

  return { items };
}

// A screen that opens in the page's gallery; does nothing on pages without one
export function useScreenGalleryItem(
  item: () => LightboxItem,
  element: Readonly<Ref<HTMLElement | null>>,
) {
  const gallery = inject(galleryKey, null);
  const entry: Entry = { item, element: () => element.value };

  onMounted(() => gallery?.add(entry));
  onBeforeUnmount(() => gallery?.remove(entry));

  return {
    enabled: !!gallery,
    open: (origin: HTMLElement | null) => gallery?.open(entry, origin),
  };
}
