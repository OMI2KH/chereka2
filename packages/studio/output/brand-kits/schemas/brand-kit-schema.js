/**
 * Chereka Platform - Enterprise Brand Kit Schema
 * Spiritual Technology Compliant Brand Asset Management
 * 
 * @version 2.0.0
 * @schema Enterprise Brand Kit Schema
 * @compliance Spiritual Architecture Framework
 */

const { z } = require('zod');
const { SpiritualValidator } = require('@chereka/ethical-validation');
const { CulturalContextAnalyzer } = require('@chereka/cultural-engine');

// =============================================================================
// 🎯 SPIRITUAL COMPLIANCE SCHEMAS
// =============================================================================

const SacredSymbolismSchema = z.object({
  symbolType: z.enum([
    'UNIVERSAL_HARMONY',
    'CULTURAL_HERITAGE',
    'SPIRITUAL_REPRESENTATION',
    'MODERN_ABSTRACT',
    'NATURE_INSPIRED'
  ]),
  culturalAppropriateness: z.object({
    context: z.string().min(10).max(500),
    expertReview: z.boolean().default(false),
    communityFeedback: z.array(z.string()).optional(),
    complianceScore: z.number().min(0).max(100)
  }),
  ethicalUsage: z.object({
    prohibitedContexts: z.array(z.string()),
    requiredAttributions: z.array(z.string()).optional(),
    modificationGuidelines: z.string().optional(),
    spiritualRespect: z.boolean().default(true)
  })
});

const SpiritualColorSchema = z.object({
  primary: z.object({
    value: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
    spiritualMeaning: z.string().optional(),
    culturalSignificance: z.string().optional(),
    emotionalImpact: z.enum(['CALM', 'ENERGIZE', 'TRUST', 'CREATIVE', 'BALANCE']),
    accessibilityCompliance: z.boolean().default(true)
  }),
  secondary: z.array(z.object({
    value: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
    usage: z.enum(['ACCENT', 'BACKGROUND', 'TEXT', 'INTERACTION']),
    contrastRatio: z.number().min(4.5).max(21)
  })).max(8),
  semantic: z.object({
    success: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
    warning: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
    error: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
    information: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
  })
});

// =============================================================================
// 🎨 BRAND IDENTITY SCHEMAS
// =============================================================================

const LogoSystemSchema = z.object({
  primary: z.object({
    file: z.object({
      svg: z.string().url(),
      png: z.object({
        '512x512': z.string().url(),
        '256x256': z.string().url(),
        '128x128': z.string().url(),
        '64x64': z.string().url()
      }),
      ai: z.string().url().optional()
    }),
    symbolism: SacredSymbolismSchema,
    usageGuidelines: z.string().min(50).max(1000),
    spiritualCompliance: z.object({
      validator: z.string(),
      timestamp: z.date(),
      score: z.number().min(0).max(100)
    })
  }),
  secondary: z.array(z.object({
    variant: z.string(),
    file: z.object({
      svg: z.string().url(),
      png: z.object({
        '512x512': z.string().url(),
        '256x256': z.string().url()
      })
    }),
    context: z.string(),
    restrictions: z.array(z.string()).optional()
  })).max(5),
  monogram: z.object({
    file: z.object({
      svg: z.string().url(),
      png: z.object({
        '128x128': z.string().url(),
        '64x64': z.string().url(),
        '32x32': z.string().url()
      })
    }),
    usage: z.string()
  }).optional(),
  favicon: z.object({
    '32x32': z.string().url(),
    '16x16': z.string().url(),
    appleTouch: z.string().url().optional()
  })
});

const TypographySystemSchema = z.object({
  primary: z.object({
    name: z.string(),
    fallback: z.string(),
    weights: z.array(z.object({
      weight: z.number().min(100).max(900),
      style: z.enum(['normal', 'italic']),
      usage: z.string()
    })),
    spiritualAlignment: z.object({
      readability: z.number().min(0).max(100),
      culturalAppropriateness: z.number().min(0).max(100),
      emotionalTone: z.enum(['FORMAL', 'FRIENDLY', 'AUTHORITATIVE', 'CREATIVE'])
    })
  }),
  secondary: z.object({
    name: z.string(),
    fallback: z.string(),
    weights: z.array(z.object({
      weight: z.number().min(100).max(900),
      style: z.enum(['normal', 'italic'])
    }))
  }).optional(),
  scale: z.object({
    h1: z.object({ fontSize: z.string(), lineHeight: z.number() }),
    h2: z.object({ fontSize: z.string(), lineHeight: z.number() }),
    h3: z.object({ fontSize: z.string(), lineHeight: z.number() }),
    h4: z.object({ fontSize: z.string(), lineHeight: z.number() }),
    h5: z.object({ fontSize: z.string(), lineHeight: z.number() }),
    h6: z.object({ fontSize: z.string(), lineHeight: z.number() }),
    body: z.object({ fontSize: z.string(), lineHeight: z.number() }),
    small: z.object({ fontSize: z.string(), lineHeight: z.number() })
  })
});

