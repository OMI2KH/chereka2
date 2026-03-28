/**
 * Sacred Mobile App Icons System
 * Enterprise-grade icon management for spiritual technology platform
 * Supports dimensional UX, cultural sensitivity, and multi-platform deployment
 */

import { Platform, Dimensions } from 'react-native';

// =============================================================================
// TYPES AND INTERFACES
// =============================================================================

export interface SacredIconConfig {
  id: string;
  name: string;
  spiritualMeaning: string;
  culturalContext: string[];
  ethicalGuidelines: string[];
  platforms: PlatformSupport;
  dimensions: IconDimensions;
  animation?: IconAnimation;
  accessibility: AccessibilityConfig;
}

export interface PlatformSupport {
  ios: boolean;
  android: boolean;
  web: boolean;
  tablet: boolean;
  wearable: boolean;
}

export interface IconDimensions {
  sm: number;    // 16x16
  md: number;    // 24x24  
  lg: number;    // 32x32
  xl: number;    // 48x48
  xxl: number;   // 64x64
  xxxl: number;  // 96x96
}

export interface IconAnimation {
  type: 'spiritual' | 'dimensional' | 'subtle' | 'none';
  duration: number;
  easing: string;
  trigger: 'hover' | 'focus' | 'active' | 'always';
}

export interface AccessibilityConfig {
  label: string;
  hint?: string;
  role: string;
  spiritualDescription: string;
}

export interface CulturalSensitivity {
  region: string;
  appropriateness: 'approved' | 'conditional' | 'restricted';
  guidelines: string[];
  alternatives?: string[];
}

// =============================================================================
// SACRED ICONS DATABASE
// =============================================================================

