/**
 * Chereka Platform - Cultural Context Engine
 * Enterprise-Grade Color Harmony with Spiritual & Cultural Intelligence
 * 
 * @module CulturalContextEngine
 * @version 2.0.0
 * @license Chereka Enterprise
 */

import { 
  CulturalRegion, 
  SpiritualTradition, 
  ColorMeaning,
  CulturalValidationResult,
  ColorHarmonyRecommendation 
} from '../../types/cultural-types';
import { EthicalValidationEngine } from '../ethical-validation/ethical-validator';
import { SpiritualSymbolismEngine } from '../symbolism/sacred-symbolism';

// =============================================================================
// ENTERPRISE CONSTANTS & CONFIGURATION
// =============================================================================

export const CULTURAL_REGIONS: CulturalRegion[] = [
  {
    id: 'east-africa',
    name: 'East African Cultural Context',
    countries: ['ET', 'KE', 'TZ', 'UG', 'RW', 'SS'],
    colorSymbolism: {
      red: { meanings: ['life', 'faith', 'sacrifice', 'passion'], sacred: true },
      green: { meanings: ['land', 'fertility', 'growth', 'islam'], sacred: true },
      yellow: { meanings: ['wealth', 'royalty', 'sun', 'hope'], sacred: true },
      white: { meanings: ['peace', 'purity', 'mourning', 'spirituality'], sacred: true },
      black: { meanings: ['mystery', 'rebirth', 'community', 'unity'], sacred: false },
      blue: { meanings: ['peace', 'water', 'heaven', 'protection'], sacred: true }
    },
    spiritualTraditions: ['christianity-orthodox', 'islam', 'traditional-african', 'judaism'],
    restrictions: ['avoid_red_white_black_combo_funeral', 'green_respect_islamic_context']
  },
  {
    id: 'west-africa',
    name: 'West African Cultural Context',
    countries: ['NG', 'GH', 'CI', 'SN', 'ML'],
    colorSymbolism: {
      red: { meanings: ['blood', 'sacrifice', 'power', 'revolution'], sacred: true },
      gold: { meanings: ['royalty', 'wealth', 'gods', 'success'], sacred: true },
      green: { meanings: ['nature', 'abundance', 'youth', 'fertility'], sacred: true },
      blue: { meanings: ['love', 'peace', 'harmony', 'sky'], sacred: false },
      white: { meanings: ['death', 'ancestors', 'spirits', 'purity'], sacred: true },
      purple: { meanings: ['royalty', 'wealth', 'femininity', 'spirituality'], sacred: true }
    },
    spiritualTraditions: ['christianity', 'islam', 'traditional-african', 'yoruba'],
    restrictions: ['white_for_funerals_only', 'gold_royalty_context_required']
  },
  {
    id: 'middle-east',
    name: 'Middle Eastern Cultural Context',
    countries: ['SA', 'AE', 'QA', 'EG', 'JO', 'IL'],
    colorSymbolism: {
      green: { meanings: ['islam', 'paradise', 'life', 'hope'], sacred: true },
      white: { meanings: ['purity', 'peace', 'mourning', 'pilgrimage'], sacred: true },
      black: { meanings: ['mourning', 'modesty', 'elegance', 'power'], sacred: false },
      gold: { meanings: ['wealth', 'royalty', 'success', 'divinity'], sacred: true },
      blue: { meanings: ['protection', 'spirituality', 'truth', 'heaven'], sacred: true },
      red: { meanings: ['danger', 'love', 'passion', 'warning'], sacred: false }
    },
    spiritualTraditions: ['islam', 'judaism', 'christianity', 'bahai'],
    restrictions: ['green_sacred_islamic_context', 'avoid_green_commercial_misuse']
  },
  {
    id: 'south-asia',
    name: 'South Asian Cultural Context',
    countries: ['IN', 'PK', 'BD', 'LK', 'NP'],
    colorSymbolism: {
      red: { meanings: ['purity', 'sensuality', 'marriage', 'religion'], sacred: true },
      saffron: { meanings: ['sacrifice', 'courage', 'hinduism', 'spirituality'], sacred: true },
      green: { meanings: ['islam', 'nature', 'happiness', 'festivals'], sacred: true },
      blue: { meanings: ['divinity', 'protection', 'masculinity', 'krishna'], sacred: true },
      yellow: { meanings: ['knowledge', 'learning', 'commerce', 'spring'], sacred: true },
      white: { meanings: ['mourning', 'peace', 'purity', 'funerals'], sacred: true }
    },
    spiritualTraditions: ['hinduism', 'islam', 'sikhism', 'buddhism', 'jainism'],
    restrictions: ['saffron_hindu_sacred_context', 'red_marriage_context_respect']
  },
  {
    id: 'global-neutral',
    name: 'Global Neutral Context',
    countries: ['GLOBAL'],
    colorSymbolism: {
      blue: { meanings: ['trust', 'security', 'calm', 'professional'], sacred: false },
      green: { meanings: ['growth', 'environment', 'health', 'wealth'], sacred: false },
      red: { meanings: ['energy', 'passion', 'danger', 'action'], sacred: false },
      yellow: { meanings: ['optimism', 'clarity', 'warmth', 'attention'], sacred: false },
      purple: { meanings: ['creativity', 'luxury', 'wisdom', 'royalty'], sacred: false },
      orange: { meanings: ['fun', 'confidence', 'success', 'vitality'], sacred: false }
    },
    spiritualTraditions: ['secular', 'universal'],
    restrictions: ['no_sacred_color_misuse', 'respect_cultural_appropriation']
  }
];

