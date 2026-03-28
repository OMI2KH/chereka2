/**
 * Sacred Mockup Templates Seed Data
 * Enterprise-level mockup template library for Chereka Platform
 * Aligned with 32-feature Mockup Generator System
 * 
 * @version 1.0.0
 * @created 2024
 * @license Sacred Ethical License
 */

const { generateSacredId, validateEthicalContent, calculateSpiritualAlignment } = require('../src/utils/sacred-validators');

// Sacred template validation system
const validateMockupTemplate = (template) => {
  const validation = {
    ethical: validateEthicalContent(template),
    spiritual: calculateSpiritualAlignment(template),
    technical: checkTechnicalRequirements(template)
  };
  
  if (!validation.ethical.approved) {
    throw new Error(`Ethical validation failed: ${validation.ethical.reason}`);
  }
  
  return validation;
};

const checkTechnicalRequirements = (template) => {
  const requirements = [
    'dimensions', 'devices', 'formats', 'responsive', 'accessibility'
  ];
  
  return requirements.every(req => template.technical[req] !== undefined);
};

// Main mockup templates seed data
const mockupTemplates = [
  // ==================== SPIRITUAL ARCHITECTURE MOCKUPS ====================
  {
    id: generateSacredId('spiritual', 'manifesto'),
    name: 'Sacred Manifesto Display',
    category: 'spiritual-architecture',
    subcategory: 'core-philosophy',
    description: 'Elegant presentation of spiritual principles and ethical frameworks',
    tags: ['sacred', 'manifesto', 'ethical', 'spiritual', 'philosophy'],
    
    // Spiritual Compliance
    ethical: {
      alignment: 'sacred',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 98
    },
    
    // Technical Specifications
    technical: {
      dimensions: { width: 1200, height: 800, unit: 'px' },
      devices: ['desktop', 'tablet', 'mobile'],
      formats: ['web', 'print', 'presentation'],
      responsive: true,
      accessibility: 'AAA',
      performance: 'optimized'
    },
    
    // Design System
    design: {
      layout: 'sacred-geometry',
      typography: {
        primary: 'Serif Spiritual',
        secondary: 'Sans Ethical',
        sizes: { heading: '2.5rem', body: '1.1rem' }
      },
      colors: {
        primary: '#2D5016', // Sacred Green
        secondary: '#8B4513', // Earth Brown
        accent: '#D4AF37', // Spiritual Gold
        background: '#FEFDF5' // Pure White
      },
      spacing: 'golden-ratio'
    },
    
    // Content Structure
    content: {
      sections: ['hero-manifesto', 'three-pillars', 'ethical-principles', 'legacy-vision'],
      dynamic: true,
      aiPlaceholders: true,
      spiritualSymbols: true
    },
    
    // Features Integration
    features: {
      dimensionalScroll: true,
      spiritualAnimations: true,
      ethicalValidation: true,
      legacyTracking: true
    },
    
    // Export Configuration
    export: {
      formats: ['png', 'jpg', 'pdf', 'svg'],
      resolutions: ['1x', '2x', 'print'],
      presets: ['web-display', 'print-brochure', 'presentation']
    },
    
    // Metadata
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Spiritual Team',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'template')
    }
  },

  // ==================== VENTURE ECOSYSTEM MOCKUPS ====================
  {
    id: generateSacredId('venture', 'portfolio'),
    name: '10-Venture Portfolio Dashboard',
    category: 'venture-ecosystem',
    subcategory: 'portfolio-management',
    description: 'Comprehensive dashboard for managing 10-venture spiritual business portfolio',
    tags: ['venture', 'portfolio', 'dashboard', 'ecosystem', 'management'],
    
    ethical: {
      alignment: 'disciplined',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 96
    },
    
    technical: {
      dimensions: { width: 1440, height: 900, unit: 'px' },
      devices: ['desktop', 'tablet'],
      formats: ['web', 'application'],
      responsive: true,
      accessibility: 'AA',
      performance: 'high'
    },
    
    design: {
      layout: 'grid-ecosystem',
      typography: {
        primary: 'Sans Modern',
        secondary: 'Monospace Data',
        sizes: { heading: '2rem', body: '1rem' }
      },
      colors: {
        primary: '#1E3A8A', // Venture Blue
        secondary: '#065F46', // Growth Green
        accent: '#DC2626', // Performance Red
        background: '#F8FAFC' // Cloud White
      },
      spacing: 'modular-scale'
    },
    
    content: {
      sections: [
        'portfolio-overview',
        'venture-performance',
        'resource-allocation',
        'synergy-matrix',
        'growth-projections'
      ],
      dynamic: true,
      aiPlaceholders: true,
      realTimeData: true
    },
    
    features: {
      interactiveCharts: true,
      realTimeUpdates: true,
      crossVentureAnalytics: true,
      resourceOptimization: true
    },
    
    export: {
      formats: ['png', 'jpg', 'pdf'],
      resolutions: ['1x', '2x'],
      presets: ['dashboard', 'report', 'presentation']
    },
    
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Venture Team',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'venture')
    }
  },

  // ==================== AI BRANDING STUDIO MOCKUPS ====================
  {
    id: generateSacredId('branding', 'complete-kit'),
    name: 'Complete Spiritual Brand Identity Kit',
    category: 'ai-branding-studio',
    subcategory: 'complete-identity',
    description: 'Full brand identity package with logo, colors, typography, and spiritual guidelines',
    tags: ['branding', 'logo', 'identity', 'spiritual', 'complete'],
    
    ethical: {
      alignment: 'truthful',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 95
    },
    
    technical: {
      dimensions: { width: 1920, height: 1080, unit: 'px' },
      devices: ['desktop', 'tablet', 'print'],
      formats: ['web', 'print', 'brand-guide'],
      responsive: true,
      accessibility: 'AAA',
      performance: 'optimized'
    },
    
    design: {
      layout: 'brand-system',
      typography: {
        primary: 'Brand Primary',
        secondary: 'Brand Secondary',
        sizes: { heading: '3rem', body: '1.2rem' }
      },
      colors: {
        primary: '#7C3AED', // Brand Purple
        secondary: '#10B981', // Brand Green
        accent: '#F59E0B', // Brand Amber
        neutral: '#6B7280' // Brand Gray
      },
      spacing: 'brand-ratio'
    },
    
    content: {
      sections: [
        'logo-presentation',
        'color-palette',
        'typography-system',
        'spiritual-guidelines',
        'usage-examples'
      ],
      dynamic: true,
      aiPlaceholders: true,
      brandConsistency: true
    },
    
    features: {
      logoVariations: true,
      colorHarmony: true,
      typographyScales: true,
      spiritualCompliance: true
    },
    
    export: {
      formats: ['png', 'jpg', 'pdf', 'ai', 'svg'],
      resolutions: ['1x', '2x', 'print', 'vector'],
      presets: ['brand-guide', 'social-media', 'print-collateral']
    },
    
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Branding AI',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'brand')
    }
  },

  // ==================== DIMENSIONAL UX MOCKUPS ====================
  {
    id: generateSacredId('dimensional', 'scroll-experience'),
    name: '4D Scroll Spiritual Journey',
    category: 'dimensional-ux',
    subcategory: '4d-scroll',
    description: 'Immersive 4D scrolling experience with spiritual animations and depth perception',
    tags: ['4d', 'scroll', 'dimensional', 'immersive', 'spiritual'],
    
    ethical: {
      alignment: 'sacred',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 97
    },
    
    technical: {
      dimensions: { width: 1440, height: 4000, unit: 'px' }, // Long scroll
      devices: ['desktop', 'tablet'],
      formats: ['web', 'interactive'],
      responsive: true,
      accessibility: 'A',
      performance: 'optimized'
    },
    
    design: {
      layout: 'parallax-depth',
      typography: {
        primary: 'Serif Spiritual',
        secondary: 'Sans Modern',
        sizes: { heading: '4rem', body: '1.4rem' }
      },
      colors: {
        primary: '#1E40AF', // Depth Blue
        secondary: '#7DD3FC', // Light Blue
        accent: '#FBBF24', // Sun Yellow
        background: 'gradient-spiritual'
      },
      spacing: 'dynamic-scroll'
    },
    
    content: {
      sections: [
        'hero-4d',
        'spiritual-reveal',
        'dimensional-layers',
        'sacred-transition',
        'legacy-climax'
      ],
      dynamic: true,
      aiPlaceholders: true,
      interactiveElements: true
    },
    
    features: {
      parallaxScrolling: true,
      depthPerception: true,
      spiritualReveals: true,
      smoothTransitions: true
    },
    
    export: {
      formats: ['png', 'jpg', 'gif', 'mp4'],
      resolutions: ['1x', '2x'],
      presets: ['web-experience', 'promo-video', 'showcase']
    },
    
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Dimensional Team',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'dimensional')
    }
  },

  // ==================== BUSINESS & COMMERCE MOCKUPS ====================
  {
    id: generateSacredId('commerce', 'payment-system'),
    name: 'Ethical Payment & Subscription Portal',
    category: 'business-commerce',
    subcategory: 'payment-system',
    description: 'Secure and ethical payment processing with multi-currency and local Ethiopian support',
    tags: ['payment', 'commerce', 'ethical', 'subscription', 'multi-currency'],
    
    ethical: {
      alignment: 'truthful',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 94
    },
    
    technical: {
      dimensions: { width: 800, height: 1000, unit: 'px' },
      devices: ['desktop', 'tablet', 'mobile'],
      formats: ['web', 'application'],
      responsive: true,
      accessibility: 'AAA',
      performance: 'secure'
    },
    
    design: {
      layout: 'secure-portal',
      typography: {
        primary: 'Sans Secure',
        secondary: 'Monospace Code',
        sizes: { heading: '2rem', body: '1rem' }
      },
      colors: {
        primary: '#059669', // Trust Green
        secondary: '#DC2626', // Alert Red
        accent: '#D97706', // Warning Amber
        background: '#FEFCE8' // Secure Yellow
      },
      spacing: 'secure-ratio'
    },
    
    content: {
      sections: [
        'payment-selection',
        'telebirr-integration',
        'cbe-birr-support',
        'subscription-management',
        'receipt-generation'
      ],
      dynamic: true,
      aiPlaceholders: true,
      secureElements: true
    },
    
    features: {
      localPayments: true,
      subscriptionFlow: true,
      securityBadges: true,
      receiptManagement: true
    },
    
    export: {
      formats: ['png', 'jpg', 'pdf'],
      resolutions: ['1x', '2x'],
      presets: ['payment-portal', 'mobile-app', 'documentation']
    },
    
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Commerce Team',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'commerce')
    }
  },

  // ==================== AGENCY SERVICES MOCKUPS ====================
  {
    id: generateSacredId('agency', 'client-portal'),
    name: 'Spiritual Agency Client Portal',
    category: 'agency-services',
    subcategory: 'client-management',
    description: 'Comprehensive client portal for spiritual branding agency services and collaboration',
    tags: ['agency', 'client', 'portal', 'services', 'collaboration'],
    
    ethical: {
      alignment: 'disciplined',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 96
    },
    
    technical: {
      dimensions: { width: 1200, height: 800, unit: 'px' },
      devices: ['desktop', 'tablet'],
      formats: ['web', 'application'],
      responsive: true,
      accessibility: 'AA',
      performance: 'high'
    },
    
    design: {
      layout: 'professional-portal',
      typography: {
        primary: 'Sans Professional',
        secondary: 'Serif Trust',
        sizes: { heading: '2.2rem', body: '1.1rem' }
      },
      colors: {
        primary: '#3730A3', // Professional Indigo
        secondary: '#7C3AED', // Creative Purple
        accent: '#10B981', // Success Green
        background: '#F8FAFC' // Clean White
      },
      spacing: 'professional-scale'
    },
    
    content: {
      sections: [
        'client-dashboard',
        'project-collaboration',
        'service-catalog',
        'booking-system',
        'feedback-portal'
      ],
      dynamic: true,
      aiPlaceholders: true,
      collaborationTools: true
    },
    
    features: {
      projectManagement: true,
      fileSharing: true,
      realTimeChat: true,
      feedbackSystem: true
    },
    
    export: {
      formats: ['png', 'jpg', 'pdf'],
      resolutions: ['1x', '2x'],
      presets: ['client-portal', 'service-catalog', 'project-management']
    },
    
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Agency Team',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'agency')
    }
  },

  // ==================== ANALYTICS & INTELLIGENCE MOCKUPS ====================
  {
    id: generateSacredId('analytics', 'spiritual-dashboard'),
    name: 'Spiritual Analytics Intelligence Dashboard',
    category: 'analytics-intelligence',
    subcategory: 'spiritual-analytics',
    description: 'Comprehensive analytics dashboard tracking spiritual impact and business performance',
    tags: ['analytics', 'spiritual', 'dashboard', 'intelligence', 'metrics'],
    
    ethical: {
      alignment: 'truthful',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 95
    },
    
    technical: {
      dimensions: { width: 1440, height: 900, unit: 'px' },
      devices: ['desktop', 'tablet'],
      formats: ['web', 'application'],
      responsive: true,
      accessibility: 'AA',
      performance: 'high'
    },
    
    design: {
      layout: 'data-dashboard',
      typography: {
        primary: 'Sans Data',
        secondary: 'Monospace Metrics',
        sizes: { heading: '1.8rem', body: '0.9rem' }
      },
      colors: {
        primary: '#1E40AF', // Data Blue
        secondary: '#DC2626', // Alert Red
        accent: '#D97706', // Warning Amber
        background: '#0F172A' // Dark Blue
      },
      spacing: 'data-density'
    },
    
    content: {
      sections: [
        'performance-metrics',
        'spiritual-impact',
        'business-intelligence',
        'predictive-analytics',
        'legacy-tracking'
      ],
      dynamic: true,
      aiPlaceholders: true,
      realTimeData: true
    },
    
    features: {
      interactiveCharts: true,
      realTimeUpdates: true,
      predictiveAnalytics: true,
      spiritualMetrics: true
    },
    
    export: {
      formats: ['png', 'jpg', 'pdf'],
      resolutions: ['1x', '2x'],
      presets: ['executive-dashboard', 'analytics-report', 'performance-review']
    },
    
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Analytics AI',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'analytics')
    }
  },

  // ==================== MOBILE EXPERIENCE MOCKUPS ====================
  {
    id: generateSacredId('mobile', 'spiritual-app'),
    name: 'Spiritual Mobile App Experience',
    category: 'mobile-cross-platform',
    subcategory: 'mobile-app',
    description: 'Native mobile app experience with spiritual design and touch-optimized interface',
    tags: ['mobile', 'app', 'spiritual', 'touch', 'native'],
    
    ethical: {
      alignment: 'sacred',
      culturalAppropriateness: true,
      spiritualIntegrity: true,
      legacyCompatible: true,
      validationScore: 93
    },
    
    technical: {
      dimensions: { width: 390, height: 844, unit: 'px' }, // iPhone 14
      devices: ['mobile', 'tablet'],
      formats: ['mobile-app', 'pwa'],
      responsive: true,
      accessibility: 'AAA',
      performance: 'optimized'
    },
    
    design: {
      layout: 'mobile-first',
      typography: {
        primary: 'Sans Mobile',
        secondary: 'Serif Spiritual',
        sizes: { heading: '2rem', body: '1rem' }
      },
      colors: {
        primary: '#7C3AED', // App Purple
        secondary: '#10B981', // App Green
        accent: '#F59E0B', // App Amber
        background: '#FFFFFF' // Pure White
      },
      spacing: 'touch-friendly'
    },
    
    content: {
      sections: [
        'mobile-navigation',
        'spiritual-feeds',
        'touch-interactions',
        'offline-mode',
        'push-notifications'
      ],
      dynamic: true,
      aiPlaceholders: true,
      mobileOptimized: true
    },
    
    features: {
      touchGestures: true,
      offlineCapability: true,
      pushNotifications: true,
      biometricAuth: true
    },
    
    export: {
      formats: ['png', 'jpg', 'gif'],
      resolutions: ['1x', '2x', '3x'],
      presets: ['ios-app', 'android-app', 'pwa']
    },
    
    metadata: {
      created: new Date().toISOString(),
      version: '1.0.0',
      author: 'Chereka Mobile Team',
      lastUpdated: new Date().toISOString(),
      spiritualSignature: generateSacredId('blessing', 'mobile')
    }
  }
];

