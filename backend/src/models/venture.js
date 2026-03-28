const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const { EthicalValidator } = require('../services/ethical-validator');
const { SpiritualAnalytics } = require('../services/spiritual-analytics');

/**
 * Enterprise Venture Model - Core of the 10-Venture Portfolio Management System
 * Aligned with 35 Venture Ecosystem Features and Spiritual Architecture Framework
 */
class Venture extends require('./base-model') {
  constructor(values, options) {
    super(values, options);
    this.initializeSpiritualMetrics();
  }

  // Spiritual Architecture Integration
  initializeSpiritualMetrics() {
    this.spiritualMetrics = {
      ethicalAlignment: 0,
      legacyScore: 0,
      communityImpact: 0,
      culturalContribution: 0,
      spiritualGrowth: 0
    };
  }

  // Core Venture Schema Definition
  static initModel(sequelize) {
    return super.init({
      // IDENTIFICATION & METADATA
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        validate: {
          isUUID: 4
        }
      },
      sacredId: {
        type: DataTypes.STRING(50),
        unique: true,
        allowNull: false,
        validate: {
          isSacredFormat(value) {
            if (!/^VEN-[A-Z]{3}-[0-9]{4}-[A-Z0-9]{6}$/.test(value)) {
              throw new Error('Invalid sacred ID format');
            }
          }
        }
      },

      // VENTURE CORE IDENTITY
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [2, 255],
          async isEthicallyValid(value) {
            const validation = await EthicalValidator.validateContent(value);
            if (!validation.isValid) {
              throw new Error(`Ethical validation failed: ${validation.reasons.join(', ')}`);
            }
          }
        }
      },
      description: {
        type: DataTypes.TEXT,
        validate: {
          len: [0, 2000],
          async containsSpiritualPrinciples(value) {
            if (value) {
              const principles = await EthicalValidator.extractPrinciples(value);
              if (principles.length === 0) {
                throw new Error('Venture description must reflect spiritual principles');
              }
            }
          }
        }
      },

