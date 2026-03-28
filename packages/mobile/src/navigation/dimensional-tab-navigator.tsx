'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useDimensionScroll } from '../../core/hooks/use-dimension-scroll';
import { sacredNavigation } from '../../config/sacred';
import { ethicalNavigationValidator } from '../../core/services/validation/ethical-validator';

// Types for dimensional navigation system
interface DimensionalTab {
  id: string;
  label: string;
  path: string;
  icon: string;
  dimension: '1d' | '2d' | '3d' | '4d';
  spiritualWeight: number;
  ethicalGuardrails: string[];
  requiresValidation?: boolean;
  legacyTier?: 'foundation' | 'growth' | 'legacy';
}

interface DimensionalState {
  activeDimension: '1d' | '2d' | '3d' | '4d';
  spiritualAlignment: number;
  ethicalCompliance: boolean;
  temporalPosition: number;
  spatialDepth: number;
}

interface NavigationEvent {
  type: 'spiritual' | 'ethical' | 'dimensional' | 'legacy';
  tabId: string;
  timestamp: number;
  validationResult: any;
}

// Enterprise-level dimensional navigation configuration
const DIMENSIONAL_TABS: DimensionalTab[] = [
  {
    id: 'spiritual-core',
    label: 'Spiritual Core',
    path: '/philosophy',
    icon: 'sacred-geometry',
    dimension: '4d',
    spiritualWeight: 0.95,
    ethicalGuardrails: ['faith-respect', 'cultural-context', 'truth-verification'],
    requiresValidation: true,
    legacyTier: 'legacy'
  },
  {
    id: 'venture-ecosystem',
    label: 'Venture Ecosystem',
    path: '/ventures',
    icon: 'venture-orb',
    dimension: '3d',
    spiritualWeight: 0.85,
    ethicalGuardrails: ['portfolio-ethics', 'resource-allocation', 'synergy-validation'],
    legacyTier: 'growth'
  },
  {
    id: 'ai-branding-studio',
    label: 'AI Branding Studio',
    path: '/studio',
    icon: 'ai-branding',
    dimension: '3d',
    spiritualWeight: 0.80,
    ethicalGuardrails: ['cultural-appropriation', 'ethical-ai', 'truth-in-design'],
    requiresValidation: true
  },
  {
    id: 'portfolio-showcase',
    label: 'Portfolio Showcase',
    path: '/portfolio',
    icon: 'portfolio-grid',
    dimension: '2d',
    spiritualWeight: 0.75,
    ethicalGuardrails: ['truthful-representation', 'client-consent', 'impact-verification']
  },
  {
    id: 'agency-services',
    label: 'Agency Services',
    path: '/agency',
    icon: 'agency-platform',
    dimension: '2d',
    spiritualWeight: 0.70,
    ethicalGuardrails: ['transparent-pricing', 'service-ethics', 'delivery-standards']
  },
  {
    id: 'analytics',
    label: 'Spiritual Analytics',
    path: '/analytics',
    icon: 'analytics-dashboard',
    dimension: '4d',
    spiritualWeight: 0.90,
    ethicalGuardrails: ['data-privacy', 'ethical-metrics', 'legacy-tracking'],
    requiresValidation: true,
    legacyTier: 'legacy'
  }
];