// Template categories for organization
const templateCategories = [
  {
    id: 'spiritual-architecture',
    name: 'Spiritual Architecture',
    description: 'Templates for sacred manifests and ethical frameworks',
    count: 15,
    spiritualAlignment: 'sacred'
  },
  {
    id: 'venture-ecosystem',
    name: 'Venture Ecosystem',
    description: 'Portfolio management and business ecosystem templates',
    count: 20,
    spiritualAlignment: 'disciplined'
  },
  {
    id: 'ai-branding-studio',
    name: 'AI Branding Studio',
    description: 'Logo, color, and brand identity templates',
    count: 25,
    spiritualAlignment: 'truthful'
  },
  {
    id: 'dimensional-ux',
    name: 'Dimensional UX',
    description: '4D scroll and immersive experience templates',
    count: 12,
    spiritualAlignment: 'sacred'
  },
  {
    id: 'business-commerce',
    name: 'Business & Commerce',
    description: 'Payment, subscription, and e-commerce templates',
    count: 18,
    spiritualAlignment: 'truthful'
  },
  {
    id: 'agency-services',
    name: 'Agency Services',
    description: 'Client portals and service delivery templates',
    count: 22,
    spiritualAlignment: 'disciplined'
  },
  {
    id: 'analytics-intelligence',
    name: 'Analytics & Intelligence',
    description: 'Dashboards and spiritual analytics templates',
    count: 16,
    spiritualAlignment: 'truthful'
  },
  {
    id: 'mobile-cross-platform',
    name: 'Mobile & Cross-Platform',
    description: 'Mobile app and responsive design templates',
    count: 14,
    spiritualAlignment: 'sacred'
  }
];

