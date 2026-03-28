/**
 * Sacred Spiritual Formatters
 * 
 * Enterprise-grade utilities for spiritual content formatting, validation, and transformation
 * Aligned with Chereka's Three Pillars: Truth, Discipline, Faith
 * 
 * @version 1.0.0
 * @category Spiritual Core
 */

// ==================== TYPES AND INTERFACES ====================

export interface SpiritualContent {
  id: string;
  content: string;
  spiritualScore: number;
  ethicalAlignment: number;
  culturalContext: CulturalContext;
  timestamp: Date;
  author?: string;
  sacredLevel: SacredLevel;
  legacyImpact: number;
}

export interface CulturalContext {
  region: string;
  language: string;
  traditions: string[];
  sensitivityLevel: SensitivityLevel;
}

export interface SpiritualFormattingOptions {
  preserveSacredWords: boolean;
  enhanceSpiritualTone: boolean;
  culturalAdaptation: boolean;
  legacyOptimization: boolean;
  includeEthicalMarkers: boolean;
}

export type SacredLevel = 'mundane' | 'respectful' | 'reverent' | 'sacred' | 'divine';
export type SensitivityLevel = 'low' | 'medium' | 'high' | 'critical';

export interface SpiritualMetrics {
  soulfulEngagement: number;
  ethicalROI: number;
  communityImpact: number;
  spiritualGrowth: number;
  legacyValue: number;
}

// ==================== SACRED CONSTANTS ====================

const SACRED_WORDS = new Set([
  // Spiritual Terminology
  'truth', 'faith', 'discipline', 'soul', 'spirit', 'divine', 'sacred',
  'blessing', 'prayer', 'meditation', 'enlightenment', 'wisdom',
  'legacy', 'purpose', 'meaning', 'connection', 'harmony',
  
  // Cultural Sacred Terms (Global)
  'namaste', 'shalom', 'salaam', 'om', 'amen', 'alhamdulillah',
  'grace', 'mercy', 'compassion', 'forgiveness', 'redemption'
]);

const CULTURAL_SENSITIVITY_MAP: Record<string, Set<string>> = {
  'east-african': new Set(['chereka', 'ubuntu', 'harambee', 'asante']),
  'middle-eastern': new Set(['inshallah', 'mashallah', 'subhanallah']),
  'south-asian': new Set(['dharma', 'karma', 'moksha', 'prasad']),
  'east-asian': new Set(['qi', 'tao', 'zen', 'kensho']),
  'western': new Set(['grace', 'faith', 'hope', 'charity'])
};

const ETHICAL_MARKERS = {
  POSITIVE: ['❤️', '✨', '🕊️', '🌟', '🙏'],
  NEUTRAL: ['•', '→', '↳', '▸'],
  SACRED: ['☯', '🕉', '✡', '☦', '☪', '🛐']
};

// ==================== CORE SPIRITUAL FORMATTERS ====================

/**
 * Sacred Text Formatter - Enhances spiritual content with proper formatting
 */
export class SacredTextFormatter {
  private options: SpiritualFormattingOptions;

  constructor(options: Partial<SpiritualFormattingOptions> = {}) {
    this.options = {
      preserveSacredWords: true,
      enhanceSpiritualTone: true,
      culturalAdaptation: true,
      legacyOptimization: false,
      includeEthicalMarkers: true,
      ...options
    };
  }

  /**
   * Format spiritual content with sacred enhancements
   */
  formatContent(content: string, context: CulturalContext): string {
    let formatted = content;

    // Step 1: Preserve and highlight sacred words
    if (this.options.preserveSacredWords) {
      formatted = this.highlightSacredWords(formatted);
    }

    // Step 2: Enhance spiritual tone
    if (this.options.enhanceSpiritualTone) {
      formatted = this.enhanceSpiritualTone(formatted);
    }

    // Step 3: Cultural adaptation
    if (this.options.culturalAdaptation) {
      formatted = this.adaptCulturalContext(formatted, context);
    }

    // Step 4: Legacy optimization
    if (this.options.legacyOptimization) {
      formatted = this.optimizeForLegacy(formatted);
    }

    // Step 5: Add ethical markers
    if (this.options.includeEthicalMarkers) {
      formatted = this.addEthicalMarkers(formatted);
    }

    return formatted.trim();
  }

  /**
   * Highlight and preserve sacred words in content
   */
  private highlightSacredWords(content: string): string {
    return content.replace(
      new RegExp(`\\b(${Array.from(SACRED_WORDS).join('|')})\\b`, 'gi'),
      (match) => `**${match}**`
    );
  }