export const DimensionalTabNavigator: React.FC = () => {
  // Core spiritual and navigation hooks
  const router = useRouter();
  const pathname = usePathname();
  const { spiritualState, validateNavigation } = useSpiritualContext();
  const { scrollState, updateDimensionalPosition } = useDimensionScroll();
  
  // Enterprise state management
  const [dimensionalState, setDimensionalState] = useState<DimensionalState>({
    activeDimension: '2d',
    spiritualAlignment: 0.85,
    ethicalCompliance: true,
    temporalPosition: 0,
    spatialDepth: 1
  });
  
  const [navigationHistory, setNavigationHistory] = useState<NavigationEvent[]>([]);
  const [ethicalValidation, setEthicalValidation] = useState<Map<string, boolean>>(new Map());
  const [spiritualResonance, setSpiritualResonance] = useState<number>(0);
  
  // Refs for dimensional calculations
  const navigatorRef = useRef<HTMLDivElement>(null);
  const temporalRef = useRef<number>(0);
  const spatialRef = useRef<{ x: number; y: number; z: number }>({ x: 0, y: 0, z: 1 });

  // Ethical validation system
  const validateTabNavigation = useCallback(async (tab: DimensionalTab): Promise<boolean> => {
    try {
      const validationResult = await ethicalNavigationValidator.validate({
        targetPath: tab.path,
        spiritualWeight: tab.spiritualWeight,
        guardrails: tab.ethicalGuardrails,
        userSpiritualLevel: spiritualState.alignmentLevel,
        temporalContext: temporalRef.current
      });

      // Log navigation event for spiritual audit trail
      const navigationEvent: NavigationEvent = {
        type: 'spiritual',
        tabId: tab.id,
        timestamp: Date.now(),
        validationResult
      };

      setNavigationHistory(prev => [...prev.slice(-99), navigationEvent]);
      
      if (validationResult.compliant) {
        setEthicalValidation(prev => new Map(prev.set(tab.id, true)));
        setSpiritualResonance(validationResult.resonanceScore);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Ethical navigation validation failed:', error);
      return false;
    }
  }, [spiritualState.alignmentLevel]);

  // Dimensional transition effects
  const calculateDimensionalTransform = useCallback((tab: DimensionalTab, index: number) => {
    const baseDimensions = {
      '1d': { scale: 0.9, opacity: 0.7, depth: 0 },
      '2d': { scale: 1.0, opacity: 0.9, depth: 1 },
      '3d': { scale: 1.1, opacity: 1.0, depth: 2 },
      '4d': { scale: 1.2, opacity: 1.0, depth: 3 }
    };

    const dimensionConfig = baseDimensions[tab.dimension];
    const activeIndex = DIMENSIONAL_TABS.findIndex(t => t.path === pathname);
    const distance = Math.abs(index - activeIndex);
    
    return {
      scale: dimensionConfig.scale - (distance * 0.1),
      opacity: dimensionConfig.opacity - (distance * 0.2),
      zIndex: dimensionConfig.depth,
      rotateY: (index - activeIndex) * 5
    };
  }, [pathname]);

  // Spiritual resonance calculator
  const calculateSpiritualResonance = useCallback(() => {
    const activeTab = DIMENSIONAL_TABS.find(tab => tab.path === pathname);
    if (!activeTab) return 0;

    const baseResonance = activeTab.spiritualWeight;
    const historyBonus = navigationHistory
      .filter(event => event.tabId === activeTab.id)
      .length * 0.05;
    
    return Math.min(baseResonance + historyBonus, 1.0);
  }, [pathname, navigationHistory]);

  // Handle dimensional navigation with ethical validation
  const handleDimensionalNavigation = async (tab: DimensionalTab) => {
    // Pre-navigation ethical validation
    if (tab.requiresValidation && !await validateTabNavigation(tab)) {
      console.warn('Ethical validation failed for navigation to:', tab.label);
      return;
    }

    // Dimensional transition preparation
    setDimensionalState(prev => ({
      ...prev,
      activeDimension: tab.dimension,
      spiritualAlignment: tab.spiritualWeight
    }));

    // Update dimensional scroll context
    updateDimensionalPosition({
      dimension: tab.dimension,
      spiritualAlignment: tab.spiritualWeight,
      ethicalStatus: true
    });

    // Execute navigation with spiritual timing
    setTimeout(() => {
      router.push(tab.path);
    }, sacredNavigation.transitionTiming);
  };

  // Real-time dimensional adjustments
  useEffect(() => {
    const resonance = calculateSpiritualResonance();
    setSpiritualResonance(resonance);
    
    // Update temporal position for 4D navigation
    temporalRef.current = Date.now();
  }, [pathname, calculateSpiritualResonance]);

  // Spiritual alignment monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      setDimensionalState(prev => ({
        ...prev,
        spiritualAlignment: spiritualState.alignmentLevel,
        ethicalCompliance: spiritualState.ethicalCompliance
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [spiritualState]);

  // Render individual dimensional tab with spiritual enhancements
  const renderDimensionalTab = (tab: DimensionalTab, index: number) => {
    const isActive = pathname === tab.path;
    const transform = calculateDimensionalTransform(tab, index);
    const isValidated = ethicalValidation.get(tab.id);
    const spiritualGlow = spiritualResonance * 0.3;

    return (
      <motion.div
        key={tab.id}
        className={`
          dimensional-tab 
          dimension-${tab.dimension}
          ${isActive ? 'active' : ''}
          ${isValidated ? 'ethically-validated' : ''}
          spiritual-tier-${tab.legacyTier || 'standard'}
        `}
        style={{
          '--spiritual-glow': spiritualGlow,
          '--dimensional-depth': transform.depth,
          '--ethical-compliance': dimensionalState.ethicalCompliance ? 1 : 0
        } as React.CSSProperties}
        animate={{
          scale: transform.scale,
          opacity: transform.opacity,
          rotateY: transform.rotateY,
          zIndex: transform.zIndex
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
        whileHover={{
          scale: transform.scale * 1.05,
          y: -2
        }}
        whileTap={{
          scale: transform.scale * 0.95
        }}
      >
        <button
          onClick={() => handleDimensionalNavigation(tab)}
          className="dimensional-tab-button"
          disabled={!dimensionalState.ethicalCompliance}
          aria-label={`Navigate to ${tab.label} - ${tab.dimension} dimensional experience`}
        >
          {/* Spiritual Icon with Sacred Geometry */}
          <div className="sacred-icon-wrapper">
            <div className={`sacred-icon ${tab.icon}`} />
            {tab.requiresValidation && (
              <div className={`ethical-badge ${isValidated ? 'validated' : 'pending'}`} />
            )}
          </div>

          {/* Tab Label with Spiritual Typography */}
          <span className="tab-label spiritual-text">
            {tab.label}
          </span>

          {/* Dimensional Indicator */}
          <div className="dimensional-indicator">
            <span className="dimension-badge">{tab.dimension}</span>
            {tab.legacyTier && (
              <span className={`legacy-badge tier-${tab.legacyTier}`}>
                {tab.legacyTier}
              </span>
            )}
          </div>

          {/* Spiritual Resonance Bar */}
          <div className="resonance-bar">
            <motion.div 
              className="resonance-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: spiritualResonance }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </button>

        {/* Dimensional Tooltip with Ethical Information */}
        <div className="dimensional-tooltip">
          <div className="tooltip-content">
            <h4>{tab.label}</h4>
            <p>Dimension: {tab.dimension.toUpperCase()}</p>
            <p>Spiritual Weight: {(tab.spiritualWeight * 100).toFixed(0)}%</p>
            <div className="ethical-guardrails">
              {tab.ethicalGuardrails.map(guardrail => (
                <span key={guardrail} className="guardrail-tag">
                  {guardrail}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div 
      ref={navigatorRef}
      className={`
        dimensional-tab-navigator
        active-dimension-${dimensionalState.activeDimension}
        spiritual-alignment-${Math.floor(dimensionalState.spiritualAlignment * 10)}
        ${dimensionalState.ethicalCompliance ? 'ethically-compliant' : 'ethical-violation'}
      `}
    >
      {/* Spiritual Navigation Header */}
      <div className="spiritual-navigation-header">
        <div className="dimensional-status">
          <span className="current-dimension">
            {dimensionalState.activeDimension.toUpperCase()}
          </span>
          <div className="spiritual-metrics">
            <span className="alignment-meter">
              Alignment: {(dimensionalState.spiritualAlignment * 100).toFixed(1)}%
            </span>
            <span className={`compliance-status ${dimensionalState.ethicalCompliance ? 'compliant' : 'violation'}`}>
              {dimensionalState.ethicalCompliance ? '✓ Ethical' : '✗ Review'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Dimensional Navigation Grid */}
      <motion.div 
        className="dimensional-tabs-grid"
        layout
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 50
        }}
      >
        <AnimatePresence mode="popLayout">
          {DIMENSIONAL_TABS.map((tab, index) => renderDimensionalTab(tab, index))}
        </AnimatePresence>
      </motion.div>

      {/* Spiritual Navigation Footer */}
      <div className="spiritual-navigation-footer">
        <div className="temporal-position">
          <span>Temporal: {new Date(temporalRef.current).toLocaleTimeString()}</span>
        </div>
        <div className="navigation-stats">
          <span>Journeys: {navigationHistory.length}</span>
          <span>Resonance: {(spiritualResonance * 100).toFixed(1)}%</span>
        </div>
      </div>

      {/* Dimensional Transition Overlay */}
      <AnimatePresence>
        {dimensionalState.spiritualAlignment > 0.9 && (
          <motion.div
            className="spiritual-transition-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Spiritual CSS-in-JS styles (to be extracted to CSS modules)
const dimensionalStyles = `
.dimensional-tab-navigator {
  --sacred-gold: #D4AF37;
  --spiritual-white: #F8F8FF;
  --ethical-green: #2E8B57;
  --dimensional-blue: #4169E1;
  --legacy-purple: #8A2BE2;
  
  position: relative;
  background: linear-gradient(135deg, var(--spiritual-white) 0%, #f0f8ff 100%);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 20px;
  padding: 1.5rem;
  margin: 1rem 0;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(10px);
}

.dimensional-tabs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  position: relative;
  z-index: 10;
}

.dimensional-tab {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.dimensional-tab::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(212, 175, 55, calc(var(--spiritual-glow, 0) * 0.3)) 0%,
    rgba(65, 105, 225, calc(var(--spiritual-glow, 0) * 0.2)) 50%,
    rgba(46, 139, 87, calc(var(--spiritual-glow, 0) * 0.1)) 100%
  );
  opacity: calc(var(--ethical-compliance, 1) * 0.8);
  border-radius: 16px;
}

.dimensional-tab-button {
  position: relative;
  width: 100%;
  padding: 1.5rem 1rem;
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid transparent;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  backdrop-filter: blur(5px);
}

.dimensional-tab-button:hover {
  background: rgba(255, 255, 255, 0.95);
  border-color: var(--sacred-gold);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(212, 175, 55, 0.3);
}

.dimensional-tab.active .dimensional-tab-button {
  background: rgba(212, 175, 55, 0.1);
  border-color: var(--sacred-gold);
  box-shadow: 0 0 30px rgba(212, 175, 55, 0.4);
}

.sacred-icon-wrapper {
  position: relative;
  margin-bottom: 0.75rem;
}

.sacred-icon {
  width: 40px;
  height: 40px;
  margin: 0 auto;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.ethical-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid white;
}

.ethical-badge.validated {
  background: var(--ethical-green);
}

.ethical-badge.pending {
  background: #FFA500;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.tab-label.spiritual-text {
  font-family: 'SacredSans', serif;
  font-weight: 600;
  color: #2C2C2C;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  display: block;
}

.dimensional-indicator {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.dimension-badge, .legacy-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
}

.dimension-badge {
  background: var(--dimensional-blue);
  color: white;
}

.legacy-badge.tier-legacy {
  background: var(--legacy-purple);
  color: white;
}

.legacy-badge.tier-growth {
  background: var(--ethical-green);
  color: white;
}

.legacy-badge.tier-foundation {
  background: #6C757D;
  color: white;
}

.resonance-bar {
  width: 100%;
  height: 3px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 2px;
  overflow: hidden;
}

.resonance-fill {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--ethical-green), var(--sacred-gold));
  transform-origin: left;
}

.dimensional-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-10px);
  opacity: 0;
  pointer-events: none;
  transition: all 0.3s ease;
  z-index: 1000;
}

.dimensional-tab:hover .dimensional-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(-5px);
}

.tooltip-content {
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 1rem;
  border-radius: 8px;
  min-width: 200px;
  backdrop-filter: blur(10px);
  border: 1px solid var(--sacred-gold);
}

.ethical-guardrails {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.5rem;
}

.guardrail-tag {
  background: rgba(46, 139, 87, 0.3);
  color: #90EE90;
  padding: 0.2rem 0.5rem;
  border-radius: 10px;
  font-size: 0.7rem;
  border: 1px solid rgba(46, 139, 87, 0.5);
}

.spiritual-navigation-header,
.spiritual-navigation-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(212, 175, 55, 0.2);
}

.spiritual-navigation-footer {
  border-bottom: none;
  border-top: 1px solid rgba(212, 175, 55, 0.2);
}

.dimensional-status {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.current-dimension {
  background: var(--dimensional-blue);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
}

.spiritual-metrics {
  display: flex;
  gap: 1rem;
  font-size: 0.8rem;
}

.alignment-meter {
  color: var(--sacred-gold);
  font-weight: 600;
}

.compliance-status.compliant {
  color: var(--ethical-green);
  font-weight: 600;
}

.compliance-status.violation {
  color: #DC3545;
  font-weight: 600;
}

.spiritual-transition-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, var(--sacred-gold), var(--legacy-purple));
  pointer-events: none;
  z-index: 5;
}

/* Dimension-specific styles */
.dimension-4d .dimensional-tab-button {
  border-width: 3px;
  border-style: double;
}

.dimension-3d .dimensional-tab-button {
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

/* Spiritual tier enhancements */
.spiritual-tier-legacy .dimensional-tab-button {
  background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(138, 43, 226, 0.1) 100%);
}

/* Responsive design */
@media (max-width: 768px) {
  .dimensional-tabs-grid {
    grid-template-columns: 1fr;
  }
  
  .spiritual-navigation-header,
  .spiritual-navigation-footer {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .dimensional-tab,
  .dimensional-tab-button {
    transition: none;
  }
  
  .ethical-badge.pending {
    animation: none;
  }
}
`;

// Export with spiritual validation
export default DimensionalTabNavigator;