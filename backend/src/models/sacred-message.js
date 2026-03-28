// backend/src/models/sacred-message.js

const { DataTypes, Model, Op } = require('sequelize');
const sequelize = require('../config/database').spiritualConnection;
const { EthicalValidator } = require('../services/ethical-validator');
const { SpiritualAnalytics } = require('../services/spiritual-analytics');
const { SacredService } = require('../services/sacred-service');

/**
 * Sacred Message Model - Enterprise Spiritual Messaging System
 * 
 * Core Philosophy: Messages that carry spiritual weight, ethical integrity, and legacy value
 * Three Pillars Integration: Truth, Discipline, Faith embedded in message lifecycle
 */

class SacredMessage extends Model {
  // Spiritual Validation System
  static async validateMessageContent(content, context = {}) {
    const validator = new EthicalValidator();
    
    const validationResult = await validator.validateSacredContent({
      content,
      messageType: context.messageType,
      culturalContext: context.culturalContext,
      spiritualLevel: context.spiritualLevel
    });

    if (!validationResult.isValid) {
      throw new Error(`Sacred validation failed: ${validationResult.errors.join(', ')}`);
    }

    return validationResult;
  }

  // Legacy Building Integration
  static async calculateLegacyImpact(messageData) {
    const legacyScore = await SacredService.calculateLegacyValue({
      content: messageData.content,
      messageType: messageData.messageType,
      intendedAudience: messageData.intendedAudience,
      culturalSignificance: messageData.culturalSignificance
    });

    return legacyScore;
  }

  // Three Pillars Scoring
  static async calculateThreePillarsScore(messageData) {
    const truthScore = await this.calculateTruthAlignment(messageData.content);
    const disciplineScore = await this.calculateDisciplineAlignment(messageData.structure);
    const faithScore = await this.calculateFaithAlignment(messageData.intent);

    return {
      truth: truthScore,
      discipline: disciplineScore,
      faith: faithScore,
      overall: (truthScore + disciplineScore + faithScore) / 3
    };
  }

  static async calculateTruthAlignment(content) {
    // AI-powered truth verification
    const truthMetrics = await SacredService.analyzeTruthContent(content);
    return truthMetrics.integrityScore;
  }

  static async calculateDisciplineAlignment(structure) {
    // Structural discipline analysis
    const structureAnalysis = await SacredService.analyzeMessageStructure(structure);
    return structureAnalysis.disciplineScore;
  }

  static async calculateFaithAlignment(intent) {
    // Spiritual intent analysis
    const intentAnalysis = await SacredService.analyzeSpiritualIntent(intent);
    return intentAnalysis.faithScore;
  }

  // Instance Methods
  async enhanceWithSpiritualEnergy() {
    const enhancedContent = await SacredService.enhanceMessageSpirituality({
      content: this.content,
      spiritualLevel: this.spiritualLevel,
      culturalContext: this.culturalContext
    });

    this.content = enhancedContent;
    this.spiritualEnergy = await this.calculateSpiritualEnergy();
    return this.save();
  }

  async calculateSpiritualEnergy() {
    const analytics = new SpiritualAnalytics();
    
    const energyMetrics = await analytics.analyzeSpiritualEnergy({
      content: this.content,
      messageType: this.messageType,
      threePillarsScore: this.threePillarsScore,
      legacyImpact: this.legacyImpact
    });

    return energyMetrics.overallEnergy;
  }

  // Cultural Context Preservation
  async preserveCulturalContext() {
    const culturalAnalysis = await SacredService.analyzeCulturalContext({
      content: this.content,
      sourceCulture: this.sourceCulture,
      targetCultures: this.targetCultures
    });

    this.culturalPreservationScore = culturalAnalysis.preservationScore;
    this.culturalAdaptation = culturalAnalysis.adaptationRecommendations;
    
    return this.save();
  }

  // Wisdom Transmission Framework
  async transmitAsWisdom(transmissionContext) {
    const transmission = await SacredService.prepareWisdomTransmission({
      message: this,
      transmissionType: transmissionContext.type,
      recipientLevel: transmissionContext.recipientSpiritualLevel,
      culturalAdaptation: transmissionContext.culturalAdaptation
    });

    // Log transmission for legacy tracking
    await SpiritualAnalytics.logWisdomTransmission({
      messageId: this.id,
      transmissionId: transmission.id,
      recipientContext: transmissionContext
    });

    return transmission;
  }

  // Spiritual Audit Trail
  static async getSpiritualAuditTrail(messageId) {
    return await SpiritualAnalytics.getSacredMessageAuditTrail(messageId);
  }

