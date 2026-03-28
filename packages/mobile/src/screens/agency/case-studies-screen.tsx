'use client';

import React, { useState, useMemo } from 'react';
import { 
  SacredCard, 
  EthicalDialog, 
  SpiritualLoading,
  ValueBadge,
  AnimatedButton 
} from '@/components/ui';
import { 
  CaseStudyModal, 
  ImpactMetrics, 
  ClientLogos, 
  TestimonialCarousel,
  TimelineView 
} from '@/components/portfolio';
import { useEthicalValidation } from '@/core/hooks/use-ethical-validation';
import { useSpiritualTiming } from '@/core/hooks/use-spiritual-timing';
import { spiritualAnalyticsService } from '@/core/services/analytics-dashboard';
import { caseStudyGenerator } from '@/core/services/case-study-generator';

// Types aligned with spiritual architecture
interface SpiritualCaseStudy {
  id: string;
  ventureId: string;
  title: string;
  sacredChallenge: string;
  spiritualSolution: string;
  legacyResults: string;
  ethicalImpact: {
    communityValue: number;
    culturalContribution: number;
    spiritualAlignment: number;
    legacyScore: number;
  };
  clientTestimonial: {
    text: string;
    author: string;
    role: string;
    culturalContext: string;
  };
  timeline: Array<{
    phase: string;
    duration: string;
    spiritualMilestone: string;
    ethicalValidation: boolean;
  }>;
  technologies: Array<{
    name: string;
    spiritualCompliance: boolean;
    ethicalApproval: string;
  }>;
  media: {
    images: Array<{ url: string; alt: string; culturalAppropriate: boolean }>;
    videos?: Array<{ url: string; duration: string; accessibility: boolean }>;
    mockups?: Array<{ type: string; ethicalApproved: boolean }>;
  };
  culturalContext: {
    region: string;
    language: string;
    spiritualTraditions: string[];
    accessibilityFeatures: string[];
  };
}

interface CaseStudiesScreenProps {
  initialVentureFilter?: string;
  culturalContext?: string;
  spiritualTheme?: 'light' | 'dark' | 'dimensional';
}

