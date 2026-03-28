// packages/shared/types/venture-types.ts
export interface Venture {
  id: string;
  name: string;
  description: string;
  category: string;
  logo: string;
  status: 'planning' | 'active' | 'paused' | 'completed';
  foundedYear: number;
  teamSize?: number;
  
  // Spiritual Metrics
  spiritualMetrics?: {
    alignmentScore: number;
    ethicalCompliance: number;
    culturalImpact: number;
    communityEngagement: number;
  };
  
  // Performance Metrics
  performanceMetrics?: {
    revenueGrowth: number;
    userEngagement: number;
    growthScore: number;
    sustainabilityIndex: number;
  };
  
  // Legacy Impact
  legacyImpact?: {
    generationalValue: number;
    culturalImpact: number;
    spiritualContribution: number;
    sustainabilityScore: number;
  };
  
  // Dimensional Properties
  dimensionalProperties?: {
    scrollDepth: number;
    parallaxIntensity: number;
    spiritualVibration: number;
  };
}