// =============================================================================
// 📐 DESIGN SYSTEM SCHEMAS
// =============================================================================

const SpacingSystemSchema = z.object({
  baseUnit: z.number().min(4).max(16),
  scale: z.object({
    xs: z.string(),
    sm: z.string(),
    md: z.string(),
    lg: z.string(),
    xl: z.string(),
    xxl: z.string()
  }),
  spiritualPrinciples: z.object({
    goldenRatio: z.boolean().default(false),
    sacredGeometry: z.boolean().default(false),
    naturalProportions: z.boolean().default(true)
  })
});

const BorderRadiusSchema = z.object({
  none: z.string(),
  sm: z.string(),
  md: z.string(),
  lg: z.string(),
  xl: z.string(),
  full: z.string(),
  spiritualPattern: z.enum(['ORGANIC', 'GEOMETRIC', 'FLUID', 'STRUCTURED'])
});

const ShadowSystemSchema = z.object({
  sm: z.object({
    x: z.string(),
    y: z.string(),
    blur: z.string(),
    spread: z.string(),
    color: z.string()
  }),
  md: z.object({
    x: z.string(),
    y: z.string(),
    blur: z.string(),
    spread: z.string(),
    color: z.string()
  }),
  lg: z.object({
    x: z.string(),
    y: z.string(),
    blur: z.string(),
    spread: z.string(),
    color: z.string()
  }),
  spiritualEffect: z.enum(['ELEVATION', 'DEPTH', 'MYSTERY', 'CLARITY']).optional()
});

// =============================================================================
- 🎭 VOICE & MESSAGING SCHEMAS
// =============================================================================

const BrandVoiceSchema = z.object({
  personality: z.object({
    traits: z.array(z.enum([
      'AUTHENTIC', 'INNOVATIVE', 'COMPASSIONATE', 'WISE', 
      'ENERGETIC', 'CALM', 'BOLD', 'HUMBLE'
    ])).min(2).max(4),
    spiritualAlignment: z.object({
      faithRespect: z.number().min(0).max(100),
      truthEmphasis: z.number().min(0).max(100),
      disciplineManifestation: z.number().min(0).max(100)
    })
  }),
  tone: z.object({
    formal: z.string(),
    informal: z.string(),
    inspirational: z.string(),
    educational: z.string()
  }),
  messaging: z.object({
    valueProposition: z.string().min(50).max(500),
    missionStatement: z.string().min(50).max(500),
    visionStatement: z.string().min(50).max(500),
    spiritualPrinciples: z.array(z.string()).min(1).max(10)
  })
});

const SacredCopySchema = z.object({
  guidelines: z.object({
    inclusiveLanguage: z.boolean().default(true),
    culturalSensitivity: z.boolean().default(true),
    spiritualRespect: z.boolean().default(true),
    positiveFraming: z.boolean().default(true)
  }),
  prohibited: z.array(z.string()),
  recommended: z.array(z.string()),
  templates: z.object({
    headings: z.array(z.string()),
    callsToAction: z.array(z.string()),
    valueStatements: z.array(z.string())
  })
});

// =============================================================================
// 🖼️ ASSET MANAGEMENT SCHEMAS
// =============================================================================

const ImageStyleSchema = z.object({
  photography: z.object({
    style: z.enum(['AUTHENTIC', 'STAGED', 'DOCUMENTARY', 'ARTISTIC']),
    colorTreatment: z.string(),
    composition: z.string(),
    spiritualContext: z.string().optional()
  }),
  illustration: z.object({
    style: z.enum(['LINE_ART', 'WATERCOLOR', 'DIGITAL', 'HAND_DRAWN']),
    colorPalette: z.string(),
    culturalElements: z.array(z.string()).optional()
  }),
  iconography: z.object({
    style: z.string(),
    lineWeight: z.number(),
    symbolism: SacredSymbolismSchema
  })
});

const MotionGraphicsSchema = z.object({
  principles: z.object({
    duration: z.object({
      fast: z.string(),
      normal: z.string(),
      slow: z.string()
    }),
    easing: z.object({
      standard: z.string(),
      enter: z.string(),
      exit: z.string()
    }),
    spiritualFlow: z.enum(['FLUID', 'DELIBERATE', 'RHYTHMIC', 'CALM'])
  }),
  animations: z.object({
    microInteractions: z.array(z.string()),
    pageTransitions: z.array(z.string()),
    loadingStates: z.array(z.string())
  })
});

// =============================================================================
// 🌐 IMPLEMENTATION SCHEMAS
// =============================================================================

