import React, { useState, useRef, useEffect } from 'react';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { useSacredAnimation } from '../../../core/hooks/use-sacred-animation';
import { ethicalToast } from '../../../components/ui/feedback/ethical-toast';
import { spiritualLoading } from '../../../components/ui/feedback/spiritual-loading';
import { dimensionPreview } from '../../../components/ui/modals/dimension-preview';
import { mockupService } from '../../../core/services/api/mockup-service';
import { ethicalValidator } from '../../../core/services/validation/ethical-validator';

/**
 * ENTERPRISE MOCKUP PREVIEW COMPONENT
 * Spiritual Technology Compliant Mockup Visualization System
 * Features: 3D Preview, Cultural Adaptation, Ethical Validation, Legacy Export
 */

const MockupPreview = ({ 
  mockupId, 
  templateData, 
  brandKit, 
  onExport, 
  onCulturalAdapt,
  enterpriseMode = false 
}) => {
  // Spiritual Context Integration
  const { spiritualPrinciples, culturalContext, ethicalGuardrails } = useSpiritualContext();
  
  // Ethical Validation Hook
  const { validateContent, checkCulturalAppropriateness, scanSpiritualCompliance } = useEthicalValidation();
  
  // Sacred Animation System
  const { animateSacredTransition, applyDimensionalEffects } = useSacredAnimation();
  
  // State Management for Enterprise Features
  const [mockupState, setMockupState] = useState({
    currentTemplate: null,
    customizations: {},
    culturalAdaptations: {},
    spiritualCompliance: {
      status: 'pending',
      score: 0,
      violations: [],
      recommendations: []
    },
    previewMode: '3d', // 3d, ar, print, web
    isLoading: true,
    isExporting: false
  });

  const [dimensionalView, setDimensionalView] = useState({
    depth: 0,
    rotation: { x: 0, y: 0, z: 0 },
    scale: 1,
    lighting: 'natural'
  });

  // Refs for 3D Rendering and Performance
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const threeJSRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Enterprise Constants
  const MOCKUP_FEATURES = {
    TEMPLATE_LIBRARY: 100,
    INDUSTRY_CATEGORIES: 15,
    CULTURAL_ADAPTATIONS: 12,
    EXPORT_FORMATS: 8,
    PREVIEW_MODES: 4
  };

  /**
   * INITIALIZATION: Spiritual-Compliant Mockup Loading
   */
  useEffect(() => {
    initializeSacredMockup();
    return () => cleanupSpiritualResources();
  }, [mockupId]);

  const initializeSacredMockup = async () => {
    try {
      // Ethical Pre-validation
      const ethicalCheck = await validateMockupEthics();
      if (!ethicalCheck.approved) {
        ethicalToast.error('Ethical compliance check failed', ethicalCheck.violations);
        return;
      }

      // Load Mockup with Spiritual Context
      const sacredMockup = await mockupService.loadWithSpiritualContext(
        mockupId, 
        culturalContext,
        spiritualPrinciples
      );

      // Apply Dimensional Effects
      await applyDimensionalEffects(containerRef.current, 'mockup_entrance');

      setMockupState(prev => ({
        ...prev,
        currentTemplate: sacredMockup,
        isLoading: false,
        spiritualCompliance: ethicalCheck
      }));

      // Initialize 3D Preview if available
      if (sacredMockup.supports3D) {
        initialize3DPreview(sacredMockup);
      }

    } catch (error) {
      handleSpiritualError('Mockup initialization failed', error);
    }
  };

  /**
   * ETHICAL VALIDATION: Comprehensive Spiritual Compliance Check
   */
  const validateMockupEthics = async () => {
    const validationResults = await Promise.all([
      validateContent(templateData?.content),
      checkCulturalAppropriateness(templateData?.designElements),
      scanSpiritualCompliance(templateData?.symbolism),
      ethicalValidator.verifyBrandAlignment(brandKit)
    ]);

    const complianceScore = calculateSpiritualCompliance(validationResults);
    
    return {
      approved: complianceScore >= 80,
      score: complianceScore,
      violations: validationResults.flatMap(r => r.violations || []),
      recommendations: validationResults.flatMap(r => r.recommendations || [])
    };
  };

  const calculateSpiritualCompliance = (validations) => {
    const weights = {
      content: 0.3,
      cultural: 0.3,
      spiritual: 0.25,
      brand: 0.15
    };

    return validations.reduce((score, validation, index) => {
      const weight = Object.values(weights)[index];
      return score + (validation.score * weight);
    }, 0);
  };

  /**
   * 3D PREVIEW SYSTEM: Dimensional Experience Technology
   */
  const initialize3DPreview = async (mockupData) => {
    if (!canvasRef.current) return;

    try {
      const { DimensionalScene } = await import('../../../lib/three-js/dimensional-scene');
      const { SpiritualParticle } = await import('../../../lib/three-js/spiritual-particle');

      threeJSRef.current = new DimensionalScene({
        canvas: canvasRef.current,
        spiritualConfig: spiritualPrinciples,
        culturalContext: culturalContext
      });

      // Load Mockup Model with Sacred Geometry
      await threeJSRef.current.loadSacredModel(mockupData.modelUrl, {
        enableSpiritualParticles: true,
        culturalPatterns: mockupData.culturalPatterns,
        sacredGeometry: mockupData.sacredGeometry
      });

      // Start Spiritual Animation Loop
      startSacredAnimationLoop();

    } catch (error) {
      console.warn('3D preview unavailable, falling back to 2D:', error);
      setMockupState(prev => ({ ...prev, previewMode: '2d' }));
    }
  };

  const startSacredAnimationLoop = () => {
    const animate = () => {
      if (threeJSRef.current && dimensionalView) {
        threeJSRef.current.updateSpiritualEffects(dimensionalView);
        threeJSRef.current.renderSacredScene();
      }
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();
  };

  /**
   * CULTURAL ADAPTATION: AI-Powered Contextual Adjustment
   */
  const handleCulturalAdaptation = async (adaptationType) => {
    spiritualLoading.show('Adapting to cultural context...');

    try {
      const adaptedMockup = await mockupService.adaptCulturalContext(
        mockupState.currentTemplate,
        adaptationType,
        culturalContext
      );

      // Validate adapted content
      const adaptationCheck = await checkCulturalAppropriateness(adaptedMockup.designElements);
      if (!adaptationCheck.approved) {
        ethicalToast.warning('Cultural adaptation requires review', adaptationCheck.recommendations);
      }

      setMockupState(prev => ({
        ...prev,
        currentTemplate: adaptedMockup,
        culturalAdaptations: {
          ...prev.culturalAdaptations,
          [adaptationType]: adaptedMockup
        }
      }));

      ethicalToast.success('Cultural adaptation applied successfully');

    } catch (error) {
      handleSpiritualError('Cultural adaptation failed', error);
    } finally {
      spiritualLoading.hide();
    }
  };

  /**
   * EXPORT SYSTEM: Legacy-Ready Multi-Format Export
   */
  const handleSacredExport = async (format, options = {}) => {
    setMockupState(prev => ({ ...prev, isExporting: true }));

    try {
      // Final Ethical Compliance Check
      const exportValidation = await validateMockupEthics();
      if (!exportValidation.approved && !options.forceExport) {
        ethicalToast.error('Export blocked: Ethical compliance issues', exportValidation.violations);
        return;
      }

      // Generate Legacy Metadata
      const legacyMetadata = generateLegacyMetadata();

      // Export with Spiritual Blessing
      const exportResult = await mockupService.exportWithSpiritualIntegrity({
        mockup: mockupState.currentTemplate,
        format,
        brandKit,
        culturalContext,
        spiritualPrinciples,
        legacyMetadata,
        quality: options.quality || 'print'
      });

      // Track Spiritual Impact
      await mockupService.trackSpiritualImpact(exportResult, 'mockup_export');

      ethicalToast.success(`Mockup exported with ${exportValidation.score}% ethical compliance`);
      
      if (onExport) {
        onExport(exportResult, legacyMetadata);
      }

    } catch (error) {
      handleSpiritualError('Export failed', error);
    } finally {
      setMockupState(prev => ({ ...prev, isExporting: false }));
    }
  };

  const generateLegacyMetadata = () => ({
    timestamp: new Date().toISOString(),
    spiritualCompliance: mockupState.spiritualCompliance.score,
    culturalContext: culturalContext.region,
    ethicalGuardrails: ethicalGuardrails.version,
    generationalImpact: calculateGenerationalImpact(),
    exportFormat: 'sacred_legacy_v2'
  });

  const calculateGenerationalImpact = () => {
    // AI-powered impact projection for legacy building
    const factors = {
      culturalPreservation: mockupState.culturalAdaptations ? 0.8 : 0.2,
      spiritualAlignment: mockupState.spiritualCompliance.score / 100,
      designLongevity: 0.7, // Based on template quality
      adaptability: 0.6 // Cultural adaptation capability
    };

    return Object.values(factors).reduce((a, b) => a + b, 0) / Object.values(factors).length;
  };

  /**
   * DIMENSIONAL CONTROLS: 4D Navigation System
   */
  const updateDimensionalView = (updates) => {
    setDimensionalView(prev => {
      const newView = { ...prev, ...updates };
      
      // Apply spiritual constraints to dimensional parameters
      return applySpiritualConstraints(newView);
    });
  };

  const applySpiritualConstraints = (view) => {
    // Ensure dimensional effects respect spiritual comfort zones
    const constraints = spiritualPrinciples.dimensionalLimits || {};
    
    return {
      ...view,
      depth: Math.min(view.depth, constraints.maxDepth || 100),
      rotation: {
        x: Math.min(Math.max(view.rotation.x, constraints.minRotation?.x || -180), constraints.maxRotation?.x || 180),
        y: Math.min(Math.max(view.rotation.y, constraints.minRotation?.y || -180), constraints.maxRotation?.y || 180),
        z: Math.min(Math.max(view.rotation.z, constraints.minRotation?.z || -180), constraints.maxRotation?.z || 180)
      },
      scale: Math.min(Math.max(view.scale, constraints.minScale || 0.1), constraints.maxScale || 3)
    };
  };

  /**
   * ERROR HANDLING: Spiritual-Compliant Error Management
   */
  const handleSpiritualError = (message, error) => {
    console.error(`[Sacred Mockup] ${message}:`, error);
    
    ethicalToast.error(message, {
      spiritualContext: true,
      recoverySuggestions: [
        'Check ethical compliance settings',
        'Verify cultural context configuration',
        'Consult spiritual guidelines'
      ]
    });

    // Log to spiritual analytics
    mockupService.logSpiritualError(error, 'mockup_preview');
  };

  const cleanupSpiritualResources = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (threeJSRef.current) {
      threeJSRef.current.cleanupSacredScene();
    }
  };

  /**
   * RENDER: Enterprise-Grade Spiritual Interface
   */
  if (mockupState.isLoading) {
    return (
      <div className="sacred-loading-container">
        <spiritualLoading 
          message="Initializing sacred mockup preview..."
          spiritualMode={true}
          culturalContext={culturalContext}
        />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="mockup-preview-enterprise"
      data-spiritual-context={culturalContext.region}
      data-ethical-compliance={mockupState.spiritualCompliance.score}
    >
      {/* Dimensional Controls Header */}
      <div className="dimensional-controls-panel">
        <h3 className="sacred-preview-title">
          {mockupState.currentTemplate?.name}
          <span className="spiritual-badge">
            {mockupState.spiritualCompliance.score}% Ethical
          </span>
        </h3>

        <div className="dimensional-toolbar">
          <button
            onClick={() => updateDimensionalView({ depth: dimensionalView.depth + 10 })}
            className="sacred-control-button"
            disabled={dimensionalView.depth >= 100}
          >
            Increase Depth
          </button>
          
          <button
            onClick={() => setMockupState(prev => ({ 
              ...prev, 
              previewMode: prev.previewMode === '3d' ? 'ar' : '3d' 
            }))}
            className="sacred-control-button"
          >
            {mockupState.previewMode === '3d' ? 'AR View' : '3D View'}
          </button>

          {/* Cultural Adaptation Controls */}
          <select 
            onChange={(e) => handleCulturalAdaptation(e.target.value)}
            className="cultural-adaptation-selector"
          >
            <option value="">Cultural Adaptation</option>
            <option value="color_scheme">Color Harmony</option>
            <option value="typography">Sacred Typography</option>
            <option value="symbolism">Spiritual Symbolism</option>
            <option value="layout">Cultural Layout</option>
          </select>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="preview-container-dimensional">
        {mockupState.previewMode === '3d' && (
          <canvas 
            ref={canvasRef}
            className="dimensional-canvas"
            style={{
              width: '100%',
              height: '600px',
              background: 'radial-gradient(circle, var(--sacred-glow) 0%, var(--spiritual-bg) 100%)'
            }}
          />
        )}

        {mockupState.previewMode === '2d' && (
          <div className="fallback-2d-preview">
            <img 
              src={mockupState.currentTemplate?.previewUrl} 
              alt={mockupState.currentTemplate?.name}
              className="sacred-mockup-image"
              onError={(e) => {
                e.target.src = '/assets/sacred/fallback-mockup.svg';
              }}
            />
          </div>
        )}

        {/* Spiritual Compliance Overlay */}
        <div className="spiritual-compliance-overlay">
          <div className="compliance-indicator">
            <div 
              className="compliance-fill"
              style={{ width: `${mockupState.spiritualCompliance.score}%` }}
            />
          </div>
          <span className="compliance-text">
            Spiritual Integrity: {mockupState.spiritualCompliance.score}%
          </span>
        </div>
      </div>

      {/* Export & Legacy Panel */}
      <div className="sacred-export-panel">
        <h4>Legacy Export Options</h4>
        
        <div className="export-format-grid">
          {['print', 'web', 'social', 'presentation', 'legacy_archive'].map(format => (
            <button
              key={format}
              onClick={() => handleSacredExport(format)}
              disabled={mockupState.isExporting}
              className={`export-format-button ${format}`}
            >
              {format.split('_').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
              ).join(' ')}
              
              {mockupState.isExporting && (
                <spiritualLoading size="small" />
              )}
            </button>
          ))}
        </div>

        {/* Legacy Building Metrics */}
        <div className="legacy-metrics">
          <div className="metric-item">
            <span className="metric-label">Generational Impact:</span>
            <span className="metric-value">
              {calculateGenerationalImpact().toFixed(1)}/1.0
            </span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Cultural Preservation:</span>
            <span className="metric-value">
              {Object.keys(mockupState.culturalAdaptations).length} adaptations
            </span>
          </div>
        </div>
      </div>

      {/* Ethical Compliance Details */}
      {mockupState.spiritualCompliance.violations.length > 0 && (
        <div className="ethical-compliance-panel">
          <h5>Ethical Review Required</h5>
          <ul className="violation-list">
            {mockupState.spiritualCompliance.violations.map((violation, index) => (
              <li key={index} className="violation-item">
                <span className="violation-type">{violation.type}</span>
                <span className="violation-message">{violation.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

// Enhanced Prop Types with Spiritual Validation
MockupPreview.propTypes = {
  mockupId: PropTypes.string.isRequired,
  templateData: PropTypes.shape({
    content: PropTypes.object,
    designElements: PropTypes.object,
    symbolism: PropTypes.object,
    supports3D: PropTypes.bool,
    modelUrl: PropTypes.string,
    culturalPatterns: PropTypes.array,
    sacredGeometry: PropTypes.object
  }),
  brandKit: PropTypes.shape({
    colors: PropTypes.object,
    typography: PropTypes.object,
    spiritualSymbols: PropTypes.array,
    culturalGuidelines: PropTypes.object
  }),
  onExport: PropTypes.func,
  onCulturalAdapt: PropTypes.func,
  enterpriseMode: PropTypes.bool
};

// Default Spiritual Props
MockupPreview.defaultProps = {
  enterpriseMode: false,
  templateData: {
    supports3D: true,
    culturalPatterns: [],
    sacredGeometry: {}
  }
};

export default React.memo(MockupPreview);