/**
 * @file dimension-math.ts
 * @description Enterprise-grade dimensional mathematics utilities for 4D Scroll System
 * @version 1.0.0
 * @module Shared/DimensionalMath
 */

// =============================================================================
// SACRED CONSTANTS & SPIRITUAL CONFIGURATION
// =============================================================================

/**
 * Sacred dimensional constants aligned with spiritual architecture
 * These values are derived from sacred geometry and spiritual principles
 */
export const SACRED_DIMENSIONAL_CONSTANTS = {
  // Golden ratio derived constants for harmonious proportions
  GOLDEN_RATIO: 1.618033988749895,
  GOLDEN_ANGLE: 137.50776405003785, // Degrees
  
  // Spiritual progression ratios
  SPIRITUAL_PROGRESSION: 1.4142135623730951, // √2 for progressive growth
  ETHICAL_BALANCE: 1.3333333333333333, // 4:3 ratio for balanced dimensions
  
  // Dimensional scroll physics
  SCROLL_INERTIA: 0.96,
  MAGNETIC_ATTRACTION: 0.15,
  TEMPORAL_DECAY: 0.85,
  
  // 4D transformation limits (spiritual boundaries)
  MAX_DEPTH_PERCEPTION: 1000, // pixels
  MIN_TEMPORAL_SCALE: 0.1,
  MAX_TEMPORAL_SCALE: 3.0,
  
  // Performance optimization thresholds
  PERFORMANCE_THRESHOLD: 0.016, // 60fps in seconds
  OPTIMIZATION_SCALE: 0.75
} as const;

/**
 * Spiritual dimension types aligned with platform philosophy
 */
export enum SpiritualDimension {
  PHYSICAL = 1,    // 1D - Linear existence
  EMOTIONAL = 2,   // 2D - Relational plane  
  MENTAL = 3,      // 3D - Conceptual space
  SPIRITUAL = 4    // 4D - Transcendent reality
}

// =============================================================================
// CORE DIMENSIONAL INTERFACES
// =============================================================================

/**
 * 4D Vector interface for temporal-spatial calculations
 */
export interface Vector4D {
  x: number;
  y: number; 
  z: number;
  t: number; // Temporal dimension
  spiritualAlignment?: number; // Spiritual coherence factor
}

/**
 * Dimensional scroll state for 4D navigation
 */
export interface DimensionalScrollState {
  position: Vector4D;
  velocity: Vector4D;
  acceleration: Vector4D;
  spiritualResonance: number;
  temporalCoherence: number;
  lastUpdate: number;
}

/**
 * Parallax layer configuration for depth perception
 */
export interface ParallaxLayer {
  id: string;
  depth: number; // 0-1 range, 0 = foreground, 1 = background
  spiritualWeight: number; // Spiritual significance factor
  temporalInfluence: number; // How much time affects this layer
  movementScale: number; // Parallax movement multiplier
}

// =============================================================================
// SACRED GEOMETRY & SPIRITUAL MATHEMATICS
// =============================================================================

/**
 * Sacred Geometry Utilities for spiritually harmonious calculations
 */
export class SacredGeometry {
  
  /**
   * Calculate golden ratio progression for spiritually pleasing proportions
   */
  static calculateGoldenProgression(baseValue: number, iteration: number): number {
    return baseValue * Math.pow(SACRED_DIMENSIONAL_CONSTANTS.GOLDEN_RATIO, iteration);
  }

  /**
   * Generate Fibonacci sequence up to limit for natural progression
   */
  static generateFibonacciSequence(limit: number): number[] {
    const sequence: number[] = [0, 1];
    
    while (true) {
      const next = sequence[sequence.length - 1] + sequence[sequence.length - 2];
      if (next > limit) break;
      sequence.push(next);
    }
    
    return sequence;
  }

  /**
   * Calculate spiritual harmony factor based on dimensional alignment
   */
  static calculateSpiritualHarmony(
    position: Vector4D, 
    spiritualFocus: Vector4D
  ): number {
    const distance = this.calculate4DDistance(position, spiritualFocus);
    const temporalAlignment = 1 - Math.abs(position.t - spiritualFocus.t) / 1000;
    
    // Combine spatial and temporal alignment with spiritual weighting
    return Math.max(0, 
      (1 - distance / SACRED_DIMENSIONAL_CONSTANTS.MAX_DEPTH_PERCEPTION) * 
      temporalAlignment * 
      (position.spiritualAlignment || 1)
    );
  }
}