export const SPIRITUAL_TRADITIONS: SpiritualTradition[] = [
  {
    id: 'christianity-orthodox',
    name: 'Orthodox Christianity',
    colors: {
      sacred: ['gold', 'purple', 'red', 'white', 'blue'],
      liturgical: {
        purple: ['penitence', 'preparation'],
        white: ['purity', 'resurrection'],
        red: ['holy_spirit', 'martyrs'],
        green: ['growth', 'ordinary_time'],
        gold: ['majesty', 'divinity']
      },
      restrictions: ['gold_divine_context', 'purple_penitential_seasons']
    }
  },
  {
    id: 'islam',
    name: 'Islamic Tradition',
    colors: {
      sacred: ['green', 'white', 'black'],
      liturgical: {
        green: ['paradise', 'prophet_descendants'],
        white: ['purity', 'pilgrimage'],
        black: ['kaaba_covering', 'modesty']
      },
      restrictions: ['green_respect_prophetic_lineage', 'avoid_sacred_commercialization']
    }
  },
  {
    id: 'traditional-african',
    name: 'Traditional African Spiritualities',
    colors: {
      sacred: ['red', 'white', 'black', 'yellow'],
      liturgical: {
        red: ['life_force', 'ancestors', 'sacrifice'],
        white: ['ancestors', 'purity', 'spirits'],
        black: ['mystery', 'unity', 'community'],
        yellow: ['royalty', 'sun_god', 'wealth']
      },
      restrictions: ['color_combinations_respect_ancestors', 'contextual_usage_required']
    }
  }
];

// =============================================================================
// ENTERPRISE INTERFACES
// =============================================================================

export interface CulturalContextConfig {
  targetRegions: CulturalRegion[];
  spiritualContexts: SpiritualTradition[];
  industry: string;
  brandValues: string[];
  sensitivityLevel: 'high' | 'medium' | 'low';
}

export interface ColorCulturalAnalysis {
  color: string;
  culturalMeanings: string[];
  sacredStatus: boolean;
  appropriatenessScore: number;
  recommendations: string[];
  warnings: string[];
  regionalVariations: {
    region: string;
    meaning: string;
    appropriateness: 'excellent' | 'good' | 'caution' | 'avoid';
  }[];
}

export interface CulturalPaletteValidation {
  isValid: boolean;
  score: number;
  issues: CulturalValidationIssue[];
  recommendations: string[];
  regionalAnalysis: RegionalAnalysis[];
  spiritualAnalysis: SpiritualAnalysis[];
}

interface CulturalValidationIssue {
  type: 'sacred_misuse' | 'cultural_appropriation' | 'context_mismatch' | 'sensitivity_violation';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  resolution: string;
  affectedColors: string[];
}

