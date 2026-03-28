import { SacredContainer } from '@/components/layout/sacred-container';
import { EthicalGrid } from '@/components/ui/grids/ethical-grid';
import { ValueReveal } from '@/components/philosophy/value-reveal';
import { ServiceOrb } from '@/components/agency/service-orb';
import { SpiritualPricing } from '@/components/commerce/spiritual-pricing';
import { LegacyImpact } from '@/components/analytics/legacy-impact';
import { AIStrategyPreview } from '@/components/studio/ai-strategy-preview';

// Spiritual Data Schema aligned with enterprise features
const SACRED_SERVICES = {
  spiritualAudit: {
    id: 'spiritual-audit',
    pillar: 'faith',
    title: 'Sacred Brand Audit',
    description: 'Deep spiritual analysis of your brand\'s core values, mission alignment, and cultural impact potential.',
    features: [
      'Core Value Identification',
      'Mission Statement Generation', 
      'Cultural Positioning Analysis',
      'Legacy Building Framework',
      'Ethical Compliance Scoring',
      'Spiritual Alignment Assessment'
    ],
    deliverables: [
      'Comprehensive Brand Audit Report',
      'Spiritual Alignment Certificate',
      'Legacy Impact Projection',
      'Cultural Sensitivity Analysis',
      'Ethical Improvement Roadmap'
    ],
    duration: '2-3 weeks',
    investment: {
      base: 5000,
      currency: 'ETB',
      ethicalDiscount: 0.15 // 15% discount for ethical businesses
    },
    aiTools: [
      'Value Identification AI',
      'Cultural Context Analyzer',
      'Legacy Projection Engine',
      'Ethical Scoring System'
    ]
  },

  logoCreation: {
    id: 'logo-creation',
    pillar: 'truth',
    title: 'Sacred Logo Design',
    description: 'AI-powered logo creation with spiritual symbolism, cultural appropriateness, and ethical compliance validation.',
    features: [
      'Spiritual Symbolism Engine',
      'Cultural Appropriateness Checker',
      'Sacred Geometry Integration',
      'Meaning-Based Design System',
      'Ethical Style Guide Generation',
      'Trademark Availability Verification'
    ],
    deliverables: [
      '3 Sacred Logo Concepts',
      'Complete Brand Style Guide',
      'Cultural Compliance Certificate',
      'Multi-Format Logo Package',
      'Usage Guidelines Document',
      'Trademark Research Report'
    ],
    duration: '3-4 weeks',
    investment: {
      base: 7500,
      currency: 'ETB',
      ethicalDiscount: 0.10
    },
    aiTools: [
      'Ethical AI Logo Generator',
      'Sacred Symbolism Engine',
      'Cultural Sensitivity Scanner',
      'Trademark Availability Check'
    ]
  },

  completeBrand: {
    id: 'complete-brand',
    pillar: 'discipline',
    title: 'Complete Brand Identity',
    description: 'End-to-end brand development with spiritual integrity, dimensional design, and legacy-focused strategy.',
    features: [
      'Full Brand Strategy Development',
      'Sacred Color System Creation',
      'Dimensional Design Language',
      'Spiritual Messaging Framework',
      'Legacy Documentation System',
      'Cross-Venture Brand Architecture'
    ],
    deliverables: [
      'Complete Brand Identity System',
      'Sacred Color Harmony Guide',
      'Dimensional Design Library',
      'Spiritual Messaging Platform',
      'Legacy Building Framework',
      'Brand Implementation Plan'
    ],
    duration: '6-8 weeks',
    investment: {
      base: 20000,
      currency: 'ETB',
      ethicalDiscount: 0.20
    },
    aiTools: [
      'Brand Strategy AI',
      'Color Harmony Engine',
      'Dimensional Design System',
      'Legacy Documentation Generator'
    ]
  },

  websiteDevelopment: {
    id: 'website-development',
    pillar: 'faith',
    title: 'Spiritual Website Development',
    description: 'Dimensional website experience with 4D scroll technology, spiritual UX principles, and ethical performance optimization.',
    features: [
      '4D Scroll Implementation',
      'Spiritual UX Architecture',
      'Ethical Performance Optimization',
      'Cultural Context Integration',
      'Legacy Content Strategy',
      'Cross-Device Sacred Experience'
    ],
    deliverables: [
      'Fully Responsive Website',
      '4D Scroll Implementation',
      'Spiritual UX Documentation',
      'Performance Optimization Report',
      'Cultural Compliance Certificate',
      'Legacy Content Framework'
    ],
    duration: '8-12 weeks',
    investment: {
      base: 35000,
      currency: 'ETB',
      ethicalDiscount: 0.15
    },
    aiTools: [
      'Dimensional Scroll Engine',
      'Spiritual UX Analyzer',
      'Performance Optimizer',
      'Cultural Context Integrator'
    ]
  },

  ventureEcosystem: {
    id: 'venture-ecosystem',
    pillar: 'discipline',
    title: '10-Venture Portfolio System',
    description: 'Complete ecosystem management for multiple ventures with shared resources, cross-promotion, and legacy scaling.',
    features: [
      '10-Venture Portfolio Dashboard',
      'Cross-Venture Synergy Engine',
      'Shared Resource Optimization',
      'Unified Brand Architecture',
      'Legacy Growth Tracking',
      'Investment Opportunity Mapping'
    ],
    deliverables: [
      'Venture Portfolio Platform',
      'Synergy Optimization Report',
      'Resource Allocation System',
      'Brand Architecture Framework',
      'Legacy Growth Dashboard',
      'Investment Readiness Assessment'
    ],
    duration: '12-16 weeks',
    investment: {
      base: 50000,
      currency: 'ETB',
      ethicalDiscount: 0.25
    },
    aiTools: [
      'Portfolio Management AI',
      'Synergy Identification Engine',
      'Resource Optimization System',
      'Legacy Growth Projector'
    ]
  }
};

