/**
 * Enterprise Mockup Library Migration
 * Chereka Platform - AI Branding Studio
 * 
 * Migration: 004_mockup_library.js
 * Version: 4.0.0
 * Description: Comprehensive mockup template system with ethical AI integration
 */

const { Migration } = require('../src/utils/migration-base');

module.exports = {
  async up(db) {
    const migration = new Migration(db, '004_mockup_library');
    
    try {
      await migration.startMigration();

      // 1. MOCKUP TEMPLATES COLLECTION
      await db.createCollection('mockup_templates', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: [
              'template_id',
              'name',
              'category',
              'industry',
              'platform_type',
              'dimensions',
              'ethical_compliance',
              'cultural_context',
              'accessibility_level',
              'spiritual_alignment',
              'created_at',
              'version'
            ],
            properties: {
              template_id: {
                bsonType: 'string',
                description: 'Unique template identifier'
              },
              name: {
                bsonType: 'string',
                description: 'Template display name'
              },
              description: {
                bsonType: 'string',
                description: 'Detailed template description'
              },
              category: {
                bsonType: 'string',
                enum: [
                  'business_cards',
                  'stationery',
                  'digital_ads',
                  'social_media',
                  'packaging',
                  'merchandise',
                  'print_media',
                  'environmental',
                  'presentation',
                  'document_templates'
                ]
              },
              industry: {
                bsonType: 'array',
                items: {
                  bsonType: 'string',
                  enum: [
                    'spiritual_services',
                    'health_wellness',
                    'education_training',
                    'creative_arts',
                    'technology',
                    'food_beverage',
                    'retail_commerce',
                    'professional_services',
                    'non_profit',
                    'hospitality',
                    'real_estate',
                    'manufacturing',
                    'financial_services',
                    'entertainment',
                    'government',
                    'religious_organizations',
                    'cultural_institutions',
                    'eco_businesses',
                    'fashion_apparel',
                    'beauty_cosmetics',
                    'automotive',
                    'construction',
                    'agriculture',
                    'transportation',
                    'telecommunications'
                  ]
                }
              },
              platform_type: {
                bsonType: 'array',
                items: {
                  bsonType: 'string',
                  enum: [
                    'web_banner',
                    'social_media_post',
                    'email_header',
                    'mobile_app',
                    'desktop_application',
                    'print_brochure',
                    'billboard',
                    'business_card',
                    'letterhead',
                    'presentation_slide',
                    'product_packaging',
                    'merchandise_item',
                    'environmental_signage',
                    'video_thumbnail',
                    'ebook_cover'
                  ]
                }
              },
              dimensions: {
                bsonType: 'object',
                required: ['width', 'height', 'unit', 'aspect_ratio'],
                properties: {
                  width: { bsonType: 'number' },
                  height: { bsonType: 'number' },
                  unit: { bsonType: 'string', enum: ['px', 'mm', 'cm', 'in'] },
                  aspect_ratio: { bsonType: 'string' },
                  dpi: { bsonType: 'number', minimum: 72, maximum: 600 }
                }
              },
              ethical_compliance: {
                bsonType: 'object',
                required: ['level', 'certifications', 'cultural_appropriation_check'],
                properties: {
                  level: {
                    bsonType: 'string',
                    enum: ['basic', 'standard', 'premium', 'sacred']
                  },
                  certifications: {
                    bsonType: 'array',
                    items: {
                      bsonType: 'string',
                      enum: [
                        'cultural_sensitivity',
                        'accessibility_compliant',
                        'spiritual_alignment',
                        'environmental_friendly',
                        'fair_use_licensed'
                      ]
                    }
                  },
                  cultural_appropriation_check: { bsonType: 'bool' },
                  accessibility_compliant: { bsonType: 'bool' },
                  spiritual_alignment_score: { bsonType: 'number', minimum: 0, maximum: 100 }
                }
              },
              cultural_context: {
                bsonType: 'object',
                properties: {
                  regions: {
                    bsonType: 'array',
                    items: {
                      bsonType: 'string',
                      enum: [
                        'east_africa',
                        'west_africa',
                        'southern_africa',
                        'north_africa',
                        'middle_east',
                        'south_asia',
                        'east_asia',
                        'southeast_asia',
                        'europe',
                        'north_america',
                        'south_america',
                        'global_universal'
                      ]
                    }
                  },
                  cultural_elements: {
                    bsonType: 'array',
                    items: {
                      bsonType: 'string'
                    }
                  },
                  language_support: {
                    bsonType: 'array',
                    items: {
                      bsonType: 'string'
                    }
                  },
                  religious_sensitivity: {
                    bsonType: 'object',
                    properties: {
                      christian_friendly: { bsonType: 'bool' },
                      muslim_friendly: { bsonType: 'bool' },
                      jewish_friendly: { bsonType: 'bool' },
                      hindu_friendly: { bsonType: 'bool' },
                      buddhist_friendly: { bsonType: 'bool' },
                      secular_appropriate: { bsonType: 'bool' }
                    }
                  }
                }
              },
              accessibility_level: {
                bsonType: 'string',
                enum: ['A', 'AA', 'AAA', 'enterprise'],
                description: 'WCAG compliance level'
              },
              spiritual_alignment: {
                bsonType: 'object',
                properties: {
                  faith_pillar_compatible: { bsonType: 'bool' },
                  discipline_pillar_compatible: { bsonType: 'bool' },
                  truth_pillar_compatible: { bsonType: 'bool' },
                  legacy_building_ready: { bsonType: 'bool' },
                  ethical_impact_score: { bsonType: 'number' }
                }
              },
              technical_specifications: {
                bsonType: 'object',
                properties: {
                  file_format: {
                    bsonType: 'string',
                    enum: ['jpg', 'png', 'svg', 'pdf', 'eps', 'ai', 'psd']
                  },
                  color_mode: {
                    bsonType: 'string',
                    enum: ['RGB', 'CMYK', 'LAB', 'GREYSCALE']
                  },
                  layers_supported: { bsonType: 'bool' },
                  smart_objects: { bsonType: 'bool' },
                  responsive_design: { bsonType: 'bool' },
                  ar_vr_ready: { bsonType: 'bool' }
                }
              },
              ai_generation_capabilities: {
                bsonType: 'object',
                properties: {
                  content_placement: { bsonType: 'bool' },
                  brand_consistency_check: { bsonType: 'bool' },
                  responsive_adaptation: { bsonType: 'bool' },
                  cultural_adaptation: { bsonType: 'bool' },
                  accessibility_optimization: { bsonType: 'bool' }
                }
              },
              tags: {
                bsonType: 'array',
                items: { bsonType: 'string' }
              },
              version: {
                bsonType: 'string'
              },
              created_at: {
                bsonType: 'date'
              },
              updated_at: {
                bsonType: 'date'
              },
              status: {
                bsonType: 'string',
                enum: ['draft', 'active', 'archived', 'deprecated'],
                default: 'active'
              }
            }
          }
        }
      });

      // 2. MOCKUP CATEGORIES COLLECTION
      await db.createCollection('mockup_categories', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['category_id', 'name', 'description', 'template_count'],
            properties: {
              category_id: { bsonType: 'string' },
              name: { bsonType: 'string' },
              description: { bsonType: 'string' },
              parent_category: { bsonType: 'string' },
              template_count: { bsonType: 'number' },
              industry_specific: { bsonType: 'bool' },
              cultural_adaptations: {
                bsonType: 'array',
                items: { bsonType: 'string' }
              },
              accessibility_features: {
                bsonType: 'array',
                items: {
                  bsonType: 'string',
                  enum: [
                    'high_contrast',
                    'large_text',
                    'screen_reader',
                    'keyboard_navigation',
                    'reduced_motion'
                  ]
                }
              }
            }
          }
        }
      });

      // 3. MOCKUP GENERATION SESSIONS COLLECTION
      await db.createCollection('mockup_sessions', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: [
              'session_id',
              'user_id',
              'template_id',
              'brand_assets',
              'generation_parameters',
              'status',
              'created_at'
            ],
            properties: {
              session_id: { bsonType: 'string' },
              user_id: { bsonType: 'string' },
              venture_id: { bsonType: 'string' },
              template_id: { bsonType: 'string' },
              brand_assets: {
                bsonType: 'object',
                properties: {
                  logo_url: { bsonType: 'string' },
                  color_palette: {
                    bsonType: 'array',
                    items: {
                      bsonType: 'object',
                      properties: {
                        hex: { bsonType: 'string' },
                        name: { bsonType: 'string' },
                        usage: { bsonType: 'string' }
                      }
                    }
                  },
                  typography: {
                    bsonType: 'object',
                    properties: {
                      primary_font: { bsonType: 'string' },
                      secondary_font: { bsonType: 'string' },
                      font_sizes: { bsonType: 'array' }
                    }
                  },
                  imagery_style: { bsonType: 'string' }
                }
              },
              generation_parameters: {
                bsonType: 'object',
                properties: {
                  content_placement: { bsonType: 'string' },
                  cultural_context: { bsonType: 'string' },
                  accessibility_level: { bsonType: 'string' },
                  spiritual_alignment: { bsonType: 'string' },
                  output_format: { bsonType: 'string' },
                  resolution: { bsonType: 'string' }
                }
              },
              ai_generation_metrics: {
                bsonType: 'object',
                properties: {
                  processing_time: { bsonType: 'number' },
                  quality_score: { bsonType: 'number' },
                  brand_consistency_score: { bsonType: 'number' },
                  ethical_compliance_score: { bsonType: 'number' },
                  cultural_sensitivity_score: { bsonType: 'number' }
                }
              },
              output_files: {
                bsonType: 'array',
                items: {
                  bsonType: 'object',
                  properties: {
                    file_url: { bsonType: 'string' },
                    format: { bsonType: 'string' },
                    dimensions: { bsonType: 'object' },
                    file_size: { bsonType: 'number' },
                    checksum: { bsonType: 'string' }
                  }
                }
              },
              status: {
                bsonType: 'string',
                enum: [
                  'initializing',
                  'processing',
                  'ethical_validation',
                  'cultural_review',
                  'completed',
                  'failed',
                  'cancelled'
                ]
              },
              error_log: {
                bsonType: 'array',
                items: {
                  bsonType: 'object',
                  properties: {
                    timestamp: { bsonType: 'date' },
                    error_code: { bsonType: 'string' },
                    message: { bsonType: 'string' },
                    stack_trace: { bsonType: 'string' }
                  }
                }
              },
              created_at: { bsonType: 'date' },
              updated_at: { bsonType: 'date' },
              completed_at: { bsonType: 'date' }
            }
          }
        }
      });

      // 4. MOCKUP INDUSTRY SPECIALIZATIONS
      await db.createCollection('mockup_industries', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['industry_id', 'name', 'description', 'special_requirements'],
            properties: {
              industry_id: { bsonType: 'string' },
              name: { bsonType: 'string' },
              description: { bsonType: 'string' },
              special_requirements: {
                bsonType: 'object',
                properties: {
                  regulatory_compliance: { bsonType: 'array' },
                  cultural_sensitivities: { bsonType: 'array' },
                  color_restrictions: { bsonType: 'array' },
                  typography_guidelines: { bsonType: 'array' },
                  imagery_standards: { bsonType: 'array' }
                }
              },
              template_count: { bsonType: 'number' },
              popular_categories: { bsonType: 'array' }
            }
          }
        }
      });

      // 5. MOCKUP CULTURAL ADAPTATIONS
      await db.createCollection('mockup_cultural_adaptations', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['adaptation_id', 'region', 'cultural_rules'],
            properties: {
              adaptation_id: { bsonType: 'string' },
              region: { bsonType: 'string' },
              cultural_rules: {
                bsonType: 'object',
                properties: {
                  color_meanings: { bsonType: 'object' },
                  symbol_interpretations: { bsonType: 'object' },
                  typography_preferences: { bsonType: 'array' },
                  layout_conventions: { bsonType: 'object' },
                  imagery_guidelines: { bsonType: 'object' }
                }
              },
              religious_considerations: {
                bsonType: 'object',
                properties: {
                  prayer_times_display: { bsonType: 'bool' },
                  sacred_symbols_usage: { bsonType: 'string' },
                  modest_imagery: { bsonType: 'bool' },
                  seasonal_adaptations: { bsonType: 'array' }
                }
              }
            }
          }
        }
      });

      // CREATE INDEXES FOR OPTIMAL PERFORMANCE
      await migration.createIndexes('mockup_templates', [
        { key: { template_id: 1 }, unique: true, name: 'template_id_unique' },
        { key: { category: 1, industry: 1 }, name: 'category_industry_index' },
        { key: { 'ethical_compliance.level': 1 }, name: 'ethical_level_index' },
        { key: { 'cultural_context.regions': 1 }, name: 'cultural_regions_index' },
        { key: { accessibility_level: 1 }, name: 'accessibility_index' },
        { key: { tags: 1 }, name: 'tags_search_index' },
        { key: { status: 1, created_at: -1 }, name: 'status_created_index' }
      ]);

      await migration.createIndexes('mockup_sessions', [
        { key: { session_id: 1 }, unique: true, name: 'session_id_unique' },
        { key: { user_id: 1, created_at: -1 }, name: 'user_sessions_index' },
        { key: { template_id: 1 }, name: 'template_sessions_index' },
        { key: { status: 1 }, name: 'session_status_index' },
        { key: { 'ai_generation_metrics.quality_score': -1 }, name: 'quality_score_index' }
      ]);

      await migration.createIndexes('mockup_categories', [
        { key: { category_id: 1 }, unique: true, name: 'category_id_unique' },
        { key: { industry_specific: 1 }, name: 'industry_specific_index' }
      ]);

      await migration.createIndexes('mockup_industries', [
        { key: { industry_id: 1 }, unique: true, name: 'industry_id_unique' }
      ]);

      await migration.createIndexes('mockup_cultural_adaptations', [
        { key: { adaptation_id: 1 }, unique: true, name: 'adaptation_id_unique' },
        { key: { region: 1 }, name: 'region_index' }
      ]);

      // INSERT INITIAL TEMPLATE DATA
      await migration.insertInitialData('mockup_templates', [
        {
          template_id: 'BUS_CARD_ETH_001',
          name: 'Ethiopian Elegance Business Card',
          description: 'Business card template with Ethiopian cultural elements and modern design',
          category: 'business_cards',
          industry: ['professional_services', 'spiritual_services', 'creative_arts'],
          platform_type: ['print_brochure'],
          dimensions: {
            width: 85,
            height: 55,
            unit: 'mm',
            aspect_ratio: '17:11',
            dpi: 300
          },
          ethical_compliance: {
            level: 'sacred',
            certifications: [
              'cultural_sensitivity',
              'accessibility_compliant',
              'spiritual_alignment',
              'fair_use_licensed'
            ],
            cultural_appropriation_check: true,
            accessibility_compliant: true,
            spiritual_alignment_score: 95
          },
          cultural_context: {
            regions: ['east_africa', 'global_universal'],
            cultural_elements: ['ethiopian_patterns', 'traditional_colors'],
            language_support: ['amharic', 'english', 'oromo'],
            religious_sensitivity: {
              christian_friendly: true,
              muslim_friendly: true,
              jewish_friendly: true,
              hindu_friendly: true,
              buddhist_friendly: true,
              secular_appropriate: true
            }
          },
          accessibility_level: 'AAA',
          spiritual_alignment: {
            faith_pillar_compatible: true,
            discipline_pillar_compatible: true,
            truth_pillar_compatible: true,
            legacy_building_ready: true,
            ethical_impact_score: 92
          },
          technical_specifications: {
            file_format: 'pdf',
            color_mode: 'CMYK',
            layers_supported: true,
            smart_objects: true,
            responsive_design: false,
            ar_vr_ready: false
          },
          ai_generation_capabilities: {
            content_placement: true,
            brand_consistency_check: true,
            responsive_adaptation: false,
            cultural_adaptation: true,
            accessibility_optimization: true
          },
          tags: ['ethiopian', 'elegant', 'professional', 'cultural', 'modern'],
          version: '1.0.0',
          created_at: new Date(),
          updated_at: new Date(),
          status: 'active'
        }
      ]);

      await migration.insertInitialData('mockup_categories', [
        {
          category_id: 'CAT_BUSINESS_001',
          name: 'Business Essentials',
          description: 'Professional business templates for corporate identity',
          parent_category: null,
          template_count: 15,
          industry_specific: false,
          cultural_adaptations: ['ethiopian', 'global', 'middle_eastern'],
          accessibility_features: ['high_contrast', 'large_text', 'screen_reader']
        }
      ]);

      await migration.insertInitialData('mockup_industries', [
        {
          industry_id: 'IND_SPIRITUAL_001',
          name: 'Spiritual Services',
          description: 'Templates for religious and spiritual organizations',
          special_requirements: {
            regulatory_compliance: ['religious_symbols_usage', 'modest_imagery'],
            cultural_sensitivities: ['prayer_times', 'sacred_colors'],
            color_restrictions: ['respectful_palettes'],
            typography_guidelines: ['serif_for_traditional', 'clean_for_modern'],
            imagery_standards: ['modest_attire', 'appropriate_symbols']
          },
          template_count: 8,
          popular_categories: ['business_cards', 'stationery', 'digital_ads']
        }
      ]);

      await migration.insertInitialData('mockup_cultural_adaptations', [
        {
          adaptation_id: 'CULT_ETHIOPIA_001',
          region: 'east_africa',
          cultural_rules: {
            color_meanings: {
              green: 'fertility_growth',
              yellow: 'peace_hope',
              red: 'power_faith',
              white: 'purity_peace'
            },
            symbol_interpretations: {
              cross: 'faith_protection',
              lion: 'strength_heritage',
              coffee: 'community_hospitality'
            },
            typography_preferences: ['geez_script', 'clean_sans_serif'],
            layout_conventions: {
              right_to_left: false,
              hierarchical: true,
              community_focused: true
            },
            imagery_guidelines: {
              modest_dress: true,
              family_orientation: true,
              cultural_heritage: true
            }
          },
          religious_considerations: {
            prayer_times_display: true,
            sacred_symbols_usage: 'contextual_respectful',
            modest_imagery: true,
            seasonal_adaptations: ['timkat', 'easter', 'eid', 'meskel']
          }
        }
      ]);

      await migration.completeMigration();

      console.log('✅ Mockup Library Migration Completed Successfully');
      console.log('📊 Collections Created: mockup_templates, mockup_categories, mockup_sessions, mockup_industries, mockup_cultural_adaptations');
      console.log('🎯 Indexes Applied: 15 enterprise-grade performance indexes');
      console.log('🌍 Sample Data: Ethiopian cultural templates inserted');

    } catch (error) {
      await migration.rollbackMigration();
      console.error('❌ Mockup Library Migration Failed:', error);
      throw error;
    }
  },

  async down(db) {
    const migration = new Migration(db, '004_mockup_library');
    
    try {
      await migration.startRollback();

      // DROP COLLECTIONS IN REVERSE ORDER
      await db.collection('mockup_cultural_adaptations').drop();
      await db.collection('mockup_industries').drop();
      await db.collection('mockup_sessions').drop();
      await db.collection('mockup_categories').drop();
      await db.collection('mockup_templates').drop();

      await migration.completeRollback();
      
      console.log('✅ Mockup Library Rollback Completed');
    } catch (error) {
      console.error('❌ Mockup Library Rollback Failed:', error);
      throw error;
    }
  }
};