interface RegionalAnalysis {
  region: CulturalRegion;
  appropriateness: number;
  specificRecommendations: string[];
  potentialIssues: string[];
}

interface SpiritualAnalysis {
  tradition: SpiritualTradition;
  compatibility: number;
  sacredColorUsage: string[];
  recommendations: string[];
}

// =============================================================================
// ENTERPRISE CULTURAL CONTEXT ENGINE
// =============================================================================

export class CulturalContextEngine {
  private ethicalValidator: EthicalValidationEngine;
  private symbolismEngine: SpiritualSymbolismEngine;
  private config: CulturalContextConfig;

  constructor(config: CulturalContextConfig) {
    this.config = config;
    this.ethicalValidator = new EthicalValidationEngine();
    this.symbolismEngine = new SpiritualSymbolismEngine();
  }

  /**
   * Enterprise-grade cultural analysis for color palettes
   */
  public async analyzeColorPalette(
    colors: string[], 
    context: string
  ): Promise<ColorCulturalAnalysis[]> {
    const analysis: ColorCulturalAnalysis[] = [];

    for (const color of colors) {
      const culturalAnalysis = await this.analyzeSingleColor(color, context);
      analysis.push(culturalAnalysis);
    }

    return analysis;
  }

  /**
   * Deep cultural analysis for individual colors
   */
  private async analyzeSingleColor(
    color: string, 
    context: string
  ): Promise<ColorCulturalAnalysis> {
    const normalizedColor = this.normalizeColor(color);
    const regionalVariations: ColorCulturalAnalysis['regionalVariations'] = [];
    const meanings: string[] = [];
    const warnings: string[] = [];
    let sacredStatus = false;
    let appropriatenessScore = 100;

    // Analyze across all target regions
    for (const region of this.config.targetRegions) {
      const regionalAnalysis = this.analyzeColorInRegion(normalizedColor, region, context);
      regionalVariations.push(regionalAnalysis);

      // Aggregate meanings
      if (region.colorSymbolism[normalizedColor]) {
        meanings.push(...region.colorSymbolism[normalizedColor].meanings);
        if (region.colorSymbolism[normalizedColor].sacred) {
          sacredStatus = true;
        }
      }

      // Calculate appropriateness score
      if (regionalAnalysis.appropriateness === 'avoid') {
        appropriatenessScore -= 30;
        warnings.push(`Avoid ${normalizedColor} in ${region.name}: ${regionalAnalysis.meaning}`);
      } else if (regionalAnalysis.appropriateness === 'caution') {
        appropriatenessScore -= 15;
        warnings.push(`Use ${normalizedColor} with caution in ${region.name}`);
      }
    }

    // Spiritual context analysis
    const spiritualAnalysis = await this.analyzeSpiritualContext(normalizedColor, context);
    if (spiritualAnalysis.sacredConflict) {
      sacredStatus = true;
      appropriatenessScore -= 25;
      warnings.push(`Sacred color conflict: ${spiritualAnalysis.conflictDetails}`);
    }

    // Industry-specific adjustments
    const industryAdjustment = this.applyIndustryContext(normalizedColor, context);
    appropriatenessScore += industryAdjustment.scoreAdjustment;
    if (industryAdjustment.warning) {
      warnings.push(industryAdjustment.warning);
    }

    return {
      color: normalizedColor,
      culturalMeanings: [...new Set(meanings)], // Remove duplicates
      sacredStatus,
      appropriatenessScore: Math.max(0, Math.min(100, appropriatenessScore)),
      recommendations: this.generateColorRecommendations(normalizedColor, sacredStatus, context),
      warnings,
      regionalVariations
    };
  }