const PAYMENT_METHODS = {
  local: [
    {
      id: 'telebirr',
      name: 'Telebirr',
      description: 'Ethiopian Mobile Payment',
      currencies: ['ETB'],
      features: ['Instant Processing', 'Local Currency', 'Mobile Optimization']
    },
    {
      id: 'cbe-birr',
      name: 'CBE Birr',
      description: 'Commercial Bank of Ethiopia',
      currencies: ['ETB'],
      features: ['Bank Integration', 'Secure Processing', 'Local Support']
    },
    {
      id: 'chapa',
      name: 'Chapa',
      description: 'Ethiopian Payment Gateway',
      currencies: ['ETB', 'USD'],
      features: ['Multi-Currency', 'International Cards', 'API Integration']
    }
  ],
  international: [
    {
      id: 'stripe',
      name: 'Stripe',
      description: 'Global Payment Platform',
      currencies: ['USD', 'EUR', 'GBP'],
      features: ['Global Coverage', 'Recurring Billing', 'Advanced Fraud Protection']
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'International Payments',
      currencies: ['USD', 'EUR', 'GBP'],
      features: ['Buyer Protection', 'Instant Transfers', 'Global Acceptance']
    }
  ]
};

export default function AgencyServices() {
  return (
    <SacredContainer>
      {/* Spiritual Hero Section */}
      <section className="sacred-hero-section">
        <ValueReveal 
          type="title"
          className="spiritual-gradient-text"
          delay={0.1}
        >
          Sacred Agency Services
        </ValueReveal>
        
        <ValueReveal 
          type="subtitle"
          className="ethical-description"
          delay={0.3}
        >
          Building brands with spiritual integrity, dimensional innovation, and legacy impact. 
          Each service incorporates our Three Pillars of Faith, Discipline, and Truth.
        </ValueReveal>
      </section>

      {/* Service Orbs Grid */}
      <section className="services-orb-grid-section">
        <ValueReveal type="heading" delay={0.5}>
          Our Sacred Service Pillars
        </ValueReveal>
        
        <EthicalGrid columns={3} gap="spacious">
          {Object.values(SACRED_SERVICES).map((service, index) => (
            <ServiceOrb
              key={service.id}
              service={service}
              index={index}
              className="service-orb-item"
            />
          ))}
        </EthicalGrid>
      </section>

      {/* AI Strategy Preview */}
      <section className="ai-strategy-preview-section">
        <AIStrategyPreview 
          services={SACRED_SERVICES}
          onStrategySelect={(strategy) => {
            // Spiritual analytics tracking
            window.sacredAnalytics?.track('service_strategy_select', {
              strategyId: strategy.id,
              pillar: strategy.pillar,
              timestamp: new Date().toISOString()
            });
          }}
        />
      </section>

      {/* Spiritual Pricing Section */}
      <section className="spiritual-pricing-section">
        <ValueReveal type="heading" delay={0.7}>
          Sacred Investment & Legacy Return
        </ValueReveal>
        
        <SpiritualPricing
          services={SACRED_SERVICES}
          paymentMethods={PAYMENT_METHODS}
          onPaymentMethodSelect={(method) => {
            // Ethical payment tracking
            window.ethicalCommerce?.trackPaymentMethod(method);
          }}
        />
      </section>

      {/* Legacy Impact Projection */}
      <section className="legacy-impact-section">
        <LegacyImpact
          services={SACRED_SERVICES}
          timeframe="5 years"
          onImpactCalculate={(projection) => {
            // Legacy analytics
            window.legacyAnalytics?.recordImpactProjection(projection);
          }}
        />
      </section>

      {/* Spiritual CTA Section */}
      <section className="sacred-cta-section">
        <ValueReveal type="heading" delay={0.9}>
          Ready to Build Your Legacy?
        </ValueReveal>
        
        <div className="ethical-action-grid">
          <button 
            className="sacred-button primary"
            onClick={() => {
              // Spiritual journey initiation
              window.sacredJourney?.startServiceDiscovery();
            }}
          >
            Begin Sacred Consultation
          </button>
          
          <button 
            className="sacred-button secondary"
            onClick={() => {
              // Ethical download trigger
              window.ethicalResources?.downloadServiceCatalog();
            }}
          >
            Download Service Catalog
          </button>
        </div>
      </section>
    </SacredContainer>
  );
}