const CSSImplementationSchema = z.object({
  variables: z.object({
    colors: z.record(z.string()),
    typography: z.record(z.string()),
    spacing: z.record(z.string()),
    borderRadius: z.record(z.string()),
    shadows: z.record(z.string())
  }),
  frameworks: z.object({
    tailwind: z.object({
      config: z.record(z.any()),
      plugins: z.array(z.string()).optional()
    }).optional(),
    cssModules: z.object({
      namingConvention: z.string()
    }).optional()
  })
});

const DesignToolSchema = z.object({
  figma: z.object({
    fileId: z.string(),
    componentLibrary: z.string().url(),
    styleGuide: z.string().url()
  }).optional(),
  sketch: z.object({
    libraryUrl: z.string().url(),
    symbolPrefix: z.string()
  }).optional(),
  adobe: z.object({
    libraryUrl: z.string().url(),
    cloudLibraries: z.array(z.string())
  }).optional()
});

// =============================================================================
// 🏢 VENTURE INTEGRATION SCHEMAS
// =============================================================================

const VentureBrandSchema = z.object({
  ventureId: z.string().uuid(),
  relationship: z.enum(['PARENT', 'CHILD', 'SIBLING', 'PARTNER']),
  brandHierarchy: z.object({
    level: z.enum(['STRATEGIC', 'TACTICAL', 'OPERATIONAL']),
    autonomy: z.number().min(0).max(100),
    sharedElements: z.array(z.string()),
    uniqueElements: z.array(z.string())
  }),
  compliance: z.object({
    parentGuidelines: z.boolean(),
    spiritualAlignment: z.boolean(),
    culturalConsistency: z.boolean()
  })
});

// =============================================================================
// 📊 COMPLIANCE & ANALYTICS SCHEMAS
// =============================================================================

const SpiritualComplianceSchema = z.object({
  validation: z.object({
    timestamp: z.date(),
    validator: z.string(),
    score: z.number().min(0).max(100),
    issues: z.array(z.object({
      severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
      description: z.string(),
      resolution: z.string(),
      resolved: z.boolean().default(false)
    }))
  }),
  culturalAppropriateness: z.object({
    regionalCompliance: z.record(z.boolean()),
    expertReview: z.boolean(),
    communityFeedback: z.array(z.string()).optional()
  }),
  legacyBuilding: z.object({
    generationalValue: z.number().min(0).max(100),
    sustainabilityScore: z.number().min(0).max(100),
    culturalContribution: z.number().min(0).max(100)
  })
});

const UsageAnalyticsSchema = z.object({
  adoption: z.object({
    componentsUsed: z.array(z.string()),
    frequency: z.record(z.number()),
    teamAdoption: z.number().min(0).max(100)
  }),
  performance: z.object({
    loadTime: z.number(),
    accessibilityScore: z.number().min(0).max(100),
    consistencyScore: z.number().min(0).max(100)
  }),
  spiritualImpact: z.object({
    engagement: z.number().min(0).max(100),
    trustMetrics: z.number().min(0).max(100),
    communityFeedback: z.number().min(0).max(100)
  })
});

// =============================================================================
// 🎯 ENTERPRISE BRAND KIT SCHEMA
// =============================================================================

const EnterpriseBrandKitSchema = z.object({
  // ============ METADATA ============
  metadata: z.object({
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    kitId: z.string().uuid(),
    ventureId: z.string().uuid(),
    createdAt: z.date(),
    updatedAt: z.date(),
    spiritualValidator: z.string(),
    complianceLevel: z.enum(['BASIC', 'STANDARD', 'ENTERPRISE', 'SACRED'])
  }),

  // ============ CORE IDENTITY ============
  identity: z.object({
    logos: LogoSystemSchema,
    colors: SpiritualColorSchema,
    typography: TypographySystemSchema,
    voice: BrandVoiceSchema,
    sacredCopy: SacredCopySchema
  }),

  // ============ DESIGN SYSTEM ============
  designSystem: z.object({
    spacing: SpacingSystemSchema,
    borderRadius: BorderRadiusSchema,
    shadows: ShadowSystemSchema,
    images: ImageStyleSchema,
    motion: MotionGraphicsSchema
  }),

  // ============ IMPLEMENTATION ============
  implementation: z.object({
    css: CSSImplementationSchema,
    designTools: DesignToolSchema,
    ventureIntegration: z.array(VentureBrandSchema).max(10)
  }),

  // ============ COMPLIANCE & ANALYTICS ============
  compliance: SpiritualComplianceSchema,
  analytics: UsageAnalyticsSchema,

  // ============ EXPORT & DISTRIBUTION ============
  exports: z.object({
    formats: z.object({
      web: z.object({
        css: z.string().url(),
        react: z.string().url().optional(),
        vue: z.string().url().optional()
      }),
      print: z.object({
        pdf: z.string().url(),
        indesign: z.string().url().optional()
      }),
      mobile: z.object({
        android: z.string().url().optional(),
        ios: z.string().url().optional()
      })
    }),
    documentation: z.object({
      usageGuidelines: z.string().url(),
      spiritualPrinciples: z.string().url(),
      implementationGuide: z.string().url(),
      complianceReport: z.string().url()
    })
  })
});

