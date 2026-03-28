// packages/mobile/src/app/components/core/hooks/types/spiritual-vibration-types.ts

export type SpiritualVibrationPattern = 
  | 'calm' 
  | 'awakening' 
  | 'revelation' 
  | 'transformation'
  | 'alignment'
  | 'harmony'
  | 'enlightenment'
  | 'legacy';

export type VibrationIntensity = 
  | 'subtle' 
  | 'gentle' 
  | 'moderate' 
  | 'strong' 
  | 'powerful';

export type VibrationContext =
  | 'meditation'
  | 'navigation'
  | 'celebration'
  | 'revelation'
  | 'transformation'
  | 'legacy';

export type SacredRhythm =
  | 'meditative'
  | 'ceremonial'
  | 'celebratory'
  | 'transformative'
  | 'ancestral';

export interface SpiritualEvent {
  type: string;
  significance: number; // 0-1 scale
  emotionalWeight: number; // 0-1 scale
  timestamp: number;
  metadata?: Record<string, any>;
}

export interface VibrationMetrics {
  totalCycles: number;
  currentPattern: SpiritualVibrationPattern;
  currentIntensity: VibrationIntensity;
  spiritualEngagement: number;
}

export interface EthicalValidationResult {
  isValid: boolean;
  rejectionReasons?: string[];
  suggestedAlternatives?: SpiritualVibrationPattern[];
}