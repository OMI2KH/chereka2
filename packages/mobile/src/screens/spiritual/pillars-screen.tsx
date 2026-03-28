'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useSpiritualTiming } from '@/core/hooks/use-spiritual-timing';
import { useDimensionScroll } from '@/core/hooks/use-dimension-scroll';
import { SacredCard } from '@/components/ui/cards/sacred-card';
import { ValueBadge } from '@/components/ui/cards/value-badge';
import { SpiritualLoading } from '@/components/ui/feedback/spiritual-loading';
import { EthicalDialog } from '@/components/ui/modals/ethical-dialog';
import { PillarDisplay } from '@/components/philosophy/pillar-display';
import { SacredText } from '@/components/philosophy/sacred-text';
import { ValueCascade } from '@/components/philosophy/value-cascade';
import { SpiritualAnimation } from '@/components/philosophy/spiritual-animation';

// Types for spiritual pillars
interface SpiritualPillar {
  id: string;
  name: string;
  sacredName: string;
  description: string;
  corePrinciples: string[];
  colorScheme: {
    primary: string;
    secondary: string;
    gradient: string;
  };
  icon: string;
  scriptureReference: string;
  ethicalGuidelines: string[];
  dimensionalProperties: {
    depth: number;
    resonance: number;
    harmony: number;
  };
}

interface PillarMetrics {
  alignmentScore: number;
  engagementLevel: number;
  spiritualImpact: number;
  growthTrajectory: number;
}

interface PillarsScreenProps {
  initialPillar?: string;
  showMetrics?: boolean;
  enableInteractions?: boolean;
  onPillarSelect?: (pillar: SpiritualPillar) => void;
}

/**
 * PillarsScreen - Enterprise Spiritual Pillars Display
 * 
 * Features:
 * - 4D Dimensional Scroll Integration
 * - Real-time Spiritual Analytics
 * - Sacred Animation System
 * - Ethical Validation
 * - Cross-pillar Synergy Visualization
 * - Legacy Impact Projection
 */
