// shared/src/components/ethical-forms.tsx

'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { 
  SacredValidationResult, 
  EthicalFieldConfig, 
  SpiritualFormData,
  FormSubmissionIntent 
} from '../../types/ethical-types';
import { useEthicalValidation } from '../hooks/use-ethical-validation';
import { useSpiritualTiming } from '../hooks/use-spiritual-timing';
import { EthicalToast } from './feedback/ethical-toast';
import { SpiritualLoading } from './feedback/spiritual-loading';
import { ValueBadge } from './cards/value-badge';

// Spiritual form field types aligned with three pillars
export type SpiritualFieldType = 
  | 'truth-text' 
  | 'discipline-select' 
  | 'faith-toggle'
  | 'legacy-textarea'
  | 'cultural-radio'
  | 'ethical-checkbox'
  | 'sacred-upload'
  | 'venture-multiselect';

// Field validation rules based on spiritual principles
export interface EthicalValidationRules {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  spiritualConstraint?: 'truthful' | 'disciplined' | 'faithful';
  culturalAppropriateness?: boolean;
  legacyCompatible?: boolean;
}

// Form configuration with spiritual architecture
export interface EthicalFormConfig {
  formId: string;
  formPurpose: string;
  spiritualPillar: 'truth' | 'discipline' | 'faith';
  legacyImpact: 'immediate' | 'generational' | 'eternal';
  culturalContext: string[];
  validationRules: Record<string, EthicalValidationRules>;
  submissionIntent: FormSubmissionIntent;
}

// Real-time validation state
interface ValidationState {
  isValid: boolean;
  messages: string[];
  spiritualScore: number;
  culturalAlignment: number;
}