// =============================================================================
// 4D VECTOR MATHEMATICS
// =============================================================================

/**
 * Enterprise-grade 4D Vector Mathematics utilities
 */
export class Vector4DMath {
  
  /**
   * Create a zero-initialized 4D vector
   */
  static zero(): Vector4D {
    return { x: 0, y: 0, z: 0, t: 0, spiritualAlignment: 1 };
  }

  /**
   * Add two 4D vectors with spiritual alignment consideration
   */
  static add(a: Vector4D, b: Vector4D): Vector4D {
    return {
      x: a.x + b.x,
      y: a.y + b.y,
      z: a.z + b.z,
      t: a.t + b.t,
      spiritualAlignment: Math.min(1, (a.spiritualAlignment || 1) * (b.spiritualAlignment || 1))
    };
  }

  /**
   * Subtract two 4D vectors
   */
  static subtract(a: Vector4D, b: Vector4D): Vector4D {
    return {
      x: a.x - b.x,
      y: a.y - b.y,
      z: a.z - b.z,
      t: a.t - b.t,
      spiritualAlignment: Math.min(1, (a.spiritualAlignment || 1) * (b.spiritualAlignment || 1))
    };
  }

  /**
   * Multiply vector by scalar with spiritual preservation
   */
  static multiplyScalar(vector: Vector4D, scalar: number): Vector4D {
    return {
      x: vector.x * scalar,
      y: vector.y * scalar,
      z: vector.z * scalar,
      t: vector.t * scalar,
      spiritualAlignment: vector.spiritualAlignment // Spiritual alignment preserved
    };
  }

  /**
   * Calculate 4D distance between two points
   */
  static calculate4DDistance(a: Vector4D, b: Vector4D): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    const dt = a.t - b.t;
    
    return Math.sqrt(dx * dx + dy * dy + dz * dz + dt * dt);
  }

  /**
   * Normalize 4D vector to unit length
   */
  static normalize(vector: Vector4D): Vector4D {
    const length = this.calculate4DDistance(vector, this.zero());
    
    if (length === 0) return this.zero();
    
    return {
      x: vector.x / length,
      y: vector.y / length,
      z: vector.z / length,
      t: vector.t / length,
      spiritualAlignment: vector.spiritualAlignment
    };
  }

  /**
   * Calculate dot product of two 4D vectors
   */
  static dotProduct(a: Vector4D, b: Vector4D): number {
    return a.x * b.x + a.y * b.y + a.z * b.z + a.t * b.t;
  }

  /**
   * Linear interpolation between two 4D vectors with spiritual smoothing
   */
  static lerp(
    start: Vector4D, 
    end: Vector4D, 
    progress: number, 
    spiritualSmoothing: boolean = true
  ): Vector4D {
    const baseLerp = {
      x: start.x + (end.x - start.x) * progress,
      y: start.y + (end.y - start.y) * progress,
      z: start.z + (end.z - start.z) * progress,
      t: start.t + (end.t - start.t) * progress,
      spiritualAlignment: start.spiritualAlignment
    };

    if (spiritualSmoothing) {
      // Apply spiritual smoothing curve for more natural transitions
      const smoothProgress = this.applySpiritualEasing(progress);
      return this.lerp(start, end, smoothProgress, false);
    }

    return baseLerp;
  }

  /**
   * Apply spiritual easing function for harmonious animations
   */
  private static applySpiritualEasing(progress: number): number {
    // Custom easing function that follows spiritual progression
    if (progress < 0.5) {
      return 2 * progress * progress;
    }
    return 1 - Math.pow(-2 * progress + 2, 2) / 2;
  }
}

// =============================================================================
// TEMPORAL SCROLL PHYSICS
// =============================================================================

/**
 * Advanced temporal scroll physics for 4D navigation
 */
export class TemporalScrollPhysics {
  
  /**
   * Calculate inertial decay with temporal influence
   */
  static calculateInertialDecay(
    velocity: Vector4D, 
    deltaTime: number,
    temporalInfluence: number = 1
  ): Vector4D {
    const temporalDecay = Math.pow(SACRED_DIMENSIONAL_CONSTANTS.SCROLL_INERTIA, 
      deltaTime / SACRED_DIMENSIONAL_CONSTANTS.PERFORMANCE_THRESHOLD);
    
    return Vector4DMath.multiplyScalar(velocity, temporalDecay * temporalInfluence);
  }

