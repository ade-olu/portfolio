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

// A screenshot on a case study page
export interface CaseStudyScreen {
  src: string;
  alt: string;
  // Lightbox caption; falls back to the alt text
  name?: string;
  // A bigger or uncropped version for the lightbox
  full?: string;
}

// A captioned screen in a features section
export interface CaseStudyFeature extends CaseStudyPoint {
  screen: CaseStudyScreen;
}

// One box in a pipeline diagram: a name and a short caps note
export interface PipelineStep {
  name: string;
  note: string;
}

// A big number with a caps label under it
export interface CaseStudyStat {
  value: string;
  label: string;
}

// A link button at the end of a case study
export interface CaseStudyLink {
  label: string;
  href: string;
}
