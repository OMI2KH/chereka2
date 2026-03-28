'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  SacredContainer, 
  SpiritualAnimation, 
  ValueCascade,
  EthicalDialog,
  SpiritualLoading,
  SacredButton,
  AnimatedButton
} from '@/components/ui';
import { useSacredAnimation, useSpiritualTiming, useEthicalValidation } from '@/core/hooks';
import { spiritualMotion } from '@/core/services/animation';
import { ethicalValidator } from '@/core/services/validation';
import { 
  MeditationSession, 
  SpiritualProgress, 
  CulturalContext 
} from '@/shared/types';

// Enterprise-level meditation types aligned with spiritual architecture
interface MeditationScreenProps {
  culturalContext: CulturalContext;
  userProgress: SpiritualProgress;
  sessionPreset?: MeditationSession;
  onSessionComplete: (session: CompletedMeditationSession) => void;
  onEthicalViolation?: (violation: EthicalViolation) => void;
}

interface CompletedMeditationSession extends MeditationSession {
  spiritualMetrics: SpiritualMetrics;
  ethicalCompliance: EthicalScore;
  legacyImpact: LegacyContribution;
}

// Spiritual metrics aligned with analytics features
interface SpiritualMetrics {
  soulfulEngagement: number;
  spiritualAlignment: number;
  ethicalROI: number;
  communityImpact: number;
  legacyValue: number;
}