export const CaseStudiesScreen: React.FC<CaseStudiesScreenProps> = ({
  initialVentureFilter = 'all',
  culturalContext = 'global',
  spiritualTheme = 'light'
}) => {
  // Spiritual state management
  const [selectedVenture, setSelectedVenture] = useState(initialVentureFilter);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<SpiritualCaseStudy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [culturalFilter, setCulturalFilter] = useState(culturalContext);
  const [impactFilter, setImpactFilter] = useState('all');
  const [loadingState, setLoadingState] = useState<'sacred' | 'ethical' | 'complete'>('sacred');

  // Spiritual hooks integration
  const { validateContent, ethicalApproval } = useEthicalValidation();
  const { sacredTiming, spiritualTransition } = useSpiritualTiming();
  const [caseStudies, setCaseStudies] = useState<SpiritualCaseStudy[]>([]);

  // Memoized filtered case studies with spiritual optimization
  const filteredCaseStudies = useMemo(() => {
    return caseStudies.filter(study => {
      const ventureMatch = selectedVenture === 'all' || study.ventureId === selectedVenture;
      const culturalMatch = culturalFilter === 'global' || study.culturalContext.region === culturalFilter;
      const impactMatch = impactFilter === 'all' || study.ethicalImpact.legacyScore >= 80;
      
      return ventureMatch && culturalMatch && impactMatch;
    });
  }, [caseStudies, selectedVenture, culturalFilter, impactFilter]);

  // Spiritual analytics tracking
  const trackCaseStudyView = async (caseStudy: SpiritualCaseStudy) => {
    await spiritualAnalyticsService.trackEngagement({
      type: 'case_study_view',
      ventureId: caseStudy.ventureId,
      culturalContext: caseStudy.culturalContext,
      spiritualMetrics: caseStudy.ethicalImpact,
      timestamp: sacredTiming.getSacredTimestamp()
    });
  };

  // Ethical validation for case study content
  const validateCaseStudy = async (study: SpiritualCaseStudy) => {
    const validation = await validateContent({
      content: {
        title: study.title,
        challenge: study.sacredChallenge,
        solution: study.spiritualSolution,
        results: study.legacyResults
      },
      culturalContext: study.culturalContext,
      spiritualThemes: study.culturalContext.spiritualTraditions
    });

    return validation.isApproved;
  };

  // Handle case study selection with spiritual timing
  const handleCaseStudySelect = async (study: SpiritualCaseStudy) => {
    setLoadingState('ethical');
    
    const isValid = await validateCaseStudy(study);
    if (!isValid) {
      await ethicalApproval.showEthicalWarning('content_validation_failed');
      return;
    }

    await spiritualTransition.enter();
    setSelectedCaseStudy(study);
    setIsModalOpen(true);
    await trackCaseStudyView(study);
    setLoadingState('complete');
  };

  // Generate case studies with AI spiritual compliance
  const loadCaseStudies = async () => {
    try {
      setLoadingState('sacred');
      const generatedStudies = await caseStudyGenerator.generateSpiritualCaseStudies({
        ventureFilter: selectedVenture,
        culturalContext: culturalFilter,
        impactLevel: impactFilter
      });

      // Validate all case studies ethically
      const validatedStudies = await Promise.all(
        generatedStudies.map(async (study) => {
          const isValid = await validateCaseStudy(study);
          return isValid ? study : null;
        })
      );

      setCaseStudies(validatedStudies.filter(Boolean) as SpiritualCaseStudy[]);
      setLoadingState('complete');
    } catch (error) {
      console.error('Failed to load sacred case studies:', error);
      setLoadingState('complete');
    }
  };

  // Spiritual lifecycle
  React.useEffect(() => {
    loadCaseStudies();
  }, [selectedVenture, culturalFilter, impactFilter]);

  return (
    <div className="sacred-container dimensional-scroll-section">
      {/* Spiritual Loading State */}
      {loadingState !== 'complete' && (
        <div className="spiritual-loading-overlay">
          <SpiritualLoading 
            type={loadingState}
            message={`${loadingState === 'sacred' ? 'Validating Spiritual Integrity' : 'Ensuring Ethical Compliance'}`}
          />
        </div>
      )}

      {/* Sacred Header Section */}
      <section className="sacred-hero-section">
        <div className="spiritual-gradient-bg">
          <h1 className="sacred-text-h1">Sacred Case Studies</h1>
          <p className="spiritual-text-lead">
            Witness the spiritual impact of our ventures through ethically-validated success stories
          </p>
        </div>
      </section>

      {/* Ethical Filter System */}
      <section className="ethical-filters-section">
        <SacredCard className="filter-container">
          <div className="filter-grid">
            {/* Venture Filter */}
            <div className="filter-group">
              <label className="spiritual-label">Sacred Venture</label>
              <select 
                value={selectedVenture}
                onChange={(e) => setSelectedVenture(e.target.value)}
                className="ethical-select"
              >
                <option value="all">All Ventures</option>
                <option value="venture-1">Spiritual Architecture</option>
                <option value="venture-2">AI Branding Studio</option>
                <option value="venture-3">Venture Ecosystem</option>
                {/* Add more ventures as needed */}
              </select>
            </div>

            {/* Cultural Context Filter */}
            <div className="filter-group">
              <label className="spiritual-label">Cultural Context</label>
              <select 
                value={culturalFilter}
                onChange={(e) => setCulturalFilter(e.target.value)}
                className="ethical-select"
              >
                <option value="global">Global Wisdom</option>
                <option value="africa">African Heritage</option>
                <option value="asia">Asian Traditions</option>
                <option value="europe">European Legacy</option>
                <option value="americas">American Innovation</option>
              </select>
            </div>

            {/* Impact Level Filter */}
            <div className="filter-group">
              <label className="spiritual-label">Legacy Impact</label>
              <select 
                value={impactFilter}
                onChange={(e) => setImpactFilter(e.target.value)}
                className="ethical-select"
              >
                <option value="all">All Impact Levels</option>
                <option value="high">High Legacy (80+ Score)</option>
                <option value="medium">Medium Impact (60-79)</option>
                <option value="low">Developing Impact (Below 60)</option>
              </select>
            </div>
          </div>
        </SacredCard>
      </section>

      {/* Case Studies Grid */}
      <section className="sacred-case-studies-grid">
        <div className="grid-layout spiritual-masonry">
          {filteredCaseStudies.map((study, index) => (
            <SacredCard 
              key={study.id}
              className="case-study-card"
              onClick={() => handleCaseStudySelect(study)}
              data-spiritual-index={index}
            >
              {/* Case Study Header */}
              <div className="case-study-header">
                <h3 className="sacred-text-h3">{study.title}</h3>
                <ValueBadge 
                  value={study.ethicalImpact.legacyScore}
                  type="legacy"
                  size="medium"
                />
              </div>

              {/* Spiritual Challenge Preview */}
              <div className="challenge-preview">
                <h4 className="spiritual-text-h4">Sacred Challenge</h4>
                <p className="spiritual-text-body">
                  {study.sacredChallenge.substring(0, 150)}...
                </p>
              </div>

              {/* Impact Metrics Preview */}
              <div className="impact-preview">
                <ImpactMetrics 
                  metrics={study.ethicalImpact}
                  size="compact"
                  showLabels={false}
                />
              </div>

              {/* Cultural Context Badges */}
              <div className="cultural-badges">
                {study.culturalContext.spiritualTraditions.map(tradition => (
                  <ValueBadge 
                    key={tradition}
                    value={tradition}
                    type="cultural"
                    size="small"
                  />
                ))}
              </div>

              {/* Spiritual Call to Action */}
              <div className="sacred-cta">
                <AnimatedButton 
                  variant="sacred"
                  size="medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCaseStudySelect(study);
                  }}
                >
                  Explore Sacred Journey
                </AnimatedButton>
              </div>
            </SacredCard>
          ))}
        </div>

        {/* Empty State */}
        {filteredCaseStudies.length === 0 && loadingState === 'complete' && (
          <div className="sacred-empty-state">
            <div className="spiritual-icon">🕊️</div>
            <h3 className="sacred-text-h3">No Case Studies Found</h3>
            <p className="spiritual-text-body">
              Adjust your spiritual filters or explore different cultural contexts
            </p>
            <AnimatedButton 
              variant="ethical"
              onClick={() => {
                setSelectedVenture('all');
                setCulturalFilter('global');
                setImpactFilter('all');
              }}
            >
              Reset Sacred Filters
            </AnimatedButton>
          </div>
        )}
      </section>

      {/* Client Testimonials Carousel */}
      <section className="sacred-testimonials">
        <h2 className="sacred-text-h2">Spiritual Endorsements</h2>
        <TestimonialCarousel 
          testimonials={filteredCaseStudies
            .filter(study => study.clientTestimonial)
            .map(study => study.clientTestimonial)
          }
          culturalContext={culturalFilter}
        />
      </section>

      {/* Client Logos Showcase */}
      <section className="sacred-clients-showcase">
        <h2 className="sacred-text-h2">Trusted by Sacred Ventures</h2>
        <ClientLogos 
          ventures={filteredCaseStudies.map(study => ({
            id: study.ventureId,
            name: study.title,
            logo: `/assets/ventures/logos/${study.ventureId}.svg`,
            culturalContext: study.culturalContext.region
          }))}
        />
      </section>

      {/* Case Study Modal */}
      <EthicalDialog
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCaseStudy(null);
        }}
        size="xl"
        spiritualTheme={spiritualTheme}
      >
        {selectedCaseStudy && (
          <CaseStudyModal
            caseStudy={selectedCaseStudy}
            onClose={() => setIsModalOpen(false)}
            culturalContext={culturalFilter}
          />
        )}
      </EthicalDialog>

      {/* Spiritual Analytics Integration */}
      <div className="spiritual-analytics-hidden">
        {filteredCaseStudies.map(study => (
          <div 
            key={study.id}
            data-analytics-case-study={study.id}
            data-venture={study.ventureId}
            data-cultural-context={study.culturalContext.region}
            data-legacy-score={study.ethicalImpact.legacyScore}
          />
        ))}
      </div>
    </div>
  );
};