export const SACRED_ICONS: { [key: string]: SacredIconConfig } = {
  // ==================== SPIRITUAL CORE ICONS ====================
  FAITH_PILLAR: {
    id: 'faith_pillar',
    name: 'Faith Pillar',
    spiritualMeaning: 'Represents unwavering belief and spiritual foundation',
    culturalContext: ['universal', 'abrahamic', 'eastern'],
    ethicalGuidelines: ['Use with reverence', 'Avoid commercial contexts'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: true },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    animation: {
      type: 'spiritual',
      duration: 1000,
      easing: 'ease-in-out',
      trigger: 'hover'
    },
    accessibility: {
      label: 'Faith Pillar Icon',
      role: 'img',
      spiritualDescription: 'Symbol of spiritual foundation and belief system'
    }
  },

  TRUTH_PILLAR: {
    id: 'truth_pillar',
    name: 'Truth Pillar',
    spiritualMeaning: 'Symbolizes honesty, wisdom, and ethical clarity',
    culturalContext: ['universal', 'buddhist', 'indigenous'],
    ethicalGuidelines: ['Use in educational contexts', 'Maintain integrity'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: true },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    animation: {
      type: 'spiritual',
      duration: 800,
      easing: 'ease-out',
      trigger: 'focus'
    },
    accessibility: {
      label: 'Truth Pillar Icon',
      role: 'img',
      spiritualDescription: 'Emblem of wisdom and ethical clarity'
    }
  },

  DISCIPLINE_PILLAR: {
    id: 'discipline_pillar',
    name: 'Discipline Pillar',
    spiritualMeaning: 'Represents commitment, focus, and spiritual practice',
    culturalContext: ['universal', 'zen', 'stoic'],
    ethicalGuidelines: ['Inspire action', 'Avoid rigid interpretations'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: true },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    accessibility: {
      label: 'Discipline Pillar Icon',
      role: 'img',
      spiritualDescription: 'Symbol of commitment and spiritual practice'
    }
  },

  // ==================== DIMENSIONAL UX ICONS ====================
  DIMENSIONAL_SCROLL: {
    id: 'dimensional_scroll',
    name: 'Dimensional Scroll',
    spiritualMeaning: '4D navigation through spiritual content layers',
    culturalContext: ['modern', 'futuristic', 'universal'],
    ethicalGuidelines: ['Smooth transitions', 'Respect user motion preferences'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: false },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    animation: {
      type: 'dimensional',
      duration: 1200,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      trigger: 'hover'
    },
    accessibility: {
      label: 'Dimensional Scroll Navigation',
      hint: 'Activates 4D content exploration',
      role: 'button',
      spiritualDescription: 'Gateway to multi-layered spiritual experiences'
    }
  },

  VENTURE_ORB: {
    id: 'venture_orb',
    name: 'Venture Orb',
    spiritualMeaning: 'Holistic view of business ventures in ecosystem',
    culturalContext: ['modern', 'entrepreneurial', 'universal'],
    ethicalGuidelines: ['Represent balance', 'Show interconnectedness'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: true },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    animation: {
      type: 'dimensional',
      duration: 1500,
      easing: 'ease-in-out',
      trigger: 'always'
    },
    accessibility: {
      label: 'Venture Ecosystem Orb',
      role: 'img',
      spiritualDescription: 'Visualization of interconnected business ventures'
    }
  },

  // ==================== AI BRANDING STUDIO ICONS ====================
  AI_LOGO_GENERATOR: {
    id: 'ai_logo_generator',
    name: 'AI Logo Generator',
    spiritualMeaning: 'Ethical AI creating meaningful brand symbols',
    culturalContext: ['modern', 'technological', 'universal'],
    ethicalGuidelines: ['Ensure cultural sensitivity', 'Maintain spiritual integrity'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: false },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    accessibility: {
      label: 'AI Logo Generation Tool',
      hint: 'Creates spiritually aligned logos',
      role: 'button',
      spiritualDescription: 'Ethical artificial intelligence for brand creation'
    }
  },

  COLOR_HARMONY: {
    id: 'color_harmony',
    name: 'Color Harmony Engine',
    spiritualMeaning: 'Balanced color systems with spiritual significance',
    culturalContext: ['universal', 'artistic', 'cultural'],
    ethicalGuidelines: ['Respect color symbolism', 'Ensure accessibility'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: false },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    animation: {
      type: 'subtle',
      duration: 500,
      easing: 'ease-in',
      trigger: 'hover'
    },
    accessibility: {
      label: 'Color Harmony System',
      role: 'img',
      spiritualDescription: 'Tool for creating spiritually meaningful color palettes'
    }
  },

  // ==================== VENTURE ECOSYSTEM ICONS ====================
  PORTFOLIO_MANAGER: {
    id: 'portfolio_manager',
    name: 'Portfolio Manager',
    spiritualMeaning: 'Holistic management of 10-venture ecosystem',
    culturalContext: ['business', 'universal', 'modern'],
    ethicalGuidelines: ['Show growth potential', 'Maintain transparency'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: true },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    accessibility: {
      label: 'Venture Portfolio Management',
      role: 'img',
      spiritualDescription: 'Interface for managing multiple business ventures'
    }
  },

  LEGACY_BUILDER: {
    id: 'legacy_builder',
    name: 'Legacy Builder',
    spiritualMeaning: 'Creating lasting impact across generations',
    culturalContext: ['universal', 'traditional', 'futuristic'],
    ethicalGuidelines: ['Focus on sustainability', 'Honor cultural heritage'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: false },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    animation: {
      type: 'spiritual',
      duration: 2000,
      easing: 'ease-out',
      trigger: 'hover'
    },
    accessibility: {
      label: 'Legacy Building Tool',
      role: 'img',
      spiritualDescription: 'System for creating multi-generational impact'
    }
  },

  // ==================== SECURITY & COMPLIANCE ICONS ====================
  ETHICAL_GUARD: {
    id: 'ethical_guard',
    name: 'Ethical Guard',
    spiritualMeaning: 'Protection of spiritual and data integrity',
    culturalContext: ['universal', 'modern', 'protective'],
    ethicalGuidelines: ['Maintain vigilance', 'Ensure transparency'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: true },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    accessibility: {
      label: 'Ethical Security System',
      role: 'img',
      spiritualDescription: 'Guardian of spiritual and data protection'
    }
  },

  SPIRITUAL_AUTH: {
    id: 'spiritual_auth',
    name: 'Spiritual Authentication',
    spiritualMeaning: 'Sacred access control with ethical verification',
    culturalContext: ['universal', 'modern', 'sacred'],
    ethicalGuidelines: ['Respect privacy', 'Maintain spiritual boundaries'],
    platforms: { ios: true, android: true, web: true, tablet: true, wearable: true },
    dimensions: { sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96 },
    accessibility: {
      label: 'Spiritual Authentication',
      hint: 'Secure access with ethical verification',
      role: 'button',
      spiritualDescription: 'Sacred access control system'
    }
  }
};

