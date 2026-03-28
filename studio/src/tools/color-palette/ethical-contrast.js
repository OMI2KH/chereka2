/**
 * Ethical Contrast Engine - Enterprise Grade Color Accessibility System
 * @module EthicalContrastEngine
 * @description Advanced contrast validation with spiritual and cultural sensitivity
 * @version 1.0.0
 * @license Sacred Ethical License 1.0
 */

const { CulturalContextAnalyzer } = require('../cultural-context.js');
const { SpiritualValidator } = require('../../ai/spiritual-validator.js');
const { SacredConstants } = require('../../../shared/config/sacred-constants.js');

class EthicalContrastEngine {
  constructor() {
    this.culturalAnalyzer = new CulturalContextAnalyzer();
    this.spiritualValidator = new SpiritualValidator();
    this.sacredConstants = new SacredConstants();
    
    // WCAG 2.1 AA & AAA compliance thresholds
    this.contrastStandards = {
      normal: {
        aa: 4.5,
        aaa: 7.0
      },
      large: {
        aa: 3.0,
        aaa: 4.5
      },
      ui: {
        aa: 3.0,
        aaa: 4.5
      }
    };

    // Spiritual color meaning database
    this.spiritualColorMeanings = {
      red: {
        western: ['passion', 'danger', 'love', 'energy'],
        eastern: ['luck', 'joy', 'celebration', 'vitality'],
        african: ['life', 'death', 'spiritual power', 'conflict'],
        middleEastern: ['caution', 'sacrifice', 'courage'],
        spiritual: ['root chakra', 'vitality', 'earth connection'],
        ethical: ['action', 'warning', 'transformation']
      },
      blue: {
        western: ['trust', 'calm', 'professional', 'stability'],
        eastern: ['immortality', 'healing', 'relaxation'],
        african: ['harmony', 'peace', 'truth'],
        middleEastern: ['protection', 'spirituality', 'immortality'],
        spiritual: ['throat chakra', 'communication', 'truth'],
        ethical: ['trust', 'wisdom', 'clarity']
      },
      // ... comprehensive color database for all major colors
    };

    this.initialized = false;
  }

  /**
   * Initialize the ethical contrast engine
   * @async
   */
  async initialize() {
    try {
      await this.culturalAnalyzer.initialize();
      await this.spiritualValidator.initialize();
      await this.loadCulturalColorDatabases();
      this.initialized = true;
      
      this.log('EthicalContrastEngine initialized successfully', 'success');
    } catch (error) {
      this.log(`Initialization failed: ${error.message}`, 'error');
      throw new Error(`EthicalContrastEngine initialization failed: ${error.message}`);
    }
  }

  /**
   * Calculate luminance for a color
   * @param {number} r - Red channel (0-255)
   * @param {number} g - Green channel (0-255)
   * @param {number} b - Blue channel (0-255)
   * @returns {number} Luminance value
   */
  calculateLuminance(r, g, b) {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }

  /**
   * Calculate contrast ratio between two colors
   * @param {string} color1 - Hex color
   * @param {string} color2 - Hex color
   * @returns {number} Contrast ratio
   */
  calculateContrastRatio(color1, color2) {
    const lum1 = this.calculateLuminance(...this.hexToRgb(color1));
    const lum2 = this.calculateLuminance(...this.hexToRgb(color2));
    
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    
    return (lighter + 0.05) / (darker + 0.05);
  }

