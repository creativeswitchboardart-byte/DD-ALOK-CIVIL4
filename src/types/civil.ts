export type CivilDiscipline =
  | 'RCC & Structural'
  | 'Concrete Technology'
  | 'Geotechnical & Foundation'
  | 'Steel & Bridges'
  | 'Highway & Surveying'
  | 'Hydraulics & Environmental';

export type PhotoPlateId =
  | 'rcc_rebar'
  | 'concrete_slump'
  | 'pile_foundation'
  | 'steel_truss'
  | 'highway_pavement'
  | 'hydraulic_water'
  | 'rcc_slab_mesh'
  | 'brick_masonry'
  | 'concrete_pour'
  | 'retaining_wall'
  | 'soil_lab'
  | 'psc_bridge';

export interface IsCodeCitation {
  code: string;
  title: string;
  clauses: string;
  keyProvision: string;
}

export interface ExplanationStep {
  heading: string;
  detail: string;
  clauseRef: string;
}

export interface EngineeringFormula {
  label: string;
  expression: string;
  variables: string;
  isReference: string;
}

export interface DesignTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface SiteCheckpoint {
  item: string;
  tolerance: string;
  standard: string;
}

export interface DiagramLegendItem {
  symbol: string;
  label: string;
  description: string;
}

export interface EngineeringDiagram {
  title: string;
  scaleNote: string;
  svgMarkup: string;
  legend: DiagramLegendItem[];
}

export interface PhotoCallout {
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
  isClause: string;
}

export interface PhotoPlateSelection {
  plateId: PhotoPlateId;
  relevanceNote: string;
  callouts: PhotoCallout[];
}

export interface EngineeringBrief {
  title: string;
  discipline: CivilDiscipline;
  summary: string;
  isCodes: IsCodeCitation[];
  explanationSteps: ExplanationStep[];
  formulas: EngineeringFormula[];
  designTable: DesignTable;
  siteCheckpoints: SiteCheckpoint[];
  diagram: EngineeringDiagram;
  photoPlates: PhotoPlateSelection[];
  suggestedFollowUps: string[];
}

export interface SavedBriefRecord {
  id: string;
  question: string;
  generatedAt: string;
  attachedImagePreview?: string;
  brief: EngineeringBrief;
}

export interface PhotoPlateAsset {
  id: PhotoPlateId;
  title: string;
  discipline: CivilDiscipline;
  src: string;
  caption: string;
  primaryCodes: string[];
  sampleQuestion: string;
}

export interface IsCodeDirectoryEntry {
  code: string;
  year: string;
  title: string;
  discipline: CivilDiscipline;
  scope: string;
  sampleQuestion: string;
}

export interface InterviewQAItem {
  id: string;
  question: string;
  discipline: CivilDiscipline;
  interviewAnswer: string;
  keyPoints: string[];
  isCodes: string[];
  formula?: string;
  diagramId?: string;
  diagramTitle: string;
  diagramSvg: string;
  photoPlateId: PhotoPlateId;
  photoCaption: string;
  sourceLabel?: string;
}