  /**
   * Enhance spiritual tone through language optimization
   */
  private enhanceSpiritualTone(content: string): string {
    const toneEnhancements: Record<string, string> = {
      'very': 'profoundly',
      'happy': 'joyful',
      'sad': 'reflective',
      'angry': 'challenged',
      'want': 'aspire to',
      'need': 'are called to',
      'get': 'receive',
      'make': 'create',
      'buy': 'invest in',
      'sell': 'share',
      'customer': 'seeker',
      'product': 'blessing',
      'service': 'ministry'
    };

    return content.replace(
      new RegExp(`\\b(${Object.keys(toneEnhancements).join('|')})\\b`, 'gi'),
      (match) => toneEnhancements[match.toLowerCase()] || match
    );
  }

  /**
   * Adapt content for cultural context sensitivity
   */
  private adaptCulturalContext(content: string, context: CulturalContext): string {
    const culturalTerms = CULTURAL_SENSITIVITY_MAP[context.region] || new Set();
    
    return content.replace(
      new RegExp(`\\b(${Array.from(culturalTerms).join('|')})\\b`, 'gi'),
      (match) => {
        if (context.sensitivityLevel === 'critical') {
          return `*${match}*`; // Emphasize with italics
        }
        return match;
      }
    );
  }

  /**
   * Optimize content for long-term legacy impact
   */
  private optimizeForLegacy(content: string): string {
    const legacyOptimizations: Record<string, string> = {
      'now': 'in this moment and for generations to come',
      'today': 'in this season of life',
      'quick': 'sustainable',
      'fast': 'enduring',
      'immediate': 'lasting',
      'temporary': 'foundational'
    };

    return content.replace(
      new RegExp(`\\b(${Object.keys(legacyOptimizations).join('|')})\\b`, 'gi'),
      (match) => legacyOptimizations[match.toLowerCase()] || match
    );
  }

  /**
   * Add ethical and spiritual markers to content
   */
  private addEthicalMarkers(content: string): string {
    const sentences = content.split(/(?<=[.!?])\s+/);
    
    return sentences.map((sentence, index) => {
      if (index === 0 && sentence.length > 10) {
        return `${ETHICAL_MARKERS.POSITIVE[0]} ${sentence}`;
      }
      
      const hasSacredWord = Array.from(SACRED_WORDS).some(word => 
        sentence.toLowerCase().includes(word.toLowerCase())
      );
      
      if (hasSacredWord) {
        return `${ETHICAL_MARKERS.SACRED[0]} ${sentence}`;
      }
      
      return sentence;
    }).join(' ');
  }
}

// ==================== SPIRITUAL METRICS FORMATTERS ====================

/**
 * Spiritual Metrics Formatter - Transforms raw data into spiritual insights
 */
export class SpiritualMetricsFormatter {
  /**
   * Format spiritual metrics for dashboard display
   */
  static formatMetrics(metrics: Partial<SpiritualMetrics>): SpiritualMetrics {
    const defaultMetrics: SpiritualMetrics = {
      soulfulEngagement: 0,
      ethicalROI: 0,
      communityImpact: 0,
      spiritualGrowth: 0,
      legacyValue: 0
    };

    const filledMetrics = { ...defaultMetrics, ...metrics };

    // Ensure values are within spiritual bounds (0-100)
    return {
      soulfulEngagement: this.normalizeSpiritualValue(filledMetrics.soulfulEngagement),
      ethicalROI: this.normalizeSpiritualValue(filledMetrics.ethicalROI),
      communityImpact: this.normalizeSpiritualValue(filledMetrics.communityImpact),
      spiritualGrowth: this.normalizeSpiritualValue(filledMetrics.spiritualGrowth),
      legacyValue: this.normalizeSpiritualValue(filledMetrics.legacyValue)
    };
  }

  /**
   * Normalize spiritual values to 0-100 scale
   */
  private static normalizeSpiritualValue(value: number): number {
    return Math.min(100, Math.max(0, Math.round(value * 100)));
  }

  /**
   * Calculate overall spiritual health score
   */
  static calculateSpiritualHealth(metrics: SpiritualMetrics): number {
    const weights = {
      soulfulEngagement: 0.25,
      ethicalROI: 0.25,
      communityImpact: 0.20,
      spiritualGrowth: 0.15,
      legacyValue: 0.15
    };

    return Math.round(
      metrics.soulfulEngagement * weights.soulfulEngagement +
      metrics.ethicalROI * weights.ethicalROI +
      metrics.communityImpact * weights.communityImpact +
      metrics.spiritualGrowth * weights.spiritualGrowth +
      metrics.legacyValue * weights.legacyValue
    );
  }

