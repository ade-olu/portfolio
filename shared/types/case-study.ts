// A section the sticky contents can jump to
export interface ContentsSection {
  id: string;
  label: string;
}

// Title + short text, used by case study cards and list items
export interface CaseStudyPoint {
  title: string;
  description: string;
}
