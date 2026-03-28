// web/components/ventures/venture-orb.js

'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useSpring, a } from '@react-spring/three';
import { Text, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useVentureNavigation } from '../../../core/hooks/use-venture-navigation';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { spiritualParticleSystem } from '../../../core/utils/spiritual-helpers';
import { ventureEnergyCalculator } from '../../../core/utils/venture-mapper';

/**
 * Enterprise Venture Orb Component
 * 
 * Features Implemented:
 * - 3D Spatial Interface (Venture Orb Navigation)
 * - Dimensional Experience Technology
 * - Spiritual Analytics Integration
 * - Venture Portfolio Management
 * - Real-time Performance Metrics
 * - Cross-Venture Synergy Visualization
 */

// Sacred color palette aligned with spiritual principles
const SACRED_COLORS = {
  FAITH: '#4F46E5',      // Indigo - Spiritual trust
  DISCIPLINE: '#10B981',  // Emerald - Structural integrity
  TRUTH: '#F59E0B',       // Amber - Authentic energy
  LEGACY: '#8B5CF6',      // Purple - Generational value
  NEUTRAL: '#6B7280',     // Gray - Balanced state
  ENERGY_HIGH: '#EF4444', // Red - High activity
  ENERGY_LOW: '#3B82F6',  // Blue - Low activity
};

// Spiritual vibration frequencies for orbital mechanics
const SPIRITUAL_FREQUENCIES = {
  BASE_HARMONY: 0.002,
  GROWTH_RESONANCE: 0.005,
  SYNERGY_PULSE: 0.008,
  LEGACY_ECHO: 0.001,
};