// Industry specializations
const industrySpecializations = [
  {
    id: 'spiritual-ventures',
    name: 'Spiritual Ventures',
    templates: mockupTemplates.filter(t => t.ethical.alignment === 'sacred')
  },
  {
    id: 'ethical-business',
    name: 'Ethical Business',
    templates: mockupTemplates.filter(t => t.ethical.alignment === 'truthful')
  },
  {
    id: 'legacy-enterprises',
    name: 'Legacy Enterprises',
    templates: mockupTemplates.filter(t => t.ethical.alignment === 'disciplined')
  }
];

// Validation and export
const validatedTemplates = mockupTemplates.map(template => {
  try {
    const validation = validateMockupTemplate(template);
    return {
      ...template,
      validation,
      status: 'approved',
      seeded: new Date().toISOString()
    };
  } catch (error) {
    console.error(`Template validation failed for ${template.name}:`, error.message);
    return null;
  }
}).filter(template => template !== null);

module.exports = {
  mockupTemplates: validatedTemplates,
  templateCategories,
  industrySpecializations,
  
  // Utility functions for template management
  getTemplatesByCategory: (category) => 
    validatedTemplates.filter(t => t.category === category),
  
  getTemplatesBySpiritualAlignment: (alignment) =>
    validatedTemplates.filter(t => t.ethical.alignment === alignment),
  
  getTemplatesByFeature: (feature) =>
    validatedTemplates.filter(t => t.features[feature] === true),
  
  // Statistics
  stats: {
    totalTemplates: validatedTemplates.length,
    byCategory: templateCategories.reduce((acc, cat) => {
      acc[cat.id] = validatedTemplates.filter(t => t.category === cat.id).length;
      return acc;
    }, {}),
    byAlignment: {
      sacred: validatedTemplates.filter(t => t.ethical.alignment === 'sacred').length,
      truthful: validatedTemplates.filter(t => t.ethical.alignment === 'truthful').length,
      disciplined: validatedTemplates.filter(t => t.ethical.alignment === 'disciplined').length
    },
    averageValidationScore: 
      validatedTemplates.reduce((sum, t) => sum + t.ethical.validationScore, 0) / validatedTemplates.length
  }
};