// =============================================================================
// CULTURAL SENSITIVITY DATABASE
// =============================================================================

export const CULTURAL_SENSITIVITY: { [key: string]: CulturalSensitivity } = {
  ETHIOPIAN: {
    region: 'ethiopia',
    appropriateness: 'approved',
    guidelines: [
      'Use traditional colors (green, yellow, red) respectfully',
      'Avoid religious symbol combinations',
      'Respect orthodox christian traditions'
    ],
    alternatives: ['Modern abstract symbols', 'Universal spiritual icons']
  },
  MIDDLE_EASTERN: {
    region: 'middle_east',
    appropriateness: 'conditional',
    guidelines: [
      'Avoid direct religious depictions',
      'Use geometric patterns respectfully',
      'Consider cultural interpretations of colors'
    ]
  },
  ASIAN: {
    region: 'asia',
    appropriateness: 'approved',
    guidelines: [
      'Respect Buddhist and Hindu symbolism',
      'Use red and gold appropriately',
      'Consider Feng Shui principles'
    ]
  },
  WESTERN: {
    region: 'western',
    appropriateness: 'approved',
    guidelines: [
      'Modern minimalist approaches work well',
      'Consider secular interpretations',
      'Balance tradition with innovation'
    ]
  }
};

// =============================================================================
// ENTERPRISE ICON MANAGEMENT SYSTEM
// =============================================================================

export class SacredIconManager {
  private platform: string;
  private culturalContext: string;
  private reducedMotion: boolean;

  constructor(platform: string, culturalContext: string = 'universal', reducedMotion: boolean = false) {
    this.platform = platform;
    this.culturalContext = culturalContext;
    this.reducedMotion = reducedMotion;
  }

  /**
   * Get culturally appropriate icon configuration
   */
  public getIcon(iconId: string): SacredIconConfig | null {
    const icon = SACRED_ICONS[iconId];
    
    if (!icon) {
      console.warn(`Icon not found: ${iconId}`);
      return null;
    }

    // Check cultural appropriateness
    if (!this.isCulturallyAppropriate(icon)) {
      console.warn(`Icon ${iconId} may not be culturally appropriate for ${this.culturalContext}`);
      return this.getAlternativeIcon(iconId);
    }

    // Check platform support
    if (!this.isPlatformSupported(icon)) {
      console.warn(`Icon ${iconId} not supported on platform: ${this.platform}`);
      return this.getPlatformAlternative(iconId);
    }

    // Adjust for reduced motion preferences
    return this.adjustForAccessibility(icon);
  }

  /**
   * Get all icons for a specific feature category
   */
  public getIconsByCategory(category: string): SacredIconConfig[] {
    return Object.values(SACRED_ICONS).filter(icon => 
      icon.id.toLowerCase().includes(category.toLowerCase())
    );
  }

  /**
   * Generate platform-specific icon paths
   */
  public generateIconPaths(iconId: string, size: keyof IconDimensions = 'md'): string[] {
    const icon = this.getIcon(iconId);
    if (!icon) return [];

    const basePath = `assets/icons/${this.platform}`;
    const dimensions = icon.dimensions[size];
    
    return [
      `${basePath}/${iconId}/${size}/${iconId}-${dimensions}.png`,
      `${basePath}/${iconId}/${size}/${iconId}-${dimensions}@2x.png`,
      `${basePath}/${iconId}/${size}/${iconId}-${dimensions}@3x.png`
    ];
  }