  /**
   * Region-specific color analysis
   */
  private analyzeColorInRegion(
    color: string, 
    region: CulturalRegion, 
    context: string
  ): ColorCulturalAnalysis['regionalVariations'][0] {
    const colorData = region.colorSymbolism[color];
    
    if (!colorData) {
      return {
        region: region.name,
        meaning: 'No specific cultural meaning',
        appropriateness: 'good'
      };
    }

    let appropriateness: 'excellent' | 'good' | 'caution' | 'avoid' = 'good';
    let meaning = colorData.meanings[0];

    // Check restrictions
    for (const restriction of region.restrictions) {
      if (this.violatesRestriction(color, restriction, context)) {
        appropriateness = 'avoid';
        meaning += ` (RESTRICTED: ${restriction})`;
        break;
      }
    }

    // Sacred color context check
    if (colorData.sacred && !this.isAppropriateSacredContext(context)) {
      appropriateness = 'caution';
      meaning += ' (Sacred - use with respect)';
    }

    return {
      region: region.name,
      meaning,
      appropriateness
    };
  }

  /**
   * Spiritual tradition analysis
   */
  private async analyzeSpiritualContext(
    color: string, 
    context: string
  ): Promise<{ sacredConflict: boolean; conflictDetails: string }> {
    let sacredConflict = false;
    let conflictDetails = '';

    for (const tradition of this.config.spiritualContexts) {
      if (tradition.colors.sacred.includes(color)) {
        if (!this.isLiturgicallyAppropriate(color, tradition, context)) {
          sacredConflict = true;
          conflictDetails = `Color ${color} is sacred in ${tradition.name} but used in inappropriate context: ${context}`;
          break;
        }
      }
    }

    return { sacredConflict, conflictDetails };
  }

  /**
   * Industry-specific cultural adjustments
   */
  private applyIndustryContext(
    color: string, 
    context: string
  ): { scoreAdjustment: number; warning?: string } {
    const industry = this.config.industry.toLowerCase();
    let adjustment = 0;
    let warning: string | undefined;

    // Healthcare industry specific rules
    if (industry.includes('health') || industry.includes('medical')) {
      if (['red', 'black'].includes(color)) {
        adjustment -= 10;
        warning = `${color} may have negative associations in healthcare contexts`;
      }
      if (['green', 'blue'].includes(color)) {
        adjustment += 5;
      }
    }

    // Financial industry specific rules
    if (industry.includes('finance') || industry.includes('bank')) {
      if (['red', 'orange'].includes(color)) {
        adjustment -= 15;
        warning = `${color} may signal danger or risk in financial contexts`;
      }
      if (['blue', 'green'].includes(color)) {
        adjustment += 10;
      }
    }

    // Religious/spiritual industry rules
    if (industry.includes('religious') || industry.includes('spiritual')) {
      if (this.isSacredColor(color)) {
        adjustment += 20;
      } else {
        adjustment -= 10;
        warning = `Consider using sacred colors for ${industry} context`;
      }
    }

    return { scoreAdjustment: adjustment, warning };
  }

  /**
   * Enterprise-grade palette validation
   */
  public async validateCulturalPalette(
    palette: string[], 
    brandName: string, 
    industry: string
  ): Promise<CulturalPaletteValidation> {
    const issues: CulturalValidationIssue[] = [];
    const recommendations: string[] = [];
    const regionalAnalysis: RegionalAnalysis[] = [];
    const spiritualAnalysis: SpiritualAnalysis[] = [];

    let overallScore = 100;

    // Analyze each color culturally
    for (const color of palette) {
      const colorAnalysis = await this.analyzeSingleColor(color, industry);

      // Check for critical issues
      if (colorAnalysis.appropriatenessScore < 50) {
        issues.push({
          type: 'cultural_appropriation',
          severity: 'critical',
          description: `Color ${color} has significant cultural appropriateness issues`,
          resolution: `Consider replacing ${color} or provide cultural context`,
          affectedColors: [color]
        });
        overallScore -= 20;
      }

      // Sacred color misuse check
      if (colorAnalysis.sacredStatus && !this.isAppropriateSacredContext(industry)) {
        issues.push({
          type: 'sacred_misuse',
          severity: 'high',
          description: `Sacred color ${color} used in commercial context`,
          resolution: 'Provide cultural context or choose alternative color',
          affectedColors: [color]
        });
        overallScore -= 15;
      }
    }

    // Regional compatibility analysis
    for (const region of this.config.targetRegions) {
      const regionalScore = this.calculateRegionalCompatibility(palette, region);
      regionalAnalysis.push({
        region,
        appropriateness: regionalScore,
        specificRecommendations: this.generateRegionalRecommendations(palette, region),
        potentialIssues: this.identifyRegionalIssues(palette, region)
      });
      overallScore = Math.min(overallScore, regionalScore);
    }

    // Spiritual tradition analysis
    for (const tradition of this.config.spiritualContexts) {
      const spiritualCompatibility = this.analyzeSpiritualCompatibility(palette, tradition);
      spiritualAnalysis.push({
        tradition,
        compatibility: spiritualCompatibility,
        sacredColorUsage: this.identifySacredColors(palette, tradition),
        recommendations: this.generateSpiritualRecommendations(palette, tradition)
      });
    }

    // Generate overall recommendations
    if (overallScore < 70) {
      recommendations.push('Consider cultural consultation for this palette');
    }
    if (issues.length > 0) {
      recommendations.push('Address cultural validation issues before deployment');
    }

    return {
      isValid: overallScore >= 60 && issues.filter(i => i.severity === 'critical').length === 0,
      score: overallScore,
      issues,
      recommendations,
      regionalAnalysis,
      spiritualAnalysis
    };
  }