export const MeditationScreen: React.FC<MeditationScreenProps> = ({
  culturalContext,
  userProgress,
  sessionPreset,
  onSessionComplete,
  onEthicalViolation
}) => {
  // Spiritual state management
  const [currentSession, setCurrentSession] = useState<MeditationSession>(
    sessionPreset || createDefaultSession()
  );
  const [sessionState, setSessionState] = useState<'preparing' | 'active' | 'paused' | 'completing' | 'completed'>('preparing');
  const [spiritualMetrics, setSpiritualMetrics] = useState<SpiritualMetrics>(initializeMetrics());
  const [ethicalCompliance, setEthicalCompliance] = useState<EthicalScore>(initializeEthicalScore());
  
  // Enterprise hooks for spiritual functionality
  const { startSacredAnimation, stopAllAnimations } = useSacredAnimation();
  const { useSpiritualInterval, useMindfulTimeout } = useSpiritualTiming();
  const { validateContent, checkCulturalAppropriateness } = useEthicalValidation();
  
  // Refs for spiritual elements
  const meditationContainerRef = useRef<HTMLDivElement>(null);
  const breathAnimationRef = useRef<HTMLDivElement>(null);
  const spiritualAudioRef = useRef<HTMLAudioElement>(null);

  // Cultural context validation on mount
  useEffect(() => {
    validateCulturalContext();
    initializeSpiritualEnvironment();
  }, [culturalContext]);

  // Validate all content meets spiritual guidelines
  const validateCulturalContext = async () => {
    try {
      const validation = await validateContent({
        content: currentSession.content,
        context: culturalContext,
        type: 'meditation_guidance'
      });

      if (!validation.isValid) {
        handleEthicalViolation({
          type: 'cultural_appropriation',
          severity: 'high',
          message: validation.feedback,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Ethical validation failed:', error);
    }
  };

  // Initialize spiritual environment with dimensional experience
  const initializeSpiritualEnvironment = () => {
    if (meditationContainerRef.current) {
      startSacredAnimation({
        element: meditationContainerRef.current,
        animationType: 'spiritual_aura',
        intensity: userProgress.spiritualLevel,
        culturalContext: culturalContext
      });
    }
  };

  // Start meditation session with spiritual validation
  const startMeditation = async () => {
    const ethicalCheck = await performPreSessionEthicalCheck();
    
    if (!ethicalCheck.passed) {
      await handleEthicalViolation(ethicalCheck.violation);
      return;
    }

    setSessionState('active');
    startBreathAnimation();
    playSpiritualAudio();
    beginMetricsTracking();
  };

  // Comprehensive ethical check before session start
  const performPreSessionEthicalCheck = async (): Promise<EthicalCheckResult> => {
    const checks = [
      validateCulturalAppropriateness(currentSession.content),
      verifySpiritualIntegrity(currentSession.guidance),
      checkContentAccessibility(currentSession.audioDescription),
      ensureDataPrivacy(userProgress)
    ];

    const results = await Promise.all(checks);
    const violations = results.filter(result => !result.passed);
    
    return {
      passed: violations.length === 0,
      violation: violations[0]?.violation
    };
  };

  // Dimensional breath animation system
  const startBreathAnimation = () => {
    if (breathAnimationRef.current) {
      spiritualMotion.createBreathCycle({
        element: breathAnimationRef.current,
        duration: currentSession.breathPattern.inhale + currentSession.breathPattern.exhale,
        intensity: userProgress.breathMastery,
        culturalPattern: culturalContext.breathTraditions
      });
    }
  };

  // Spiritual audio with cultural sensitivity
  const playSpiritualAudio = () => {
    if (spiritualAudioRef.current) {
      const audioContext = validateAudioContext(currentSession.audio);
      
      if (audioContext.appropriate) {
        spiritualAudioRef.current.play().catch(error => {
          handleEthicalViolation({
            type: 'audio_playback_error',
            severity: 'medium',
            message: 'Spiritual audio playback failed',
            timestamp: new Date().toISOString()
          });
        });
      }
    }
  };

  // Real-time spiritual metrics tracking
  const beginMetricsTracking = () => {
    const trackingInterval = setInterval(() => {
      if (sessionState === 'active') {
        updateSpiritualMetrics();
        checkEthicalCompliance();
      } else {
        clearInterval(trackingInterval);
      }
    }, 1000); // Real-time tracking aligned with analytics features
  };

  // Update comprehensive spiritual metrics
  const updateSpiritualMetrics = () => {
    setSpiritualMetrics(prev => ({
      soulfulEngagement: calculateSoulfulEngagement(prev),
      spiritualAlignment: measureSpiritualAlignment(),
      ethicalROI: computeEthicalROI(),
      communityImpact: assessCommunityImpact(),
      legacyValue: projectLegacyValue()
    }));
  };

  // Continuous ethical compliance monitoring
  const checkEthicalCompliance = async () => {
    const compliance = await ethicalValidator.validateMeditationSession({
      session: currentSession,
      metrics: spiritualMetrics,
      context: culturalContext,
      userProgress: userProgress
    });

    setEthicalCompliance(compliance);

    if (compliance.score < 0.8) { // 80% compliance threshold
      handleEthicalViolation({
        type: 'compliance_degradation',
        severity: 'medium',
        message: `Ethical compliance dropped to ${(compliance.score * 100).toFixed(1)}%`,
        timestamp: new Date().toISOString()
      });
    }
  };

  // Complete session with legacy impact assessment
  const completeSession = async () => {
    setSessionState('completing');
    
    // Final ethical validation
    const finalValidation = await performFinalEthicalAssessment();
    
    if (finalValidation.passed) {
      const completedSession: CompletedMeditationSession = {
        ...currentSession,
        spiritualMetrics,
        ethicalCompliance,
        legacyImpact: calculateLegacyImpact()
      };

      await onSessionComplete(completedSession);
      await recordSpiritualProgress(completedSession);
    }

    setSessionState('completed');
    stopAllAnimations();
  };

  // Handle ethical violations with enterprise-grade response
  const handleEthicalViolation = async (violation: EthicalViolation) => {
    console.error('Ethical violation detected:', violation);
    
    // Immediate session suspension for high severity
    if (violation.severity === 'high') {
      setSessionState('paused');
    }

    // Log to spiritual audit trail
    await logEthicalViolation(violation);
    
    // Notify parent component
    onEthicalViolation?.(violation);
    
    // Show ethical dialog to user
    showEthicalViolationDialog(violation);
  };

  // Render dimensional meditation interface
  return (
    <SacredContainer 
      ref={meditationContainerRef}
      culturalContext={culturalContext}
      spiritualLevel={userProgress.spiritualLevel}
      className="meditation-screen"
    >
      {/* Spiritual Background with Sacred Geometry */}
      <div className="sacred-geometry-background">
        <SpiritualAnimation
          type="sacred_patterns"
          intensity={userProgress.meditationDepth}
          culturalContext={culturalContext}
        />
      </div>

      {/* Main Meditation Interface */}
      <div className="meditation-interface">
        {/* Session Header with Spiritual Progress */}
        <header className="session-header">
          <ValueCascade 
            values={currentSession.coreValues}
            culturalContext={culturalContext}
          />
          <div className="spiritual-progress">
            <span className="progress-label">Soulful Engagement</span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${spiritualMetrics.soulfulEngagement}%` }}
              />
            </div>
          </div>
        </header>

        {/* Central Breath Animation */}
        <div className="breath-animation-container">
          <div 
            ref={breathAnimationRef}
            className="breath-animation"
            aria-label="Breathing guidance animation"
          >
            <SpiritualAnimation
              type="breath_cycle"
              pattern={currentSession.breathPattern}
              culturalContext={culturalContext}
            />
          </div>
        </div>

        {/* Spiritual Guidance */}
        <div className="guidance-section">
          <div className="sacred-text">
            {currentSession.guidance}
          </div>
          <div className="cultural-context-badge">
            {culturalContext.region} • {culturalContext.tradition}
          </div>
        </div>

        {/* Meditation Controls */}
        <div className="meditation-controls">
          {sessionState === 'preparing' && (
            <SacredButton
              onClick={startMeditation}
              culturalContext={culturalContext}
              spiritualIntent="begin_journey"
              className="start-button"
            >
              Begin Spiritual Practice
            </SacredButton>
          )}

          {sessionState === 'active' && (
            <div className="active-controls">
              <AnimatedButton
                onClick={() => setSessionState('paused')}
                animationType="gentle_pulse"
                culturalContext={culturalContext}
              >
                Pause Practice
              </AnimatedButton>
              
              <AnimatedButton
                onClick={completeSession}
                animationType="spiritual_completion"
                culturalContext={culturalContext}
              >
                Complete Session
              </AnimatedButton>
            </div>
          )}

          {sessionState === 'paused' && (
            <SacredButton
              onClick={startMeditation}
              culturalContext={culturalContext}
              spiritualIntent="resume_practice"
            >
              Resume Practice
            </SacredButton>
          )}
        </div>

        {/* Real-time Spiritual Analytics */}
        <div className="spiritual-analytics">
          <div className="metrics-grid">
            <div className="metric-item">
              <span className="metric-label">Spiritual Alignment</span>
              <span className="metric-value">
                {Math.round(spiritualMetrics.spiritualAlignment)}%
              </span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Ethical Compliance</span>
              <span className="metric-value">
                {Math.round(ethicalCompliance.score * 100)}%
              </span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Legacy Impact</span>
              <span className="metric-value">
                +{spiritualMetrics.legacyValue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Audio Element for Spiritual Sounds */}
      <audio
        ref={spiritualAudioRef}
        src={currentSession.audio?.url}
        preload="metadata"
        onEnded={() => audioContextCompleted()}
      />

      {/* Ethical Compliance Monitor */}
      <div className="ethical-monitor">
        <SpiritualLoading
          type="compliance_scan"
          isActive={sessionState === 'active'}
          culturalContext={culturalContext}
        />
      </div>

      {/* Cultural Context Display */}
      <div className="cultural-context-display">
        <small>
          Practicing with respect for {culturalContext.tradition} traditions
        </small>
      </div>
    </SacredContainer>
  );
};

// Default session creation with spiritual integrity
function createDefaultSession(): MeditationSession {
  return {
    id: generateSacredId(),
    title: 'Sacred Presence Practice',
    duration: 600, // 10 minutes
    breathPattern: {
      inhale: 4,
      exhale: 6,
      hold: 0
    },
    guidance: 'Breathe in peace, breathe out love. Connect with the divine within.',
    coreValues: ['presence', 'compassion', 'unity'],
    content: {
      text: [],
      audio: null,
      visual: null
    },
    culturalAppropriateness: 'universal',
    accessibility: {
      audioDescription: true,
      closedCaptions: true,
      reducedMotion: true
    }
  };
}

// Initialize spiritual metrics with zero values
function initializeMetrics(): SpiritualMetrics {
  return {
    soulfulEngagement: 0,
    spiritualAlignment: 0,
    ethicalROI: 0,
    communityImpact: 0,
    legacyValue: 0
  };
}

// Initialize ethical compliance scoring
function initializeEthicalScore(): EthicalScore {
  return {
    score: 1.0,
    checks: [],
    lastValidated: new Date().toISOString()
  };
}

// Generate sacred ID with spiritual significance
function generateSacredId(): string {
  const timestamp = Date.now().toString(36);
  const spiritualSeed = Math.random().toString(36).substr(2, 9);
  return `meditation_${timestamp}_${spiritualSeed}`;
}

export default MeditationScreen;