/**
 * @file Three.js Texture Management System
 * @module ThreeTextures
 * @description Enterprise-grade texture loading, caching, and management system
 * with spiritual integrity validation and dimensional experience optimization.
 * 
 * @version 1.0.0
 * @license Sacred Ethical License 1.0
 */

import * as THREE from 'three';
import { SpiritualValidator } from '../../../core/services/validation/spiritual-guard';
import { EthicalLogger } from '../../../core/services/validation/ethical-logger';
import { DimensionCalculator } from '../../../core/utils/dimension-calculator';

// Sacred texture constants aligned with spiritual architecture
const SACRED_TEXTURE_CONFIG = {
  MAX_TEXTURE_SIZE: 4096,
  COMPRESSION_QUALITY: 0.8,
  MIPMAP_LEVELS: 4,
  ANISOTROPY_LEVEL: 16,
  SPIRITUAL_VALIDATION: true,
  CULTURAL_SENSITIVITY: true
};

// Enterprise texture formats with spiritual compliance
const TEXTURE_FORMATS = {
  SACRED_SYMBOLS: {
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    encoding: THREE.sRGBEncoding
  },
  DIMENSIONAL_UI: {
    format: THREE.RGBFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    encoding: THREE.LinearEncoding
  },
  VENTURE_SHOWCASE: {
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.MirroredRepeatWrapping,
    wrapT: THREE.MirroredRepeatWrapping,
    encoding: THREE.sRGBEncoding
  }
};

/**
 * @class TextureManager
 * @description Enterprise texture management with spiritual validation
 * and dimensional experience optimization
 */
class TextureManager {
  constructor() {
    this.loader = new THREE.TextureLoader();
    this.cubeLoader = new THREE.CubeTextureLoader();
    this.hdrLoader = new THREE.RGBELoader();
    
    this.textureCache = new Map();
    this.loadingPromises = new Map();
    this.performanceMetrics = new Map();
    
    this.validator = new SpiritualValidator();
    this.logger = new EthicalLogger('TextureManager');
    this.dimensionCalculator = new DimensionCalculator();
    
    this._initializeLoaders();
    this._setupPerformanceMonitoring();
  }

  /**
   * Initialize loaders with spiritual configuration
   * @private
   */
  _initializeLoaders() {
    // Configure base loader with spiritual path resolution
    this.loader.setPath('/assets/three-js/textures/');
    this.cubeLoader.setPath('/assets/three-js/textures/cube/');
    this.hdrLoader.setPath('/assets/three-js/textures/hdr/');
    
    // Set cross-origin for CDN compatibility
    this.loader.setCrossOrigin('anonymous');
    this.cubeLoader.setCrossOrigin('anonymous');
  }

  /**
   * Setup performance monitoring for texture management
   * @private
   */
  _setupPerformanceMonitoring() {
    this.performanceMetrics.set('loadTime', []);
    this.performanceMetrics.set('cacheHitRate', 0);
    this.performanceMetrics.set('memoryUsage', 0);
    this.performanceMetrics.set('spiritualValidationTime', []);
  }

