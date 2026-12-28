export type ProjectScreen =
  // Thin edge so a dark screen doesn't melt into a dark cover
  // appScreen: a 16:10 app screen with no page below; phones show its whole width
  | { kind: "site"; src: string; edge?: boolean; appScreen?: boolean }
  | { kind: "phones"; screens: [left: string, center: string, right: string] }
  // A document page, centered and cut off by the bottom like a site
  | { kind: "document"; src: string };

// Also the page's address (/works/…) and its share image
export type ProjectSlug =
  | "footyseasons"
  | "workdesign"
  | "talkease"
  | "vect"
  | "travu"
  | "liveperson-risk-assessment";

export interface Project {
  slug: ProjectSlug;
  title: string;
  year: string;
  description: string;
  role: string;
  to: string;
  label: "View case study" | "View project";
  // Small logo in the cursor label
  logo?: string;
  // Full class names so Tailwind picks them up
  cover: string;
  screen: ProjectScreen;
}

export type RowThumb =
  | { kind: "image"; desktop: string; mobile: string }
  | { kind: "stack"; images: [front: string, middle: string, back: string] };

export type RowFilter = "design" | "development" | "research" | "galleries";

export interface ProjectRowItem {
  title: string;
  category: string;
  year: string;
  // Which More projects chips show this row (All shows every row)
  filters: RowFilter[];
  thumb: RowThumb;
  to?: string;
  external?: boolean;
  label: string;
  // Still being redone: not a link, lock on the thumbnail
  locked?: boolean;
}
