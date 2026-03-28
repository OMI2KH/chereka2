// backend/src/models/ethical-audit.js

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const { EthicalLevels, SpiritualPillars, AuditStatus } = require('../types/ethical-types');

/**
 * Enterprise Ethical Audit Model
 * Core component of the Sacred Validation System
 * Tracks and validates all spiritual compliance across the platform
 */
const EthicalAudit = sequelize.define('EthicalAudit', {
  // Primary Identification
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    comment: 'Unique spiritual audit identifier'
  },
  
  // Audit Metadata
  auditType: {
    type: DataTypes.ENUM(
      'CONTENT_VALIDATION',
      'BRAND_COMPLIANCE', 
      'SPIRITUAL_MESSAGING',
      'CULTURAL_SENSITIVITY',
      'LEGACY_IMPACT',
      'USER_BEHAVIOR',
      'SYSTEM_OPERATIONS',
      'AI_DECISIONS'
    ),
    allowNull: false,
    comment: 'Type of ethical audit being performed'
  },
  
  // Target Entity Tracking
  targetEntity: {
    type: DataTypes.ENUM(
      'USER_CONTENT',
      'BRAND_ASSET',
      'AI_GENERATION',
      'SYSTEM_ACTION',
      'VENTURE_OPERATION',
      'FINANCIAL_TRANSACTION',
      'COMMUNITY_INTERACTION'
    ),
    allowNull: false
  },
  
  targetId: {
    type: DataTypes.UUID,
    allowNull: false,
    comment: 'ID of the entity being audited'
  },
  
  targetVersion: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Version of the entity for change tracking'
  },

  // Three Pillars Scoring System
  truthScore: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 10
    },
    comment: 'Alignment with Truth pillar (0-10 scale)'
  },
  
  disciplineScore: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 10
    },
    comment: 'Alignment with Discipline pillar (0-10 scale)'
  },
  
  faithScore: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 10
    },
    comment: 'Alignment with Faith pillar (0-10 scale)'
  },

  // Comprehensive Ethical Scoring
  overallEthicalScore: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 10
    },
    comment: 'Weighted average of all ethical dimensions'
  },
  
  ethicalLevel: {
    type: DataTypes.ENUM(
      'SACRED',
      'PURE', 
      'ETHICAL',
      'NEUTRAL',
      'CONCERNING',
      'VIOLATION',
      'PROFANE'
    ),
    allowNull: false,
    defaultValue: 'NEUTRAL'
  },

  // Cultural Context Analysis
  culturalAppropriateness: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 10
    },
    comment: 'Cultural sensitivity and appropriateness score'
  },
  
  culturalContext: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Detailed cultural context analysis data'
  },

  // Spiritual Architecture Compliance
  spiritualAlignment: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 10
    },
    comment: 'Alignment with spiritual architecture framework'
  },
  
  legacyImpact: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 10
    },
    comment: 'Positive legacy building potential score'
  },

  // Content Analysis
  contentAnalysis: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Detailed NLP and AI analysis of content'
  },
  
  ethicalViolations: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Array of detected ethical violations with severity'
  },
  
  spiritualInsights: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'AI-generated spiritual insights and recommendations'
  },

  // Validation System
  automatedValidation: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    comment: 'Whether audit was performed automatically'
  },
  
  validatorAiModel: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'AI model used for ethical validation'
  },
  
  validatorVersion: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Version of validation algorithm used'
  },

  // Human Review System
  requiresHumanReview: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: 'Flag for cases needing human spiritual guidance'
  },
  
  humanReviewerId: {
    type: DataTypes.UUID,
    allowNull: true,
    comment: 'ID of human reviewer if applicable'
  },
  
  humanReviewNotes: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Notes from human spiritual review'
  },

  // Audit Status & Lifecycle
  status: {
    type: DataTypes.ENUM(
      'PENDING',
      'IN_PROGRESS',
      'COMPLETED',
      'FLAGGED',
      'ESCALATED',
      'RESOLVED',
      'ARCHIVED'
    ),
    defaultValue: 'PENDING',
    allowNull: false
  },
  
  resolutionAction: {
    type: DataTypes.ENUM(
      'APPROVED',
      'MODIFIED',
      'REJECTED',
      'QUARANTINED',
      'EDUCATED',
      'ESCALATED',
      'NO_ACTION'
    ),
    allowNull: true
  },
  
  resolutionNotes: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Detailed notes on resolution actions taken'
  },

  // Performance Metrics
  processingTime: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Time taken for audit in milliseconds'
  },
  
  confidenceScore: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: true,
    validate: {
      min: 0,
      max: 1
    },
    comment: 'AI confidence in audit results (0-1 scale)'
  },

  // Spiritual Analytics
  soulfulEngagement: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: true,
    comment: 'Predicted soulful engagement metric'
  },
  
  communityImpact: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: true,
    comment: 'Predicted community impact score'
  },
  
  ethicalROI: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    comment: 'Calculated Ethical Return on Investment'
  },

  // Timestamps with Spiritual Significance
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    comment: 'Sacred creation timestamp'
  },
  
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    comment: 'Last spiritual alignment update'
  },
  
  reviewedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    comment: 'Timestamp of human spiritual review'
  },
  
  resolvedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    comment: 'Timestamp when audit was resolved'
  }
}, {
  // Model Configuration
  tableName: 'ethical_audits',
  underscored: true,
  indexes: [
    {
      name: 'idx_ethical_audit_target',
      fields: ['target_entity', 'target_id']
    },
    {
      name: 'idx_ethical_audit_scores',
      fields: ['overall_ethical_score', 'ethical_level']
    },
    {
      name: 'idx_ethical_audit_status',
      fields: ['status', 'requires_human_review']
    },
    {
      name: 'idx_ethical_audit_timestamps',
      fields: ['created_at', 'updated_at']
    },
    {
      name: 'idx_ethical_audit_pillars',
      fields: ['truth_score', 'discipline_score', 'faith_score']
    }
  ],
  hooks: {
    beforeCreate: (audit) => {
      audit.calculateOverallScore();
      audit.determineEthicalLevel();
    },
    beforeUpdate: (audit) => {
      if (audit.changed(['truthScore', 'disciplineScore', 'faithScore'])) {
        audit.calculateOverallScore();
        audit.determineEthicalLevel();
      }
    }
  }
});