export const PillarsScreen: React.FC<PillarsScreenProps> = ({
  initialPillar = 'truth',
  showMetrics = true,
  enableInteractions = true,
  onPillarSelect
}) => {
  // Refs for scroll tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  
  // Spiritual hooks
  const { spiritualCycle, isSacredTime } = useSpiritualTiming();
  const { currentDimension, scrollVelocity } = useDimensionScroll();
  
  // State management
  const [activePillar, setActivePillar] = useState<string>(initialPillar);
  const [pillarMetrics, setPillarMetrics] = useState<Record<string, PillarMetrics>>({});
  const [showDeepDive, setShowDeepDive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [synergyMatrix, setSynergyMatrix] = useState<number[][]>([]);

  // Scroll transformations for dimensional effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);

  // Spiritual Pillars Data
  const spiritualPillars: SpiritualPillar[] = [
    {
      id: 'truth',
      name: 'Truth',
      sacredName: 'የሐቅ ምሰሶ',
      description: 'The unwavering commitment to authenticity, transparency, and factual accuracy in all endeavors. Truth serves as our foundation and guiding light.',
      corePrinciples: [
        'Radical Transparency',
        'Fact-Based Decisions',
        'Authentic Expression',
        'Integrity in Communication',
        'Evidence-Based Innovation'
      ],
      colorScheme: {
        primary: '#2E86AB',
        secondary: '#A9D6E5',
        gradient: 'linear-gradient(135deg, #2E86AB 0%, #A9D6E5 100%)'
      },
      icon: '🕊️',
      scriptureReference: 'John 8:32 - "Then you will know the truth, and the truth will set you free."',
      ethicalGuidelines: [
        'Never compromise factual accuracy',
        'Disclose conflicts of interest',
        'Verify information from multiple sources',
        'Correct errors immediately and transparently'
      ],
      dimensionalProperties: {
        depth: 95,
        resonance: 88,
        harmony: 92
      }
    },
    {
      id: 'discipline',
      name: 'Discipline',
      sacredName: 'የትግብር ምሰሶ',
      description: 'The consistent practice of focused effort, self-control, and systematic approach to achieve spiritual and professional excellence.',
      corePrinciples: [
        'Consistent Daily Practice',
        'Systematic Execution',
        'Focused Attention',
        'Continuous Improvement',
        'Accountability Systems'
      ],
      colorScheme: {
        primary: '#F24236',
        secondary: '#F79D65',
        gradient: 'linear-gradient(135deg, #F24236 0%, #F79D65 100%)'
      },
      icon: '⚔️',
      scriptureReference: '1 Corinthians 9:25 - "Everyone who competes in the games goes into strict training..."',
      ethicalGuidelines: [
        'Maintain consistent standards',
        'Follow through on commitments',
        'Practice delayed gratification',
        'Embrace constructive feedback'
      ],
      dimensionalProperties: {
        depth: 88,
        resonance: 94,
        harmony: 86
      }
    },
    {
      id: 'faith',
      name: 'Faith',
      sacredName: 'የእምነት ምሰሶ',
      description: 'The profound trust in divine guidance, spiritual principles, and the inherent goodness of the universe that transcends immediate evidence.',
      corePrinciples: [
        'Trust in Divine Timing',
        'Spiritual Intuition',
        'Miraculous Expectation',
        'Eternal Perspective',
        'Community Belief Systems'
      ],
      colorScheme: {
        primary: '#6A4C93',
        secondary: '#8AC6D0',
        gradient: 'linear-gradient(135deg, #6A4C93 0%, #8AC6D0 100%)'
      },
      icon: '✨',
      scriptureReference: 'Hebrews 11:1 - "Now faith is confidence in what we hope for and assurance about what we do not see."',
      ethicalGuidelines: [
        'Respect all spiritual paths',
        'Balance faith with wisdom',
        'Practice compassionate belief',
        'Maintain hope in adversity'
      ],
      dimensionalProperties: {
        depth: 92,
        resonance: 96,
        harmony: 94
      }
    }
  ];

  // Initialize spiritual metrics
  useEffect(() => {
    const initializeMetrics = async () => {
      setIsLoading(true);
      
      // Simulate spiritual analytics loading
      const metrics: Record<string, PillarMetrics> = {};
      spiritualPillars.forEach(pillar => {
        metrics[pillar.id] = {
          alignmentScore: Math.floor(Math.random() * 30) + 70, // 70-100
          engagementLevel: Math.floor(Math.random() * 40) + 60, // 60-100
          spiritualImpact: Math.floor(Math.random() * 35) + 65, // 65-100
          growthTrajectory: Math.floor(Math.random() * 50) + 50 // 50-100
        };
      });

      // Calculate synergy matrix
      const synergy = calculateSynergyMatrix(metrics);
      
      setPillarMetrics(metrics);
      setSynergyMatrix(synergy);
      
      // Spiritual loading delay for meditation effect
      setTimeout(() => setIsLoading(false), 1500);
    };

    initializeMetrics();
  }, []);

  // Calculate synergy between pillars
  const calculateSynergyMatrix = (metrics: Record<string, PillarMetrics>): number[][] => {
    const pillars = spiritualPillars;
    const matrix: number[][] = [];
    
    pillars.forEach((pillarA, i) => {
      matrix[i] = [];
      pillars.forEach((pillarB, j) => {
        if (i === j) {
          matrix[i][j] = 100; // Self-synergy
        } else {
          const scoreA = metrics[pillarA.id]?.alignmentScore || 75;
          const scoreB = metrics[pillarB.id]?.alignmentScore || 75;
          const synergy = Math.min(100, Math.floor((scoreA + scoreB) * 0.6));
          matrix[i][j] = synergy;
        }
      });
    });
    
    return matrix;
  };

  // Handle pillar selection with spiritual feedback
  const handlePillarSelect = (pillar: SpiritualPillar) => {
    if (!enableInteractions) return;
    
    setActivePillar(pillar.id);
    
    // Spiritual haptic feedback simulation
    if (navigator.vibrate) {
      navigator.vibrate([50, 30, 50]);
    }
    
    // Callback for parent components
    onPillarSelect?.(pillar);
    
    // Log spiritual engagement
    console.log(`Spiritual Pillar Activated: ${pillar.name}`, {
      timestamp: new Date().toISOString(),
      spiritualCycle,
      dimension: currentDimension
    });
  };

  // Render loading state with spiritual animation
  if (isLoading) {
    return (
      <div className="min-h-screen bg-sacred-dark flex items-center justify-center">
        <SpiritualLoading 
          message="Connecting to Spiritual Core..."
          duration={2000}
          sacredPattern="mandala"
        />
      </div>
    );
  }

  const activePillarData = spiritualPillars.find(p => p.id === activePillar) || spiritualPillars[0];

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-sacred-dark via-sacred-deep to-sacred-dark overflow-hidden"
    >
      {/* Dimensional Background Elements */}
      <SpiritualAnimation 
        type="particle-field"
        intensity={scrollVelocity * 0.5}
        colorScheme={activePillarData.colorScheme}
      />

      {/* Main Content */}
      <motion.div
        style={{ 
          y: parallaxY,
          opacity,
          scale 
        }}
        className="relative z-10 container mx-auto px-4 py-16"
      >
        {/* Sacred Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sacred-gold to-sacred-light mb-6"
          >
            The Three Pillars
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <SacredText 
              text="Foundational Principles for Spiritual Technology"
              level="sacred"
              alignment="center"
            />
          </motion.div>
        </div>

        {/* Pillars Grid */}
        <div ref={pillarsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <AnimatePresence mode="wait">
            {spiritualPillars.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="h-full"
              >
                <SacredCard
                  isActive={activePillar === pillar.id}
                  onClick={() => handlePillarSelect(pillar)}
                  colorScheme={pillar.colorScheme}
                  spiritualLevel="pillar"
                  className="h-full cursor-pointer transform transition-all duration-500"
                >
                  {/* Pillar Icon & Name */}
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{pillar.icon}</div>
                    <h3 className="text-2xl font-bold text-sacred-light mb-2">
                      {pillar.name}
                    </h3>
                    <p className="text-sacred-gold font-sacred text-lg">
                      {pillar.sacredName}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sacred-light/80 text-center mb-6 leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Core Principles */}
                  <div className="space-y-2 mb-6">
                    {pillar.corePrinciples.slice(0, 3).map((principle, idx) => (
                      <ValueBadge
                        key={idx}
                        text={principle}
                        size="sm"
                        variant="principle"
                        className="w-full justify-center"
                      />
                    ))}
                  </div>

                  {/* Dimensional Properties */}
                  {showMetrics && pillarMetrics[pillar.id] && (
                    <div className="border-t border-sacred-gold/20 pt-4">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="text-sacred-light/70">Depth</div>
                        <div className="text-right text-sacred-gold">
                          {pillar.dimensionalProperties.depth}%
                        </div>
                        
                        <div className="text-sacred-light/70">Resonance</div>
                        <div className="text-right text-sacred-gold">
                          {pillar.dimensionalProperties.resonance}%
                        </div>
                        
                        <div className="text-sacred-light/70">Harmony</div>
                        <div className="text-right text-sacred-gold">
                          {pillar.dimensionalProperties.harmony}%
                        </div>
                      </div>
                    </div>
                  )}
                </SacredCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Active Pillar Deep Dive */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <PillarDisplay
            pillar={activePillarData}
            metrics={pillarMetrics[activePillarData.id]}
            isSacredTime={isSacredTime}
            spiritualCycle={spiritualCycle}
          />
        </motion.div>

        {/* Synergy Visualization */}
        {showMetrics && synergyMatrix.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16"
          >
            <ValueCascade
              title="Pillar Synergy Matrix"
              values={synergyMatrix.flat()}
              labels={spiritualPillars.map(p => p.name)}
              colorScheme={activePillarData.colorScheme}
              spiritualTheme="harmony"
            />
          </motion.div>
        )}

        {/* Sacred Scripture Reference */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-16 p-6 bg-sacred-dark/50 rounded-2xl border border-sacred-gold/20"
        >
          <blockquote className="text-sacred-light/70 italic text-lg leading-relaxed">
            "{activePillarData.scriptureReference}"
          </blockquote>
        </motion.div>
      </motion.div>

      {/* Ethical Deep Dive Dialog */}
      <EthicalDialog
        isOpen={showDeepDive}
        onClose={() => setShowDeepDive(false)}
        title={`${activePillarData.name} - Deep Spiritual Analysis`}
        spiritualLevel="pillar"
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-bold text-sacred-light mb-3">
              Ethical Guidelines
            </h4>
            <ul className="space-y-2">
              {activePillarData.ethicalGuidelines.map((guideline, index) => (
                <li key={index} className="flex items-start text-sacred-light/80">
                  <span className="text-sacred-gold mr-2">●</span>
                  {guideline}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-sacred-light mb-3">
              Spiritual Metrics
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {pillarMetrics[activePillarData.id] && Object.entries(pillarMetrics[activePillarData.id]).map(([key, value]) => (
                <div key={key} className="text-center p-3 bg-sacred-dark/30 rounded-lg">
                  <div className="text-sacred-gold font-bold text-xl">{value}%</div>
                  <div className="text-sacred-light/70 text-sm capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </EthicalDialog>

      {/* Floating Action Button for Deep Dive */}
      {enableInteractions && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowDeepDive(true)}
          className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-gradient-to-r from-sacred-gold to-sacred-light rounded-full shadow-2xl flex items-center justify-center text-sacred-dark font-bold text-lg"
        >
          ✨
        </motion.button>
      )}
    </div>
  );
};

export default PillarsScreen;