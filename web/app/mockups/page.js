import { Suspense } from 'react';
import { 
  MockupGallery, 
  CategoryFilter, 
  MockupPreview,
  EthicalDialog,
  SpiritualLoading 
} from '../../../components';
import { 
  validateEthicalContent, 
  generateSpiritualMockups,
  analyzeCulturalContext 
} from '../../../core/services/ai/mockup-service';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { 
  getMockupTemplates, 
  getIndustryCategories,
  getCulturalAdaptations 
} from '../../../core/services/portfolio/mockup-service';

// Metadata for SEO and spiritual positioning
export const metadata = {
  title: 'Ethical Mockup Generator | AI-Powered Brand Visualization',
  description: 'Generate spiritually-aligned, culturally-sensitive mockups with our ethical AI engine. 100+ templates across 15 business categories with cultural adaptations.',
  keywords: 'ethical mockups, AI branding, spiritual design, cultural sensitivity, brand visualization',
};

// Mockup categories aligned with the 32 features
const MOCKUP_CATEGORIES = {
  BUSINESS: [
    'startup-showcase',
    'enterprise-portal', 
    'non-profit-campaign',
    'spiritual-organization',
    'educational-platform'
  ],
  INDUSTRY: [
    'healthcare-technology',
    'sustainable-business',
    'cultural-heritage',
    'faith-based-enterprise',
    'social-impact'
  ],
  PLATFORM: [
    'web-application',
    'mobile-app',
    'e-commerce',
    'dashboard-analytics',
    'social-platform'
  ],
  CULTURAL: [
    'ethiopian-heritage',
    'east-african-design',
    'global-fusion',
    'traditional-modern',
    'cultural-preservation'
  ]
};

/**
 * Enterprise Mockup Generation Platform
 * Features: 100+ templates, AI-powered placement, cultural adaptations, spiritual compliance
 */
export default async function MockupsPage() {
  // Pre-load essential data for performance
  const [templates, categories, culturalData] = await Promise.all([
    getMockupTemplates(),
    getIndustryCategories(),
    getCulturalAdaptations()
  ]);

  return (
    <div className="sacred-container">
      {/* Spiritual Loading Boundary */}
      <Suspense fallback={<SpiritualLoading message="Preparing sacred mockup environment..." />}>
        
        {/* Page Header with Spiritual Intent */}
        <MockupPageHeader />
        
        {/* Ethical Validation System */}
        <EthicalValidationGate>
          
          {/* Main Mockup Interface */}
          <div className="dimensional-layout">
            
            {/* Category Navigation - 15 Business Categories */}
            <section className="category-navigation">
              <CategoryFilter 
                categories={MOCKUP_CATEGORIES}
                spiritualAlignment={true}
                culturalContext="global"
              />
            </section>

            {/* AI-Powered Mockup Gallery - 100+ Templates */}
            <section className="mockup-gallery-section">
              <MockupGallery 
                templates={templates}
                features={{
                  aiPlacement: true,
                  brandConsistency: true,
                  responsivePreview: true,
                  culturalAdaptation: true,
                  spiritualCompliance: true
                }}
              />
            </section>

            {/* Real-time Preview & Customization */}
            <section className="preview-customization">
              <MockupPreview 
                interactive={true}
                features={[
                  '3d-visualization',
                  'ar-vr-preview', 
                  'print-simulation',
                  'device-mockups',
                  'brand-application'
                ]}
              />
            </section>

            {/* Cultural & Spiritual Context Panel */}
            <CulturalContextPanel 
              culturalData={culturalData}
              spiritualGuidelines={true}
            />

          </div>

        </EthicalValidationGate>

      </Suspense>
    </div>
  );
}

/**
 * Spiritual Page Header with Sacred Intent
 */
async function MockupPageHeader() {
  const { validateSacredIntent } = useEthicalValidation();
  const { getOptimalTiming } = useSpiritualTiming();

  const sacredIntent = await validateSacredIntent('mockup-creation');
  const optimalTiming = await getOptimalTiming('creative-work');

  return (
    <header className="sacred-header">
      <div className="spiritual-container">
        
        {/* Sacred Symbolism Integration */}
        <div className="sacred-symbols">
          <div className="symbol creativity" data-sacred-intent="creation" />
          <div className="symbol integrity" data-sacred-intent="truth" />
          <div className="symbol harmony" data-sacred-intent="balance" />
        </div>

        {/* Main Heading with Spiritual Purpose */}
        <h1 className="sacred-heading">
          Ethical Mockup Generation
          <span className="spiritual-subtitle">
            Sacred Visualization for Meaningful Brands
          </span>
        </h1>

        {/* Spiritual Guidance */}
        <div className="spiritual-guidance">
          <p className="ethical-promise">
            Every mockup is generated with spiritual integrity, cultural sensitivity, 
            and ethical consideration for lasting impact.
          </p>
          
          {/* Optimal Timing Indicator */}
          <div className="timing-indicator" data-optimal={optimalTiming.isOptimal}>
            {optimalTiming.message}
          </div>
        </div>

      </div>
    </header>
  );
}

/**
 * Ethical Validation Gate - Ensures spiritual compliance
 */