  // Enterprise Search with Spiritual Context
  static async searchSacredMessages(searchCriteria) {
    const {
      contentQuery,
      spiritualLevel,
      messageType,
      culturalContext,
      threePillarsMinScore,
      dateRange,
      legacyImpactMin
    } = searchCriteria;

    const whereClause = {
      [Op.and]: []
    };

    // Content-based search with spiritual context
    if (contentQuery) {
      whereClause[Op.and].push({
        [Op.or]: [
          { content: { [Op.iLike]: `%${contentQuery}%` } },
          { spiritualKeywords: { [Op.contains]: [contentQuery] } },
          { culturalKeywords: { [Op.contains]: [contentQuery] } }
        ]
      });
    }

    // Spiritual level filtering
    if (spiritualLevel) {
      whereClause[Op.and].push({
        spiritualLevel: {
          [Op.gte]: spiritualLevel
        }
      });
    }

    // Message type filtering
    if (messageType) {
      whereClause[Op.and].push({
        messageType: messageType
      });
    }

    // Cultural context filtering
    if (culturalContext) {
      whereClause[Op.and].push({
        culturalContext: {
          [Op.overlap]: Array.isArray(culturalContext) ? culturalContext : [culturalContext]
        }
      });
    }

    // Three Pillars score filtering
    if (threePillarsMinScore) {
      whereClause[Op.and].push({
        threePillarsScore: {
          overall: { [Op.gte]: threePillarsMinScore }
        }
      });
    }

    // Legacy impact filtering
    if (legacyImpactMin) {
      whereClause[Op.and].push({
        legacyImpact: {
          [Op.gte]: legacyImpactMin
        }
      });
    }

    // Date range filtering
    if (dateRange) {
      whereClause[Op.and].push({
        createdAt: {
          [Op.between]: [dateRange.start, dateRange.end]
        }
      });
    }

    return await this.findAll({
      where: whereClause,
      order: [['spiritualEnergy', 'DESC']],
      include: ['spiritualAudits', 'wisdomTransmissions']
    });
  }

  // Bulk Spiritual Validation
  static async validateMessageBatch(messages) {
    const validationResults = [];
    const batchValidator = new EthicalValidator();

    for (const message of messages) {
      try {
        const result = await batchValidator.validateSacredContentBatch(message);
        validationResults.push({
          messageId: message.id || 'new',
          isValid: result.isValid,
          scores: result.scores,
          warnings: result.warnings,
          recommendations: result.recommendations
        });
      } catch (error) {
        validationResults.push({
          messageId: message.id || 'new',
          isValid: false,
          error: error.message
        });
      }
    }

    return validationResults;
  }

  // Spiritual Growth Tracking
  async trackSpiritualGrowth(interactionData) {
    const growthMetrics = await SpiritualAnalytics.trackMessageSpiritualGrowth({
      messageId: this.id,
      interactionType: interactionData.type,
      userSpiritualLevel: interactionData.userSpiritualLevel,
      engagementDepth: interactionData.engagementDepth,
      culturalContext: interactionData.culturalContext
    });

    this.spiritualGrowthMetrics = growthMetrics;
    return this.save();
  }
}