  /**
   * Generate culturally harmonious alternatives
   */
  public async generateCulturallyAppropriateAlternatives(
    problematicColor: string,
    context: string
  ): Promise<{ alternatives: string[]; rationale: string }> {
    const alternatives: string[] = [];
    let rationale = '';

    const analysis = await this.analyzeSingleColor(problematicColor, context);

    // Find colors with similar meanings but better appropriateness
    for (const region of this.config.targetRegions) {
      for (const [color, data] of Object.entries(region.colorSymbolism)) {
        if (color !== problematicColor && 
            this.hasSimilarMeaning(data.meanings, analysis.culturalMeanings) &&
            !analysis.warnings.some(w => w.includes(color))) {
          alternatives.push(color);
        }
      }
    }

    // Remove duplicates and limit results
    const uniqueAlternatives = [...new Set(alternatives)].slice(0, 5);

    if (uniqueAlternatives.length > 0) {
      rationale = `Alternatives to ${problematicColor} with similar cultural meanings but better appropriateness scores`;
    } else {
      rationale = `No direct alternatives found. Consider consulting cultural experts for ${problematicColor} in ${context}`;
    }

    return { alternatives: uniqueAlternatives, rationale };
  }

  // =============================================================================
  // PRIVATE ENTERPRISE METHODS
  // =============================================================================

  private normalizeColor(color: string): string {
    // Convert hex, rgb, etc. to standardized color names
    const colorMap: { [key: string]: string } = {
      '#ff0000': 'red', '#ff0000': 'red', '#008000': 'green', '#0000ff': 'blue',
      '#ffff00': 'yellow', '#ffffff': 'white', '#000000': 'black', '#ffa500': 'orange',
      '#800080': 'purple', '#ffc0cb': 'pink', '#a52a2a': 'brown', '#808080': 'gray',
      '#ffd700': 'gold', '#c0c0c0': 'silver', '#40e0d0': 'turquoise', '#ee82ee': 'violet'
    };

    return colorMap[color.toLowerCase()] || color.toLowerCase();
  }

  private violatesRestriction(color: string, restriction: string, context: string): boolean {
    // Implement restriction checking logic
    const restrictionMap: { [key: string]: boolean } = {
      'avoid_red_white_black_combo_funeral': color === 'red' && context.includes('funeral'),
      'green_respect_islamic_context': color === 'green' && !context.includes('islamic'),
      'white_for_funerals_only': color === 'white' && !context.includes('funeral'),
      'gold_royalty_context_required': color === 'gold' && !context.includes('royalty')
    };

    return restrictionMap[restriction] || false;
  }

  private isAppropriateSacredContext(context: string): boolean {
    const sacredContexts = ['religious', 'spiritual', 'cultural', 'educational', 'ceremonial'];
    return sacredContexts.some(sacred => context.toLowerCase().includes(sacred));
  }