// Spiritual Styles
const spiritualStyles = `
.sacred-container {
  min-height: 100vh;
  background: var(--spiritual-gradient-bg);
  padding: var(--sacred-spacing-xl);
}

.spiritual-loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--sacred-overlay-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--spiritual-z-max);
}

.sacred-hero-section {
  text-align: center;
  padding: var(--sacred-spacing-4xl) 0;
  margin-bottom: var(--sacred-spacing-2xl);
}

.spiritual-gradient-bg {
  background: linear-gradient(135deg, var(--sacred-primary), var(--spiritual-accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.ethical-filters-section {
  margin-bottom: var(--sacred-spacing-2xl);
}

.filter-container {
  padding: var(--sacred-spacing-lg);
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--sacred-spacing-lg);
  align-items: end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: var(--sacred-spacing-sm);
}

.ethical-select {
  padding: var(--sacred-spacing-md);
  border: 1px solid var(--spiritual-border);
  border-radius: var(--sacred-radius-md);
  background: var(--ethical-bg);
  color: var(--spiritual-text);
  font-family: inherit;
}

.sacred-case-studies-grid {
  margin-bottom: var(--sacred-spacing-4xl);
}

.grid-layout {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--sacred-spacing-xl);
}

.case-study-card {
  cursor: pointer;
  transition: all 0.3s var(--spiritual-easing);
  padding: var(--sacred-spacing-lg);
}

.case-study-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--spiritual-glow);
}

.case-study-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: var(--sacred-spacing-md);
}

.challenge-preview {
  margin-bottom: var(--sacred-spacing-lg);
}

.impact-preview {
  margin-bottom: var(--sacred-spacing-md);
}

.cultural-badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sacred-spacing-sm);
  margin-bottom: var(--sacred-spacing-lg);
}

.sacred-cta {
  display: flex;
  justify-content: center;
}

.sacred-empty-state {
  text-align: center;
  padding: var(--sacred-spacing-4xl);
  grid-column: 1 / -1;
}

.spiritual-icon {
  font-size: 3rem;
  margin-bottom: var(--sacred-spacing-lg);
}

.sacred-testimonials,
.sacred-clients-showcase {
  margin-bottom: var(--sacred-spacing-4xl);
}

.spiritual-analytics-hidden {
  display: none;
}

/* Dimensional Scroll Adaptations */
@media (min-width: 1024px) {
  .spiritual-masonry {
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  }
}

/* Mobile Spiritual Adaptations */
@media (max-width: 768px) {
  .sacred-container {
    padding: var(--sacred-spacing-md);
  }
  
  .filter-grid {
    grid-template-columns: 1fr;
  }
  
  .grid-layout {
    grid-template-columns: 1fr;
  }
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  .case-study-card {
    transition: none;
  }
  
  .case-study-card:hover {
    transform: none;
  }
}

/* Spiritual Theme Variations */
[data-theme="dark"] .case-study-card {
  background: var(--sacred-dark-bg);
}

[data-theme="dimensional"] .case-study-card {
  border: 1px solid var(--dimensional-glow);
}
`;

// Inject spiritual styles
if (typeof document !== 'undefined') {
  const styleSheet = new CSSStyleSheet();
  styleSheet.replaceSync(spiritualStyles);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, styleSheet];
}

export default CaseStudiesScreen;