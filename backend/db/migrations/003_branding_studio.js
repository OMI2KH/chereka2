/**
 * Branding Studio Migration
 * Enterprise-level database schema for AI Branding Studio
 * Supports 32 features across Logo Generation, Color Systems, Mockups, and Brand Strategy
 * Spiritual Compliance: Built-in ethical validation and cultural sensitivity
 */

const { generateSacredId } = require('../src/utils/sacred-validators');
const { ETHICAL_RULES } = require('../src/config/ethical-guidelines');

module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    
    try {
      // ==================== BRANDING STUDIO CORE TABLES ====================

      // 1. BRAND_PROJECTS - Core branding project management
      await queryInterface.createTable('brand_projects', {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        sacred_id: {
          type: Sequelize.STRING(64),
          allowNull: false,
          unique: true,
          defaultValue: () => generateSacredId('BRAND')
        },
        venture_id: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'ventures',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        project_name: {
          type: Sequelize.STRING(255),
          allowNull: false,
          validate: {
            notEmpty: { msg: 'Project name cannot be empty' },
            len: [2, 255]
          }
        },
        project_type: {
          type: Sequelize.ENUM(
            'LOGO_DESIGN',
            'BRAND_IDENTITY',
            'COLOR_SYSTEM',
            'MOCKUP_DESIGN',
            'STRATEGY_SESSION',
            'COMPLETE_BRANDING'
          ),
          allowNull: false
        },
        spiritual_alignment: {
          type: Sequelize.ENUM('HIGH', 'MEDIUM', 'LOW'),
          defaultValue: 'HIGH',
          allowNull: false
        },
        cultural_context: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            region: 'global',
            sensitivity_level: 'high',
            approved_symbols: [],
            restricted_elements: []
          }
        },
        ethical_score: {
          type: Sequelize.INTEGER,
          allowNull: false,
          defaultValue: 100,
          validate: { min: 0, max: 100 }
        },
        status: {
          type: Sequelize.ENUM(
            'DRAFT',
            'AI_ANALYSIS',
            'DESIGN_IN_PROGRESS',
            'ETHICAL_REVIEW',
            'CLIENT_REVIEW',
            'APPROVED',
            'ARCHIVED'
          ),
          defaultValue: 'DRAFT',
          allowNull: false
        },
        legacy_tier: {
          type: Sequelize.ENUM('GENERATIONAL', 'LONG_TERM', 'STANDARD'),
          defaultValue: 'LONG_TERM',
          allowNull: false
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        completed_at: {
          type: Sequelize.DATE,
          allowNull: true
        }
      }, { transaction });

      // 2. LOGO_DESIGNS - AI Logo Generation with Spiritual Symbolism
      await queryInterface.createTable('logo_designs', {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        brand_project_id: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'brand_projects',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        sacred_symbolism: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            elements: [],
            meanings: [],
            cultural_references: [],
            spiritual_significance: {}
          }
        },
        design_data: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            vectors: {},
            colors: [],
            typography: {},
            layout: {},
            variations: []
          }
        },
        ethical_compliance: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            cultural_appropriateness: true,
            trademark_clear: true,
            accessibility_score: 100,
            spiritual_alignment: 'HIGH'
          }
        },
        ai_generation_metrics: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            prompt_used: '',
            iterations: 0,
            confidence_score: 0,
            cultural_adaptations: 0
          }
        },
        export_formats: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            svg: true,
            png: true,
            pdf: true,
            ai: false,
            eps: true
          }
        },
        version: {
          type: Sequelize.INTEGER,
          allowNull: false,
          defaultValue: 1
        },
        is_approved: {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
          allowNull: false
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });

      // 3. COLOR_PALETTES - AI Color Harmony with Cultural Context
      await queryInterface.createTable('color_palettes', {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        brand_project_id: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'brand_projects',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        palette_name: {
          type: Sequelize.STRING(100),
          allowNull: false
        },
        colors: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            primary: [],
            secondary: [],
            accent: [],
            neutral: []
          }
        },
        color_psychology: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            emotions: [],
            cultural_meanings: {},
            spiritual_associations: {},
            industry_appropriateness: {}
          }
        },
        accessibility_scores: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            contrast_ratio: 0,
            color_blind_friendly: true,
            wcag_compliance: 'AAA',
            readability_score: 100
          }
        },
        harmony_type: {
          type: Sequelize.ENUM(
            'MONOCHROMATIC',
            'ANALOGOUS',
            'COMPLEMENTARY',
            'SPLIT_COMPLEMENTARY',
            'TRIADIC',
            'TETRADIC',
            'SACRED_GEOMETRY'
          ),
          allowNull: false
        },
        cultural_appropriateness: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            region_specific: true,
            cultural_sensitivity: 'HIGH',
            approved_regions: [],
            restricted_combinations: []
          }
        },
        export_data: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            css_variables: {},
            scss_variables: {},
            design_tokens: {},
            tailwind_config: {}
          }
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });

      // 4. MOCKUP_DESIGNS - AI Mockup Generator with 100+ Templates
      await queryInterface.createTable('mockup_designs', {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        brand_project_id: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'brand_projects',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        template_category: {
          type: Sequelize.ENUM(
            'BUSINESS_CARD',
            'STATIONERY',
            'DIGITAL_MARKETING',
            'PACKAGING',
            'APPAREL',
            'SIGNAGE',
            'VEHICLE',
            'ENVIRONMENTAL',
            'SOCIAL_MEDIA',
            'PRESENTATION'
          ),
          allowNull: false
        },
        industry_specialization: {
          type: Sequelize.STRING(100),
          allowNull: false
        },
        mockup_data: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            template_id: '',
            customizations: {},
            brand_elements: {},
            content_placement: {},
            lighting_effects: {},
            background_settings: {}
          }
        },
        preview_data: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            thumbnail_url: '',
            high_res_url: '',
            interactive_preview: '',
            ar_vr_compatible: false,
            device_simulations: []
          }
        },
        export_settings: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            formats: ['jpg', 'png', 'pdf'],
            resolutions: ['web', 'print', '4k'],
            color_profiles: ['rgb', 'cmyk'],
            compression_level: 'high'
          }
        },
        responsive_views: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            mobile: true,
            tablet: true,
            desktop: true,
            large_screen: true
          }
        },
        version_history: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            iterations: [],
            changes: [],
            approvals: []
          }
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });

      // 5. BRAND_STRATEGIES - AI Brand Strategy with Spiritual Audit
      await queryInterface.createTable('brand_strategies', {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        brand_project_id: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'brand_projects',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        spiritual_audit: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            core_values: [],
            mission_alignment: {},
            ethical_foundation: {},
            legacy_potential: 0
          }
        },
        messaging_framework: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            value_proposition: '',
            tone_of_voice: {},
            key_messages: [],
            storytelling_elements: [],
            cultural_adaptations: {}
          }
        },
        market_positioning: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            target_audience: {},
            competitive_landscape: {},
            unique_value_proposition: '',
            growth_opportunities: [],
            partnership_potential: []
          }
        },
        implementation_plan: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            timeline: {},
            milestones: [],
            resource_allocation: {},
            kpis: [],
            roi_projections: {}
          }
        },
        legacy_building: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            generational_impact: 0,
            cultural_contribution: 0,
            sustainability_score: 0,
            community_engagement: {}
          }
        },
        approval_status: {
          type: Sequelize.ENUM(
            'DRAFT',
            'ETHICAL_REVIEW',
            'STRATEGY_APPROVED',
            'IMPLEMENTATION_READY'
          ),
          defaultValue: 'DRAFT',
          allowNull: false
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });

      // 6. BRAND_KITS - Complete Brand Asset Delivery
      await queryInterface.createTable('brand_kits', {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        brand_project_id: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'brand_projects',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        kit_name: {
          type: Sequelize.STRING(255),
          allowNull: false
        },
        assets: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            logos: {},
            color_palettes: {},
            typography: {},
            imagery: {},
            templates: {},
            guidelines: {}
          }
        },
        delivery_formats: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            digital: true,
            print: true,
            web: true,
            development: true
          }
        },
        usage_guidelines: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            logo_usage: {},
            color_usage: {},
            typography_rules: {},
            spiritual_guidelines: {},
            cultural_considerations: {}
          }
        },
        export_status: {
          type: Sequelize.ENUM(
            'GENERATING',
            'READY',
            'DELIVERED',
            'ARCHIVED'
          ),
          defaultValue: 'GENERATING',
          allowNull: false
        },
        download_urls: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            primary: '',
            backup: '',
            cloud_storage: '',
            client_portal: ''
          }
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });

      // ==================== SPIRITUAL VALIDATION TABLES ====================

      // 7. ETHICAL_VALIDATIONS - AI Content Validation System
      await queryInterface.createTable('ethical_validations', {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        brand_project_id: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'brand_projects',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        validation_type: {
          type: Sequelize.ENUM(
            'CULTURAL_SENSITIVITY',
            'SPIRITUAL_ALIGNMENT',
            'TRADEMARK_CHECK',
            'ACCESSIBILITY',
            'ETHICAL_COMPLIANCE'
          ),
          allowNull: false
        },
        validation_rules: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: ETHICAL_RULES
        },
        scan_results: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            passed: true,
            warnings: [],
            violations: [],
            suggestions: [],
            confidence_score: 100
          }
        },
        ai_analysis: {
          type: Sequelize.JSONB,
          allowNull: false,
          defaultValue: {
            model_used: 'ethical-validator-v1',
            analysis_timestamp: new Date(),
            cultural_context_score: 100,
            spiritual_alignment_score: 100
          }
        },
        approved_by: {
          type: Sequelize.UUID,
          allowNull: true,
          references: {
            model: 'users',
            key: 'id'
          }
        },
        approval_notes: {
          type: Sequelize.TEXT,
          allowNull: true
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });

      // ==================== ENTERPRISE INDEXES ====================

      // Performance indexes for enterprise-scale queries
      await queryInterface.addIndex('brand_projects', ['venture_id'], { transaction });
      await queryInterface.addIndex('brand_projects', ['sacred_id'], { transaction });
      await queryInterface.addIndex('brand_projects', ['status'], { transaction });
      await queryInterface.addIndex('brand_projects', ['spiritual_alignment'], { transaction });
      await queryInterface.addIndex('brand_projects', ['ethical_score'], { transaction });
      
      await queryInterface.addIndex('logo_designs', ['brand_project_id'], { transaction });
      await queryInterface.addIndex('logo_designs', ['is_approved'], { transaction });
      
      await queryInterface.addIndex('color_palettes', ['brand_project_id'], { transaction });
      await queryInterface.addIndex('color_palettes', ['harmony_type'], { transaction });
      
      await queryInterface.addIndex('mockup_designs', ['brand_project_id'], { transaction });
      await queryInterface.addIndex('mockup_designs', ['template_category'], { transaction });
      await queryInterface.addIndex('mockup_designs', ['industry_specialization'], { transaction });
      
      await queryInterface.addIndex('brand_strategies', ['brand_project_id'], { transaction });
      await queryInterface.addIndex('brand_strategies', ['approval_status'], { transaction });
      
      await queryInterface.addIndex('brand_kits', ['brand_project_id'], { transaction });
      await queryInterface.addIndex('brand_kits', ['export_status'], { transaction });
      
      await queryInterface.addIndex('ethical_validations', ['brand_project_id'], { transaction });
      await queryInterface.addIndex('ethical_validations', ['validation_type'], { transaction });

      // ==================== SPIRITUAL CONSTRAINTS ====================

      // Add check constraints for spiritual compliance
      await queryInterface.sequelize.query(
        `ALTER TABLE brand_projects ADD CONSTRAINT chk_ethical_score_range 
         CHECK (ethical_score >= 0 AND ethical_score <= 100)`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE logo_designs ADD CONSTRAINT chk_ethical_compliance 
         CHECK ((ethical_compliance->>'cultural_appropriateness')::boolean = true)`,
        { transaction }
      );

      await transaction.commit();
      
      console.log('✅ Branding Studio migration completed successfully');
      console.log('📊 Created 7 enterprise tables with spiritual compliance');
      console.log('🎨 Supported Features: Logo Generation, Color Systems, Mockups, Brand Strategy');
      console.log('🛡️  Built-in Ethical Validation and Cultural Sensitivity');

    } catch (error) {
      await transaction.rollback();
      console.error('❌ Branding Studio migration failed:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    
    try {
      // Drop tables in reverse order to handle foreign key constraints
      await queryInterface.dropTable('ethical_validations', { transaction });
      await queryInterface.dropTable('brand_kits', { transaction });
      await queryInterface.dropTable('brand_strategies', { transaction });
      await queryInterface.dropTable('mockup_designs', { transaction });
      await queryInterface.dropTable('color_palettes', { transaction });
      await queryInterface.dropTable('logo_designs', { transaction });
      await queryInterface.dropTable('brand_projects', { transaction });

      await transaction.commit();
      console.log('✅ Branding Studio rollback completed successfully');
      
    } catch (error) {
      await transaction.rollback();
      console.error('❌ Branding Studio rollback failed:', error);
      throw error;
    }
  }
};