  /**
   * Apply magnetic attraction to target position
   */
  static applyMagneticAttraction(
    current: Vector4D,
    target: Vector4D,
    deltaTime: number,
    spiritualAlignment: number = 1
  ): Vector4D {
    const direction = Vector4DMath.subtract(target, current);
    const distance = Vector4DMath.calculate4DDistance(current, target);
    
    if (distance < 0.001) return current;
    
    const attractionForce = SACRED_DIMENSIONAL_CONSTANTS.MAGNETIC_ATTRACTION * 
      spiritualAlignment * deltaTime / SACRED_DIMENSIONAL_CONSTANTS.PERFORMANCE_THRESHOLD;
    
    const movement = Vector4DMath.multiplyScalar(
      Vector4DMath.normalize(direction),
      Math.min(distance, attractionForce * distance)
    );
    
    return Vector4DMath.add(current, movement);
  }

  /**
   * Calculate parallax movement based on depth and scroll position
   */
  static calculateParallaxMovement(
    scrollPosition: Vector4D,
    layer: ParallaxLayer,
    baseMovement: Vector4D
  ): Vector4D {
    const depthFactor = layer.depth * layer.movementScale;
    const temporalFactor = 1 + (layer.temporalInfluence * scrollPosition.t);
    const spiritualFactor = layer.spiritualWeight;
    
    return {
      x: baseMovement.x * depthFactor * temporalFactor * spiritualFactor,
      y: baseMovement.y * depthFactor * temporalFactor * spiritualFactor,
      z: baseMovement.z * depthFactor,
      t: baseMovement.t * layer.temporalInfluence,
      spiritualAlignment: spiritualFactor
    };
  }

  /**
   * Update dimensional scroll state with physics integration
   */
  static updateScrollState(
    state: DimensionalScrollState,
    deltaTime: number,
    externalForces: Vector4D = Vector4DMath.zero()
  ): DimensionalScrollState {
    // Integrate acceleration to velocity
    const newVelocity = Vector4DMath.add(
      Vector4DMath.multiplyScalar(state.acceleration, deltaTime),
      state.velocity
    );

    // Apply inertial decay
    const decayedVelocity = this.calculateInertialDecay(newVelocity, deltaTime);

    // Integrate velocity to position
    const newPosition = Vector4DMath.add(
      state.position,
      Vector4DMath.multiplyScalar(decayedVelocity, deltaTime)
    );

    // Apply external forces
    const finalPosition = Vector4DMath.add(newPosition, externalForces);

    // Update temporal coherence based on movement smoothness
    const movementMagnitude = Vector4DMath.calculate4DDistance(state.position, finalPosition);
    const newTemporalCoherence = Math.max(0, 1 - movementMagnitude / 100);

    return {
      position: finalPosition,
      velocity: decayedVelocity,
      acceleration: state.acceleration,
      spiritualResonance: state.spiritualResonance,
      temporalCoherence: newTemporalCoherence,
      lastUpdate: Date.now()
    };
  }
}

// =============================================================================
// DIMENSIONAL TRANSFORMATION ENGINE
// =============================================================================

/**
 * Core dimensional transformation engine for 4D experiences
 */
export class DimensionalTransformationEngine {
  private static instance: DimensionalTransformationEngine;
  
  private constructor() {
    // Private constructor for singleton pattern
  }

  /**
   * Get singleton instance
   */
  static getInstance(): DimensionalTransformationEngine {
    if (!this.instance) {
      this.instance = new DimensionalTransformationEngine();
    }
    return this.instance;
  }

  /**
   * Transform 2D coordinates to 4D space with depth perception
   */
  transform2DTo4D(
    x: number, 
    y: number, 
    depth: number = 0,
    timeOffset: number = 0
  ): Vector4D {
    return {
      x: x * (1 + depth * 0.5), // Depth affects x perspective
      y: y * (1 + depth * 0.5), // Depth affects y perspective
      z: depth * SACRED_DIMENSIONAL_CONSTANTS.MAX_DEPTH_PERCEPTION,
      t: timeOffset,
      spiritualAlignment: this.calculateSpiritualAlignment(depth, timeOffset)
    };
  }

