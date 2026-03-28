/**
 * @file Dimensional Calculator Utility
 * @description Enterprise-grade dimensional mathematics for 4D scroll system
 * @module utils/dimension-calculator
 * @version 1.0.0
 * 
 * FEATURES IMPLEMENTED:
 * - 4D Scroll System Mathematics
 * - Time-Based Parallax Calculations
 * - Depth Perception Engine
 * - Temporal Storytelling Algorithms
 * - Multi-layered Navigation Mathematics
 * - Context-Aware Transition Physics
 */

const { SacredValidator } = require('./sacred-validators');
const { EthicalLogger } = require('../middleware/spiritual-logger');
const { DimensionalConstants } = require('../../shared/config/dimension-config');

class DimensionCalculator {
  constructor() {
    this.validator = new SacredValidator();
    this.logger = new EthicalLogger('dimension-calculator');
    this.constants = DimensionalConstants;
    
    // 4D Transformation Matrices
    this.transformationMatrices = new Map();
    this.temporalCache = new Map();
    this.depthBuffers = new WeakMap();
    
    this.initializeDimensionalSystems();
  }

  /**
   * Initialize all dimensional calculation systems
   * @private
   */
  initializeDimensionalSystems() {
    try {
      this.setupTransformationMatrices();
      this.initializeTemporalEngine();
      this.setupDepthPerception();
      this.logger.logSpiritual('Dimensional systems initialized successfully', {
        system: '4d-calculator',
        status: 'activated'
      });
    } catch (error) {
      this.logger.logEthical('Failed to initialize dimensional systems', error, {
        severity: 'high',
        system: '4d-calculator'
      });
      throw new DimensionalError('SYSTEM_INIT_FAILED', error.message);
    }
  }

  /**
   * 4D Transformation Matrix Setup
   * @private
   */
  setupTransformationMatrices() {
    // 4D Rotation matrices for temporal and spatial transformations
    const matrices = {
      // Temporal rotation (w-axis)
      temporal: this.create4DRotationMatrix('temporal', this.constants.TEMPORAL_ROTATION_ANGLE),
      
      // Spatial rotation (x,y,z axes)
      spatial: this.create4DRotationMatrix('spatial', this.constants.SPATIAL_ROTATION_ANGLE),
      
      // Perspective projection for 4D->3D
      projection: this.create4DProjectionMatrix(),
      
      // Scaling matrix for depth perception
      scaling: this.create4DScalingMatrix()
    };

    this.transformationMatrices = new Map(Object.entries(matrices));
  }

  /**
   * Create 4D rotation matrix
   * @param {string} axis - Rotation axis (temporal|spatial)
   * @param {number} angle - Rotation angle in radians
   * @returns {number[][]} 4D rotation matrix
   */
  create4DRotationMatrix(axis, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    
    switch (axis) {
      case 'temporal':
        // Rotation in xw, yw, or zw planes (temporal dimension)
        return [
          [cos, 0, 0, -sin],
          [0, cos, 0, 0],
          [0, 0, cos, 0],
          [sin, 0, 0, cos]
        ];
      
      case 'spatial':
        // Rotation in xy, xz, yz planes (spatial dimensions)
        return [
          [cos, -sin, 0, 0],
          [sin, cos, 0, 0],
          [0, 0, 1, 0],
          [0, 0, 0, 1]
        ];
      
      default:
        throw new DimensionalError('INVALID_AXIS', `Unknown rotation axis: ${axis}`);
    }
  }