const VentureOrb = React.memo(({ 
  venture, 
  index, 
  totalVentures, 
  isActive = false, 
  onVentureSelect,
  orbitalRadius = 8,
  showMetrics = true 
}) => {
  // Refs for Three.js objects
  const orbRef = useRef();
  const glowRef = useRef();
  const particlesRef = useRef();
  const connectionLinesRef = useRef();
  const metricsRef = useRef();

  // State management
  const [isHovered, setIsHovered] = useState(false);
  const [energyLevel, setEnergyLevel] = useState(0);
  const [synergyConnections, setSynergyConnections] = useState([]);
  const [spiritualMetrics, setSpiritualMetrics] = useState({});

  // Custom hooks for spiritual functionality
  const { navigateToVenture } = useVentureNavigation();
  const { getSacredTiming, calculateSpiritualCycle } = useSpiritualTiming();

  // Three.js context
  const { camera, scene, gl } = useThree();

  // Calculate orbital position based on spiritual harmony
  const orbitalPosition = useCallback(() => {
    const angle = (index / totalVentures) * Math.PI * 2;
    const heightVariation = Math.sin(angle * SPIRITUAL_FREQUENCIES.GROWTH_RESONANCE) * 2;
    
    return {
      x: Math.cos(angle) * orbitalRadius,
      y: heightVariation,
      z: Math.sin(angle) * orbitalRadius,
    };
  }, [index, totalVentures, orbitalRadius]);

  // Spring animations for smooth spiritual transitions
  const { position, scale, glowIntensity } = useSpring({
    position: orbitalPosition(),
    scale: isActive ? 1.8 : isHovered ? 1.3 : 1,
    glowIntensity: isActive ? 2.5 : isHovered ? 1.5 : 0.8,
    config: {
      mass: 1,
      tension: 280,
      friction: 60,
      precision: 0.0001,
    },
  });

  // Calculate venture energy based on performance metrics
  const calculateEnergyLevel = useCallback(() => {
    const { performance, growth, impact } = venture.metrics;
    const energy = ventureEnergyCalculator({
      performance,
      growth, 
      impact,
      spiritualAlignment: venture.spiritualAlignment || 0.8,
    });
    
    setEnergyLevel(energy);
    return energy;
  }, [venture]);

  // Initialize spiritual particle system
  useEffect(() => {
    if (!particlesRef.current) return;

    const particleConfig = {
      count: Math.floor(energyLevel * 100),
      size: 0.1,
      color: getEnergyColor(energyLevel),
      frequency: SPIRITUAL_FREQUENCIES.BASE_HARMONY,
      spread: energyLevel * 2,
    };

    const cleanup = spiritualParticleSystem(
      particlesRef.current,
      particleConfig
    );

    return cleanup;
  }, [energyLevel]);

  // Update synergy connections with other ventures
  useEffect(() => {
    const connections = venture.synergies?.map(synergy => ({
      targetVentureId: synergy.targetId,
      strength: synergy.strength,
      type: synergy.type,
    })) || [];

    setSynergyConnections(connections);
  }, [venture.synergies]);

  // Real-time spiritual metrics calculation
  useEffect(() => {
    const metrics = {
      soulfulEngagement: venture.metrics?.userEngagement * venture.spiritualAlignment,
      ethicalROI: calculateEthicalROI(venture),
      legacyValue: calculateLegacyValue(venture),
      communityImpact: venture.metrics?.communityImpact || 0,
    };

    setSpiritualMetrics(metrics);
  }, [venture]);

  // Animation frame updates for spiritual dynamics
  useFrame(({ clock }) => {
    if (!orbRef.current) return;

    // Spiritual pulse animation
    const spiritualPulse = Math.sin(clock.elapsedTime * SPIRITUAL_FREQUENCIES.SYNERGY_PULSE) * 0.1;
    orbRef.current.scale.y = scale.get() + spiritualPulse;

    // Orbital harmonic motion
    const harmonicMotion = Math.sin(clock.elapsedTime * SPIRITUAL_FREQUENCIES.BASE_HARMONY + index) * 0.3;
    orbRef.current.rotation.y += 0.01 + harmonicMotion * 0.01;

    // Energy field animation
    if (glowRef.current) {
      glowRef.current.intensity = glowIntensity.get() + spiritualPulse;
    }

    // Update particle system
    updateParticles(clock.elapsedTime);
  });

  // Particle system animation
  const updateParticles = useCallback((time) => {
    if (!particlesRef.current) return;

    particlesRef.current.children.forEach((particle, i) => {
      const angle = time * SPIRITUAL_FREQUENCIES.GROWTH_RESONANCE + i;
      const distance = 1.2 + Math.sin(angle) * 0.3;
      
      particle.position.x = Math.cos(angle) * distance;
      particle.position.y = Math.sin(angle) * distance * 0.5;
      particle.position.z = Math.sin(angle) * distance;
    });
  }, []);

  // Energy-based color calculation
  const getEnergyColor = useCallback((energy) => {
    if (energy > 0.8) return SACRED_COLORS.ENERGY_HIGH;
    if (energy > 0.5) return SACRED_COLORS.FAITH;
    if (energy > 0.3) return SACRED_COLORS.DISCIPLINE;
    return SACRED_COLORS.ENERGY_LOW;
  }, []);

  // Spiritual metric calculations
  const calculateEthicalROI = useCallback((ventureData) => {
    const { financialROI, ethicalImpact, spiritualAlignment } = ventureData.metrics;
    return (financialROI * 0.4) + (ethicalImpact * 0.4) + (spiritualAlignment * 0.2);
  }, []);

  const calculateLegacyValue = useCallback((ventureData) => {
    const { longevity, impactScale, generationalTransfer } = ventureData.legacy;
    return (longevity * 0.5) + (impactScale * 0.3) + (generationalTransfer * 0.2);
  }, []);

  // Event handlers with spiritual timing
  const handleOrbClick = useCallback(() => {
    const sacredTiming = getSacredTiming();
    
    if (sacredTiming.isAligned) {
      onVentureSelect?.(venture.id);
      navigateToVenture(venture.id);
      
      // Spiritual feedback pulse
      if (orbRef.current) {
        orbRef.current.scale.set(2, 2, 2);
        setTimeout(() => {
          if (orbRef.current) {
            orbRef.current.scale.set(1, 1, 1);
          }
        }, 300);
      }
    }
  }, [venture.id, onVentureSelect, navigateToVenture, getSacredTiming]);

  const handleOrbHover = useCallback((hovering) => {
    setIsHovered(hovering);
    
    // Spiritual resonance on hover
    if (hovering && orbRef.current) {
      orbRef.current.material.emissiveIntensity = 0.5;
    } else if (orbRef.current) {
      orbRef.current.material.emissiveIntensity = 0.1;
    }
  }, []);

  // Render synergy connection lines
  const renderSynergyConnections = useCallback(() => {
    return synergyConnections.map((connection, idx) => (
      <Line
        key={idx}
        points={[
          [position.x.get(), position.y.get(), position.z.get()],
          [connection.targetPosition.x, connection.targetPosition.y, connection.targetPosition.z]
        ]}
        color={getEnergyColor(connection.strength)}
        lineWidth={connection.strength * 3}
        transparent
        opacity={0.6}
      />
    ));
  }, [synergyConnections, position, getEnergyColor]);

  // Render spiritual metrics display
  const renderMetricsDisplay = useCallback(() => {
    if (!showMetrics) return null;

    return (
      <Text
        ref={metricsRef}
        position={[0, -1.5, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/sacred-font.woff"
      >
        {`Soul: ${(spiritualMetrics.soulfulEngagement * 100).toFixed(0)}%`}
      </Text>
    );
  }, [showMetrics, spiritualMetrics]);

  const energyColor = getEnergyColor(energyLevel);

  return (
    <group>
      {/* Main Venture Orb */}
      <a.mesh
        ref={orbRef}
        position={position}
        scale={scale}
        onClick={handleOrbClick}
        onPointerOver={() => handleOrbHover(true)}
        onPointerOut={() => handleOrbHover(false)}
        castShadow
        receiveShadow
      >
        <Sphere args={[1, 32, 32]}>
          <a.meshStandardMaterial
            color={energyColor}
            emissive={energyColor}
            emissiveIntensity={0.3}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.9}
          />
        </Sphere>

        {/* Spiritual Glow Effect */}
        <pointLight
          ref={glowRef}
          color={energyColor}
          intensity={glowIntensity}
          distance={6}
          decay={2}
        />
      </a.mesh>

      {/* Venture Name */}
      <Text
        position={[position.x.get(), position.y.get() + 1.8, position.z.get()]}
        fontSize={0.4}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/sacred-font.woff"
        maxWidth={3}
      >
        {venture.name}
      </Text>

      {/* Spiritual Particle System */}
      <group ref={particlesRef} position={[position.x.get(), position.y.get(), position.z.get()]} />

      {/* Synergy Connection Lines */}
      <group ref={connectionLinesRef}>
        {renderSynergyConnections()}
      </group>

      {/* Metrics Display */}
      {renderMetricsDisplay()}

      {/* Energy Level Indicator */}
      {showMetrics && (
        <mesh position={[position.x.get(), position.y.get() - 1.2, position.z.get()]}>
          <cylinderGeometry args={[0.1, 0.1, 0.8, 8]} />
          <meshStandardMaterial
            color={energyColor}
            emissive={energyColor}
            emissiveIntensity={0.5}
          />
        </mesh>
      )}
    </group>
  );
});

// Performance optimization
VentureOrb.whyDidYouRender = false;

// Prop validation with spiritual requirements
VentureOrb.propTypes = {
  venture: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    metrics: PropTypes.shape({
      performance: PropTypes.number,
      growth: PropTypes.number,
      impact: PropTypes.number,
      userEngagement: PropTypes.number,
      communityImpact: PropTypes.number,
      financialROI: PropTypes.number,
      ethicalImpact: PropTypes.number,
    }).isRequired,
    spiritualAlignment: PropTypes.number,
    synergies: PropTypes.arrayOf(
      PropTypes.shape({
        targetId: PropTypes.string,
        strength: PropTypes.number,
        type: PropTypes.oneOf(['complementary', 'amplifying', 'harmonizing']),
      })
    ),
    legacy: PropTypes.shape({
      longevity: PropTypes.number,
      impactScale: PropTypes.number,
      generationalTransfer: PropTypes.number,
    }),
  }).isRequired,
  index: PropTypes.number.isRequired,
  totalVentures: PropTypes.number.isRequired,
  isActive: PropTypes.bool,
  onVentureSelect: PropTypes.func,
  orbitalRadius: PropTypes.number,
  showMetrics: PropTypes.bool,
};

// Default spiritual values
VentureOrb.defaultProps = {
  isActive: false,
  orbitalRadius: 8,
  showMetrics: true,
};

export default VentureOrb;

// Utility functions for spiritual calculations
export const ventureEnergyCalculator = ({ performance, growth, impact, spiritualAlignment }) => {
  const baseEnergy = (performance * 0.4) + (growth * 0.3) + (impact * 0.3);
  return baseEnergy * spiritualAlignment;
};

export const calculateSpiritualResonance = (ventureA, ventureB) => {
  const alignmentDiff = Math.abs(ventureA.spiritualAlignment - ventureB.spiritualAlignment);
  const valuesMatch = calculateValuesCompatibility(ventureA.values, ventureB.values);
  
  return (1 - alignmentDiff) * valuesMatch;
};

const calculateValuesCompatibility = (valuesA, valuesB) => {
  const sharedValues = valuesA.filter(value => valuesB.includes(value));
  return sharedValues.length / Math.max(valuesA.length, valuesB.length);
};