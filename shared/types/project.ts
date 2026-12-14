export type ProjectScreen =
  // Thin edge so a dark screen doesn't melt into a dark cover
  | { kind: "site"; src: string; edge?: boolean }
  | { kind: "phones"; screens: [left: string, center: string, right: string] };

export interface Project {
  slug: string;
  title: string;
  year: string;
  description: string;
  role: string;
  to: string;
  label: "View case study" | "View project";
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
  // Phones show one part of the category: the first, or this one when its chip is picked
  chipCategory?: Partial<Record<RowFilter, string>>;
  thumb: RowThumb;
  to?: string;
  external?: boolean;
  label: string;
  // Still being redone: not a link, lock on the thumbnail
  locked?: boolean;
}