  /**
   * Create 4D to 3D projection matrix
   * @returns {number[][]} Projection matrix
   */
  create4DProjectionMatrix() {
    const perspective = this.constants.PERSPECTIVE_FACTOR;
    
    return [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, perspective]
    ];
  }

  /**
   * Create 4D scaling matrix for depth perception
   * @returns {number[][]} Scaling matrix
   */
  create4DScalingMatrix() {
    const scale = this.constants.DEPTH_SCALING_FACTOR;
    
    return [
      [scale, 0, 0, 0],
      [0, scale, 0, 0],
      [0, 0, scale, 0],
      [0, 0, 0, 1]
    ];
  }

  /**
   * Initialize temporal storytelling engine
   * @private
   */
  initializeTemporalEngine() {
    this.temporalCache = new Map();
    this.timeWarpFactors = new Map();
    
    // Pre-calculate common temporal transformations
    this.precalculateTemporalTransformations();
  }

  /**
   * Pre-calculate temporal transformations for performance
   * @private
   */
  precalculateTemporalTransformations() {
    const timeSteps = this.constants.TEMPORAL_PRECALCULATION_STEPS;
    
    for (let i = 0; i < timeSteps; i++) {
      const timeFactor = i / timeSteps;
      const transformation = this.calculateTemporalTransformation(timeFactor);
      this.temporalCache.set(timeFactor, transformation);
    }
  }

  /**
   * Setup depth perception system
   * @private
   */
  setupDepthPerception() {
    this.depthLayers = new Map();
    this.zIndexMapping = new Map();
    
    // Initialize depth layers for parallax effects
    this.initializeDepthLayers();
  }

  /**
   * Initialize depth layers for parallax scrolling
   * @private
   */
  initializeDepthLayers() {
    const layers = this.constants.DEPTH_LAYERS;
    
    layers.forEach((layer, index) => {
      this.depthLayers.set(layer.id, {
        depth: layer.depth,
        speed: layer.speed,
        parallax: this.calculateParallaxFactor(layer.depth),
        zIndex: index
      });
    });
  }

  /**
   * Calculate 4D scroll position with temporal and spatial components
   * @param {Object} scrollData - Scroll position data
   * @param {number} scrollData.x - X position
   * @param {number} scrollData.y - Y position  
   * @param {number} scrollData.time - Temporal component
   * @param {number} scrollData.depth - Depth component
   * @returns {Object} 4D transformed position
   */
  calculate4DScrollPosition(scrollData) {
    try {
      this.validator.validateScrollData(scrollData);
      
      const { x, y, time, depth } = scrollData;
      const position4D = [x, y, depth, time];
      
      // Apply temporal transformation
      const temporalMatrix = this.transformationMatrices.get('temporal');
      const temporalPosition = this.matrixMultiply4D(temporalMatrix, position4D);
      
      // Apply spatial transformation
      const spatialMatrix = this.transformationMatrices.get('spatial');
      const spatialPosition = this.matrixMultiply4D(spatialMatrix, temporalPosition);
      
      // Apply projection to 3D
      const projectionMatrix = this.transformationMatrices.get('projection');
      const projectedPosition = this.matrixMultiply4D(projectionMatrix, spatialPosition);
      
      // Normalize for screen coordinates
      const normalized = this.normalize4DPosition(projectedPosition);
      
      this.logger.logPerformance('4D scroll calculation completed', {
        original: { x, y, time, depth },
        transformed: normalized,
        timestamp: Date.now()
      });
      
      return normalized;
    } catch (error) {
      this.logger.logEthical('4D scroll calculation failed', error, {
        scrollData,
        system: '4d-scroll'
      });
      throw new DimensionalError('SCROLL_CALCULATION_FAILED', error.message);
    }
  }

  /**
   * Calculate time-based parallax effects
   * @param {Object} element - UI element data
   * @param {number} scrollProgress - Current scroll progress (0-1)
   * @param {number} timeFactor - Temporal influence factor
   * @returns {Object} Parallax transformation data
   */
  calculateTemporalParallax(element, scrollProgress, timeFactor) {
    try {
      this.validator.validateParallaxParameters(element, scrollProgress, timeFactor);
      
      const baseParallax = this.calculateBaseParallax(element, scrollProgress);
      const temporalInfluence = this.calculateTemporalInfluence(timeFactor);
      const depthEffect = this.calculateDepthEffect(element.depth);
      
      const transformation = {
        translateX: baseParallax.x * temporalInfluence.x,
        translateY: baseParallax.y * temporalInfluence.y,
        scale: depthEffect.scale,
        opacity: depthEffect.opacity,
        rotation: temporalInfluence.rotation,
        temporalOffset: timeFactor
      };
      
      // Cache for performance
      const cacheKey = this.generateParallaxCacheKey(element, scrollProgress, timeFactor);
      this.temporalCache.set(cacheKey, transformation);
      
      return transformation;
    } catch (error) {
      this.logger.logEthical('Temporal parallax calculation failed', error, {
        element,
        scrollProgress,
        timeFactor
      });
      throw new DimensionalError('PARALLAX_CALCULATION_FAILED', error.message);
    }
  }

  /**
   * Calculate base parallax without temporal effects
   * @param {Object} element - UI element
   * @param {number} scrollProgress - Scroll progress
   * @returns {Object} Base parallax values
   * @private
   */
  calculateBaseParallax(element, scrollProgress) {
    const speed = element.parallaxSpeed || this.constants.DEFAULT_PARALLAX_SPEED;
    const direction = element.parallaxDirection || [1, 1];
    
    return {
      x: scrollProgress * speed * direction[0],
      y: scrollProgress * speed * direction[1]
    };
  }

  /**
   * Calculate temporal influence on parallax
   * @param {number} timeFactor - Time factor (0-1)
   * @returns {Object} Temporal influence values
   * @private
   */
  calculateTemporalInfluence(timeFactor) {
    const timeWave = Math.sin(timeFactor * Math.PI * 2);
    const timeWave2 = Math.cos(timeFactor * Math.PI * 2);
    
    return {
      x: 1 + (timeWave * this.constants.TEMPORAL_INFLUENCE_STRENGTH),
      y: 1 + (timeWave2 * this.constants.TEMPORAL_INFLUENCE_STRENGTH),
      rotation: timeWave * this.constants.MAX_TEMPORAL_ROTATION
    };
  }

  /**
   * Calculate depth-based effects
   * @param {number} depth - Depth value (0-1)
   * @returns {Object} Depth effects
   * @private
   */
  calculateDepthEffect(depth) {
    const normalizedDepth = Math.max(0, Math.min(1, depth));
    
    return {
      scale: 1 - (normalizedDepth * this.constants.DEPTH_SCALE_FACTOR),
      opacity: 1 - (normalizedDepth * this.constants.DEPTH_OPACITY_FACTOR),
      blur: normalizedDepth * this.constants.MAX_DEPTH_BLUR
    };
  }

  /**
   * Generate cache key for parallax calculations
   * @param {Object} element - UI element
   * @param {number} scrollProgress - Scroll progress
   * @param {number} timeFactor - Time factor
   * @returns {string} Cache key
   * @private
   */
  generateParallaxCacheKey(element, scrollProgress, timeFactor) {
    const elementId = element.id || 'unknown';
    const roundedScroll = Math.round(scrollProgress * 100) / 100;
    const roundedTime = Math.round(timeFactor * 100) / 100;
    
    return `${elementId}_${roundedScroll}_${roundedTime}`;
  }

  /**
   * Calculate multi-layered navigation positions
   * @param {Array} layers - Navigation layers
   * @param {number} scrollPosition - Current scroll position
   * @param {Object} viewport - Viewport dimensions
   * @returns {Array} Transformed layer positions
   */
  calculateMultiLayeredNavigation(layers, scrollPosition, viewport) {
    try {
      this.validator.validateNavigationLayers(layers);
      
      return layers.map((layer, index) => {
        const layerConfig = this.depthLayers.get(layer.depth) || this.depthLayers.get('default');
        const parallaxFactor = layerConfig.parallax;
        
        return {
          id: layer.id,
          originalPosition: layer.position,
          transformedPosition: this.applyLayerTransformation(
            layer.position,
            scrollPosition,
            parallaxFactor,
            viewport
          ),
          depth: layer.depth,
          zIndex: layerConfig.zIndex,
          opacity: this.calculateLayerOpacity(layer, scrollPosition, viewport)
        };
      });
    } catch (error) {
      this.logger.logEthical('Multi-layered navigation calculation failed', error, {
        layersCount: layers.length,
        scrollPosition,
        viewport
      });
      throw new DimensionalError('NAVIGATION_CALCULATION_FAILED', error.message);
    }
  }

  /**
   * Apply transformation to navigation layer
   * @param {Object} position - Original position
   * @param {number} scrollPosition - Scroll position
   * @param {number} parallaxFactor - Parallax factor
   * @param {Object} viewport - Viewport dimensions
   * @returns {Object} Transformed position
   * @private
   */
  applyLayerTransformation(position, scrollPosition, parallaxFactor, viewport) {
    const scrollEffect = scrollPosition * parallaxFactor;
    
    return {
      x: position.x + (scrollEffect * viewport.width * 0.1),
      y: position.y + (scrollEffect * viewport.height * 0.1),
      scale: 1 - (scrollEffect * 0.1)
    };
  }

  /**
   * Calculate layer opacity based on scroll position
   * @param {Object} layer - Navigation layer
   * @param {number} scrollPosition - Scroll position
   * @param {Object} viewport - Viewport dimensions
   * @returns {number} Opacity value (0-1)
   * @private
   */
  calculateLayerOpacity(layer, scrollPosition, viewport) {
    const visibilityRange = layer.visibilityRange || [0, 1];
    const [start, end] = visibilityRange;
    
    if (scrollPosition < start) return 0;
    if (scrollPosition > end) return 0;
    
    const progress = (scrollPosition - start) / (end - start);
    return Math.sin(progress * Math.PI); // Smooth fade in/out
  }

  /**
   * Calculate context-aware transitions
   * @param {string} fromContext - Source context
   * @param {string} toContext - Target context
   * @param {Object} userPreferences - User preferences
   * @returns {Object} Transition parameters
   */
  calculateContextAwareTransition(fromContext, toContext, userPreferences = {}) {
    try {
      this.validator.validateTransitionContext(fromContext, toContext);
      
      const contextMatrix = this.constants.CONTEXT_TRANSITION_MATRIX;
      const transitionKey = `${fromContext}_${toContext}`;
      const baseTransition = contextMatrix[transitionKey] || contextMatrix.default;
      
      // Apply user preferences
      const personalizedTransition = this.applyUserPreferences(
        baseTransition,
        userPreferences
      );
      
      // Calculate spiritual alignment factor
      const spiritualAlignment = this.calculateSpiritualAlignment(
        fromContext,
        toContext
      );
      
      return {
        ...personalizedTransition,
        spiritualAlignment,
        duration: personalizedTransition.duration * spiritualAlignment,
        easing: this.getSpiritualEasingFunction(spiritualAlignment)
      };
    } catch (error) {
      this.logger.logEthical('Context-aware transition calculation failed', error, {
        fromContext,
        toContext,
        userPreferences
      });
      throw new DimensionalError('TRANSITION_CALCULATION_FAILED', error.message);
    }
  }

  /**
   * Apply user preferences to transitions
   * @param {Object} transition - Base transition
   * @param {Object} preferences - User preferences
   * @returns {Object} Personalized transition
   * @private
   */
  applyUserPreferences(transition, preferences) {
    const modified = { ...transition };
    
    if (preferences.motionReduction) {
      modified.duration *= 1.5;
      modified.intensity *= 0.5;
    }
    
    if (preferences.preferSubtleAnimations) {
      modified.scale *= 0.7;
      modified.rotation *= 0.5;
    }
    
    return modified;
  }

  /**
   * Calculate spiritual alignment between contexts
   * @param {string} fromContext - Source context
   * @param {string} toContext - Target context
   * @returns {number} Alignment factor (0-1)
   * @private
   */
  calculateSpiritualAlignment(fromContext, toContext) {
    const spiritualWeights = this.constants.SPIRITUAL_CONTEXT_WEIGHTS;
    const fromWeight = spiritualWeights[fromContext] || 0.5;
    const toWeight = spiritualWeights[toContext] || 0.5;
    
    return 1 - Math.abs(fromWeight - toWeight); // Higher when contexts are spiritually similar
  }

  /**
   * Get spiritual easing function
   * @param {number} alignment - Spiritual alignment factor
   * @returns {string} Easing function name
   * @private
   */
  getSpiritualEasingFunction(alignment) {
    if (alignment > 0.8) return 'spiritual-harmony';
    if (alignment > 0.6) return 'sacred-flow';
    if (alignment > 0.4) return 'ethical-ease';
    return 'standard-ease';
  }

  /**
   * Perform 4D matrix multiplication
   * @param {number[][]} matrix - 4x4 matrix
   * @param {number[]} vector - 4D vector
   * @returns {number[]} Result vector
   * @private
   */
  matrixMultiply4D(matrix, vector) {
    const result = [0, 0, 0, 0];
    
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        result[i] += matrix[i][j] * vector[j];
      }
    }
    
    return result;
  }

  /**
   * Normalize 4D position for screen coordinates
   * @param {number[]} position - 4D position
   * @returns {Object} Normalized position
   * @private
   */
  normalize4DPosition(position) {
    const [x, y, z, w] = position;
    const perspective = w || 1; // Avoid division by zero
    
    return {
      x: x / perspective,
      y: y / perspective,
      z: z / perspective,
      w: w,
      screenX: (x / perspective) * this.constants.SCREEN_SCALE_FACTOR,
      screenY: (y / perspective) * this.constants.SCREEN_SCALE_FACTOR
    };
  }

  /**
   * Calculate parallax factor from depth
   * @param {number} depth - Depth value
   * @returns {number} Parallax factor
   * @private
   */
  calculateParallaxFactor(depth) {
    return Math.pow(depth, this.constants.PARALLAX_DEPTH_EXPONENT);
  }

  /**
   * Calculate temporal transformation
   * @param {number} timeFactor - Time factor
   * @returns {Object} Temporal transformation
   * @private
   */
  calculateTemporalTransformation(timeFactor) {
    const timeWave = Math.sin(timeFactor * Math.PI * 2);
    
    return {
      scale: 1 + (timeWave * 0.1),
      rotation: timeWave * 0.05,
      opacity: 0.8 + (Math.abs(timeWave) * 0.2)
    };
  }

  /**
   * Performance optimization: Batch calculate multiple positions
   * @param {Array} positions - Array of position data
   * @returns {Array} Transformed positions
   */
  batchCalculate4DPositions(positions) {
    const batchStart = performance.now();
    
    try {
      const results = positions.map((position, index) => {
        try {
          return this.calculate4DScrollPosition(position);
        } catch (error) {
          this.logger.logEthical('Batch position calculation failed for item', error, {
            index,
            position
          });
          return this.getFallbackPosition(position);
        }
      });
      
      const batchEnd = performance.now();
      this.logger.logPerformance('Batch 4D calculation completed', {
        itemCount: positions.length,
        processingTime: batchEnd - batchStart,
        itemsPerSecond: positions.length / ((batchEnd - batchStart) / 1000)
      });
      
      return results;
    } catch (error) {
      this.logger.logEthical('Batch 4D calculation failed completely', error, {
        batchSize: positions.length
      });
      throw new DimensionalError('BATCH_CALCULATION_FAILED', error.message);
    }
  }

  /**
   * Get fallback position when calculation fails
   * @param {Object} position - Original position
   * @returns {Object} Fallback position
   * @private
   */
  getFallbackPosition(position) {
    return {
      x: position.x,
      y: position.y,
      z: 0,
      w: 1,
      screenX: position.x,
      screenY: position.y,
      isFallback: true
    };
  }

  /**
   * Clean up resources and caches
   */
  cleanup() {
    this.temporalCache.clear();
    this.transformationMatrices.clear();
    this.depthLayers.clear();
    this.zIndexMapping.clear();
    
    this.logger.logSpiritual('Dimensional calculator cleanup completed', {
      system: '4d-calculator',
      status: 'cleaned'
    });
  }

  /**
   * Get system metrics and performance data
   * @returns {Object} System metrics
   */
  getMetrics() {
    return {
      cacheSize: this.temporalCache.size,
      transformationMatrices: this.transformationMatrices.size,
      depthLayers: this.depthLayers.size,
      performance: this.logger.getPerformanceMetrics(),
      spiritualAlignment: this.calculateSystemSpiritualAlignment()
    };
  }

  /**
   * Calculate overall system spiritual alignment
   * @returns {number} Alignment score (0-1)
   * @private
   */
  calculateSystemSpiritualAlignment() {
    const matrices = Array.from(this.transformationMatrices.values());
    const alignmentScores = matrices.map(matrix => 
      this.calculateMatrixSpiritualAlignment(matrix)
    );
    
    return alignmentScores.reduce((sum, score) => sum + score, 0) / alignmentScores.length;
  }

  /**
   * Calculate spiritual alignment of a matrix
   * @param {number[][]} matrix - Transformation matrix
   * @returns {number} Alignment score
   * @private
   */
  calculateMatrixSpiritualAlignment(matrix) {
    // Calculate how "balanced" the matrix is (spiritual principle)
    const rowSums = matrix.map(row => row.reduce((sum, val) => sum + Math.abs(val), 0));
    const colSums = matrix[0].map((_, colIndex) => 
      matrix.reduce((sum, row) => sum + Math.abs(row[colIndex]), 0)
    );
    
    const rowVariance = this.calculateVariance(rowSums);
    const colVariance = this.calculateVariance(colSums);
    
    // Lower variance = more balanced = higher spiritual alignment
    return 1 / (1 + rowVariance + colVariance);
  }

  /**
   * Calculate variance of an array
   * @param {number[]} values - Array of values
   * @returns {number} Variance
   * @private
   */
  calculateVariance(values) {
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    return values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
  }
}

/**
 * Custom Dimensional Error Class
 */
class DimensionalError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'DimensionalError';
    this.code = code;
    this.timestamp = new Date().toISOString();
    this.system = '4d-calculator';
  }
}

module.exports = {
  DimensionCalculator,
  DimensionalError
};