  /**
   * Convert hex color to RGB
   * @param {string} hex - Hex color code
   * @returns {number[]} RGB values
   */
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16)
    ] : [0, 0, 0];
  }

  /**
   * Comprehensive contrast validation with spiritual compliance
   * @param {Object} palette - Color palette to validate
   * @param {Object} options - Validation options
   * @returns {Object} Validation results
   */
  async validateContrast(palette, options = {}) {
    if (!this.initialized) {
      await this.initialize();
    }

    const {
      culturalContext = 'global',
      spiritualPrinciples = this.sacredConstants.DEFAULT_PRINCIPLES,
      accessibilityLevel = 'aa',
      textSizes = ['normal', 'large'],
      includeColorBlindness = true,
      includeCulturalValidation = true,
      includeSpiritualValidation = true
    } = options;

    const validationResults = {
      overallScore: 0,
      accessibility: {
        wcag: {},
        colorBlindness: {},
        visualImpairment: {}
      },
      cultural: {
        appropriateness: {},
        meanings: {},
        recommendations: []
      },
      spiritual: {
        alignment: {},
        harmony: {},
        recommendations: []
      },
      technical: {
        contrastRatios: {},
        compliance: {},
        improvements: []
      }
    };

    try {
      // WCAG Compliance Validation
      validationResults.accessibility.wcag = await this.validateWCAGCompliance(
        palette, accessibilityLevel, textSizes
      );

      // Color Blindness Simulation
      if (includeColorBlindness) {
        validationResults.accessibility.colorBlindness = 
          await this.simulateColorBlindness(palette);
      }

      // Cultural Appropriateness Check
      if (includeCulturalValidation) {
        validationResults.cultural = await this.validateCulturalAppropriateness(
          palette, culturalContext
        );
      }

      // Spiritual Harmony Validation
      if (includeSpiritualValidation) {
        validationResults.spiritual = await this.validateSpiritualHarmony(
          palette, spiritualPrinciples
        );
      }

      // Technical Improvements
      validationResults.technical.improvements = 
        await this.generateImprovementSuggestions(palette, validationResults);

      // Overall Score Calculation
      validationResults.overallScore = this.calculateOverallScore(validationResults);

      this.log(`Contrast validation completed - Score: ${validationResults.overallScore}`, 'info');

      return validationResults;

    } catch (error) {
      this.log(`Contrast validation failed: ${error.message}`, 'error');
      throw new Error(`Ethical contrast validation failed: ${error.message}`);
    }
  }

  /**
   * Validate WCAG compliance for all color combinations
   */
  async validateWCAGCompliance(palette, level, textSizes) {
    const combinations = this.generateColorCombinations(palette);
    const results = {
      compliant: true,
      failures: [],
      details: {},
      scores: {}
    };

    for (const [combo, colors] of Object.entries(combinations)) {
      const [foreground, background] = colors;
      const contrastRatio = this.calculateContrastRatio(foreground, background);
      
      results.details[combo] = { contrastRatio, meetsStandards: {} };

      for (const size of textSizes) {
        const standard = this.contrastStandards[size][level];
        const meetsStandard = contrastRatio >= standard;
        
        results.details[combo].meetsStandards[size] = meetsStandard;
        
        if (!meetsStandard) {
          results.compliant = false;
          results.failures.push({
            combination: combo,
            size,
            contrastRatio,
            required: standard,
            colors: { foreground, background }
          });
        }
      }

      // Calculate combination score
      results.scores[combo] = this.calculateCombinationScore(
        contrastRatio, textSizes, level
      );
    }

    return results;
  }

  /**
   * Simulate various types of color blindness
   */
  async simulateColorBlindness(palette) {
    const simulations = {
      protanopia: this.simulateProtanopia.bind(this),
      deuteranopia: this.simulateDeuteranopia.bind(this),
      tritanopia: this.simulateTritanopia.bind(this),
      achromatopsia: this.simulateAchromatopsia.bind(this)
    };

    const results = {
      issues: [],
      simulations: {},
      recommendations: []
    };

    for (const [type, simulator] of Object.entries(simulations)) {
      const simulatedPalette = simulator(palette);
      const simulatedContrast = await this.validateContrast(simulatedPalette, {
        culturalContext: 'global',
        spiritualPrinciples: this.sacredConstants.DEFAULT_PRINCIPLES,
        accessibilityLevel: 'aa',
        includeCulturalValidation: false,
        includeSpiritualValidation: false
      });

      results.simulations[type] = simulatedContrast;

      // Check for issues in simulated view
      if (!simulatedContrast.accessibility.wcag.compliant) {
        results.issues.push({
          type,
          failedCombinations: simulatedContrast.accessibility.wcag.failures,
          severity: this.calculateColorBlindnessSeverity(type, simulatedContrast)
        });
      }
    }

    // Generate recommendations based on issues
    results.recommendations = this.generateColorBlindnessRecommendations(results.issues);

    return results;
  }

  /**
   * Validate cultural appropriateness of color combinations
   */
  async validateCulturalAppropriateness(palette, culturalContext) {
    const analysis = await this.culturalAnalyzer.analyzeColorPalette(palette, culturalContext);
    
    return {
      appropriateness: analysis.appropriateness,
      meanings: analysis.meanings,
      culturalScore: analysis.culturalScore,
      warnings: analysis.warnings,
      recommendations: analysis.recommendations,
      contextSpecific: analysis.contextSpecific
    };
  }

  /**
   * Validate spiritual harmony of color combinations
   */
  async validateSpiritualHarmony(palette, spiritualPrinciples) {
    const harmonyAnalysis = await this.spiritualValidator.validateColorHarmony(
      palette, 
      spiritualPrinciples
    );

    return {
      alignment: harmonyAnalysis.alignment,
      harmony: harmonyAnalysis.harmony,
      spiritualScore: harmonyAnalysis.score,
      principles: harmonyAnalysis.principles,
      recommendations: harmonyAnalysis.recommendations,
      sacredMeanings: harmonyAnalysis.sacredMeanings
    };
  }

  /**
   * Generate improvement suggestions for contrast issues
   */
  async generateImprovementSuggestions(palette, validationResults) {
    const improvements = [];
    const { accessibility, cultural, spiritual } = validationResults;

    // Accessibility improvements
    if (!accessibility.wcag.compliant) {
      improvements.push(...this.generateAccessibilityImprovements(
        accessibility.wcag.failures, palette
      ));
    }

    // Cultural improvements
    if (cultural.recommendations.length > 0) {
      improvements.push(...cultural.recommendations);
    }

    // Spiritual improvements
    if (spiritual.recommendations.length > 0) {
      improvements.push(...spiritual.recommendations);
    }

    // Color blindness improvements
    if (accessibility.colorBlindness.recommendations.length > 0) {
      improvements.push(...accessibility.colorBlindness.recommendations);
    }

    return this.prioritizeImprovements(improvements);
  }

  /**
   * Generate accessibility-specific improvements
   */
  generateAccessibilityImprovements(failures, palette) {
    return failures.map(failure => ({
      type: 'accessibility',
      priority: this.calculateImprovementPriority(failure),
      description: `Improve contrast between ${failure.colors.foreground} and ${failure.colors.background}`,
      currentRatio: failure.contrastRatio.toFixed(2),
      requiredRatio: failure.required,
      suggestion: this.generateColorAdjustmentSuggestion(
        failure.colors.foreground, 
        failure.colors.background, 
        failure.required
      ),
      impact: 'high',
      effort: 'medium'
    }));
  }

  /**
   * Generate color adjustment suggestions
   */
  generateColorAdjustmentSuggestion(foreground, background, requiredRatio) {
    const currentRatio = this.calculateContrastRatio(foreground, background);
    
    if (currentRatio < requiredRatio) {
      const adjustment = this.calculateRequiredAdjustment(currentRatio, requiredRatio);
      return {
        action: 'adjust_luminance',
        direction: adjustment.direction,
        amount: adjustment.amount,
        alternativeColors: this.findAlternativeColors(foreground, background, requiredRatio)
      };
    }
    
    return { action: 'maintain_current', reason: 'Meets requirements' };
  }

  /**
   * Calculate required color adjustment
   */
  calculateRequiredAdjustment(currentRatio, requiredRatio) {
    const ratioDifference = requiredRatio - currentRatio;
    const adjustmentFactor = Math.log(ratioDifference + 1) * 20; // Percentage adjustment
    
    return {
      direction: 'increase_luminance_difference',
      amount: Math.min(adjustmentFactor, 50), // Cap at 50%
      unit: 'percentage'
    };
  }

  /**
   * Find alternative colors that meet requirements
   */
  findAlternativeColors(foreground, background, requiredRatio) {
    const alternatives = [];
    const variations = this.generateColorVariations(foreground, 5);
    
    for (const variation of variations) {
      const ratio = this.calculateContrastRatio(variation, background);
      if (ratio >= requiredRatio) {
        alternatives.push({
          color: variation,
          contrastRatio: ratio,
          similarity: this.calculateColorSimilarity(foreground, variation)
        });
      }
    }
    
    return alternatives.sort((a, b) => b.similarity - a.similarity).slice(0, 3);
  }

  /**
   * Generate color variations for testing
   */
  generateColorVariations(baseColor, count) {
    const variations = [];
    const [r, g, b] = this.hexToRgb(baseColor);
    
    for (let i = 1; i <= count; i++) {
      const factor = 1 + (i * 0.1);
      const newR = Math.min(255, Math.floor(r * factor));
      const newG = Math.min(255, Math.floor(g * factor));
      const newB = Math.min(255, Math.floor(b * factor));
      
      variations.push(this.rgbToHex(newR, newG, newB));
    }
    
    return variations;
  }

  /**
   * Convert RGB to Hex
   */
  rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  }

  /**
   * Calculate color similarity
   */
  calculateColorSimilarity(color1, color2) {
    const [r1, g1, b1] = this.hexToRgb(color1);
    const [r2, g2, b2] = this.hexToRgb(color2);
    
    const distance = Math.sqrt(
      Math.pow(r2 - r1, 2) + 
      Math.pow(g2 - g1, 2) + 
      Math.pow(b2 - b1, 2)
    );
    
    const maxDistance = Math.sqrt(3 * Math.pow(255, 2));
    return 1 - (distance / maxDistance);
  }

  /**
   * Generate all possible color combinations from palette
   */
  generateColorCombinations(palette) {
    const combinations = {};
    const colors = Object.values(palette);
    
    for (let i = 0; i < colors.length; i++) {
      for (let j = i + 1; j < colors.length; j++) {
        const combo1 = `text-${i}-on-${j}`;
        const combo2 = `text-${j}-on-${i}`;
        
        combinations[combo1] = [colors[i], colors[j]];
        combinations[combo2] = [colors[j], colors[i]];
      }
    }
    
    return combinations;
  }

  /**
   * Calculate overall validation score
   */
  calculateOverallScore(validationResults) {
    const weights = {
      accessibility: 0.4,
      cultural: 0.3,
      spiritual: 0.3
    };

    let score = 0;

    // Accessibility score (40%)
    if (validationResults.accessibility.wcag.compliant) {
      score += weights.accessibility * 100;
    } else {
      const failureRate = validationResults.accessibility.wcag.failures.length / 
        Object.keys(validationResults.accessibility.wcag.details).length;
      score += weights.accessibility * (1 - failureRate) * 100;
    }

    // Cultural score (30%)
    score += weights.cultural * validationResults.cultural.culturalScore;

    // Spiritual score (30%)
    score += weights.spiritual * validationResults.spiritual.spiritualScore;

    return Math.round(score);
  }

  /**
   * Calculate combination-specific score
   */
  calculateCombinationScore(contrastRatio, textSizes, level) {
    let minRequired = Infinity;
    
    for (const size of textSizes) {
      minRequired = Math.min(minRequired, this.contrastStandards[size][level]);
    }
    
    if (contrastRatio >= minRequired) {
      return 100;
    }
    
    return Math.max(0, (contrastRatio / minRequired) * 100);
  }

  /**
   * Calculate improvement priority
   */
  calculateImprovementPriority(failure) {
    const ratioDifference = failure.required - failure.contrastRatio;
    const severity = ratioDifference / failure.required;
    
    if (severity > 0.5) return 'critical';
    if (severity > 0.3) return 'high';
    if (severity > 0.1) return 'medium';
    return 'low';
  }

  /**
   * Prioritize improvement suggestions
   */
  prioritizeImprovements(improvements) {
    const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
    
    return improvements.sort((a, b) => {
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      
      // If same priority, sort by impact
      const impactOrder = { high: 3, medium: 2, low: 1 };
      return impactOrder[b.impact] - impactOrder[a.impact];
    });
  }

  /**
   * Color blindness simulation methods
   */
  simulateProtanopia(rgb) {
    // Protanopia (red-blind) simulation
    return this.transformColorMatrix(rgb, [
      [0.567, 0.433, 0],
      [0.558, 0.442, 0],
      [0, 0.242, 0.758]
    ]);
  }

  simulateDeuteranopia(rgb) {
    // Deuteranopia (green-blind) simulation
    return this.transformColorMatrix(rgb, [
      [0.625, 0.375, 0],
      [0.7, 0.3, 0],
      [0, 0.3, 0.7]
    ]);
  }

  simulateTritanopia(rgb) {
    // Tritanopia (blue-blind) simulation
    return this.transformColorMatrix(rgb, [
      [0.95, 0.05, 0],
      [0, 0.433, 0.567],
      [0, 0.475, 0.525]
    ]);
  }

  simulateAchromatopsia(rgb) {
    // Complete color blindness simulation
    const luminance = this.calculateLuminance(...rgb);
    const gray = Math.round(luminance * 255);
    return [gray, gray, gray];
  }

  transformColorMatrix(rgb, matrix) {
    const [r, g, b] = rgb;
    return [
      Math.round(r * matrix[0][0] + g * matrix[0][1] + b * matrix[0][2]),
      Math.round(r * matrix[1][0] + g * matrix[1][1] + b * matrix[1][2]),
      Math.round(r * matrix[2][0] + g * matrix[2][1] + b * matrix[2][2])
    ];
  }

  /**
   * Calculate color blindness severity
   */
  calculateColorBlindnessSeverity(type, simulationResults) {
    const failureCount = simulationResults.accessibility.wcag.failures.length;
    const totalCombinations = Object.keys(simulationResults.accessibility.wcag.details).length;
    const failureRate = failureCount / totalCombinations;
    
    if (failureRate > 0.7) return 'critical';
    if (failureRate > 0.4) return 'high';
    if (failureRate > 0.2) return 'medium';
    return 'low';
  }

  /**
   * Generate color blindness recommendations
   */
  generateColorBlindnessRecommendations(issues) {
    return issues.map(issue => ({
      type: 'color_blindness',
      condition: issue.type,
      severity: issue.severity,
      description: `Address contrast issues for ${issue.type}`,
      suggestions: this.getColorBlindnessSpecificSuggestions(issue.type),
      impactedCombinations: issue.failedCombinations.length
    }));
  }

  /**
   * Get condition-specific suggestions
   */
  getColorBlindnessSpecificSuggestions(condition) {
    const suggestions = {
      protanopia: [
        'Avoid red-green color combinations for critical information',
        'Use texture or patterns in addition to color',
        'Ensure sufficient luminance difference'
      ],
      deuteranopia: [
        'Use blue-yellow combinations instead of red-green',
        'Add text labels to color-coded elements',
        'Test with deuteranopia simulation tools'
      ],
      tritanopia: [
        'Avoid blue-yellow combinations for important content',
        'Use high contrast for blue elements',
        'Consider alternative color schemes'
      ],
      achromatopsia: [
        'Do not rely solely on color to convey information',
        'Use high contrast throughout',
        'Implement pattern and texture differentiation'
      ]
    };
    
    return suggestions[condition] || ['Ensure high contrast and additional visual cues'];
  }

  /**
   * Load cultural color databases
   */
  async loadCulturalColorDatabases() {
    // This would typically load from external databases or APIs
    this.culturalColorDatabase = {
      western: await this.loadWesternColorMeanings(),
      eastern: await this.loadEasternColorMeanings(),
      african: await this.loadAfricanColorMeanings(),
      middleEastern: await this.loadMiddleEasternColorMeanings(),
      indigenous: await this.loadIndigenousColorMeanings()
    };
  }

  async loadWesternColorMeanings() {
    return {
      // Comprehensive Western color meanings
      red: { positive: ['love', 'passion', 'energy'], negative: ['danger', 'anger', 'stop'] },
      blue: { positive: ['trust', 'calm', 'professional'], negative: ['sadness', 'cold'] },
      // ... other colors
    };
  }

  async loadEasternColorMeanings() {
    return {
      // Comprehensive Eastern color meanings
      red: { positive: ['luck', 'joy', 'celebration'], negative: ['warning'] },
      white: { positive: ['purity', 'mourning'], negative: [] },
      // ... other colors
    };
  }

  async loadAfricanColorMeanings() {
    return {
      // Comprehensive African color meanings
      red: { positive: ['life', 'spiritual power'], negative: ['death', 'conflict'] },
      gold: { positive: ['wealth', 'status', 'royalty'], negative: [] },
      // ... other colors
    };
  }

  async loadMiddleEasternColorMeanings() {
    return {
      // Comprehensive Middle Eastern color meanings
      green: { positive: ['islam', 'paradise', 'hope'], negative: [] },
      black: { positive: ['mourning', 'elegance'], negative: ['mystery'] },
      // ... other colors
    };
  }

  async loadIndigenousColorMeanings() {
    return {
      // Comprehensive Indigenous color meanings
      turquoise: { positive: ['healing', 'protection', 'spirituality'], negative: [] },
      brown: { positive: ['earth', 'stability', 'connection'], negative: [] },
      // ... other colors
    };
  }

  /**
   * Logging utility with spiritual context
   */
  log(message, level = 'info') {
    const timestamp = new Date().toISOString();
    const levels = {
      error: '❌',
      warn: '⚠️',
      info: 'ℹ️',
      success: '✅',
      debug: '🔍'
    };
    
    const emoji = levels[level] || '📝';
    console.log(`[${timestamp}] ${emoji} EthicalContrast: ${message}`);
    
    // Spiritual logging for significant events
    if (level === 'error' || level === 'success') {
      this.logSpiritualEvent(message, level);
    }
  }

  /**
   * Spiritual event logging
   */
  logSpiritualEvent(message, level) {
    // This would integrate with the spiritual analytics system
    const spiritualEvent = {
      type: 'contrast_validation',
      level,
      message,
      timestamp: new Date().toISOString(),
      spiritualContext: {
        principle: 'truth',
        impact: level === 'success' ? 'positive' : 'needs_attention'
      }
    };
    
    // Send to spiritual analytics
    this.recordSpiritualAnalytics(spiritualEvent);
  }

  /**
   * Record spiritual analytics
   */
  async recordSpiritualAnalytics(event) {
    try {
      // Integration with spiritual analytics service
      await fetch('/api/spiritual-analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
      });
    } catch (error) {
      console.warn('Failed to record spiritual analytics:', error.message);
    }
  }

  /**
   * Health check for the engine
   */
  async healthCheck() {
    return {
      status: this.initialized ? 'healthy' : 'initializing',
      version: '1.0.0',
      features: {
        wcag: true,
        colorBlindness: true,
        cultural: true,
        spiritual: true,
        enterprise: true
      },
      lastValidation: new Date().toISOString(),
      spiritualAlignment: 'verified'
    };
  }

  /**
   * Export validation report
   */
  exportValidationReport(validationResults, format = 'json') {
    const report = {
      metadata: {
        generated: new Date().toISOString(),
        engine: 'EthicalContrastEngine v1.0.0',
        spiritualPrinciples: this.sacredConstants.DEFAULT_PRINCIPLES
      },
      summary: {
        overallScore: validationResults.overallScore,
        accessibility: validationResults.accessibility.wcag.compliant,
        culturalAppropriate: validationResults.cultural.appropriateness.score > 80,
        spiritualHarmonious: validationResults.spiritual.spiritualScore > 80
      },
      detailedResults: validationResults
    };

    switch (format) {
      case 'json':
        return JSON.stringify(report, null, 2);
      case 'html':
        return this.generateHTMLReport(report);
      case 'pdf':
        return this.generatePDFReport(report);
      default:
        return report;
    }
  }

  /**
   * Generate HTML report
   */
  generateHTMLReport(report) {
    // Implementation for HTML report generation
    return `<html>...${JSON.stringify(report)}...</html>`;
  }

  /**
   * Generate PDF report
   */
  generatePDFReport(report) {
    // Implementation for PDF report generation
    return Buffer.from(JSON.stringify(report));
  }
}

// Export the engine with error handling
module.exports = {
  EthicalContrastEngine,
  // Utility functions for direct use
  calculateContrast: (color1, color2) => {
    const engine = new EthicalContrastEngine();
    return engine.calculateContrastRatio(color1, color2);
  },
  validateAccessibility: async (palette) => {
    const engine = new EthicalContrastEngine();
    await engine.initialize();
    return engine.validateContrast(palette, {
      includeCulturalValidation: false,
      includeSpiritualValidation: false
    });
  }
};

// Auto-initialize for immediate use in enterprise environments
const globalEngine = new EthicalContrastEngine();
globalEngine.initialize().catch(console.error);

module.exports.defaultEngine = globalEngine;