  private isLiturgicallyAppropriate(color: string, tradition: SpiritualTradition, context: string): boolean {
    // Check if color usage aligns with liturgical traditions
    const liturgicalColors = tradition.colors.liturgical[color as keyof typeof tradition.colors.liturgical];
    if (!liturgicalColors) return true;

    return liturgicalColors.some(liturgicalContext => 
      context.toLowerCase().includes(liturgicalContext)
    );
  }

  private isSacredColor(color: string): boolean {
    for (const tradition of this.config.spiritualContexts) {
      if (tradition.colors.sacred.includes(color)) {
        return true;
      }
    }
    return false;
  }

  private calculateRegionalCompatibility(palette: string[], region: CulturalRegion): number {
    let score = 100;
    const colorCount = palette.length;

    for (const color of palette) {
      const colorData = region.colorSymbolism[color];
      if (!colorData) {
        score -= 5; // Unknown color in region
      } else if (colorData.sacred) {
        score -= 10; // Sacred color requires careful use
      }
    }

    return Math.max(0, score);
  }

  private generateRegionalRecommendations(palette: string[], region: CulturalRegion): string[] {
    const recommendations: string[] = [];

    for (const color of palette) {
      const colorData = region.colorSymbolism[color];
      if (colorData?.sacred) {
        recommendations.push(`Use ${color} respectfully in ${region.name} - it has sacred significance`);
      }
    }

    return recommendations;
  }

  private identifyRegionalIssues(palette: string[], region: CulturalRegion): string[] {
    const issues: string[] = [];

    for (const restriction of region.restrictions) {
      for (const color of palette) {
        if (this.violatesRestriction(color, restriction, 'general')) {
          issues.push(`${color} violates ${restriction} in ${region.name}`);
        }
      }
    }

    return issues;
  }

  private analyzeSpiritualCompatibility(palette: string[], tradition: SpiritualTradition): number {
    let score = 100;
    let sacredColorsUsed = 0;

    for (const color of palette) {
      if (tradition.colors.sacred.includes(color)) {
        sacredColorsUsed++;
      }
    }

    // Penalize excessive use of sacred colors without context
    if (sacredColorsUsed > 2) {
      score -= (sacredColorsUsed - 2) * 15;
    }

    return Math.max(0, score);
  }

  private identifySacredColors(palette: string[], tradition: SpiritualTradition): string[] {
    return palette.filter(color => tradition.colors.sacred.includes(color));
  }

  private generateSpiritualRecommendations(palette: string[], tradition: SpiritualTradition): string[] {
    const recommendations: string[] = [];
    const sacredColors = this.identifySacredColors(palette, tradition);

    if (sacredColors.length > 0) {
      recommendations.push(
        `Respect sacred colors ${sacredColors.join(', ')} from ${tradition.name} tradition`
      );
    }

    return recommendations;
  }

  private hasSimilarMeaning(meanings1: string[], meanings2: string[]): boolean {
    return meanings1.some(meaning1 => 
      meanings2.some(meaning2 => 
        meaning1.toLowerCase().includes(meaning2.toLowerCase()) ||
        meaning2.toLowerCase().includes(meaning1.toLowerCase())
      )
    );
  }

  private generateColorRecommendations(
    color: string, 
    sacred: boolean, 
    context: string
  ): string[] {
    const recommendations: string[] = [];

    if (sacred) {
      recommendations.push(`Use ${color} with cultural respect and appropriate context`);
      recommendations.push(`Provide educational context when using sacred color ${color}`);
    }

    if (context.includes('commercial') && sacred) {
      recommendations.push(`Consider commercial alternatives to sacred color ${color}`);
    }

    return recommendations;
  }
}

// =============================================================================
// ENTERPRISE EXPORTS & DEFAULT CONFIGURATION
// =============================================================================

export const DEFAULT_CULTURAL_CONFIG: CulturalContextConfig = {
  targetRegions: [CULTURAL_REGIONS[0]], // East Africa default
  spiritualContexts: [SPIRITUAL_TRADITIONS[0]], // Orthodox Christianity default
  industry: 'technology',
  brandValues: ['innovation', 'respect', 'integrity'],
  sensitivityLevel: 'high'
};

export default CulturalContextEngine;