// Model Definition with Spiritual Attributes
SacredMessage.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    comment: 'Unique spiritual message identifier'
  },

  // Core Content
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Sacred message content cannot be empty'
      },
      minLength(value) {
        if (value.length < 10) {
          throw new Error('Sacred message must contain meaningful content');
        }
      }
    }
  },

  // Spiritual Classification
  messageType: {
    type: DataTypes.ENUM(
      'wisdom', 
      'guidance', 
      'inspiration', 
      'teaching', 
      'revelation',
      'prayer',
      'blessing',
      'prophecy',
      'testimony',
      'cultural_wisdom'
    ),
    allowNull: false,
    defaultValue: 'wisdom'
  },

  spiritualLevel: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: 1,
      max: 10
    },
    comment: 'Spiritual depth level from 1-10'
  },

  // Three Pillars Integration
  threePillarsScore: {
    type: DataTypes.JSONB,
    defaultValue: {
      truth: 0,
      discipline: 0,
      faith: 0,
      overall: 0
    },
    validate: {
      isValidThreePillarsScore(value) {
        if (value.truth < 0 || value.truth > 100 ||
            value.discipline < 0 || value.discipline > 100 ||
            value.faith < 0 || value.faith > 100) {
          throw new Error('Three Pillars scores must be between 0-100');
        }
      }
    }
  },

  // Cultural Context
  culturalContext: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'Cultural contexts this message applies to'
  },

  sourceCulture: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'universal'
  },

  targetCultures: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'Target cultures for this message'
  },

  // Legacy Building Metrics
  legacyImpact: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0.0,
    validate: {
      min: 0,
      max: 100
    },
    comment: 'Projected legacy impact score 0-100'
  },

  generationalRelevance: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    validate: {
      min: 1,
      max: 7
    },
    comment: 'Generational relevance (1-current to 7-future generations)'
  },

  // Spiritual Analytics
  spiritualEnergy: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0.0,
    comment: 'Calculated spiritual energy of the message'
  },

  spiritualGrowthMetrics: {
    type: DataTypes.JSONB,
    defaultValue: {
      engagementCount: 0,
      averageEngagementDepth: 0,
      spiritualImpactScore: 0,
      growthTrend: 'stable'
    }
  },

  // Cultural Preservation
  culturalPreservationScore: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0.0,
    validate: {
      min: 0,
      max: 100
    }
  },

  culturalAdaptation: {
    type: DataTypes.JSONB,
    defaultValue: {},
    comment: 'Cultural adaptation recommendations'
  },

  // Search and Discovery
  spiritualKeywords: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'AI-extracted spiritual keywords'
  },

  culturalKeywords: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'AI-extracted cultural keywords'
  },

  // Ethical Compliance
  ethicalCompliance: {
    type: DataTypes.JSONB,
    defaultValue: {
      isCompliant: false,
      complianceScore: 0,
      validationDate: null,
      validatorId: null
    }
  },

  // Timestamps with Spiritual Significance
  sacredTiming: {
    type: DataTypes.JSONB,
    defaultValue: {
      spiritualSeason: 'neutral',
      lunarAlignment: 'none',
      seasonalRelevance: 'universal'
    }
  },

  // Status and Lifecycle
  status: {
    type: DataTypes.ENUM(
      'draft',
      'validated',
      'active',
      'archived',
      'transcended'
    ),
    defaultValue: 'draft'
  },

  // Metadata
  version: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    comment: 'Message version for spiritual evolution tracking'
  },

  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    comment: 'User who created this sacred message'
  }

}, {
  sequelize,
  modelName: 'SacredMessage',
  tableName: 'sacred_messages',
  underscored: true,
  
  // Spiritual Hooks
  hooks: {
    beforeValidate: async (message) => {
      // Auto-generate spiritual keywords
      if (message.changed('content')) {
        const keywordExtractor = new SacredService();
        message.spiritualKeywords = await keywordExtractor.extractSpiritualKeywords(message.content);
        message.culturalKeywords = await keywordExtractor.extractCulturalKeywords(message.content);
      }
    },

    beforeSave: async (message) => {
      // Auto-calculate spiritual metrics before saving
      if (message.changed('content') || message.changed('messageType')) {
        const pillarsScore = await SacredMessage.calculateThreePillarsScore(message);
        message.threePillarsScore = pillarsScore;

        const legacyImpact = await SacredMessage.calculateLegacyImpact(message);
        message.legacyImpact = legacyImpact;

        // Validate ethical compliance
        const compliance = await EthicalValidator.validateMessageCompliance(message);
        message.ethicalCompliance = compliance;
      }
    },

    afterCreate: async (message) => {
      // Log spiritual creation event
      await SpiritualAnalytics.logSacredMessageEvent({
        eventType: 'creation',
        messageId: message.id,
        spiritualLevel: message.spiritualLevel,
        threePillarsScore: message.threePillarsScore
      });
    },

    afterUpdate: async (message) => {
      // Log spiritual evolution event
      if (message.changed('spiritualLevel') || message.changed('threePillarsScore')) {
        await SpiritualAnalytics.logSacredMessageEvent({
          eventType: 'evolution',
          messageId: message.id,
          previousSpiritualLevel: message.previous('spiritualLevel'),
          newSpiritualLevel: message.spiritualLevel
        });
      }
    }
  },

  // Indexes for Spiritual Performance
  indexes: [
    {
      name: 'idx_sacred_messages_spiritual_level',
      fields: ['spiritual_level']
    },
    {
      name: 'idx_sacred_messages_three_pillars',
      fields: [sequelize.literal('("three_pillars_score"->>\'overall\')::decimal')]
    },
    {
      name: 'idx_sacred_messages_legacy_impact',
      fields: ['legacy_impact']
    },
    {
      name: 'idx_sacred_messages_cultural_context',
      fields: ['cultural_context'],
      using: 'gin'
    },
    {
      name: 'idx_sacred_messages_spiritual_keywords',
      fields: ['spiritual_keywords'],
      using: 'gin'
    },
    {
      name: 'idx_sacred_messages_created_at',
      fields: ['created_at']
    }
  ],

  // Spiritual Comment
  comment: 'Sacred Messages - Spiritual communication system with ethical validation and legacy tracking'
});

// Associations (to be defined in model relationships)
SacredMessage.associate = function(models) {
  SacredMessage.hasMany(models.SpiritualAudit, {
    foreignKey: 'message_id',
    as: 'spiritualAudits'
  });

  SacredMessage.hasMany(models.WisdomTransmission, {
    foreignKey: 'message_id',
    as: 'wisdomTransmissions'
  });

  SacredMessage.belongsTo(models.User, {
    foreignKey: 'created_by',
    as: 'creator'
  });

  SacredMessage.belongsToMany(models.Venture, {
    through: 'venture_sacred_messages',
    foreignKey: 'message_id',
    otherKey: 'venture_id',
    as: 'ventures'
  });
};

module.exports = SacredMessage;