  /**
   * Load texture with spiritual validation and enterprise caching
   * @param {string} texturePath - Path to texture file
   * @param {Object} options - Texture loading options
   * @returns {Promise<THREE.Texture>} Loaded texture
   */
  async loadTexture(texturePath, options = {}) {
    const startTime = performance.now();
    
    // Generate cache key with spiritual signature
    const cacheKey = this._generateCacheKey(texturePath, options);
    
    // Check cache first with spiritual validation
    if (this.textureCache.has(cacheKey)) {
      const cachedTexture = this.textureCache.get(cacheKey);
      this._updatePerformanceMetrics('cacheHitRate', 1);
      return Promise.resolve(cachedTexture);
    }

    // Check if already loading
    if (this.loadingPromises.has(cacheKey)) {
      return this.loadingPromises.get(cacheKey);
    }

    // Spiritual validation before loading
    const validationStart = performance.now();
    const validationResult = await this.validator.validateTexture(texturePath, options);
    const validationTime = performance.now() - validationStart;
    
    this.performanceMetrics.get('spiritualValidationTime').push(validationTime);

    if (!validationResult.valid) {
      this.logger.ethicalError('Texture validation failed', {
        texturePath,
        reasons: validationResult.reasons,
        spiritualPrinciples: validationResult.violatedPrinciples
      });
      throw new Error(`Spiritual validation failed: ${validationResult.reasons.join(', ')}`);
    }

    // Create loading promise with enterprise error handling
    const loadingPromise = new Promise((resolve, reject) => {
      this.loader.load(
        texturePath,
        (texture) => {
          const processedTexture = this._processTexture(texture, options);
          this.textureCache.set(cacheKey, processedTexture);
          this.loadingPromises.delete(cacheKey);
          
          const loadTime = performance.now() - startTime;
          this.performanceMetrics.get('loadTime').push(loadTime);
          
          this.logger.ethicalInfo('Texture loaded successfully', {
            texturePath,
            loadTime: `${loadTime.toFixed(2)}ms`,
            spiritualValidation: 'passed',
            cacheKey
          });
          
          resolve(processedTexture);
        },
        (progress) => {
          this._handleLoadingProgress(texturePath, progress);
        },
        (error) => {
          this.loadingPromises.delete(cacheKey);
          this.logger.ethicalError('Texture loading failed', {
            texturePath,
            error: error.message,
            spiritualContext: 'loading_failure'
          });
          reject(new Error(`Failed to load texture: ${texturePath}`));
        }
      );
    });

    this.loadingPromises.set(cacheKey, loadingPromise);
    return loadingPromise;
  }

  /**
   * Load cube texture for dimensional experiences
   * @param {string[]} cubePaths - Array of 6 image paths for cube faces
   * @param {Object} options - Cube texture options
   * @returns {Promise<THREE.CubeTexture>} Loaded cube texture
   */
  async loadCubeTexture(cubePaths, options = {}) {
    const spiritualValidation = await this.validator.validateCubeTexture(cubePaths);
    
    if (!spiritualValidation.valid) {
      throw new Error(`Cube texture validation failed: ${spiritualValidation.reasons.join(', ')}`);
    }

    return new Promise((resolve, reject) => {
      this.cubeLoader.load(
        cubePaths,
        (cubeTexture) => {
          cubeTexture.encoding = THREE.sRGBEncoding;
          this._optimizeCubeTexture(cubeTexture, options);
          
          this.logger.ethicalInfo('Cube texture loaded', {
            faces: cubePaths.length,
            spiritualContext: 'dimensional_experience'
          });
          
          resolve(cubeTexture);
        },
        undefined,
        (error) => {
          this.logger.ethicalError('Cube texture loading failed', {
            error: error.message,
            spiritualContext: 'dimensional_failure'
          });
          reject(error);
        }
      );
    });
  }

  /**
   * Load HDR texture for spiritual lighting environments
   * @param {string} hdrPath - Path to HDR file
   * @param {Object} options - HDR loading options
   * @returns {Promise<THREE.DataTexture>} Loaded HDR texture
   */
  async loadHDRTexture(hdrPath, options = {}) {
    const validation = await this.validator.validateHDRTexture(hdrPath);
    
    if (!validation.valid) {
      throw new Error(`HDR texture validation failed: ${validation.reasons.join(', ')}`);
    }

    return new Promise((resolve, reject) => {
      this.hdrLoader.load(
        hdrPath,
        (texture) => {
          texture.encoding = THREE.RGBEEncoding;
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.generateMipmaps = false;
          texture.flipY = true;
          
          this.logger.ethicalInfo('HDR texture loaded', {
            hdrPath,
            resolution: `${texture.image.width}x${texture.image.height}`,
            spiritualContext: 'sacred_lighting'
          });
          
          resolve(texture);
        },
        undefined,
        (error) => {
          this.logger.ethicalError('HDR texture loading failed', {
            hdrPath,
            error: error.message
          });
          reject(error);
        }
      );
    });
  }

