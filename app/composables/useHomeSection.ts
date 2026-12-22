import type { NavLinkId } from "~/data/links";

// The Home section the navbar highlights
export const useHomeSection = () =>
  useState<NavLinkId | undefined>("home-section", () => "work");
