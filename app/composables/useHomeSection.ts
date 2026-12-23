import type { NavLinkId } from "~/data/links";

// The Home section the navbar highlights, none on the hero
export const useHomeSection = () =>
  useState<NavLinkId | undefined>("home-section");