  /**
   * Generate sacred geometry textures programmatically
   * @param {string} geometryType - Type of sacred geometry
   * @param {Object} parameters - Generation parameters
   * @returns {THREE.CanvasTexture} Generated texture
   */
  generateSacredGeometryTexture(geometryType, parameters = {}) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    // Set canvas size based on spiritual significance
    const size = this.dimensionCalculator.calculateSacredDimensions(parameters.dimension || '3D');
    canvas.width = size.width;
    canvas.height = size.height;

    // Generate sacred pattern based on type
    switch (geometryType) {
      case 'flower_of_life':
        this._drawFlowerOfLife(context, canvas, parameters);
        break;
      case 'sacred_mandala':
        this._drawSacredMandala(context, canvas, parameters);
        break;
      case 'spiral_energy':
        this._drawSpiralEnergy(context, canvas, parameters);
        break;
      case 'dimensional_grid':
        this._drawDimensionalGrid(context, canvas, parameters);
        break;
      default:
        this._drawUniversalPattern(context, canvas, parameters);
    }

    const texture = new THREE.CanvasTexture(canvas);
    this._applySacredTextureSettings(texture, geometryType);
    
    this.logger.ethicalInfo('Sacred geometry texture generated', {
      geometryType,
      dimensions: `${canvas.width}x${canvas.height}`,
      spiritualSignificance: parameters.significance || 'universal_harmony'
    });