  /**
   * Project 4D coordinates to 2D screen space
   */
  project4DTo2D(
    position: Vector4D, 
    viewport: { width: number; height: number }
  ): { x: number; y: number; scale: number } {
    // Simple perspective projection
    const scale = 1 / (1 + position.z / SACRED_DIMENSIONAL_CONSTANTS.MAX_DEPTH_PERCEPTION);
    const temporalScale = 1 + position.t * 0.1; // Temporal influence on scale
    
    return {
      x: (position.x * scale * temporalScale) + viewport.width / 2,
      y: (position.y * scale * temporalScale) + viewport.height / 2,
      scale: scale * temporalScale
    };
  }

  /**
   * Calculate spiritual alignment based on depth and temporal factors
   */
  private calculateSpiritualAlignment(depth: number, timeOffset: number): number {
    const depthAlignment = 1 - Math.abs(depth - 0.5) * 2; // Best alignment at middle depth
    const temporalAlignment = 1 - Math.min(1, Math.abs(timeOffset) / 1000);
    
    return Math.max(0, depthAlignment * temporalAlignment);
  }

  /**
   * Generate parallax layers for dimensional scrolling
   */
  generateParallaxLayers(count: number = 5): ParallaxLayer[] {
    const layers: ParallaxLayer[] = [];
    
    for (let i = 0; i < count; i++) {
      const depth = i / (count - 1); // 0 to 1
      const spiritualWeight = SacredGeometry.calculateSpiritualHarmony(
        { x: 0, y: 0, z: depth * 1000, t: 0, spiritualAlignment: 1 },
        { x: 0, y: 0, z: 500, t: 0, spiritualAlignment: 1 }
      );
      
      layers.push({
        id: `parallax-layer-${i}`,
        depth,
        spiritualWeight,
        temporalInfluence: 0.1 + depth * 0.4, // Deeper layers more affected by time
        movementScale: 0.2 + depth * 0.8 // Deeper layers move slower
      });
    }
    
    return layers;
  }
}

// =============================================================================
// PERFORMANCE OPTIMIZATION UTILITIES
// =============================================================================

/**
 * Performance optimization utilities for dimensional calculations
 */
export class DimensionalPerformance {
  
  /**
   * Throttle dimensional calculations based on performance budget
   */
  static createThrottledCalculator(
    budgetMs: number = SACRED_DIMENSIONAL_CONSTANTS.PERFORMANCE_THRESHOLD * 1000
  ) {
    let lastCall = 0;
    
    return <T extends (...args: any[]) => any>(
      fn: T, 
      ...args: Parameters<T>
    ): ReturnType<T> | null => {
      const now = Date.now();
      
      if (now - lastCall >= budgetMs) {
        lastCall = now;
        return fn(...args);
      }
      
      return null;
    };
  }

  /**
   * Adaptive quality scaling based on performance metrics
   */
  static calculateAdaptiveQuality(
    frameTime: number,
    targetFrameTime: number = SACRED_DIMENSIONAL_CONSTANTS.PERFORMANCE_THRESHOLD * 1000
  ): number {
    const performanceRatio = targetFrameTime / frameTime;
    return Math.min(1, Math.max(0.1, performanceRatio * SACRED_DIMENSIONAL_CONSTANTS.OPTIMIZATION_SCALE));
  }

  /**
   * Batch process dimensional calculations for performance
   */
  static batchProcessVectors<T>(
    vectors: Vector4D[],
    processor: (vector: Vector4D) => T,
    batchSize: number = 10
  ): T[] {
    const results: T[] = [];
    
    for (let i = 0; i < vectors.length; i += batchSize) {
      const batch = vectors.slice(i, i + batchSize);
      results.push(...batch.map(processor));
    }
    
    return results;
  }
}

// =============================================================================
// EXPORT UTILITIES
// =============================================================================

/**
 * Main export object for dimensional mathematics utilities
 */
export const DimensionalMath = {
  SacredGeometry,
  Vector4DMath,
  TemporalScrollPhysics,
  DimensionalTransformationEngine,
  DimensionalPerformance,
  constants: SACRED_DIMENSIONAL_CONSTANTS
};

export default DimensionalMath;