// Main Ethical Form Component
export const EthicalForm: React.FC<{
  config: EthicalFormConfig;
  onSubmit: (data: SpiritualFormData, validation: SacredValidationResult) => Promise<void>;
  children?: React.ReactNode;
  className?: string;
}> = ({ config, onSubmit, children, className = '' }) => {
  // Spiritual state management
  const [formData, setFormData] = useState<SpiritualFormData>({});
  const [validationState, setValidationState] = useState<ValidationState>({
    isValid: false,
    messages: [],
    spiritualScore: 0,
    culturalAlignment: 0
  });
  const [submissionState, setSubmissionState] = useState<'idle' | 'validating' | 'submitting' | 'success' | 'error'>('idle');

  // Custom hooks for spiritual functionality
  const { validateField, validateForm, getSpiritualAlignment } = useEthicalValidation();
  const { getSacredTiming, isSpiritualTimingOptimal } = useSpiritualTiming();

  // Real-time field validation
  const validateFieldInRealTime = useCallback(async (fieldName: string, value: any) => {
    const rules = config.validationRules[fieldName];
    if (!rules) return;

    const validation = await validateField(fieldName, value, rules, config.culturalContext);
    
    setValidationState(prev => ({
      ...prev,
      messages: validation.isValid 
        ? prev.messages.filter(msg => !msg.includes(fieldName))
        : [...prev.messages.filter(msg => !msg.includes(fieldName)), ...validation.messages],
      spiritualScore: getSpiritualAlignment(formData, config.spiritualPillar),
      culturalAlignment: validation.culturalAlignmentScore || 0
    }));
  }, [validateField, config, formData, getSpiritualAlignment]);

  // Handle field changes with spiritual validation
  const handleFieldChange = useCallback(async (fieldName: string, value: any, fieldType: SpiritualFieldType) => {
    // Update form data
    setFormData(prev => ({
      ...prev,
      [fieldName]: {
        value,
        type: fieldType,
        timestamp: new Date().toISOString(),
        spiritualIntent: config.submissionIntent
      }
    }));

    // Validate in real-time
    await validateFieldInRealTime(fieldName, value);
  }, [validateFieldInRealTime, config.submissionIntent]);

  // Form submission with spiritual compliance check
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check spiritual timing
    if (!isSpiritualTimingOptimal()) {
      EthicalToast.show({
        message: 'The spiritual timing is not optimal for this submission. Please try again during sacred hours.',
        type: 'warning',
        duration: 5000
      });
      return;
    }

    setSubmissionState('validating');

    try {
      // Comprehensive form validation
      const formValidation = await validateForm(formData, config.validationRules, {
        culturalContext: config.culturalContext,
        spiritualPillar: config.spiritualPillar,
        legacyImpact: config.legacyImpact
      });

      if (!formValidation.isValid) {
        setValidationState(prev => ({
          ...prev,
          messages: formValidation.messages,
          spiritualScore: formValidation.spiritualScore,
          culturalAlignment: formValidation.culturalAlignment
        }));
        setSubmissionState('error');
        return;
      }

      setSubmissionState('submitting');

      // Submit with spiritual validation result
      await onSubmit(formData, formValidation);
      
      setSubmissionState('success');
      
      // Show success with spiritual message
      EthicalToast.show({
        message: `Form submitted with ${formValidation.spiritualScore}% spiritual alignment`,
        type: 'success',
        duration: 3000
      });

    } catch (error) {
      setSubmissionState('error');
      EthicalToast.show({
        message: 'Submission failed spiritual validation. Please review your inputs.',
        type: 'error',
        duration: 5000
      });
    }
  }, [formData, config, validateForm, onSubmit, isSpiritualTimingOptimal]);

  // Spiritual progress calculation
  const completionProgress = useMemo(() => {
    const filledFields = Object.values(formData).filter(field => 
      field.value !== undefined && field.value !== '' && field.value !== null
    ).length;
    const totalFields = Object.keys(config.validationRules).length;
    return totalFields > 0 ? (filledFields / totalFields) * 100 : 0;
  }, [formData, config.validationRules]);

  // Spiritual alignment indicator
  const spiritualAlignment = useMemo(() => {
    return getSpiritualAlignment(formData, config.spiritualPillar);
  }, [formData, config.spiritualPillar, getSpiritualAlignment]);

  return (
    <div className={`ethical-form sacred-container ${className}`}>
      {/* Form Header with Spiritual Context */}
      <div className="form-header spiritual-section">
        <h2 className="sacred-text form-purpose">{config.formPurpose}</h2>
        <div className="spiritual-indicators">
          <ValueBadge 
            type="completion" 
            value={completionProgress}
            label="Completion"
          />
          <ValueBadge 
            type="alignment" 
            value={spiritualAlignment}
            label="Spiritual Alignment"
          />
          <ValueBadge 
            type="cultural" 
            value={validationState.culturalAlignment}
            label="Cultural Fit"
          />
        </div>
      </div>

      {/* Validation Messages */}
      {validationState.messages.length > 0 && (
        <div className="validation-messages ethical-section">
          <h4 className="sacred-warning">Spiritual Guidance Needed:</h4>
          <ul className="message-list">
            {validationState.messages.map((message, index) => (
              <li key={index} className="message-item spiritual-text">
                {message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="sacred-form">
        {/* Dynamic Form Fields */}
        <div className="form-fields spiritual-grid">
          {children}
        </div>

        {/* Submission Section */}
        <div className="form-submission sacred-section">
          <button
            type="submit"
            disabled={submissionState === 'submitting' || !validationState.isValid}
            className={`sacred-button submit-button ${
              submissionState === 'submitting' ? 'spiritual-loading' : ''
            } ${!validationState.isValid ? 'ethical-disabled' : ''}`}
          >
            {submissionState === 'submitting' ? (
              <SpiritualLoading size="small" message="Seeking Spiritual Guidance..." />
            ) : (
              `Submit with ${spiritualAlignment}% Alignment`
            )}
          </button>

          {/* Spiritual Timing Indicator */}
          <div className="timing-indicator">
            <span className={`timing-dot ${isSpiritualTimingOptimal() ? 'optimal' : 'suboptimal'}`} />
            <span className="timing-text sacred-text">
              {isSpiritualTimingOptimal() ? 'Optimal Spiritual Timing' : 'Suboptimal Timing'}
            </span>
          </div>
        </div>
      </form>

      {/* Legacy Impact Preview */}
      <div className="legacy-preview ethical-section">
        <h4 className="sacred-heading">Legacy Impact Preview</h4>
        <div className="impact-metrics spiritual-grid">
          <div className="impact-metric">
            <span className="metric-value">{completionProgress}%</span>
            <span className="metric-label">Form Completion</span>
          </div>
          <div className="impact-metric">
            <span className="metric-value">{spiritualAlignment}%</span>
            <span className="metric-label">Spiritual Alignment</span>
          </div>
          <div className="impact-metric">
            <span className="metric-value">{validationState.culturalAlignment}%</span>
            <span className="metric-label">Cultural Harmony</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Individual Ethical Form Field Component
export const EthicalField: React.FC<{
  name: string;
  type: SpiritualFieldType;
  label: string;
  validationRules: EthicalValidationRules;
  culturalContext: string[];
  placeholder?: string;
  options?: Array<{ value: string; label: string; spiritualWeight?: number }>;
  onChange?: (value: any, validation: SacredValidationResult) => void;
}> = ({ 
  name, 
  type, 
  label, 
  validationRules, 
  culturalContext, 
  placeholder, 
  options = [], 
  onChange 
}) => {
  const [value, setValue] = useState<any>('');
  const [validation, setValidation] = useState<SacredValidationResult | null>(null);
  const { validateField } = useEthicalValidation();

  const handleChange = useCallback(async (newValue: any) => {
    setValue(newValue);
    
    // Validate field
    const fieldValidation = await validateField(name, newValue, validationRules, culturalContext);
    setValidation(fieldValidation);
    
    // Notify parent
    if (onChange) {
      onChange(newValue, fieldValidation);
    }
  }, [name, validationRules, culturalContext, validateField, onChange]);

  // Render different field types based on spiritual requirements
  const renderField = () => {
    switch (type) {
      case 'truth-text':
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            className={`truth-field ${validation?.isValid ? 'sacred-valid' : 'ethical-invalid'}`}
            required={validationRules.required}
          />
        );

      case 'discipline-select':
        return (
          <select
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            className={`discipline-select ${validation?.isValid ? 'sacred-valid' : 'ethical-invalid'}`}
            required={validationRules.required}
          >
            <option value="">Select with discipline...</option>
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label} {option.spiritualWeight && `(${option.spiritualWeight})`}
              </option>
            ))}
          </select>
        );

      case 'faith-toggle':
        return (
          <label className="faith-toggle sacred-toggle">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => handleChange(e.target.checked)}
              className="toggle-input"
            />
            <span className="toggle-slider spiritual-slider" />
            <span className="toggle-label sacred-text">{label}</span>
          </label>
        );

      case 'legacy-textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            rows={4}
            className={`legacy-textarea ${validation?.isValid ? 'sacred-valid' : 'ethical-invalid'}`}
            required={validationRules.required}
          />
        );

      case 'cultural-radio':
        return (
          <div className="cultural-radio-group">
            {options.map(option => (
              <label key={option.value} className="radio-option sacred-option">
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={value === option.value}
                  onChange={(e) => handleChange(e.target.value)}
                  className="radio-input"
                />
                <span className="radio-label spiritual-text">{option.label}</span>
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`ethical-field ${type} spiritual-field`}>
      <label className="field-label sacred-text">
        {label}
        {validationRules.required && <span className="required-mark spiritual-mark">*</span>}
      </label>
      
      {renderField()}

      {/* Field-specific validation messages */}
      {validation && !validation.isValid && (
        <div className="field-validation ethical-feedback">
          {validation.messages.map((message, index) => (
            <span key={index} className="validation-message sacred-warning">
              {message}
            </span>
          ))}
        </div>
      )}

      {/* Spiritual validation indicator */}
      {validation && (
        <div className={`spiritual-indicator ${validation.isValid ? 'aligned' : 'misaligned'}`}>
          {validation.isValid ? '✓ Spiritually Aligned' : '⚠ Needs Attention'}
        </div>
      )}
    </div>
  );
};

// Specialized Form for Venture Creation
export const VentureCreationForm: React.FC<{
  onVentureCreate: (ventureData: any, validation: SacredValidationResult) => Promise<void>;
  existingVentures?: string[];
}> = ({ onVentureCreate, existingVentures = [] }) => {
  const ventureFormConfig: EthicalFormConfig = {
    formId: 'venture-creation',
    formPurpose: 'Create New Spiritual Venture',
    spiritualPillar: 'faith',
    legacyImpact: 'generational',
    culturalContext: ['global', 'local', 'spiritual'],
    submissionIntent: 'venture-creation',
    validationRules: {
      ventureName: {
        required: true,
        minLength: 3,
        maxLength: 50,
        spiritualConstraint: 'truthful',
        culturalAppropriateness: true,
        legacyCompatible: true
      },
      venturePurpose: {
        required: true,
        minLength: 20,
        maxLength: 500,
        spiritualConstraint: 'faithful',
        culturalAppropriateness: true,
        legacyCompatible: true
      },
      spiritualPillar: {
        required: true,
        spiritualConstraint: 'disciplined'
      },
      targetImpact: {
        required: true,
        spiritualConstraint: 'faithful',
        legacyCompatible: true
      }
    }
  };

  return (
    <EthicalForm 
      config={ventureFormConfig} 
      onSubmit={onVentureCreate}
      className="venture-creation-form"
    >
      <EthicalField
        name="ventureName"
        type="truth-text"
        label="Venture Name"
        validationRules={ventureFormConfig.validationRules.ventureName}
        culturalContext={ventureFormConfig.culturalContext}
        placeholder="Enter a spiritually aligned venture name..."
      />

      <EthicalField
        name="venturePurpose"
        type="legacy-textarea"
        label="Sacred Purpose"
        validationRules={ventureFormConfig.validationRules.venturePurpose}
        culturalContext={ventureFormConfig.culturalContext}
        placeholder="Describe the spiritual purpose and legacy impact of this venture..."
      />

      <EthicalField
        name="spiritualPillar"
        type="discipline-select"
        label="Primary Spiritual Pillar"
        validationRules={ventureFormConfig.validationRules.spiritualPillar}
        culturalContext={ventureFormConfig.culturalContext}
        options={[
          { value: 'truth', label: 'Pillar of Truth', spiritualWeight: 100 },
          { value: 'discipline', label: 'Pillar of Discipline', spiritualWeight: 100 },
          { value: 'faith', label: 'Pillar of Faith', spiritualWeight: 100 }
        ]}
      />

      <EthicalField
        name="targetImpact"
        type="cultural-radio"
        label="Target Spiritual Impact"
        validationRules={ventureFormConfig.validationRules.targetImpact}
        culturalContext={ventureFormConfig.culturalContext}
        options={[
          { value: 'personal', label: 'Personal Transformation' },
          { value: 'community', label: 'Community Upliftment' },
          { value: 'generational', label: 'Generational Legacy' },
          { value: 'global', label: 'Global Spiritual Awakening' }
        ]}
      />
    </EthicalForm>
  );
};

export default EthicalForm;