async function EthicalValidationGate({ children }) {
  const { validateContent, validateIntent, validateCulturalContext } = useEthicalValidation();
  
  // Comprehensive ethical validation
  const validations = await Promise.all([
    validateContent('mockup-generation'),
    validateIntent('creative-expression'),
    validateCulturalContext('global-audience')
  ]);

  const allValid = validations.every(validation => validation.isValid);

  if (!allValid) {
    return (
      <EthicalDialog 
        type="validation-failed"
        message="Spiritual compliance check failed. Please review your creative intent."
        actions={[
          {
            label: "Review Ethical Guidelines",
            action: () => window.open('/philosophy/ethical-guidelines'),
            spiritual: true
          },
          {
            label: "Consult Spiritual Advisor", 
            action: () => window.open('/agency/booking'),
            priority: true
          }
        ]}
      />
    );
  }

  return children;
}

/**
 * Cultural Context Panel - Cultural Adaptations Feature
 */
async function CulturalContextPanel({ culturalData, spiritualGuidelines }) {
  const { analyzeCulturalFit } = useEthicalValidation();

  const culturalAnalysis = await analyzeCulturalFit({
    templates: culturalData.templates,
    guidelines: spiritualGuidelines,
    audience: 'global'
  });

  return (
    <aside className="cultural-panel">
      <div className="panel-header">
        <h3>Cultural & Spiritual Context</h3>
        <div className="compliance-badge" data-compliant={culturalAnalysis.isCompliant}>
          {culturalAnalysis.isCompliant ? 'Sacred Compliant' : 'Review Needed'}
        </div>
      </div>

      {/* Cultural Adaptations */}
      <div className="cultural-adaptations">
        <h4>Available Cultural Adaptations</h4>
        <ul className="adaptation-list">
          {culturalData.adaptations.map(adaptation => (
            <li key={adaptation.id} className="adaptation-item">
              <span className="culture-name">{adaptation.culture}</span>
              <span className="template-count">{adaptation.templateCount} templates</span>
              <div className="compliance-level" data-level={adaptation.complianceLevel}>
                {adaptation.complianceLevel}% aligned
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Spiritual Guidelines */}
      {spiritualGuidelines && (
        <div className="spiritual-guidelines">
          <h4>Sacred Design Principles</h4>
          <ul className="principles-list">
            <li>Respect cultural symbolism and heritage</li>
            <li>Maintain spiritual integrity in visual representation</li>
            <li>Ensure inclusive and accessible design</li>
            <li>Promote positive social impact</li>
            <li>Honor traditional craftsmanship</li>
          </ul>
        </div>
      )}
    </aside>
  );
}

/**
 * Error Boundary for Spiritual Recovery
 */
export function MockupErrorBoundary({ error, reset }) {
  return (
    <div className="sacred-error-container">
      <div className="spiritual-recovery">
        <div className="error-symbol">🕊️</div>
        <h2>Sacred Space Recovery</h2>
        <p>Our spiritual guides are restoring creative balance...</p>
        
        <div className="recovery-actions">
          <button 
            onClick={reset}
            className="sacred-button recovery"
          >
            Reinitialize with Spiritual Intent
          </button>
          
          <button 
            onClick={() => window.location.href = '/philosophy'}
            className="ethical-button guidance"
          >
            Seek Philosophical Guidance
          </button>
        </div>

        <div className="technical-details">
          <details>
            <summary>Technical Insights (For Spiritual Developers)</summary>
            <code>{error.message}</code>
          </details>
        </div>
      </div>
    </div>
  );
}

/**
 * Loading Component with Spiritual Essence
 */
export function MockupLoading() {
  return (
    <div className="sacred-loading-container">
      <SpiritualLoading 
        message="Preparing sacred mockup environment..."
        features={[
          'Loading 100+ ethical templates',
          'Initializing AI placement engine',
          'Validating cultural contexts',
          'Ensuring spiritual compliance',
          'Preparing 3D visualization'
        ]}
      />
      
      {/* Progressive Feature Loading */}
      <div className="feature-loading-progress">
        <div className="feature" data-status="loading">Template Library</div>
        <div className="feature" data-status="pending">AI Engine</div>
        <div className="feature" data-status="pending">Cultural Database</div>
        <div className="feature" data-status="pending">Spiritual Validator</div>
        <div className="feature" data-status="pending">3D Renderer</div>
      </div>
    </div>
  );
}

// Static generation with spiritual optimization
export async function generateStaticParams() {
  const categories = await getIndustryCategories();
  
  return categories.map(category => ({
    category: category.slug,
  }));
}

// Revalidation based on spiritual timing (every 7 days for renewal)
export const revalidate = 604800; // 7 days in seconds

// Dynamic metadata for spiritual context
export async function generateMetadata({ params }) {
  const category = await getIndustryCategory(params.category);
  
  return {
    title: `Ethical Mockups for ${category.name} | Spiritual Design`,
    description: `Culturally-sensitive, spiritually-aligned mockup templates for ${category.name}. AI-powered with ethical compliance.`,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Chereka Spiritual Platform',
      images: [
        {
          url: `/api/og/mockups/${category.slug}`,
          width: 1200,
          height: 630,
          alt: `Spiritual Mockups for ${category.name}`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@chereka_spiritual'
    }
  };
}