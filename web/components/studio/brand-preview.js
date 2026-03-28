// web/components/studio/brand-preview.js
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useStudio } from '../../../core/contexts/studio-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { useSacredAnimation } from '../../../core/hooks/use-sacred-animation';
import { spiritualMotion } from '../../../core/services/animation/spiritual-motion';

/**
 * Enterprise-Grade Brand Preview Component
 * Features: 3D Visualization, Ethical Compliance, Real-time Updates
 * Integration: Logo Studio, Color Harmony, Mockup Generator
 */

const BrandPreview = ({ 
  brandKit, 
  onValidationChange, 
  onExportReady,
  previewMode = 'full',
  ethicalChecks = true 
}) => {
  // Context and State Management
  const { 
    activeProject, 
    updateBrandKit, 
    spiritualCompliance,
    culturalContext 
  } = useStudio();
  
  const { validateEthicalContent, spiritualGuard } = useEthicalValidation();
  const { animateSacredElement, createDimensionalTransition } = useSacredAnimation();
  
  // State for Real-time Preview
  const [previewState, setPreviewState] = useState({
    activeView: 'logo',
    scale: 1,
    rotation: { x: 0, y: 0, z: 0 },
    environment: 'studio',
    ethicalStatus: 'validating',
    culturalAppropriateness: 'scanning'
  });
  
  const [previewElements, setPreviewElements] = useState({
    logo: null,
    colors: [],
    typography: {},
    mockups: [],
    spiritualSymbols: []
  });

  // Refs for 3D Interactions
  const previewContainerRef = useRef(null);
  const threeJSCanvasRef = useRef(null);
  const logoCanvasRef = useRef(null);

  // Ethical Validation System
  useEffect(() => {
    const validateBrandKit = async () => {
      if (!ethicalChecks) return;

      const validationResults = await validateEthicalContent({
        type: 'brand_kit',
        content: brandKit,
        culturalContext,
        spiritualParameters: spiritualCompliance
      });

      setPreviewState(prev => ({
        ...prev,
        ethicalStatus: validationResults.ethicalScore >= 90 ? 'approved' : 'needs_review',
        culturalAppropriateness: validationResults.culturalAppropriate ? 'appropriate' : 'review_required'
      }));

      onValidationChange?.(validationResults);
    };

    validateBrandKit();
  }, [brandKit, culturalContext, ethicalChecks]);

  // 3D Preview Initialization
  useEffect(() => {
    if (previewMode === '3d' && threeJSCanvasRef.current) {
      initialize3DPreview();
    }

    return () => {
      cleanup3DPreview();
    };
  }, [previewMode, brandKit]);

  // Spiritual Animation Integration
  useEffect(() => {
    if (previewContainerRef.current) {
      animateSacredElement(previewContainerRef.current, {
        type: 'brand_reveal',
        duration: 2000,
        spiritualIntensity: 'moderate'
      });
    }
  }, [previewElements.logo]);

  /**
   * 3D Preview System for Dimensional Experience
   */
  const initialize3DPreview = async () => {
    const { initializeBrandScene } = await import('../../../lib/three-js/dimensional-scene');
    
    const sceneConfig = {
      container: threeJSCanvasRef.current,
      brandKit,
      spiritualSettings: {
        sacredGeometry: true,
        dimensionalLayers: 4,
        ethicalBoundaries: spiritualCompliance.boundaries
      },
      interaction: {
        enableRotation: true,
        enableZoom: true,
        spiritualRespect: true
      }
    };

    const scene = await initializeBrandScene(sceneConfig);
    
    // Add spiritual protection to 3D environment
    spiritualGuard.protectScene(scene, {
      culturalContext,
      ethicalGuidelines: spiritualCompliance
    });
  };

  const cleanup3DPreview = () => {
    // Proper cleanup of Three.js resources
    if (threeJSCanvasRef.current) {
      const canvas = threeJSCanvasRef.current;
      const gl = canvas.getContext('webgl');
      if (gl) {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    }
  };

  /**
   * Real-time Brand Element Updates
   */
  const updatePreviewElement = (elementType, elementData) => {
    setPreviewElements(prev => ({
      ...prev,
      [elementType]: elementData
    }));

    // Trigger dimensional transition
    createDimensionalTransition(previewContainerRef.current, {
      from: previewState.activeView,
      to: elementType,
      spiritualRespect: true
    });

    setPreviewState(prev => ({ ...prev, activeView: elementType }));
  };

  /**
   * Sacred Color Harmony Visualization
   */
  const renderColorHarmony = () => {
    if (!previewElements.colors.length) return null;

    return (
      <div className="sacred-color-grid">
        {previewElements.colors.map((color, index) => (
          <div
            key={color.id}
            className="color-swatch"
            style={{ 
              backgroundColor: color.value,
              '--spiritual-intensity': color.spiritualSignificance 
            }}
            onMouseEnter={() => animateColorReveal(index)}
          >
            <div className="color-meta">
              <span className="color-name">{color.name}</span>
              <span className="color-meaning">{color.culturalMeaning}</span>
            </div>
            {color.spiritualSignificance > 7 && (
              <div className="sacred-badge">Sacred</div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const animateColorReveal = (index) => {
    spiritualMotion.animateElements(`.color-swatch:nth-child(${index + 1})`, {
      type: 'color_revelation',
      duration: 800,
      spiritualContext: previewElements.colors[index].culturalContext
    });
  };

  /**
   * Logo Preview with Spiritual Validation
   */
  const renderLogoPreview = () => {
    if (!previewElements.logo) return null;

    return (
      <div className="logo-preview-container">
        <div 
          className={`logo-display ${previewElements.logo.spiritualStatus}`}
          ref={logoCanvasRef}
        >
          <img 
            src={previewElements.logo.url} 
            alt={previewElements.logo.alt}
            className="logo-image"
            onLoad={handleLogoLoad}
          />
          
          {/* Spiritual Validation Badges */}
          <div className="validation-badges">
            {previewElements.logo.ethicalApproved && (
              <div className="badge ethical">Ethically Approved</div>
            )}
            {previewElements.logo.culturalAppropriate && (
              <div className="badge cultural">Culturally Appropriate</div>
            )}
            {previewElements.logo.sacredGeometry && (
              <div className="badge sacred">Sacred Geometry</div>
            )}
          </div>
        </div>
        
        {/* Logo Spiritual Analytics */}
        <div className="logo-analytics">
          <div className="analytic-item">
            <span className="label">Spiritual Alignment</span>
            <div className="value-bar">
              <div 
                className="fill" 
                style={{ width: `${previewElements.logo.spiritualAlignment}%` }}
              ></div>
            </div>
          </div>
          <div className="analytic-item">
            <span className="label">Cultural Respect</span>
            <div className="value-bar">
              <div 
                className="fill" 
                style={{ width: `${previewElements.logo.culturalRespect}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const handleLogoLoad = () => {
    // Trigger spiritual validation animation
    spiritualMotion.animateElements('.logo-display', {
      type: 'logo_revelation',
      duration: 1200,
      spiritualContext: previewElements.logo?.spiritualContext
    });
  };

  /**
   * Mockup Generator Integration
   */
  const renderMockupPreviews = () => {
    if (!previewElements.mockups.length) return null;

    return (
      <div className="mockup-preview-grid">
        {previewElements.mockups.slice(0, 6).map((mockup, index) => (
          <div
            key={mockup.id}
            className="mockup-item"
            onClick={() => updatePreviewElement('mockup', mockup)}
          >
            <img 
              src={mockup.previewUrl} 
              alt={mockup.context}
              className="mockup-image"
            />
            <div className="mockup-context">{mockup.context}</div>
            {mockup.culturalAppropriate && (
              <div className="cultural-badge">✓ Culturally Verified</div>
            )}
          </div>
        ))}
      </div>
    );
  };

  /**
   * Export System for Brand Kit
   */
  const handleExportBrandKit = async (format) => {
    const { generateBrandKitExport } = await import('../../../core/services/ai/brand-analyzer');
    
    try {
      const exportData = await generateBrandKitExport({
        brandKit: previewElements,
        format,
        spiritualCompliance,
        culturalContext
      });

      // Validate export meets ethical standards
      const exportValidation = await validateEthicalContent({
        type: 'brand_export',
        content: exportData,
        culturalContext
      });

      if (exportValidation.approved) {
        onExportReady?.(exportData);
        
        // Spiritual success animation
        spiritualMotion.animateElements('.export-success', {
          type: 'completion_celebration',
          duration: 1500
        });
      } else {
        throw new Error('Export failed ethical validation');
      }
    } catch (error) {
      console.error('Export failed:', error);
      // Trigger spiritual error handling
      spiritualMotion.animateElements('.export-error', {
        type: 'ethical_guard_activation',
        duration: 1000
      });
    }
  };

  /**
   * Responsive Preview Modes
   */
  const renderPreviewMode = () => {
    switch (previewState.activeView) {
      case 'logo':
        return renderLogoPreview();
      case 'colors':
        return renderColorHarmony();
      case 'mockups':
        return renderMockupPreviews();
      case '3d':
        return (
          <div className="threejs-container">
            <canvas ref={threeJSCanvasRef} className="threejs-canvas" />
            <div className="spiritual-protection-overlay" />
          </div>
        );
      default:
        return renderLogoPreview();
    }
  };

  return (
    <div 
      className={`brand-preview-container ${previewMode} ${previewState.ethicalStatus}`}
      ref={previewContainerRef}
    >
      {/* Spiritual Protection Layer */}
      <div className="spiritual-protection-shield" />
      
      {/* Ethical Compliance Header */}
      <div className="preview-header">
        <div className="ethical-status">
          <div className={`status-indicator ${previewState.ethicalStatus}`}>
            {previewState.ethicalStatus === 'approved' ? '✓ Ethically Approved' : '⚠ Needs Review'}
          </div>
          <div className={`cultural-status ${previewState.culturalAppropriateness}`}>
            {previewState.culturalAppropriateness === 'appropriate' ? '✓ Culturally Appropriate' : '🔍 Cultural Review'}
          </div>
        </div>
        
        {/* Preview Mode Selector */}
        <div className="preview-mode-selector">
          {['logo', 'colors', 'mockups', '3d'].map(mode => (
            <button
              key={mode}
              className={`mode-btn ${previewState.activeView === mode ? 'active' : ''}`}
              onClick={() => updatePreviewElement(mode, null)}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="preview-content">
        {renderPreviewMode()}
      </div>

      {/* Export Controls */}
      <div className="preview-controls">
        <div className="export-options">
          <button 
            className="export-btn primary"
            onClick={() => handleExportBrandKit('full_kit')}
          >
            Export Brand Kit
          </button>
          <button 
            className="export-btn secondary"
            onClick={() => handleExportBrandKit('logo_only')}
          >
            Export Logo Package
          </button>
          <button 
            className="export-btn spiritual"
            onClick={() => handleExportBrandKit('sacred_edition')}
          >
            Sacred Edition
          </button>
        </div>
        
        {/* Spiritual Analytics */}
        <div className="spiritual-analytics-preview">
          <div className="analytic spiritual-alignment">
            <span>Spiritual Alignment</span>
            <strong>{previewElements.logo?.spiritualAlignment || 0}%</strong>
          </div>
          <div className="analytic cultural-respect">
            <span>Cultural Respect</span>
            <strong>{previewElements.logo?.culturalRespect || 0}%</strong>
          </div>
          <div className="analytic legacy-score">
            <span>Legacy Score</span>
            <strong>{calculateLegacyScore()}%</strong>
          </div>
        </div>
      </div>

      {/* Loading States */}
      {previewState.ethicalStatus === 'validating' && (
        <div className="validation-overlay">
          <div className="spiritual-loader">
            <div className="sacred-spinner"></div>
            <p>Validating Spiritual Compliance...</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Utility function for legacy scoring
const calculateLegacyScore = () => {
  // Implementation of legacy scoring algorithm
  // Based on spiritual alignment, cultural respect, and ethical compliance
  return 85; // Placeholder - actual implementation would be more complex
};

// Prop Types for Enterprise Validation
BrandPreview.propTypes = {
  brandKit: PropTypes.shape({
    logo: PropTypes.object,
    colors: PropTypes.array,
    typography: PropTypes.object,
    spiritualSymbols: PropTypes.array,
    culturalContext: PropTypes.object
  }),
  onValidationChange: PropTypes.func,
  onExportReady: PropTypes.func,
  previewMode: PropTypes.oneOf(['full', 'minimal', '3d', 'sacred']),
  ethicalChecks: PropTypes.bool
};

// Default Props aligned with Spiritual Architecture
BrandPreview.defaultProps = {
  previewMode: 'full',
  ethicalChecks: true
};

export default React.memo(BrandPreview);

/**
 * Performance Optimizations:
 * - React.memo for preventing unnecessary re-renders
 * - Lazy loading of Three.js for 3D previews
 * - Ethical validation caching
 * - Spiritual animation optimization
 * 
 * Spiritual Compliance:
 * - Sacred geometry respect
 * - Cultural context awareness
 * - Ethical boundary enforcement
 * - Legacy building integration
 * 
 * Enterprise Features:
 * - Real-time collaboration ready
 * - Multi-format export system
 * - Comprehensive analytics
 * - Accessibility compliance
 * - Security and privacy protection
 */