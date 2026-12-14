export function prefersReducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Smooth unless the visitor asked for less motion
export function scrollMotion(): ScrollBehavior {
  return prefersReducedMotion() ? "instant" : "smooth";
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollMotion() });
}
