// web/components/studio/ai-tool-interface.js

'use client';

import React, { useState, useCallback, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { useAIBranding } from '../../core/hooks/use-ai-branding';
import { SacredButton } from '../ui/buttons/sacred-button';
import { EthicalDialog } from '../ui/modals/ethical-dialog';
import { SpiritualLoading } from '../ui/feedback/spiritual-loading';
import { ValueMessage } from '../ui/feedback/value-message';
import { SacredCard } from '../ui/cards/sacred-card';
import { ValueBadge } from '../ui/cards/value-badge';

/**
 * Enterprise AI Tool Interface Component
 * Integrates Spiritual AI with Ethical Validation and Dimensional UX
 */
const AIToolInterface = ({ 
  toolType = 'logo-generator',
  ventureId = null,
  onCreationComplete = () => {},
  spiritualConfig = {}
}) => {
  // Spiritual Context
  const { 
    spiritualPrinciples, 
    ethicalGuardrails, 
    culturalContext,
    updateSpiritualAnalytics 
  } = useSpiritualContext();

  // AI Branding Hook
  const {
    generateLogo,
    createColorPalette,
    generateMockup,
    developBrandStrategy,
    isGenerating,
    generationProgress,
    currentOperation,
    aiInsights
  } = useAIBranding();

  // Ethical Validation Hook
  const {
    validateContent,
    checkCulturalAppropriateness,
    assessSpiritualAlignment,
    ethicalScore,
    validationMessages
  } = useEthicalValidation();

  // State Management
  const [inputData, setInputData] = useState({
    brandName: '',
    brandValues: [],
    industry: '',
    targetAudience: '',
    culturalReferences: [],
    spiritualThemes: [],
    stylePreferences: {},
    constraints: {}
  });

  const [generationState, setGenerationState] = useState({
    phase: 'input', // input → validation → generation → refinement → completion
    results: null,
    alternatives: [],
    ethicalApproval: false,
    spiritualAlignment: 0,
    culturalScore: 0
  });

  const [uiState, setUiState] = useState({
    activeTab: 'design',
    showEthicalReport: false,
    showSpiritualInsights: false,
    dimensionalView: '2d',
    animationEnabled: true
  });

  // Refs
  const interfaceRef = useRef(null);
  const spiritualParticlesRef = useRef(null);

  // Memoized Calculations
  const spiritualAlignmentScore = useMemo(() => {
    return calculateSpiritualAlignment(inputData, spiritualPrinciples);
  }, [inputData, spiritualPrinciples]);

  const culturalAppropriateness = useMemo(() => {
    return assessCulturalFit(inputData, culturalContext);
  }, [inputData, culturalContext]);

  const ethicalConstraints = useMemo(() => {
    return generateEthicalConstraints(ethicalGuardrails, inputData);
  }, [ethicalGuardrails, inputData]);

  // Event Handlers
  const handleInputChange = useCallback((field, value) => {
    setInputData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const handleGenerate = useCallback(async () => {
    try {
      // Phase 1: Ethical Validation
      setGenerationState(prev => ({ ...prev, phase: 'validation' }));
      
      const validationResult = await validateContent(inputData, toolType);
      if (!validationResult.approved) {
        throw new Error(`Ethical validation failed: ${validationResult.reason}`);
      }

      // Phase 2: Spiritual Alignment Check
      const spiritualCheck = await assessSpiritualAlignment(inputData);
      if (spiritualCheck.score < ethicalGuardrails.minimumSpiritualScore) {
        throw new Error('Insufficient spiritual alignment');
      }

      // Phase 3: AI Generation
      setGenerationState(prev => ({ ...prev, phase: 'generation' }));

      let results;
      switch (toolType) {
        case 'logo-generator':
          results = await generateLogo(inputData, ethicalConstraints);
          break;
        case 'color-palette':
          results = await createColorPalette(inputData, spiritualAlignmentScore);
          break;
        case 'mockup-generator':
          results = await generateMockup(inputData, ventureId);
          break;
        case 'brand-strategy':
          results = await developBrandStrategy(inputData, culturalAppropriateness);
          break;
        default:
          throw new Error('Unknown tool type');
      }

      // Phase 4: Post-Generation Validation
      const finalValidation = await validateContent(results, `${toolType}-output`);
      if (!finalValidation.approved) {
        throw new Error('Generated content failed ethical review');
      }

      // Phase 5: Completion
      setGenerationState(prev => ({
        ...prev,
        phase: 'completion',
        results,
        ethicalApproval: true,
        spiritualAlignment: spiritualCheck.score,
        culturalScore: culturalAppropriateness.score
      }));

      // Update Spiritual Analytics
      await updateSpiritualAnalytics({
        toolType,
        ventureId,
        spiritualAlignment: spiritualCheck.score,
        culturalScore: culturalAppropriateness.score,
        ethicalScore: finalValidation.score
      });

      onCreationComplete(results);

    } catch (error) {
      console.error('AI Generation Error:', error);
      setGenerationState(prev => ({ 
        ...prev, 
        phase: 'error',
        error: error.message 
      }));
    }
  }, [
    inputData, 
    toolType, 
    ventureId, 
    ethicalConstraints,
    spiritualAlignmentScore,
    culturalAppropriateness,
    validateContent,
    assessSpiritualAlignment,
    generateLogo,
    createColorPalette,
    generateMockup,
    developBrandStrategy,
    updateSpiritualAnalytics,
    onCreationComplete,
    ethicalGuardrails.minimumSpiritualScore
  ]);

  const handleRefine = useCallback(async (refinementData) => {
    setGenerationState(prev => ({ ...prev, phase: 'refinement' }));
    
    // Implement refinement logic with spiritual guidance
    const refinedResults = await refineWithSpiritualGuidance(
      generationState.results, 
      refinementData,
      spiritualPrinciples
    );
    
    setGenerationState(prev => ({ 
      ...prev, 
      results: refinedResults,
      phase: 'completion' 
    }));
  }, [generationState.results, spiritualPrinciples]);

  const handleDimensionalViewChange = useCallback((view) => {
    setUiState(prev => ({ ...prev, dimensionalView: view }));
    
    // Trigger dimensional animation
    if (spiritualParticlesRef.current) {
      spiritualParticlesRef.current.activateDimension(view);
    }
  }, []);

  // Render Methods
  const renderInputPhase = () => (
    <SacredCard 
      className="ai-input-phase"
      spiritualLevel="input"
      animation="sacred-float"
    >
      <div className="input-header">
        <h2>Sacred Creation Input</h2>
        <ValueBadge 
          value={spiritualAlignmentScore} 
          type="spiritual-alignment" 
        />
        <ValueBadge 
          value={culturalAppropriateness.score} 
          type="cultural-fit" 
        />
      </div>

      <div className="input-grid">
        <InputField
          label="Brand Name"
          value={inputData.brandName}
          onChange={(value) => handleInputChange('brandName', value)}
          spiritualValidation={validateBrandName}
        />

        <MultiSelectInput
          label="Core Values"
          options={spiritualPrinciples.coreValues}
          selected={inputData.brandValues}
          onChange={(values) => handleInputChange('brandValues', values)}
          spiritualGuidance="Select values that resonate with your soul purpose"
        />

        <CulturalReferenceInput
          label="Cultural References"
          context={culturalContext}
          selected={inputData.culturalReferences}
          onChange={(references) => handleInputChange('culturalReferences', references)}
          onAppropriatenessCheck={checkCulturalAppropriateness}
        />

        <SpiritualThemesInput
          label="Spiritual Themes"
          principles={spiritualPrinciples}
          selected={inputData.spiritualThemes}
          onChange={(themes) => handleInputChange('spiritualThemes', themes)}
        />
      </div>

      <div className="action-bar">
        <SacredButton
          onClick={handleGenerate}
          disabled={!isInputValid()}
          spiritualLevel="creation"
          animation="pulse-gentle"
        >
          Begin Sacred Creation
        </SacredButton>

        <SacredButton
          variant="secondary"
          onClick={() => setUiState(prev => ({ ...prev, showEthicalReport: true }))}
          spiritualLevel="wisdom"
        >
          Ethical Preview
        </SacredButton>
      </div>
    </SacredCard>
  );

  const renderGenerationPhase = () => (
    <div className="generation-phase">
      <SpiritualLoading 
        progress={generationProgress}
        currentOperation={currentOperation}
        spiritualMessage={getSpiritualMessage(currentOperation)}
        dimensionalEffect={uiState.dimensionalView}
      />

      <div className="generation-insights">
        <h3>Spiritual Creation in Progress</h3>
        <div className="insights-grid">
          {aiInsights.map((insight, index) => (
            <ValueMessage
              key={index}
              type={insight.type}
              message={insight.message}
              spiritualSignificance={insight.significance}
            />
          ))}
        </div>
      </div>
    </div>
  );

  const renderResultsPhase = () => (
    <SacredCard className="results-phase" spiritualLevel="completion">
      <div className="results-header">
        <h2>Sacred Creation Complete</h2>
        <div className="completion-badges">
          <ValueBadge 
            value={generationState.spiritualAlignment} 
            type="spiritual-alignment" 
          />
          <ValueBadge 
            value={generationState.culturalScore} 
            type="cultural-fit" 
          />
          <ValueBadge 
            value={ethicalScore} 
            type="ethical-approval" 
          />
        </div>
      </div>

      <div className="results-container">
        <div className="main-result">
          {renderToolSpecificResult(generationState.results)}
        </div>

        <div className="result-actions">
          <SacredButton
            onClick={() => handleRefine({ type: 'enhance_spiritual' })}
            spiritualLevel="refinement"
          >
            Enhance Spiritual Resonance
          </SacredButton>

          <SacredButton
            onClick={() => handleRefine({ type: 'strengthen_cultural' })}
            spiritualLevel="refinement"
          >
            Strengthen Cultural Connection
          </SacredButton>

          <SacredButton
            onClick={() => setUiState(prev => ({ ...prev, showSpiritualInsights: true }))}
            spiritualLevel="wisdom"
          >
            View Spiritual Insights
          </SacredButton>
        </div>
      </div>
    </SacredCard>
  );

  const renderToolSpecificResult = (results) => {
    switch (toolType) {
      case 'logo-generator':
        return <LogoResultView result={results} dimensionalView={uiState.dimensionalView} />;
      case 'color-palette':
        return <ColorPaletteResultView result={results} spiritualThemes={inputData.spiritualThemes} />;
      case 'mockup-generator':
        return <MockupResultView result={results} ventureId={ventureId} />;
      case 'brand-strategy':
        return <BrandStrategyResultView result={results} culturalContext={culturalContext} />;
      default:
        return <div>Unknown tool type</div>;
    }
  };

  const isInputValid = () => {
    return inputData.brandName?.length > 0 && 
           inputData.brandValues.length > 0 &&
           spiritualAlignmentScore >= ethicalGuardrails.minimumInputScore;
  };

  // Main Render
  return (
    <div 
      ref={interfaceRef}
      className={`ai-tool-interface dimensional-${uiState.dimensionalView}`}
      data-tool-type={toolType}
      data-spiritual-level={generationState.phase}
    >
      {/* Dimensional Background Effects */}
      {uiState.animationEnabled && (
        <SpiritualParticles 
          ref={spiritualParticlesRef}
          phase={generationState.phase}
          dimensionalView={uiState.dimensionalView}
          spiritualAlignment={spiritualAlignmentScore}
        />
      )}

      {/* Main Interface */}
      <div className="ai-interface-main">
        <header className="ai-interface-header">
          <h1>{getToolTitle(toolType)}</h1>
          <DimensionalViewSelector
            currentView={uiState.dimensionalView}
            onChange={handleDimensionalViewChange}
            disabled={isGenerating}
          />
        </header>

        <div className="ai-interface-content">
          {generationState.phase === 'input' && renderInputPhase()}
          {generationState.phase === 'validation' && renderValidationPhase()}
          {generationState.phase === 'generation' && renderGenerationPhase()}
          {generationState.phase === 'refinement' && renderRefinementPhase()}
          {generationState.phase === 'completion' && renderResultsPhase()}
          {generationState.phase === 'error' && renderErrorPhase()}
        </div>
      </div>

      {/* Modal Overlays */}
      {uiState.showEthicalReport && (
        <EthicalDialog
          inputData={inputData}
          validationResults={validationMessages}
          spiritualAlignment={spiritualAlignmentScore}
          culturalScore={culturalAppropriateness.score}
          onClose={() => setUiState(prev => ({ ...prev, showEthicalReport: false }))}
        />
      )}

      {uiState.showSpiritualInsights && generationState.results && (
        <SpiritualInsightsModal
          results={generationState.results}
          insights={aiInsights}
          spiritualPrinciples={spiritualPrinciples}
          onClose={() => setUiState(prev => ({ ...prev, showSpiritualInsights: false }))}
        />
      )}
    </div>
  );
};

// Helper Components
const InputField = ({ label, value, onChange, spiritualValidation, ...props }) => {
  const [validation, setValidation] = useState({ isValid: true, message: '' });

  const handleChange = (newValue) => {
    onChange(newValue);
    
    if (spiritualValidation) {
      const validationResult = spiritualValidation(newValue);
      setValidation(validationResult);
    }
  };

  return (
    <div className="input-field">
      <label>{label}</label>
      <input
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className={!validation.isValid ? 'spiritual-invalid' : ''}
        {...props}
      />
      {!validation.isValid && (
        <ValueMessage type="warning" message={validation.message} />
      )}
    </div>
  );
};

const MultiSelectInput = ({ label, options, selected, onChange, spiritualGuidance }) => {
  const handleToggle = (option) => {
    const newSelected = selected.includes(option)
      ? selected.filter(item => item !== option)
      : [...selected, option];
    
    onChange(newSelected);
  };

  return (
    <div className="multi-select-input">
      <label>{label}</label>
      <p className="spiritual-guidance">{spiritualGuidance}</p>
      <div className="options-grid">
        {options.map(option => (
          <ValueBadge
            key={option.id}
            value={option.name}
            type={selected.includes(option) ? 'selected' : 'available'}
            onClick={() => handleToggle(option)}
            interactive
          />
        ))}
      </div>
    </div>
  );
};

// Utility Functions
const calculateSpiritualAlignment = (inputData, spiritualPrinciples) => {
  let score = 0;
  let totalWeights = 0;

  // Calculate alignment with core values
  spiritualPrinciples.coreValues.forEach(principle => {
    if (inputData.brandValues.includes(principle)) {
      score += principle.weight * 100;
    }
    totalWeights += principle.weight;
  });

  // Adjust for spiritual themes
  inputData.spiritualThemes.forEach(theme => {
    const themeAlignment = spiritualPrinciples.themes[theme]?.alignment || 0;
    score += themeAlignment * 20;
  });

  return Math.min(100, Math.max(0, score / totalWeights));
};

const assessCulturalFit = (inputData, culturalContext) => {
  // Implement cultural appropriateness algorithm
  const score = culturalContext.analyzeAppropriateness(inputData.culturalReferences);
  return {
    score,
    warnings: score < 80 ? ['Consider cultural sensitivity review'] : [],
    recommendations: score >= 90 ? ['Excellent cultural alignment'] : []
  };
};

const generateEthicalConstraints = (ethicalGuardrails, inputData) => {
  return {
    prohibitedSymbols: ethicalGuardrails.prohibitedSymbols,
    requiredAttributions: ethicalGuardrails.requiredAttributions,
    culturalSensitivity: ethicalGuardrails.culturalSensitivityLevel,
    spiritualBoundaries: ethicalGuardrails.spiritualBoundaries,
    ...inputData.constraints
  };
};

const getToolTitle = (toolType) => {
  const titles = {
    'logo-generator': 'Sacred Logo Creation',
    'color-palette': 'Spiritual Color Harmony',
    'mockup-generator': 'Dimensional Mockup Generation',
    'brand-strategy': 'Legacy Brand Strategy'
  };
  return titles[toolType] || 'AI Spiritual Tool';
};

const getSpiritualMessage = (operation) => {
  const messages = {
    'validating': 'Connecting with spiritual principles...',
    'generating': 'Channeling creative energy...',
    'refining': 'Honoring the sacred details...',
    'completing': 'Blessing the creation...'
  };
  return messages[operation] || 'Engaging spiritual intelligence...';
};

// Export with spiritual enhancement
export default React.memo(AIToolInterface);

// Performance optimization
AIToolInterface.whyDidYouRender = false;

// Spiritual component metadata
AIToolInterface.spiritualMetadata = {
  componentType: 'ai-interface',
  spiritualLevel: 'advanced',
  requiresEthicalValidation: true,
  supportsDimensionalViews: true,
  culturalSensitivity: 'high'
};