  /**
   * Validate icon for spiritual compliance
   */
  public validateSpiritualCompliance(iconId: string): { valid: boolean; issues: string[] } {
    const icon = SACRED_ICONS[iconId];
    const issues: string[] = [];

    if (!icon) {
      return { valid: false, issues: ['Icon not found'] };
    }

    // Check for spiritual meaning
    if (!icon.spiritualMeaning || icon.spiritualMeaning.length < 10) {
      issues.push('Spiritual meaning too vague or missing');
    }

    // Check ethical guidelines
    if (icon.ethicalGuidelines.length === 0) {
      issues.push('No ethical guidelines provided');
    }

    // Check accessibility
    if (!icon.accessibility.label || !icon.accessibility.spiritualDescription) {
      issues.push('Incomplete accessibility information');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  private isCulturallyAppropriate(icon: SacredIconConfig): boolean {
    return icon.culturalContext.includes(this.culturalContext) || 
           icon.culturalContext.includes('universal');
  }

  private isPlatformSupported(icon: SacredIconConfig): boolean {
    const platformMap: { [key: string]: keyof PlatformSupport } = {
      'ios': 'ios',
      'android': 'android',
      'web': 'web'
    };

    const platformKey = platformMap[this.platform];
    return platformKey ? icon.platforms[platformKey] : false;
  }

  private adjustForAccessibility(icon: SacredIconConfig): SacredIconConfig {
    if (this.reducedMotion && icon.animation) {
      return {
        ...icon,
        animation: undefined
      };
    }
    return icon;
  }

  private getAlternativeIcon(iconId: string): SacredIconConfig | null {
    // Implementation for finding culturally appropriate alternatives
    const alternatives: { [key: string]: string } = {
      'faith_pillar': 'dimensional_scroll',
      'truth_pillar': 'venture_orb'
    };

    const alternativeId = alternatives[iconId];
    return alternativeId ? SACRED_ICONS[alternativeId] : null;
  }

  private getPlatformAlternative(iconId: string): SacredIconConfig | null {
    // Implementation for platform-specific fallbacks
    const fallbacks: { [key: string]: { [key: string]: string } } = {
      'dimensional_scroll': { 'wearable': 'venture_orb' }
    };

    const platformFallback = fallbacks[iconId]?.[this.platform];
    return platformFallback ? SACRED_ICONS[platformFallback] : null;
  }
}

// =============================================================================
// ICON EXPORT UTILITIES
// =============================================================================

/**
 * Generate React Native icon component
 */
export const createIconComponent = (iconConfig: SacredIconConfig, size: keyof IconDimensions = 'md') => {
  const dimensions = iconConfig.dimensions[size];
  
  return {
    name: iconConfig.name,
    size: dimensions,
    spiritualMeaning: iconConfig.spiritualMeaning,
    accessibilityLabel: iconConfig.accessibility.label,
    animation: iconConfig.animation
  };
};

/**
 * Export all icons for specific platform
 */
export const exportPlatformIcons = (platform: string) => {
  const manager = new SacredIconManager(platform);
  const platformIcons: { [key: string]: any } = {};

  Object.keys(SACRED_ICONS).forEach(iconId => {
    const icon = manager.getIcon(iconId);
    if (icon) {
      platformIcons[iconId] = createIconComponent(icon);
    }
  });

  return platformIcons;
};

/**
 * Generate icon manifest for build process
 */
export const generateIconManifest = () => {
  return {
    version: '1.0.0',
    generated: new Date().toISOString(),
    totalIcons: Object.keys(SACRED_ICONS).length,
    categories: {
      spiritual: Object.values(SACRED_ICONS).filter(icon => icon.id.includes('pillar')).length,
      dimensional: Object.values(SACRED_ICONS).filter(icon => icon.id.includes('dimensional')).length,
      branding: Object.values(SACRED_ICONS).filter(icon => icon.id.includes('ai') || icon.id.includes('color')).length,
      venture: Object.values(SACRED_ICONS).filter(icon => icon.id.includes('venture') || icon.id.includes('portfolio')).length,
      security: Object.values(SACRED_ICONS).filter(icon => icon.id.includes('ethical') || icon.id.includes('auth')).length
    },
    icons: Object.keys(SACRED_ICONS)
  };
};

// =============================================================================
// DEFAULT EXPORTS
// =============================================================================

export default {
  SACRED_ICONS,
  CULTURAL_SENSITIVITY,
  SacredIconManager,
  createIconComponent,
  exportPlatformIcons,
  generateIconManifest
};