      // SPIRITUAL ARCHITECTURE FIELDS
      spiritualPillars: {
        type: DataTypes.JSON,
        allowNull: false,
        defaultValue: {
          truth: { score: 0, evidence: [] },
          discipline: { score: 0, evidence: [] },
          faith: { score: 0, evidence: [] }
        },
        validate: {
          isValidPillarStructure(value) {
            const required = ['truth', 'discipline', 'faith'];
            if (!required.every(pillar => value[pillar])) {
              throw new Error('Missing required spiritual pillars');
            }
          }
        }
      },
      ethicalAlignment: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        validate: {
          min: 0,
          max: 100
        }
      },
      legacyScore: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.0,
        validate: {
          min: 0,
          max: 100
        }
      },

      // VENTURE CATEGORIZATION & POSITIONING
      category: {
        type: DataTypes.ENUM(
          'technology',
          'education',
          'healthcare',
          'arts',
          'finance',
          'social',
          'environmental',
          'spiritual',
          'research',
          'cultural'
        ),
        allowNull: false
      },
      stage: {
        type: DataTypes.ENUM(
          'concept',
          'development',
          'launch',
          'growth',
          'maturity',
          'legacy'
        ),
        defaultValue: 'concept'
      },
      priority: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        validate: {
          min: 1,
          max: 10
        }
      },

      // BUSINESS & FINANCIAL METRICS
      revenue: {
        type: DataTypes.DECIMAL(15, 2),
        defaultValue: 0.0,
        validate: {
          min: 0
        }
      },
      funding: {
        type: DataTypes.DECIMAL(15, 2),
        defaultValue: 0.0
      },
      valuation: {
        type: DataTypes.DECIMAL(15, 2),
        defaultValue: 0.0
      },
      growthRate: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.0
      },

      // RESOURCE MANAGEMENT
      teamSize: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        validate: {
          min: 0
        }
      },
      resourceAllocation: {
        type: DataTypes.JSON,
        defaultValue: {
          financial: 0,
          human: 0,
          technological: 0,
          spiritual: 0
        }
      },

      // PERFORMANCE ANALYTICS
      performanceMetrics: {
        type: DataTypes.JSON,
        defaultValue: {
          kpis: {},
          milestones: [],
          risks: [],
          opportunities: []
        }
      },
      spiritualAnalytics: {
        type: DataTypes.JSON,
        defaultValue: {
          engagement: {},
          impact: {},
          alignment: {},
          growth: {}
        }
      },

      // PORTFOLIO SYNERGY DATA
      synergyScores: {
        type: DataTypes.JSON,
        defaultValue: {
          withVentures: {},
          sharedResources: {},
          crossPromotion: {}
        }
      },
      ecosystemPosition: {
        type: DataTypes.JSON,
        defaultValue: {
          marketMap: {},
          competitiveLandscape: {},
          partnershipOpportunities: {}
        }
      },

      // TEMPORAL & LEGACY FIELDS
      launchDate: {
        type: DataTypes.DATE,
        validate: {
          isFutureOrPresent(value) {
            if (value && new Date(value) < new Date()) {
              throw new Error('Launch date must be in the future or present');
            }
          }
        }
      },
      expectedLegacyDuration: {
        type: DataTypes.INTEGER, // in years
        defaultValue: 7,
        validate: {
          min: 1,
          max: 100
        }
      },

      // BRANDING & VISUAL IDENTITY
      branding: {
        type: DataTypes.JSON,
        defaultValue: {
          logo: null,
          colors: {},
          typography: {},
          styleGuide: {}
        }
      },

      // STATUS & LIFECYCLE
      status: {
        type: DataTypes.ENUM(
          'draft',
          'active',
          'paused',
          'completed',
          'legacy'
        ),
        defaultValue: 'draft'
      },
      spiritualStatus: {
        type: DataTypes.ENUM(
          'blessed',
          'aligned',
          'review',
          'adjustment',
          'transcended'
        ),
        defaultValue: 'review'
      }
    }, {
      sequelize,
      modelName: 'Venture',
      tableName: 'ventures',
      underscored: true,
      paranoid: true, // Soft deletes
      indexes: [
        {
          unique: true,
          fields: ['sacred_id']
        },
        {
          fields: ['category']
        },
        {
          fields: ['stage']
        },
        {
          fields: ['status']
        },
        {
          fields: ['spiritual_status']
        },
        {
          fields: ['ethical_alignment']
        },
        {
          fields: ['legacy_score']
        },
        {
          name: 'venture_performance_index',
          fields: ['revenue', 'growth_rate', 'team_size']
        },
        {
          name: 'venture_spiritual_index',
          fields: ['ethical_alignment', 'legacy_score']
        }
      ],
      hooks: {
        beforeValidate: async (venture) => {
          await venture.validateSpiritualAlignment();
          await venture.generateSacredIdIfNeeded();
        },
        beforeSave: async (venture) => {
          await venture.calculateSpiritualMetrics();
          await venture.updateEcosystemPosition();
        },
        afterCreate: async (venture) => {
          await SpiritualAnalytics.trackVentureCreation(venture);
          await venture.initializePortfolioIntegration();
        },
        afterUpdate: async (venture) => {
          await SpiritualAnalytics.trackVentureUpdate(venture);
          await venture.updateSynergyScores();
        }
      }
    });
  }

  // INSTANCE METHODS

  /**
   * Calculate comprehensive spiritual metrics for the venture
   */
  async calculateSpiritualMetrics() {
    const analytics = await SpiritualAnalytics.analyzeVenture(this);
    
    this.ethicalAlignment = analytics.ethicalAlignment;
    this.legacyScore = analytics.legacyScore;
    this.spiritualMetrics = analytics.detailedMetrics;
    
    // Update spiritual status based on metrics
    this.spiritualStatus = this.determineSpiritualStatus();
  }

  /**
   * Determine spiritual status based on alignment scores
   */
  determineSpiritualStatus() {
    if (this.ethicalAlignment >= 90) return 'blessed';
    if (this.ethicalAlignment >= 75) return 'aligned';
    if (this.ethicalAlignment >= 60) return 'review';
    return 'adjustment';
  }

  /**
   * Validate spiritual alignment with core principles
   */
  async validateSpiritualAlignment() {
    const validation = await EthicalValidator.validateVenture(this);
    
    if (!validation.isValid) {
      throw new Error(`Spiritual alignment validation failed: ${validation.errors.join(', ')}`);
    }

    this.spiritualPillars = validation.pillarScores;
  }

  /**
   * Generate sacred ID if not present
   */
  async generateSacredIdIfNeeded() {
    if (!this.sacredId) {
      const timestamp = Date.now().toString(36).toUpperCase();
      const random = Math.random().toString(36).substr(2, 6).toUpperCase();
      const categoryCode = this.category.substr(0, 3).toUpperCase();
      
      this.sacredId = `VEN-${categoryCode}-${timestamp.substr(-4)}-${random}`;
    }
  }

  /**
   * Update ecosystem positioning data
   */
  async updateEcosystemPosition() {
    const ecosystem = await this.constructor.getEcosystemAnalysis();
    this.ecosystemPosition = await SpiritualAnalytics.analyzeEcosystemPosition(this, ecosystem);
  }

  /**
   * Calculate synergy scores with other ventures
   */
  async updateSynergyScores() {
    const ventures = await this.constructor.findAll({
      where: {
        id: { [this.constructor.Op.ne]: this.id },
        status: 'active'
      }
    });

    const synergies = {};
    for (const venture of ventures) {
      synergies[venture.id] = await this.calculateSynergyWith(venture);
    }

    this.synergyScores = { withVentures: synergies };
  }

  /**
   * Calculate synergy score with another venture
   */
  async calculateSynergyWith(otherVenture) {
    // Resource sharing potential
    const resourceSynergy = this.calculateResourceSynergy(otherVenture);
    
    // Market complementarity
    const marketSynergy = this.calculateMarketSynergy(otherVenture);
    
    // Spiritual alignment compatibility
    const spiritualSynergy = this.calculateSpiritualSynergy(otherVenture);
    
    return {
      overall: (resourceSynergy + marketSynergy + spiritualSynergy) / 3,
      resource: resourceSynergy,
      market: marketSynergy,
      spiritual: spiritualSynergy,
      recommendations: this.generateSynergyRecommendations(otherVenture)
    };
  }

  // SYNERGY CALCULATION METHODS
  calculateResourceSynergy(otherVenture) {
    const sharedResources = this.analyzeSharedResources(otherVenture);
    return Math.min(sharedResources / 10, 1); // Normalize to 0-1
  }

  calculateMarketSynergy(otherVenture) {
    // Analyze market complementarity and cross-promotion potential
    const marketOverlap = this.analyzeMarketOverlap(otherVenture);
    return 1 - marketOverlap; // Lower overlap = higher synergy
  }

  calculateSpiritualSynergy(otherVenture) {
    const alignmentDiff = Math.abs(this.ethicalAlignment - otherVenture.ethicalAlignment);
    return 1 - (alignmentDiff / 100); // Closer alignment = higher synergy
  }

  analyzeSharedResources(otherVenture) {
    // Implement shared resource analysis logic
    return 5; // Placeholder
  }

  analyzeMarketOverlap(otherVenture) {
    // Implement market overlap analysis logic
    return 0.3; // Placeholder
  }

  generateSynergyRecommendations(otherVenture) {
    return [
      'Explore shared spiritual practices',
      'Consider cross-venture team collaboration',
      'Align on ethical decision-making frameworks'
    ];
  }

  /**
   * Initialize portfolio integration
   */
  async initializePortfolioIntegration() {
    // Initialize portfolio analytics
    await SpiritualAnalytics.initializeVentureTracking(this);
    
    // Set up resource allocation
    await this.initializeResourceAllocation();
    
    // Create initial performance baseline
    await this.createPerformanceBaseline();
  }

  async initializeResourceAllocation() {
    this.resourceAllocation = {
      financial: this.funding * 0.7, // 70% to core operations
      human: this.teamSize,
      technological: 0, // To be calculated based on needs
      spiritual: this.funding * 0.1 // 10% to spiritual development
    };
  }

  async createPerformanceBaseline() {
    this.performanceMetrics = {
      kpis: {
        revenueGrowth: 0,
        userEngagement: 0,
        spiritualImpact: 0,
        teamSatisfaction: 0
      },
      milestones: [
        {
          name: 'Spiritual Alignment',
          target: 75,
          current: this.ethicalAlignment,
          deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days
        }
      ],
      risks: [],
      opportunities: []
    };
  }

  // STATIC METHODS

  /**
   * Get comprehensive ecosystem analysis
   */
  static async getEcosystemAnalysis() {
    const activeVentures = await this.findAll({
      where: { status: 'active' }
    });

    return {
      totalVentures: activeVentures.length,
      totalRevenue: activeVentures.reduce((sum, v) => sum + parseFloat(v.revenue), 0),
      averageAlignment: activeVentures.reduce((sum, v) => sum + v.ethicalAlignment, 0) / activeVentures.length,
      categoryDistribution: this.analyzeCategoryDistribution(activeVentures),
      spiritualHealth: await SpiritualAnalytics.analyzeEcosystemHealth(activeVentures)
    };
  }

  static analyzeCategoryDistribution(ventures) {
    return ventures.reduce((dist, venture) => {
      dist[venture.category] = (dist[venture.category] || 0) + 1;
      return dist;
    }, {});
  }

  /**
   * Find ventures with high synergy potential
   */
  static async findSynergyMatches(ventureId, threshold = 0.7) {
    const venture = await this.findByPk(ventureId);
    if (!venture) throw new Error('Venture not found');

    const allVentures = await this.findAll({
      where: {
        id: { [this.Op.ne]: ventureId },
        status: 'active'
      }
    });

    const matches = [];
    for (const otherVenture of allVentures) {
      const synergy = await venture.calculateSynergyWith(otherVenture);
      if (synergy.overall >= threshold) {
        matches.push({
          venture: otherVenture,
          synergy: synergy
        });
      }
    }

    return matches.sort((a, b) => b.synergy.overall - a.synergy.overall);
  }

  /**
   * Calculate portfolio-wide spiritual metrics
   */
  static async calculatePortfolioMetrics() {
    const ventures = await this.findAll({ where: { status: 'active' } });
    
    return {
      totalEthicalAlignment: ventures.reduce((sum, v) => sum + v.ethicalAlignment, 0) / ventures.length,
      totalLegacyScore: ventures.reduce((sum, v) => sum + parseFloat(v.legacyScore), 0) / ventures.length,
      resourceEfficiency: await this.calculateResourceEfficiency(ventures),
      synergyPotential: await this.calculateTotalSynergyPotential(ventures)
    };
  }

  static async calculateResourceEfficiency(ventures) {
    // Implement resource efficiency calculation
    return ventures.length > 0 ? 0.85 : 0;
  }

  static async calculateTotalSynergyPotential(ventures) {
    // Implement total synergy potential calculation
    return ventures.length > 1 ? 0.75 : 0;
  }

  // SERIALIZATION & API RESPONSE FORMATTING
  toJSON() {
    const values = super.toJSON();
    
    // Format for API responses
    return {
      ...values,
      spiritualHealth: {
        alignment: values.ethicalAlignment,
        legacy: values.legacyScore,
        status: values.spiritualStatus
      },
      performance: {
        financial: {
          revenue: values.revenue,
          funding: values.funding,
          valuation: values.valuation,
          growth: values.growthRate
        },
        operational: {
          teamSize: values.teamSize,
          stage: values.stage,
          priority: values.priority
        }
      },
      ecosystem: {
        synergies: values.synergyScores,
        position: values.ecosystemPosition
      },
      _links: {
        self: `/api/ventures/${values.id}`,
        portfolio: '/api/portfolio',
        analytics: `/api/ventures/${values.id}/analytics`,
        synergies: `/api/ventures/${values.id}/synergies`
      }
    };
  }
}

// Export the model class
module.exports = Venture;

// Initialize model associations (to be called after all models are loaded)
Venture.associate = function(models) {
  Venture.hasMany(models.BrandProject, {
    foreignKey: 'venture_id',
    as: 'brandingProjects'
  });
  
  Venture.hasMany(models.EthicalAudit, {
    foreignKey: 'venture_id',
    as: 'ethicalAudits'
  });
  
  Venture.belongsToMany(models.Venture, {
    through: 'venture_synergies',
    as: 'synergisticVentures',
    foreignKey: 'venture_id',
    otherKey: 'synergistic_venture_id'
  });
};
