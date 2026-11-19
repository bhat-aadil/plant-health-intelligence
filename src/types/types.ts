// The unified, comprehensive structural object schema
export interface ComprehensiveReport {
  isValidPlant: boolean;
  unclearOrInsufficient: boolean;
  rejectionReason?: string;
  
  // Identification & Taxonomy
  identification: {
    scientificName: string;
    commonNames: string[];
    family: string;
    genus: string;
    confidenceScore: number;
    varietyCultivar?: string;
    nativeRange?: string;
    idealGrowingConditions?: string;
  };
  
  // Comprehensive Condition Analysis
  analysis: {
    overallVigorScore: number; // Scale 1 - 100
    foliageCondition: string;
    stemOrFruitCondition: string;
    environmentalStressors: string[];
  };
  
  // Disease Diagnostics
  diagnosis: {
    hasDiseaseOrPest: boolean;
    primaryConditionName: string; // "Healthy" or Specific Disease Name 
    pathogenType?: 'Fungal' | 'Bacterial' | 'Viral' | 'Pest Infestation' | 'Nutritional' | 'None';
    severityLevel?: 'None' | 'Mild' | 'Moderate' | 'Severe';
    observedSymptomsText: string[];
    transmissionRisk?: string; 
  };
  
  // Actionable Treatment Plan
  remediation: {
    immediateActions: string[]; 
    longTermCareAdjustments: string[]; 
    organicTreatmentOptions: string[]; 
    chemicalTreatmentOptions: string[]; // "N/A if healthy or organic preferred"
  };
}