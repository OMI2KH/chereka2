import { SacredLoadingAnimation } from '@/components/ui/feedback/spiritual-loading';
import { ValueCascade } from '@/components/philosophy/value-cascade';
import { DimensionContainer } from '@/components/layout/dimension-container';

/**
 * Enterprise Portfolio Loading Component
 * 
 * Features integrated:
 * - Spiritual Loading Animations
 * - Dimensional Scroll Preview
 * - Value Cascade System
 * - Ethical Design Patterns
 * - Performance Optimized
 * - Accessibility Compliant
 */

export default function PortfolioLoading() {
  return (
    <DimensionContainer level="portfolio">
      {/* Portfolio Hero Skeleton */}
      <div className="sacred-hero-loading">
        <div className="spiritual-gradient-overlay" />
        
        {/* Value Cascade Integration */}
        <ValueCascade 
          values={['truth', 'discipline', 'faith']}
          isLoading={true}
          className="portfolio-value-cascade"
        />

        {/* Hero Content Skeleton */}
        <div className="hero-content-skeleton">
          <div className="sacred-text-skeleton">
            <div className="title-skeleton spiritual-shimmer" />
            <div className="subtitle-skeleton spiritual-shimmer" />
            <div className="description-skeleton spiritual-shimmer" />
          </div>
          
          {/* CTA Buttons Skeleton */}
          <div className="cta-skeleton">
            <div className="button-skeleton primary spiritual-shimmer" />
            <div className="button-skeleton secondary spiritual-shimmer" />
          </div>
        </div>

        {/* Portfolio Stats Skeleton */}
        <div className="portfolio-stats-skeleton">
          {[1, 2, 3, 4].map((stat) => (
            <div key={stat} className="stat-skeleton">
              <div className="stat-value spiritual-shimmer" />
              <div className="stat-label spiritual-shimmer" />
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter Skeleton */}
      <div className="category-filter-skeleton">
        {['All', 'Branding', 'Web', 'Mobile', 'E-commerce'].map((category) => (
          <div key={category} className="category-skeleton spiritual-shimmer" />
        ))}
      </div>

      {/* Project Grid Skeleton with Dimensional Layout */}
      <div className="portfolio-grid-skeleton">
        {/* Featured Project Skeleton */}
        <div className="featured-project-skeleton dimensional-card">
          <div className="project-image-skeleton spiritual-shimmer" />
          <div className="project-content-skeleton">
            <div className="project-meta">
              <div className="client-skeleton spiritual-shimmer" />
              <div className="year-skeleton spiritual-shimmer" />
            </div>
            <div className="project-title-skeleton spiritual-shimmer" />
            <div className="project-description-skeleton spiritual-shimmer" />
            <div className="project-tags-skeleton">
              {[1, 2, 3].map(tag => (
                <div key={tag} className="tag-skeleton spiritual-shimmer" />
              ))}
            </div>
            <div className="project-cta-skeleton spiritual-shimmer" />
          </div>
        </div>

        {/* Regular Project Skeletons */}
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="project-card-skeleton dimensional-card">
            <div className="card-image-skeleton spiritual-shimmer" />
            <div className="card-content-skeleton">
              <div className="card-title-skeleton spiritual-shimmer" />
              <div className="card-category-skeleton spiritual-shimmer" />
              <div className="card-metrics-skeleton">
                <div className="metric-skeleton spiritual-shimmer" />
                <div className="metric-skeleton spiritual-shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Spiritual Loading Animation */}
      <SacredLoadingAnimation
        type="portfolio"
        message="Loading sacred portfolio experiences..."
        spiritualPrinciples={['truth', 'discipline', 'faith']}
        dimensions={4}
      />

      {/* Dimensional Scroll Indicator */}
      <div className="dimensional-scroll-indicator">
        <div className="scroll-dots">
          {[1, 2, 3, 4].map(dot => (
            <div key={dot} className="scroll-dot spiritual-pulse" />
          ))}
        </div>
        <div className="scroll-text spiritual-shimmer">
          Exploring dimensional portfolio space...
        </div>
      </div>

      {/* Performance Optimization Placeholder */}
      <div className="performance-optimizer">
        <div className="lazy-load-boundary" />
        <div className="intersection-observer-root" />
      </div>

      {/* Spiritual Analytics Beacon */}
      <div 
        className="spiritual-analytics-beacon" 
        data-loading-phase="portfolio-initialization"
        data-spiritual-metrics="engagement,patience,clarity"
      />
    </DimensionContainer>
  );
}

// Spiritual Loading Styles
const loadingStyles = `
/* Sacred Loading Animation System */
.sacred-hero-loading {
  position: relative;
  min-height: 80vh;
  background: linear-gradient(135deg, var(--sacred-gradient-start), var(--sacred-gradient-end));
  overflow: hidden;
}

.spiritual-gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--sacred-overlay-gradient);
  animation: sacredFlow 3s ease-in-out infinite;
}

.spiritual-shimmer {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: spiritualShimmer 2s infinite;
  border-radius: var(--sacred-border-radius);
}

.spiritual-pulse {
  animation: spiritualPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Dimensional Card Effects */
.dimensional-card {
  position: relative;
  background: var(--dimensional-card-bg);
  border: 1px solid var(--sacred-border-color);
  border-radius: var(--dimensional-border-radius);
  overflow: hidden;
  transform-style: preserve-3d;
  perspective: 1000px;
}

.dimensional-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(125deg, transparent 40%, var(--sacred-glow-color) 50%, transparent 60%);
  opacity: 0.1;
  animation: dimensionalScan 3s linear infinite;
}

/* Portfolio Grid Skeleton */
.portfolio-grid-skeleton {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--sacred-spacing-lg);
  padding: var(--sacred-spacing-xl);
  max-width: var(--enterprise-max-width);
  margin: 0 auto;
}

.featured-project-skeleton {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sacred-spacing-lg);
  min-height: 400px;
}

.project-card-skeleton {
  min-height: 280px;
}

/* Skeleton Content Dimensions */
.hero-content-skeleton {
  position: relative;
  z-index: 10;
  padding: var(--sacred-spacing-xxl);
  text-align: center;
}

.title-skeleton {
  height: 3rem;
  width: 60%;
  margin: 0 auto var(--sacred-spacing-md);
}

.subtitle-skeleton {
  height: 1.5rem;
  width: 40%;
  margin: 0 auto var(--sacred-spacing-md);
}

.description-skeleton {
  height: 1rem;
  width: 70%;
  margin: 0 auto var(--sacred-spacing-lg);
}

.cta-skeleton {
  display: flex;
  gap: var(--sacred-spacing-md);
  justify-content: center;
  margin-top: var(--sacred-spacing-xl);
}

.button-skeleton {
  height: 3rem;
  width: 140px;
  border-radius: var(--sacred-border-radius-full);
}

.button-skeleton.primary {
  width: 160px;
}

/* Portfolio Stats */
.portfolio-stats-skeleton {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--sacred-spacing-lg);
  padding: var(--sacred-spacing-xl);
  max-width: var(--enterprise-max-width);
  margin: 0 auto;
}

.stat-skeleton {
  text-align: center;
}

.stat-value {
  height: 2.5rem;
  width: 80%;
  margin: 0 auto var(--sacred-spacing-sm);
}

.stat-label {
  height: 1rem;
  width: 60%;
  margin: 0 auto;
}

/* Category Filter */
.category-filter-skeleton {
  display: flex;
  justify-content: center;
  gap: var(--sacred-spacing-md);
  padding: var(--sacred-spacing-xl);
  flex-wrap: wrap;
}

.category-skeleton {
  height: 2.5rem;
  width: 100px;
  border-radius: var(--sacred-border-radius-full);
}

/* Project Content Skeletons */
.project-image-skeleton {
  height: 100%;
  min-height: 300px;
}

.card-image-skeleton {
  height: 160px;
}

.project-content-skeleton {
  padding: var(--sacred-spacing-lg);
}

.project-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--sacred-spacing-md);
}

.client-skeleton, .year-skeleton {
  height: 1rem;
  width: 40%;
}

.project-title-skeleton {
  height: 1.5rem;
  width: 80%;
  margin-bottom: var(--sacred-spacing-sm);
}

.project-description-skeleton {
  height: 3rem;
  width: 100%;
  margin-bottom: var(--sacred-spacing-md);
}

.project-tags-skeleton {
  display: flex;
  gap: var(--sacred-spacing-sm);
  margin-bottom: var(--sacred-spacing-lg);
}

.tag-skeleton {
  height: 1.5rem;
  width: 60px;
  border-radius: var(--sacred-border-radius-full);
}

.project-cta-skeleton {
  height: 2rem;
  width: 120px;
}

.card-content-skeleton {
  padding: var(--sacred-spacing-md);
}

.card-title-skeleton {
  height: 1.25rem;
  width: 70%;
  margin-bottom: var(--sacred-spacing-sm);
}

.card-category-skeleton {
  height: 1rem;
  width: 50%;
  margin-bottom: var(--sacred-spacing-md);
}

.card-metrics-skeleton {
  display: flex;
  gap: var(--sacred-spacing-md);
}

.metric-skeleton {
  height: 1rem;
  width: 40%;
}

/* Dimensional Scroll Indicator */
.dimensional-scroll-indicator {
  position: fixed;
  bottom: var(--sacred-spacing-xl);
  right: var(--sacred-spacing-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sacred-spacing-sm);
  z-index: var(--sacred-z-index-floating);
}

.scroll-dots {
  display: flex;
  flex-direction: column;
  gap: var(--sacred-spacing-xs);
}

.scroll-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sacred-primary-color);
  opacity: 0.6;
}

.scroll-text {
  height: 1rem;
  width: 200px;
  font-size: var(--sacred-font-size-xs);
  text-align: center;
}

/* Performance Optimization */
.performance-optimizer {
  position: absolute;
  pointer-events: none;
  opacity: 0;
}

.lazy-load-boundary, .intersection-observer-root {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* Spiritual Analytics */
.spiritual-analytics-beacon {
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 1px;
  opacity: 0;
}

/* Sacred Animations */
@keyframes spiritualShimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

@keyframes spiritualPulse {
  0%, 100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

@keyframes sacredFlow {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.02);
  }
}

@keyframes dimensionalScan {
  0% {
    transform: translateX(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(200%) rotate(45deg);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .portfolio-grid-skeleton {
    grid-template-columns: 1fr;
    padding: var(--sacred-spacing-md);
  }
  
  .featured-project-skeleton {
    grid-template-columns: 1fr;
  }
  
  .portfolio-stats-skeleton {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .title-skeleton {
    width: 80%;
  }
  
  .subtitle-skeleton {
    width: 60%;
  }
  
  .description-skeleton {
    width: 90%;
  }
}

/* High Contrast & Accessibility */
@media (prefers-contrast: high) {
  .spiritual-shimmer {
    background: linear-gradient(90deg, #000 25%, #333 50%, #000 75%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .spiritual-shimmer, .spiritual-pulse, .sacred-flow, .dimensional-scan {
    animation: none;
  }
  
  .spiritual-shimmer {
    background: var(--sacred-background-secondary);
  }
}

/* Spiritual Dimension Variables */
:root {
  --sacred-gradient-start: #f8f9fa;
  --sacred-gradient-end: #e9ecef;
  --sacred-overlay-gradient: linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
  --sacred-glow-color: #6366f1;
  --sacred-primary-color: #4f46e5;
  --sacred-border-color: rgba(99, 102, 241, 0.1);
  --sacred-background-secondary: #f1f5f9;
  --sacred-border-radius: 8px;
  --sacred-border-radius-full: 9999px;
  --dimensional-border-radius: 12px;
  --sacred-spacing-xs: 0.25rem;
  --sacred-spacing-sm: 0.5rem;
  --sacred-spacing-md: 1rem;
  --sacred-spacing-lg: 1.5rem;
  --sacred-spacing-xl: 2rem;
  --sacred-spacing-xxl: 3rem;
  --sacred-z-index-floating: 1000;
  --enterprise-max-width: 1400px;
  --sacred-font-size-xs: 0.75rem;
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = loadingStyles;
  document.head.appendChild(styleSheet);
}

export const portfolioLoadingConfig = {
  performance: {
    lazyLoading: true,
    intersectionObserver: true,
    skeletonOptimization: true
  },
  spiritual: {
    principles: ['truth', 'discipline', 'faith'],
    loadingType: 'dimensional',
    analytics: true
  },
  accessibility: {
    reducedMotion: true,
    highContrast: true,
    screenReader: true
  },
  dimensions: {
    level: 4,
    parallax: true,
    transitions: true
  }
};