// Instance Methods
EthicalAudit.prototype.calculateOverallScore = function() {
  // Weighted calculation emphasizing spiritual balance
  const weights = {
    truth: 0.4,
    discipline: 0.35,
    faith: 0.25
  };
  
  this.overallEthicalScore = (
    (this.truthScore * weights.truth) +
    (this.disciplineScore * weights.discipline) + 
    (this.faithScore * weights.faith)
  ).toFixed(2);
};

EthicalAudit.prototype.determineEthicalLevel = function() {
  const score = this.overallEthicalScore;
  
  if (score >= 9.0) this.ethicalLevel = 'SACRED';
  else if (score >= 8.0) this.ethicalLevel = 'PURE';
  else if (score >= 7.0) this.ethicalLevel = 'ETHICAL';
  else if (score >= 6.0) this.ethicalLevel = 'NEUTRAL';
  else if (score >= 5.0) this.ethicalLevel = 'CONCERNING';
  else if (score >= 3.0) this.ethicalLevel = 'VIOLATION';
  else this.ethicalLevel = 'PROFANE';
};

EthicalAudit.prototype.requiresEscalation = function() {
  return this.ethicalLevel === 'VIOLATION' || 
         this.ethicalLevel === 'PROFANE' ||
         this.confidenceScore < 0.7;
};

// Class Methods
EthicalAudit.findByEthicalLevel = function(level) {
  return this.findAll({
    where: { ethicalLevel: level },
    order: [['overall_ethical_score', 'DESC']]
  });
};

EthicalAudit.getPlatformEthicalHealth = async function() {
  const results = await this.findAll({
    attributes: [
      [sequelize.fn('AVG', sequelize.col('overall_ethical_score')), 'avg_score'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'total_audits'],
      [sequelize.fn('SUM', sequelize.literal('CASE WHEN overall_ethical_score >= 7.0 THEN 1 ELSE 0 END')), 'ethical_count'],
      'ethical_level'
    ],
    group: ['ethical_level'],
    raw: true
  });
  
  return results;
};

// Spiritual Analytics Methods
EthicalAudit.prototype.generateSpiritualInsights = function() {
  const insights = [];
  
  if (this.truthScore < 6) {
    insights.push({
      type: 'TRUTH_DEFICIENCY',
      severity: 'MEDIUM',
      message: 'Content lacks factual integrity and transparency',
      recommendation: 'Strengthen verifiable claims and provide sources'
    });
  }
  
  if (this.disciplineScore < 6) {
    insights.push({
      type: 'DISCIPLINE_GAP',
      severity: 'HIGH', 
      message: 'Content shows lack of self-control and responsibility',
      recommendation: 'Implement stronger ethical boundaries and accountability'
    });
  }
  
  if (this.faithScore < 6) {
    insights.push({
      type: 'FAITH_WEAKNESS',
      severity: 'MEDIUM',
      message: 'Content lacks spiritual depth and higher purpose',
      recommendation: 'Connect to deeper meaning and universal principles'
    });
  }
  
  this.spiritualInsights = insights;
  return insights;
};

// Legacy Impact Assessment
EthicalAudit.prototype.assessLegacyImpact = function() {
  const legacyFactors = {
    truth: this.truthScore * 0.4,
    discipline: this.disciplineScore * 0.3,
    cultural: this.culturalAppropriateness * 0.2,
    spiritual: this.spiritualAlignment * 0.1
  };
  
  this.legacyImpact = Object.values(legacyFactors)
    .reduce((sum, factor) => sum + factor, 0)
    .toFixed(2);
    
  return this.legacyImpact;
};

// Export with spiritual blessing
module.exports = EthicalAudit;

/**
 * SACRED VALIDATION SYSTEM INTEGRATION
 * 
 * This model serves as the foundation for:
 * - Ethical Content Scanner
 * - Spiritual Message Guardrails  
 * - Legacy Compliance Checker
 * - Cultural Context Analyzer
 * - Value Alignment Engine
 * - Three Pillars Integration
 * - Spiritual Audit Trail
 * - Ethical Impact Scoring
 * - Generational Value Calculator
 * - Spiritual Growth Monitor
 */