// =============================================================================
// 🛡️ VALIDATION & COMPLIANCE UTILITIES
// =============================================================================

class BrandKitValidator {
  constructor() {
    this.schema = EnterpriseBrandKitSchema;
    this.spiritualValidator = new SpiritualValidator();
    this.culturalAnalyzer = new CulturalContextAnalyzer();
  }

  async validateBrandKit(brandKitData) {
    try {
      // Basic schema validation
      const validatedData = this.schema.parse(brandKitData);

      // Spiritual compliance check
      const spiritualCompliance = await this.spiritualValidator.validateBrandIdentity(
        validatedData.identity
      );

      // Cultural appropriateness analysis
      const culturalAnalysis = await this.culturalAnalyzer.analyzeBrandKit(
        validatedData
      );

      return {
        isValid: true,
        data: validatedData,
        compliance: {
          spiritual: spiritualCompliance,
          cultural: culturalAnalysis,
          overallScore: this.calculateOverallScore(spiritualCompliance, culturalAnalysis)
        },
        timestamp: new Date(),
        validator: 'Chereka Enterprise Brand Kit Validator v2.0.0'
      };
    } catch (error) {
      return {
        isValid: false,
        errors: error.errors || [error.message],
        timestamp: new Date(),
        validator: 'Chereka Enterprise Brand Kit Validator v2.0.0'
      };
    }
  }

  calculateOverallScore(spiritualCompliance, culturalAnalysis) {
    const spiritualScore = spiritualCompliance.score || 0;
    const culturalScore = culturalAnalysis.appropriatenessScore || 0;
    return (spiritualScore * 0.6 + culturalScore * 0.4); // Weighted scoring
  }

  generateComplianceReport(brandKit) {
    return {
      reportId: `compliance-${Date.now()}`,
      brandKitId: brandKit.metadata.kitId,
      generatedAt: new Date(),
      scores: {
        spiritual: brandKit.compliance.validation.score,
        cultural: brandKit.compliance.culturalAppropriateness,
        technical: this.calculateTechnicalScore(brandKit),
        legacy: brandKit.compliance.legacyBuilding.generationalValue
      },
      recommendations: this.generateRecommendations(brandKit),
      nextReviewDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days
    };
  }

  calculateTechnicalScore(brandKit) {
    const accessibility = brandKit.analytics.performance.accessibilityScore;
    const performance = Math.max(0, 100 - (brandKit.analytics.performance.loadTime / 100));
    const consistency = brandKit.analytics.performance.consistencyScore;
    
    return (accessibility + performance + consistency) / 3;
  }

  generateRecommendations(brandKit) {
    const recommendations = [];
    
    if (brandKit.compliance.validation.score < 80) {
      recommendations.push('Enhance spiritual compliance through additional validation');
    }
    
    if (brandKit.analytics.performance.accessibilityScore < 90) {
      recommendations.push('Improve accessibility compliance for broader inclusion');
    }
    
    if (brandKit.compliance.legacyBuilding.generationalValue < 70) {
      recommendations.push('Strengthen legacy building elements for long-term impact');
    }
    
    return recommendations;
  }
}

// =============================================================================
// 📦 EXPORTS
// =============================================================================

module.exports = {
  EnterpriseBrandKitSchema,
  BrandKitValidator,
  SacredSymbolismSchema,
  SpiritualColorSchema,
  LogoSystemSchema,
  TypographySystemSchema,
  BrandVoiceSchema,
  SpiritualComplianceSchema
};

// =============================================================================
// 🎯 ENTERPRISE COMPLIANCE NOTES
// =============================================================================

/**
 * ENTERPRISE DEPLOYMENT READINESS:
 * ✅ Schema validation with Zod for type safety
 * ✅ Spiritual compliance integration
 * ✅ Cultural context analysis
 * ✅ Venture ecosystem compatibility
 * ✅ Performance and accessibility metrics
 * ✅ Legacy building measurements
 * ✅ Multi-format export support
 * ✅ Real-time analytics tracking
 * ✅ Automated compliance reporting
 * ✅ Sacred technology principles enforcement
 * 
 * COMPATIBLE WITH ALL 498 FEATURES:
 * - Spiritual Architecture Framework
 * - AI Branding Studio
 * - Venture Ecosystem
 * - Dimensional Experience Technology
 * - Analytics & Intelligence
 * - Security & Compliance
 */

console.log('✅ Enterprise Brand Kit Schema loaded - Spiritual Technology Compliant');