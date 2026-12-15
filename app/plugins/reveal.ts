import type { Directive } from "vue";

// v-reveal: fades in and rises 24px the first time about 15% of it is in view.
// The value staggers items that come into view together, in ms (v-reveal="80").
const shownClass = "is-revealed";
let observer: IntersectionObserver | undefined;

function inDocumentOrder(a: Element, b: Element) {
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
    ? -1
    : 1;
}

// Back to a plain element, so the delay doesn't hold back later transitions
function finish(el: HTMLElement) {
  el.classList.remove("reveal", shownClass);
  el.style.removeProperty("transition-delay");
}

function revealInView(entries: IntersectionObserverEntry[]) {
  const countByStagger = new Map<number, number>();
  entries
    .filter((entry) => entry.isIntersecting)
    .filter((entry) => {
      // Jumped past it (Contact link, anchors): show it as is, no rise
      if (entry.boundingClientRect.bottom > 0) return true;
      finish(entry.target as HTMLElement);
      observer?.unobserve(entry.target);
      return false;
    })
    .map((entry) => entry.target as HTMLElement)
    .sort(inDocumentOrder)
    .forEach((el) => {
      const stagger = Number(el.dataset.revealStagger ?? 0);
      const place = countByStagger.get(stagger) ?? 0;
      countByStagger.set(stagger, place + 1);
      el.style.transitionDelay = `${place * stagger}ms`;
      el.classList.add(shownClass);
      el.addEventListener("transitionend", () => finish(el), { once: true });
      observer?.unobserve(el);
    });
}

const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value }) {
    if (prefersReducedMotion()) return;
    // Already on screen when the page loads: leave it as it is
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal");
    if (value) el.dataset.revealStagger = String(value);
    // Reaches far above the screen, so content you jump past counts too
    observer ??= new IntersectionObserver(revealInView, {
      rootMargin: "100000px 0px 0px 0px",
      threshold: 0.15,
    });
    observer.observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
  // Server render: nothing to add, content stays visible without JS
  getSSRProps: () => ({}),
};

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", reveal);
});