  /**
   * Format metrics for spiritual analytics dashboard
   */
  static formatForDashboard(metrics: SpiritualMetrics): {
    display: string;
    level: 'beginner' | 'seeker' | 'adept' | 'master' | 'sage';
    recommendation: string;
  } {
    const healthScore = this.calculateSpiritualHealth(metrics);
    
    let level: 'beginner' | 'seeker' | 'adept' | 'master' | 'sage';
    let recommendation: string;

    if (healthScore >= 90) {
      level = 'sage';
      recommendation = 'Your spiritual practice is exemplary. Consider mentoring others.';
    } else if (healthScore >= 75) {
      level = 'master';
      recommendation = 'Strong spiritual alignment. Focus on legacy building.';
    } else if (healthScore >= 60) {
      level = 'adept';
      recommendation = 'Good progress. Deepen your practice and community engagement.';
    } else if (healthScore >= 40) {
      level = 'seeker';
      recommendation = 'Developing foundation. Focus on consistent spiritual discipline.';
    } else {
      level = 'beginner';
      recommendation = 'Beginning the journey. Start with daily truth practices.';
    }

    return {
      display: `${healthScore}% Spiritual Health`,
      level,
      recommendation
    };
  }
}

// ==================== LEGACY BUILDING FORMATTERS ====================

/**
 * Legacy Content Formatter - Prepares content for generational impact
 */
export class LegacyContentFormatter {
  /**
   * Format content for long-term legacy preservation
   */
  static formatForLegacy(content: SpiritualContent): string {
    const header = this.generateLegacyHeader(content);
    const body = this.enhanceLegacyBody(content.content);
    const footer = this.generateLegacyFooter(content);

    return `${header}\n\n${body}\n\n${footer}`;
  }

  /**
   * Generate legacy header with spiritual metadata
   */
  private static generateLegacyHeader(content: SpiritualContent): string {
    const date = content.timestamp.toISOString().split('T')[0];
    const sacredLevel = content.sacredLevel.toUpperCase();
    
    return [
      '═'.repeat(60),
      `LEGACY DOCUMENT - SACRED LEVEL: ${sacredLevel}`,
      `Created: ${date} | Spiritual Score: ${content.spiritualScore}%`,
      `Author: ${content.author || 'Sacred Seeker'}`,
      `Legacy Impact: ${content.legacyImpact}%`,
      '═'.repeat(60)
    ].join('\n');
  }

  /**
   * Enhance content body for legacy preservation
   */
  private static enhanceLegacyBody(content: string): string {
    const sentences = content.split(/(?<=[.!?])\s+/);
    
    return sentences.map((sentence, index) => {
      // Add increasing indentation for progressive wisdom
      const indent = '  '.repeat(Math.min(3, Math.floor(index / 2)));
      
      // Capitalize wisdom points
      if (sentence.length > 50 && index > 0) {
        return `${indent}✨ ${this.capitalizeFirst(sentence)}`;
      }
      
      return `${indent}${sentence}`;
    }).join('\n');
  }

  /**
   * Generate legacy footer with blessings
   */
  private static generateLegacyFooter(content: SpiritualContent): string {
    const blessings = [
      'May this wisdom bless generations to come.',
      'May truth guide all who encounter these words.',
      'May discipline strengthen the seekers of light.',
      'May faith illuminate the path ahead.',
      'May this legacy serve the highest good of all.'
    ];

    const selectedBlessing = blessings[content.spiritualScore % blessings.length];
    
    return [
      '─'.repeat(40),
      selectedBlessing,
      `Ethical Alignment: ${content.ethicalAlignment}%`,
      '─'.repeat(40)
    ].join('\n');
  }