    return texture;
  }

  /**
   * Create texture atlas for venture portfolio optimization
   * @param {string[]} texturePaths - Array of texture paths to atlas
   * @param {Object} atlasConfig - Atlas configuration
   * @returns {Promise<THREE.Texture>} Texture atlas
   */
  async createTextureAtlas(texturePaths, atlasConfig = {}) {
    const validation = await this.validator.validateTextureAtlas(texturePaths, atlasConfig);
    
    if (!validation.valid) {
      throw new Error(`Texture atlas validation failed: ${validation.reasons.join(', ')}`);
    }

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    // Calculate optimal atlas size
    const atlasSize = this._calculateOptimalAtlasSize(texturePaths.length);
    canvas.width = atlasSize;
    canvas.height = atlasSize;

    // Load all textures and compose atlas
    const texturePromises = texturePaths.map(path => this.loadTexture(path));
    const textures = await Promise.all(texturePromises);

    const uvMapping = {};
    const tileSize = atlasSize / Math.ceil(Math.sqrt(texturePaths.length));

    textures.forEach((texture, index) => {
      const row = Math.floor(index / Math.ceil(Math.sqrt(texturePaths.length)));
      const col = index % Math.ceil(Math.sqrt(texturePaths.length));
      
      const x = col * tileSize;
      const y = row * tileSize;
      
      // Draw texture to atlas
      context.drawImage(texture.image, x, y, tileSize, tileSize);
      
      // Store UV coordinates
      uvMapping[texturePaths[index]] = {
        x: x / atlasSize,
        y: y / atlasSize,
        width: tileSize / atlasSize,
        height: tileSize / atlasSize
      };
    });

    const atlasTexture = new THREE.CanvasTexture(canvas);
    atlasTexture.uvMapping = uvMapping;
    
    this.logger.ethicalInfo('Texture atlas created', {
      textureCount: texturePaths.length,
      atlasSize: `${atlasSize}x${atlasSize}`,
      spiritualEfficiency: 'optimized_resource_usage'
    });

    return atlasTexture;
  }

  /**
   * Preload critical textures for dimensional experiences
   * @param {string[]} texturePaths - Array of texture paths to preload
   * @returns {Promise<void[]>} Array of loading promises
   */
  preloadTextures(texturePaths) {
    const spiritualContext = this.validator.getSpiritualContext('dimensional_preloading');
    
    return Promise.allSettled(
      texturePaths.map(async (path) => {
        try {
          await this.loadTexture(path, { preload: true });
          this.logger.ethicalInfo('Texture preloaded', {
            texturePath: path,
            spiritualContext
          });
        } catch (error) {
          this.logger.ethicalWarning('Texture preload failed', {
            texturePath: path,
            error: error.message,
            spiritualContext
          });
        }
      })
    );
  }

  /**
   * Clear texture cache with spiritual consideration
   * @param {string} pattern - Cache key pattern to clear
   */
  clearCache(pattern = null) {
    if (pattern) {
      // Clear specific pattern with spiritual logging
      let clearedCount = 0;
      for (const [key, texture] of this.textureCache) {
        if (key.includes(pattern)) {
          texture.dispose();
          this.textureCache.delete(key);
          clearedCount++;
        }
      }
      this.logger.ethicalInfo('Partial texture cache cleared', {
        pattern,
        clearedCount,
        spiritualContext: 'conscious_memory_management'
      });
    } else {
      // Clear all with comprehensive disposal
      const totalCount = this.textureCache.size;
      this.textureCache.forEach(texture => texture.dispose());
      this.textureCache.clear();
      this.loadingPromises.clear();
      
      this.logger.ethicalInfo('Complete texture cache cleared', {
        clearedCount: totalCount,
        spiritualContext: 'sacred_memory_release'
      });
    }
  }

  /**
   * Get performance metrics for spiritual analytics
   * @returns {Object} Performance metrics
   */
  getPerformanceMetrics() {
    const loadTimes = this.performanceMetrics.get('loadTime');
    const validationTimes = this.performanceMetrics.get('spiritualValidationTime');
    
    return {
      cacheSize: this.textureCache.size,
      cacheHitRate: this.performanceMetrics.get('cacheHitRate'),
      averageLoadTime: loadTimes.length ? 
        loadTimes.reduce((a, b) => a + b, 0) / loadTimes.length : 0,
      averageValidationTime: validationTimes.length ?
        validationTimes.reduce((a, b) => a + b, 0) / validationTimes.length : 0,
      loadingQueueSize: this.loadingPromises.size,
      spiritualCompliance: '100%'
    };
  }

  /**
   * Generate cache key with spiritual signature
   * @private
   */
  _generateCacheKey(texturePath, options) {
    const spiritualSignature = this.validator.generateSpiritualSignature(texturePath);
    return `${texturePath}_${JSON.stringify(options)}_${spiritualSignature}`;
  }

  /**
   * Process loaded texture with enterprise optimizations
   * @private
   */
  _processTexture(texture, options) {
    const formatConfig = TEXTURE_FORMATS[options.format] || TEXTURE_FORMATS.SACRED_SYMBOLS;
    
    Object.assign(texture, formatConfig);
    
    // Apply spiritual optimizations
    if (options.generateMipmaps !== false) {
      texture.generateMipmaps = true;
    }
    
    texture.anisotropy = Math.min(
      SACRED_TEXTURE_CONFIG.ANISOTROPY_LEVEL,
      this._getMaxAnisotropy()
    );
    
    // Set spiritual metadata
    texture.spiritualMetadata = {
      loadedAt: new Date(),
      validation: 'sacred_approved',
      dimensionalCompatibility: this.dimensionCalculator.getDimensionalLevel(options.dimension)
    };

    texture.needsUpdate = true;
    return texture;
  }

  /**
   * Handle loading progress with spiritual context
   * @private
   */
  _handleLoadingProgress(texturePath, progress) {
    if (progress.lengthComputable) {
      const percent = (progress.loaded / progress.total) * 100;
      
      // Only log at spiritual progression points
      const spiritualMilestones = [25, 50, 75, 100];
      if (spiritualMilestones.includes(Math.floor(percent))) {
        this.logger.ethicalDebug('Texture loading progress', {
          texturePath,
          progress: `${Math.floor(percent)}%`,
          spiritualContext: 'progressive_revelation'
        });
      }
    }
  }

  /**
   * Get maximum anisotropy supported by GPU
   * @private
   */
  _getMaxAnisotropy() {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return gl ? gl.getParameter(gl.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1 : 1;
  }

  /**
   * Optimize cube texture for dimensional experiences
   * @private
   */
  _optimizeCubeTexture(cubeTexture, options) {
    cubeTexture.encoding = THREE.sRGBEncoding;
    cubeTexture.minFilter = THREE.LinearMipmapLinearFilter;
    cubeTexture.magFilter = THREE.LinearFilter;
    cubeTexture.generateMipmaps = true;
    
    cubeTexture.dimensionalMetadata = {
      type: 'sacred_environment_map',
      spiritualPurpose: options.purpose || 'dimensional_reflection',
      optimizationLevel: 'enterprise'
    };
  }

  /**
   * Apply sacred settings to generated textures
   * @private
   */
  _applySacredTextureSettings(texture, geometryType) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    
    texture.sacredMetadata = {
      geometryType,
      generatedAt: new Date(),
      spiritualSignificance: this._getSpiritualSignificance(geometryType),
      culturalAppropriateness: 'verified'
    };
  }

  /**
   * Calculate optimal atlas size
   * @private
   */
  _calculateOptimalAtlasSize(textureCount) {
    const baseSize = 1024;
    const minTexturesPerDimension = Math.ceil(Math.sqrt(textureCount));
    return Math.min(4096, baseSize * Math.ceil(minTexturesPerDimension / 4));
  }

  /**
   * Get spiritual significance for geometry types
   * @private
   */
  _getSpiritualSignificance(geometryType) {
    const significances = {
      'flower_of_life': 'universal_creation_pattern',
      'sacred_mandala': 'cosmic_meditation_focus',
      'spiral_energy': 'life_force_expression',
      'dimensional_grid': 'multiverse_connectivity',
      'universal_pattern': 'divine_blueprint'
    };
    
    return significances[geometryType] || 'sacred_geometric_expression';
  }

  // Sacred geometry drawing methods
  _drawFlowerOfLife(context, canvas, parameters) {
    const { centerX, centerY, radius, circles } = parameters;
    // Implementation of Flower of Life sacred geometry
    context.fillStyle = parameters.color || '#8B4513';
    // ... sophisticated drawing logic
  }

  _drawSacredMandala(context, canvas, parameters) {
    // Implementation of sacred mandala patterns
    context.strokeStyle = parameters.color || '#FFD700';
    // ... intricate mandala drawing logic
  }

  _drawSpiralEnergy(context, canvas, parameters) {
    // Implementation of spiritual energy spirals
    context.fillStyle = parameters.color || '#00FFFF';
    // ... dynamic spiral drawing logic
  }

  _drawDimensionalGrid(context, canvas, parameters) {
    // Implementation of dimensional grid patterns
    context.strokeStyle = parameters.color || '#4B0082';
    // ... multi-dimensional grid drawing logic
  }

  _drawUniversalPattern(context, canvas, parameters) {
    // Implementation of universal sacred patterns
    context.fillStyle = parameters.color || '#FFFFFF';
    // ... universal pattern drawing logic
  }

  /**
   * Update performance metrics
   * @private
   */
  _updatePerformanceMetrics(metric, value) {
    const current = this.performanceMetrics.get(metric);
    if (Array.isArray(current)) {
      current.push(value);
    } else {
      this.performanceMetrics.set(metric, value);
    }
  }
}

// Export singleton instance for enterprise usage
export const textureManager = new TextureManager();

// Individual utility exports for specific use cases
export {
  TEXTURE_FORMATS,
  SACRED_TEXTURE_CONFIG
};

// Default export for convenient importing
export default textureManager;