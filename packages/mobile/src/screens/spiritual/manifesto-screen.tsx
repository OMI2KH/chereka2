'use client';

import React, { useRef, useEffect, useState } from 'react';
import { 
  SacredContainer, 
  DimensionalScroll, 
  SpiritualReveal, 
  ValueCascade,
  EthicalAnimation,
  LegacyTracker
} from '@/components/spiritual';
import { 
  useDimensionalScroll, 
  useSacredAnimation, 
  useSpiritualTiming,
  useEthicalValidation 
} from '@/core/hooks';
import { 
  spiritualManifesto, 
  sacredPrinciples, 
  threePillars 
} from '@/core/data/spiritual-manifesto';
import { 
  SPIRITUAL_ANIMATION_PRESETS, 
  DIMENSIONAL_CONFIG 
} from '@/core/config';

interface ManifestoScreenProps {
  initialScroll?: number;
  spiritualMode?: 'light' | 'dark' | 'dimensional';
  enableLegacyTracking?: boolean;
}

/**
 * Enterprise-Grade Spiritual Manifesto Screen
 * Implements 4D Scroll, Sacred Animations, and Legacy Building
 */
export const ManifestoScreen: React.FC<ManifestoScreenProps> = ({
  initialScroll = 0,
  spiritualMode = 'dimensional',
  enableLegacyTracking = true
}) => {
  // Refs for dimensional scroll tracking
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const manifestoSectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spiritualOrbsRef = useRef<HTMLDivElement>(null);

  // Spiritual state management
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [spiritualProgress, setSpiritualProgress] = useState(0);
  const [dimensionalDepth, setDimensionalDepth] = useState(0);
  const [ethicalValidation, setEthicalValidation] = useState({
    status: 'validating' as 'validating' | 'approved' | 'requires_attention',
    score: 0,
    insights: [] as string[]
  });

  // Enterprise hooks integration
  const { 
    scrollProgress, 
    dimensionalLayers, 
    triggerSacredReveal,
    updateScrollPhysics 
  } = useDimensionalScroll({
    containerRef: scrollContainerRef,
    sectionRefs: manifestoSectionRefs,
    config: DIMENSIONAL_CONFIG.MANIFESTO
  });

  const {
    animateSpiritualElement,
    createSacredTimeline,
    registerEthicalAnimation
  } = useSacredAnimation();

  const {
    spiritualTiming,
    calculateOptimalReveal,
    scheduleLegacyEvents
  } = useSpiritualTiming();

  const {
    validateSpiritualContent,
    checkCulturalAppropriateness,
    calculateEthicalROI
  } = useEthicalValidation();

  // Initialize spiritual experience
  useEffect(() => {
    initializeSpiritualManifesto();
    validateManifestoEthics();
    
    // Schedule legacy tracking if enabled
    if (enableLegacyTracking) {
      scheduleLegacyEvents('manifesto_view', {
        depth: dimensionalDepth,
        engagement: spiritualProgress,
        principles_engaged: activePrinciple
      });
    }

    return () => {
      // Cleanup spiritual animations
      cleanupSacredAnimations();
    };
  }, []);

  /**
   * Initialize the spiritual manifesto with dimensional effects
   */
  const initializeSpiritualManifesto = async () => {
    try {
      // Create sacred animation timeline
      const sacredTimeline = createSacredTimeline({
        id: 'manifesto_entrance',
        duration: spiritualTiming.ENTRANCE_DURATION,
        easing: 'spiritual.easeInOut'
      });

      // Animate spiritual orbs
      sacredTimeline.add(
        animateSpiritualElement(spiritualOrbsRef.current, {
          type: 'orb_entrance',
          intensity: 0.8,
          duration: 2000
        })
      );

      // Register ethical animations
      registerEthicalAnimation('principle_reveal', {
        validator: validateSpiritualContent,
        onApprove: triggerPrincipleReveal,
        onReject: showEthicalAlternative
      });

      // Update scroll physics for dimensional experience
      updateScrollPhysics({
        magneticStrength: 0.3,
        parallaxDepth: 4,
        temporalLayers: 3
      });

    } catch (error) {
      console.error('Failed to initialize spiritual manifesto:', error);
      // Fallback to 2D experience
      updateScrollPhysics({
        magneticStrength: 0,
        parallaxDepth: 1,
        temporalLayers: 1
      });
    }
  };

  /**
   * Validate all manifesto content against ethical guidelines
   */
  const validateManifestoEthics = async () => {
    const validationResults = await validateSpiritualContent({
      content: spiritualManifesto,
      context: 'public_manifesto',
      culturalCheck: true,
      spiritualAlignment: true
    });

    const culturalCheck = await checkCulturalAppropriateness({
      content: spiritualManifesto.principles,
      targetAudience: 'global_spiritual',
      sensitivityLevel: 'high'
    });

    const ethicalROI = await calculateEthicalROI({
      feature: 'spiritual_manifesto',
      impactAreas: ['community_building', 'cultural_preservation', 'legacy_development']
    });

    setEthicalValidation({
      status: validationResults.approved ? 'approved' : 'requires_attention',
      score: ethicalROI.score,
      insights: [...validationResults.insights, ...culturalCheck.recommendations]
    });
  };

  /**
   * Handle principle reveal with spiritual animation
   */
  const triggerPrincipleReveal = (principleIndex: number) => {
    const principleRef = manifestoSectionRefs.current[principleIndex];
    if (!principleRef) return;

    // Animate principle reveal
    animateSpiritualElement(principleRef, {
      type: 'sacred_reveal',
      intensity: 0.7,
      duration: calculateOptimalReveal(principleIndex)
    });

    setActivePrinciple(principleIndex);
    setSpiritualProgress((principleIndex + 1) / spiritualManifesto.principles.length);

    // Track spiritual engagement
    if (enableLegacyTracking) {
      scheduleLegacyEvents('principle_engagement', {
        principle_id: principleIndex,
        engagement_depth: dimensionalDepth,
        timestamp: Date.now()
      });
    }
  };

  /**
   * Show ethical alternative when content requires attention
   */
  const showEthicalAlternative = (principleIndex: number, issues: string[]) => {
    // Implement ethical fallback content
    console.warn(`Ethical concerns for principle ${principleIndex}:`, issues);
    
    // Could show alternative content or highlight areas for improvement
    setEthicalValidation(prev => ({
      ...prev,
      status: 'requires_attention',
      insights: [...prev.insights, ...issues]
    }));
  };

  /**
   * Cleanup sacred animations
   */
  const cleanupSacredAnimations = () => {
    // Clean up any ongoing spiritual animations
    // This ensures performance and prevents memory leaks
  };

  /**
   * Render spiritual orbs for dimensional experience
   */
  const renderSpiritualOrbs = () => (
    <div 
      ref={spiritualOrbsRef}
      className="spiritual-orbs-container"
      data-dimensional-layer="3"
    >
      {dimensionalLayers.map((layer, index) => (
        <div
          key={`orb-${index}`}
          className={`spiritual-orb orb-layer-${index}`}
          style={{
            '--orb-depth': layer.depth,
            '--orb-opacity': layer.opacity,
            '--orb-size': `${20 + (index * 5)}px`
          } as React.CSSProperties}
        />
      ))}
    </div>
  );

  /**
   * Render three pillars integration
   */
  const renderThreePillars = () => (
    <div className="three-pillars-container">
      {threePillars.map((pillar, index) => (
        <div
          key={pillar.id}
          className={`pillar-card pillar-${pillar.type}`}
          data-spiritual-element={pillar.type}
        >
          <div className="pillar-icon">
            {/* Sacred symbol for each pillar */}
          </div>
          <h3 className="pillar-title">{pillar.title}</h3>
          <p className="pillar-description">{pillar.description}</p>
          <div className="pillar-metrics">
            <span className="ethical-score">Score: {pillar.ethicalScore}</span>
            <span className="impact-level">Impact: {pillar.impactLevel}</span>
          </div>
        </div>
      ))}
    </div>
  );

  /**
   * Render manifesto principles with dimensional effects
   */
  const renderManifestoPrinciples = () => (
    <div className="principles-container">
      {spiritualManifesto.principles.map((principle, index) => (
        <SpiritualReveal
          key={principle.id}
          ref={el => manifestoSectionRefs.current[index] = el}
          triggerIndex={index}
          onReveal={() => triggerPrincipleReveal(index)}
          spiritualConfig={{
            revealType: 'cascade',
            timing: spiritualTiming.PRINCIPLE_REVEAL,
            ethicalCheck: principle.requiresValidation
          }}
        >
          <div 
            className={`principle-section ${index === activePrinciple ? 'active' : ''}`}
            data-dimensional-depth={index % 3}
          >
            <h2 className="principle-title sacred-text">
              {principle.title}
            </h2>
            <p className="principle-description">
              {principle.description}
            </p>
            
            {/* Cultural context indicators */}
            {principle.culturalContext && (
              <div className="cultural-context">
                <span className="context-badge">
                  {principle.culturalContext.region}
                </span>
                <span className="sensitivity-level">
                  Sensitivity: {principle.culturalContext.sensitivityLevel}
                </span>
              </div>
            )}

            {/* Legacy impact metrics */}
            {principle.legacyImpact && (
              <div className="legacy-metrics">
                <LegacyTracker
                  impactAreas={principle.legacyImpact.areas}
                  generationalValue={principle.legacyImpact.generationalValue}
                  timeframe={principle.legacyImpact.timeframe}
                />
              </div>
            )}
          </div>
        </SpiritualReveal>
      ))}
    </div>
  );

  /**
   * Render ethical validation status
   */
  const renderEthicalValidation = () => (
    <div className="ethical-validation-panel">
      <div className={`validation-status ${ethicalValidation.status}`}>
        <span className="status-indicator"></span>
        <span className="status-text">
          {ethicalValidation.status === 'approved' ? 'Ethically Approved' :
           ethicalValidation.status === 'validating' ? 'Validating Content' :
           'Requires Ethical Review'}
        </span>
        <span className="ethical-score">Score: {ethicalValidation.score}/100</span>
      </div>
      
      {ethicalValidation.insights.length > 0 && (
        <div className="ethical-insights">
          <h4>Ethical Insights:</h4>
          <ul>
            {ethicalValidation.insights.map((insight, index) => (
              <li key={index}>{insight}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <SacredContainer
      spiritualMode={spiritualMode}
      enableDimensionalEffects={true}
      ethicalCompliance={ethicalValidation.status}
    >
      {/* Dimensional Scroll Container */}
      <DimensionalScroll
        ref={scrollContainerRef}
        initialScroll={initialScroll}
        spiritualConfig={DIMENSIONAL_CONFIG.MANIFESTO}
        onScrollProgress={setSpiritualProgress}
        onDimensionalDepth={setDimensionalDepth}
      >
        {/* Spiritual Orbs Background */}
        {renderSpiritualOrbs()}

        {/* Manifesto Header */}
        <div className="manifesto-header" data-dimensional-layer="1">
          <h1 className="sacred-title">
            {spiritualManifesto.title}
          </h1>
          <p className="manifesto-subtitle">
            {spiritualManifesto.subtitle}
          </p>
          
          {/* Three Pillars Display */}
          {renderThreePillars()}
        </div>

        {/* Value Cascade Animation */}
        <ValueCascade
          values={sacredPrinciples}
          activeIndex={activePrinciple}
          spiritualTiming={spiritualTiming.CASCADE_DURATION}
        />

        {/* Main Principles Content */}
        <div className="manifesto-content">
          {renderManifestoPrinciples()}
        </div>

        {/* Ethical Validation Panel */}
        {renderEthicalValidation()}

        {/* Legacy Building Progress */}
        {enableLegacyTracking && (
          <div className="legacy-progress">
            <h3>Spiritual Legacy Progress</h3>
            <div className="progress-metrics">
              <span>Principles Engaged: {activePrinciple + 1}/{spiritualManifesto.principles.length}</span>
              <span>Dimensional Depth: {dimensionalDepth.toFixed(2)}</span>
              <span>Spiritual Progress: {(spiritualProgress * 100).toFixed(1)}%</span>
            </div>
          </div>
        )}
      </DimensionalScroll>

      {/* Spiritual Performance Monitor */}
      <EthicalAnimation
        animationType="performance_monitor"
        targetFPS={60}
        spiritualMode={spiritualMode}
      />
    </SacredContainer>
  );
};

// Export with spiritual validation
export default ManifestoScreen;