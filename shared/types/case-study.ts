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

// One column in a survey bar chart; highlighted bars are the ones the headline counts
export interface ChartBar {
  label: string;
  count: number;
  highlight?: boolean;
}

// A survey question shown as columns, e.g. a 1 to 5 rating
export interface CaseStudyBarChart {
  title: string;
  value: string;
  axis: string;
  bars: ChartBar[];
}

// A survey question shown as one bar split by answer
export interface CaseStudySplitBar {
  title: string;
  value: string;
  parts: ChartBar[];
}

// An old page next to its redesign
export interface CaseStudyBeforeAfter {
  before: CaseStudyScreen;
  after: CaseStudyScreen;
  caption: string;
}

// Ratings on the risk heat map, lowest first
export type RiskRating = "Very low" | "Low" | "Medium" | "High" | "Extreme";

// A risk from an assessment: where it sits on the heat map and what it costs a year
export interface CaseStudyRisk extends CaseStudyPoint {
  likelihood: RiskRating;
  impact: RiskRating;
  mostSerious?: boolean;
  loss: { today: LossAmount; withFix: LossAmount };
}

// A yearly loss in dollars, with the label as the report rounds it
export interface LossAmount {
  amount: number;
  label: string;
}
