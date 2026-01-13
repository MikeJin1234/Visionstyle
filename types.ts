
export type FaceShape = 
  | 'Round' 
  | 'Oval' 
  | 'Square' 
  | 'Heart' 
  | 'Diamond' 
  | 'Rectangle' 
  | 'Triangle' 
  | 'Pear' 
  | 'Long Oval';

export interface FaceShapeDetails {
  shape: FaceShape;
  traits: string;
  bestStyles: string[];
  whyItWorks: string;
  toAvoid: string[];
}

export interface AnalysisResult {
  detectedShape: FaceShape;
  confidence: number;
  reasoning: string;
  personaAnalysis: string;
  suggestedSpecificFrame: string;
}

export interface StylePreview {
  imageUrl: string;
}