  private static capitalizeFirst(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}

// ==================== CULTURAL CONTEXT FORMATTERS ====================

/**
 * Cultural Context Formatter - Adapts content for global spiritual traditions
 */
export class CulturalContextFormatter {
  /**
   * Format content for specific cultural context
   */
  static adaptContent(content: string, context: CulturalContext): string {
    let adapted = content;

    // Apply cultural-specific adaptations
    switch (context.region) {
      case 'east-african':
        adapted = this.adaptEastAfricanContext(adapted);
        break;
      case 'middle-eastern':
        adapted = this.adaptMiddleEasternContext(adapted);
        break;
      case 'south-asian':
        adapted = this.adaptSouthAsianContext(adapted);
        break;
      case 'east-asian':
        adapted = this.adaptEastAsianContext(adapted);
        break;
      default:
        adapted = this.adaptUniversalContext(adapted);
    }

    // Apply sensitivity-based formatting
    adapted = this.applySensitivityFormatting(adapted, context.sensitivityLevel);

    return adapted;
  }

  private static adaptEastAfricanContext(content: string): string {
    return content
      .replace(/\bcommunity\b/gi, 'ujamaa')
      .replace(/\btogether\b/gi, 'harambee')
      .replace(/\bhumanity\b/gi, 'ubuntu');
  }

  private static adaptMiddleEasternContext(content: string): string {
    return content
      .replace(/\bGod willing\b/gi, 'inshallah')
      .replace(/\bthanks to God\b/gi, 'alhamdulillah')
      .replace(/\bpeace be upon you\b/gi, 'salaam alaikum');
  }

  private static adaptSouthAsianContext(content: string): string {
    return content
      .replace(/\bduty\b/gi, 'dharma')
      .replace(/\baction\b/gi, 'karma')
      .replace(/\bliberation\b/gi, 'moksha');
  }

  private static adaptEastAsianContext(content: string): string {
    return content
      .replace(/\benergy\b/gi, 'qi')
      .replace(/\bpath\b/gi, 'tao')
      .replace(/\bmeditation\b/gi, 'zen');
  }

  private static adaptUniversalContext(content: string): string {
    return content
      .replace(/\blove\b/gi, 'compassion')
      .replace(/\bunderstanding\b/gi, 'wisdom')
      .replace(/\bpeace\b/gi, 'harmony');
  }

  private static applySensitivityFormatting(content: string, level: SensitivityLevel): string {
    switch (level) {
      case 'critical':
        return content.replace(/(\b\w+\b)/g, '**$1**'); // Emphasize all words
      case 'high':
        return content.replace(/([.!?])/g, '$1 🕊️'); // Add peace doves
      case 'medium':
        return content.replace(/(\n)/g, '$1✨ '); // Add sparkles for new lines
      default:
        return content;
    }
  }
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Capitalize first letter of each sentence for spiritual dignity
 */
export function capitalizeSpiritualSentences(text: string): string {
  return text.replace(/(^\w|\.\s+\w)/g, match => match.toUpperCase());
}

/**
 * Format spiritual timestamps with sacred timing
 */
export function formatSpiritualTimestamp(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Today, in sacred time';
  if (days === 1) return 'Yesterday, in reflection';
  if (days < 7) return `${days} days ago, in recent wisdom`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago, in growing understanding`;
  if (days < 365) return `${Math.floor(days / 30)} months ago, in seasonal learning`;
  
  return `${Math.floor(days / 365)} years ago, in eternal wisdom`;
}

/**
 * Truncate spiritual text while preserving sacred words
 */
export function truncateSpiritualText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;

  // Find the last sacred word before maxLength
  const truncated = text.slice(0, maxLength);
  const words = truncated.split(' ');
  
  // Remove potentially cut word
  const completeWords = words.slice(0, -1).join(' ');
  
  // Check if we have any sacred words
  const hasSacredWords = words.some(word => 
    SACRED_WORDS.has(word.toLowerCase().replace(/[^\w]/g, ''))
  );

  const ellipsis = hasSacredWords ? ' ✨...' : '...';
  
  return completeWords + ellipsis;
}

/**
 * Generate spiritual blessing based on content quality
 */
export function generateSpiritualBlessing(qualityScore: number): string {
  const blessings = [
    'May your words carry light and wisdom. 🕯️',
    'May truth guide your expression. 🌟',
    'May your message bless all who receive it. 🙏',
    'May discipline shape your communication. ⚖️',
    'May faith illuminate your path. ✨'
  ];

  const index = Math.min(blessings.length - 1, Math.floor(qualityScore / 20));
  return blessings[index];
}

// ==================== DEFAULT EXPORTS ====================

export default {
  SacredTextFormatter,
  SpiritualMetricsFormatter,
  LegacyContentFormatter,
  CulturalContextFormatter,
  capitalizeSpiritualSentences,
  formatSpiritualTimestamp,
  truncateSpiritualText,
  generateSpiritualBlessing
};