// Spiritual Metadata for SEO and Sacred Discovery
export const metadata = {
  title: 'Sacred Agency Services | Chereka Platform',
  description: 'Enterprise-level branding and development services with spiritual integrity, dimensional design, and legacy impact measurement.',
  keywords: [
    'spiritual branding',
    'ethical agency services',
    'dimensional design',
    'legacy building',
    'sacred development',
    'venture ecosystem'
  ],
  openGraph: {
    title: 'Sacred Agency Services - Chereka Platform',
    description: 'Build your legacy with spiritually-aligned branding and development services.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Chereka Platform'
  },
  spiritual: {
    pillars: ['faith', 'discipline', 'truth'],
    ethicalLevel: 'enterprise',
    legacyImpact: 'generational'
  }
};

// Sacred Performance Optimization
export const dynamic = 'force-static';
export const revalidate = 3600; // 1 hour - spiritual alignment cycle

// Ethical Data Validation Schema
export const serviceSchema = {
  type: 'object',
  required: ['id', 'pillar', 'title', 'description', 'features'],
  properties: {
    id: { type: 'string', pattern: '^[a-z-]+$' },
    pillar: { type: 'string', enum: ['faith', 'discipline', 'truth'] },
    title: { type: 'string', minLength: 10, maxLength: 100 },
    description: { type: 'string', minLength: 50, maxLength: 300 },
    features: { 
      type: 'array', 
      items: { type: 'string', minLength: 5, maxLength: 50 },
      minItems: 3,
      maxItems: 10
    },
    investment: {
      type: 'object',
      required: ['base', 'currency'],
      properties: {
        base: { type: 'number', minimum: 1000 },
        currency: { type: 'string', enum: ['ETB', 'USD', 'EUR'] },
        ethicalDiscount: { type: 'number', minimum: 0, maximum: 0.5 }
      }
    }
  }
};