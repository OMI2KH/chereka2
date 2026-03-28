// app/agency/booking-form.js
'use client';

import { useState, useEffect } from 'react';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { sacredBookingService } from '../../core/services/api/sacred-api';
import EthicalDialog from '../../components/ui/modals/ethical-dialog';
import SpiritualLoading from '../../components/ui/feedback/spiritual-loading';
import SacredButton from '../../components/ui/buttons/sacred-button';
import ValueMessage from '../../components/ui/feedback/value-message';

// Enterprise-level booking form with spiritual compliance
export default function AgencyBookingForm() {
  // Spiritual context for ethical compliance
  const { spiritualPrinciples, culturalContext, userFaithPreferences } = useSpiritualContext();
  
  // Ethical validation hooks
  const { validateBookingIntent, checkCulturalAppropriateness, ensureSpiritualAlignment } = useEthicalValidation();
  
  // Form state with spiritual data classification
  const [formData, setFormData] = useState({
    // Personal information with spiritual respect
    personal: {
      fullName: '',
      email: '',
      phone: '',
      spiritualTitle: '', // Dr., Pastor, Imam, etc.
      culturalBackground: ''
    },
    
    // Project requirements with ethical boundaries
    project: {
      serviceType: '',
      ventureAlignment: '', // Which venture this serves
      budgetRange: '',
      timeline: '',
      spiritualContext: '', // Religious, cultural, community context
      legacyGoals: '' // Long-term impact objectives
    },
    
    // Scheduling with cultural sensitivity
    scheduling: {
      preferredDate: '',
      timezone: '',
      culturalConsiderations: [], // Holidays, sacred days, etc.
      communicationPreferences: ''
    },
    
    // Spiritual compliance data
    compliance: {
      ethicalConsent: false,
      culturalSensitivityAcknowledged: false,
      legacyBuildingAgreement: false,
      dataUsagePreferences: 'minimal' // minimal, balanced, comprehensive
    }
  });

  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [spiritualGuidance, setSpiritualGuidance] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);

  // Load available slots with cultural considerations
  useEffect(() => {
    loadSacredTimeSlots();
  }, [formData.scheduling.timezone]);

  // Enterprise-grade slot loading with spiritual timing
  const loadSacredTimeSlots = async () => {
    try {
      const slots = await sacredBookingService.getAvailableSlots({
        timezone: formData.scheduling.timezone,
        culturalContext: userFaithPreferences.culturalBackground,
        excludeSacredDays: true,
        considerGlobalHolidays: true
      });
      setAvailableSlots(slots);
    } catch (error) {
      console.error('Failed to load sacred time slots:', error);
    }
  };

  // Spiritual validation before submission
  const validateFormWithSpiritualPrinciples = async () => {
    const errors = {};
    
    // Ethical content validation
    const ethicalValidation = await validateBookingIntent({
      projectDescription: formData.project.spiritualContext,
      culturalBackground: formData.personal.culturalBackground,
      serviceType: formData.project.serviceType
    });

    if (!ethicalValidation.isAppropriate) {
      errors.ethical = ethicalValidation.guidance;
    }

    // Cultural appropriateness check
    const culturalCheck = await checkCulturalAppropriateness({
      serviceType: formData.project.serviceType,
      culturalContext: formData.personal.culturalBackground,
      spiritualElements: formData.project.spiritualContext
    });

    if (!culturalCheck.approved) {
      errors.cultural = culturalCheck.recommendations;
    }

    // Spiritual alignment verification
    const spiritualAlignment = await ensureSpiritualAlignment({
      projectGoals: formData.project.legacyGoals,
      userBackground: formData.personal.culturalBackground,
      serviceContext: formData.project.spiritualContext
    });

    if (!spiritualAlignment.aligned) {
      errors.spiritual = spiritualAlignment.guidance;
      setSpiritualGuidance(spiritualAlignment.recommendations);
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Enterprise submission with full ethical compliance
  const handleSacredSubmission = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Pre-submission spiritual validation
      const isSpirituallyValid = await validateFormWithSpiritualPrinciples();
      
      if (!isSpirituallyValid) {
        setLoading(false);
        return;
      }

      // Prepare enterprise booking data
      const bookingPayload = {
        // Core booking information
        booking: {
          id: `sacred-booking-${Date.now()}`,
          timestamp: new Date().toISOString(),
          status: 'pending_spiritual_review'
        },

        // Client information with privacy respect
        client: {
          ...formData.personal,
          dataPrivacyLevel: formData.compliance.dataUsagePreferences,
          spiritualPreferences: userFaithPreferences
        },

        // Project details with legacy tracking
        project: {
          ...formData.project,
          ethicalScore: await calculateEthicalImpactScore(),
          legacyPotential: await assessLegacyPotential(),
          culturalImpact: await analyzeCulturalImpact()
        },

        // Scheduling with sacred timing
        scheduling: {
          ...formData.scheduling,
          sacredTimeConsiderations: await getSacredTimingRecommendations(),
          culturalHolidayCheck: await checkCulturalHolidays()
        },

        // Spiritual compliance metadata
        compliance: {
          ...formData.compliance,
          validationTimestamp: new Date().toISOString(),
          ethicalAuditId: await generateEthicalAuditId(),
          spiritualOversight: 'pending_review'
        },

        // Enterprise tracking
        system: {
          version: '2.0.0',
          environment: process.env.NODE_ENV,
          spiritualFramework: 'three_pillars_v1',
          culturalContext: culturalContext.current
        }
      };

      // Submit to sacred booking service
      const result = await sacredBookingService.submitBooking(bookingPayload);
      
      if (result.success) {
        // Success with spiritual acknowledgment
        await handleBookingSuccess(result.booking);
      } else {
        // Ethical failure handling
        await handleBookingFailure(result.error);
      }

    } catch (error) {
      console.error('Sacred booking submission failed:', error);
      await handleSystemError(error);
    } finally {
      setLoading(false);
    }
  };

  // Advanced spiritual calculations
  const calculateEthicalImpactScore = async () => {
    return await sacredBookingService.calculateEthicalImpact({
      serviceType: formData.project.serviceType,
      culturalContext: formData.personal.culturalBackground,
      legacyGoals: formData.project.legacyGoals
    });
  };

  const assessLegacyPotential = async () => {
    return await sacredBookingService.assessLegacyPotential({
      projectScope: formData.project.serviceType,
      timeline: formData.project.timeline,
      spiritualContext: formData.project.spiritualContext
    });
  };

  const analyzeCulturalImpact = async () => {
    return await sacredBookingService.analyzeCulturalImpact({
      culturalBackground: formData.personal.culturalBackground,
      projectNature: formData.project.serviceType,
      intendedAudience: formData.project.spiritualContext
    });
  };

  const getSacredTimingRecommendations = async () => {
    return await sacredBookingService.getSacredTiming({
      culturalBackground: formData.personal.culturalBackground,
      preferredDate: formData.scheduling.preferredDate,
      timezone: formData.scheduling.timezone
    });
  };

  const checkCulturalHolidays = async () => {
    return await sacredBookingService.checkHolidays({
      culturalContext: formData.personal.culturalBackground,
      proposedDate: formData.scheduling.preferredDate
    });
  };

  const generateEthicalAuditId = async () => {
    return `ethical-audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // Spiritual success handling
  const handleBookingSuccess = async (booking) => {
    // Log spiritual success
    await sacredBookingService.logSpiritualSuccess({
      bookingId: booking.id,
      culturalContext: formData.personal.culturalBackground,
      serviceType: formData.project.serviceType,
      ethicalScore: booking.ethicalScore
    });

    // Show sacred confirmation
    setSpiritualGuidance('Your booking has been received with spiritual respect and will be processed with cultural sensitivity.');
    
    // Redirect to sacred confirmation page
    window.location.href = `/agency/booking-confirmation/${booking.id}?spiritual=true`;
  };

  // Ethical failure handling
  const handleBookingFailure = async (error) => {
    const spiritualError = await sacredBookingService.interpretSpiritualError(error);
    setValidationErrors({ submission: spiritualError.message });
    
    if (spiritualError.guidance) {
      setSpiritualGuidance(spiritualError.guidance);
    }
  };

  // System error with spiritual context
  const handleSystemError = async (error) => {
    console.error('System error in sacred booking:', error);
    setValidationErrors({ 
      system: 'Our spiritual systems are experiencing heightened awareness. Please try again with patience and intention.' 
    });
  };

  // Form field handlers with spiritual validation
  const handlePersonalChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  const handleProjectChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      project: { ...prev.project, [field]: value }
    }));
  };

  const handleSchedulingChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      scheduling: { ...prev.scheduling, [field]: value }
    }));
  };

  const handleComplianceChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      compliance: { ...prev.compliance, [field]: value }
    }));
  };

  // Render with spiritual aesthetics
  return (
    <div className="sacred-booking-container">
      {/* Spiritual Header */}
      <div className="sacred-booking-header">
        <h1 className="spiritual-title">Sacred Service Booking</h1>
        <p className="cultural-subtitle">
          Begin your journey with spiritual integrity and cultural respect
        </p>
      </div>

      {/* Spiritual Guidance */}
      {spiritualGuidance && (
        <ValueMessage 
          type="guidance" 
          message={spiritualGuidance}
          culturalContext={formData.personal.culturalBackground}
        />
      )}

      {/* Main Booking Form */}
      <form onSubmit={handleSacredSubmission} className="sacred-booking-form">
        {/* Personal Information Section */}
        <section className="form-section spiritual-section">
          <h2>Personal Identity & Cultural Context</h2>
          
          <div className="sacred-form-grid">
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                value={formData.personal.fullName}
                onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                required
                className="sacred-input"
                placeholder="Enter your full name with cultural respect"
              />
            </div>

            <div className="form-group">
              <label htmlFor="spiritualTitle">Spiritual/Cultural Title</label>
              <select
                id="spiritualTitle"
                value={formData.personal.spiritualTitle}
                onChange={(e) => handlePersonalChange('spiritualTitle', e.target.value)}
                className="sacred-select"
              >
                <option value="">Select if applicable</option>
                <option value="pastor">Pastor/Religious Leader</option>
                <option value="elder">Community Elder</option>
                <option value="teacher">Spiritual Teacher</option>
                <option value="healer">Traditional Healer</option>
                <option value="other">Other Spiritual Role</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="culturalBackground">Cultural/Spiritual Background *</label>
              <select
                id="culturalBackground"
                value={formData.personal.culturalBackground}
                onChange={(e) => handlePersonalChange('culturalBackground', e.target.value)}
                required
                className="sacred-select"
              >
                <option value="">Select your background</option>
                <option value="christian">Christian Tradition</option>
                <option value="muslim">Islamic Tradition</option>
                <option value="jewish">Jewish Tradition</option>
                <option value="traditional_african">Traditional African</option>
                <option value="eastern">Eastern Traditions</option>
                <option value="indigenous">Indigenous Spirituality</option>
                <option value="secular_spiritual">Secular Spiritual</option>
                <option value="multiple">Multiple Traditions</option>
                <option value="other">Other Spiritual Path</option>
              </select>
            </div>
          </div>
        </section>

        {/* Project Requirements Section */}
        <section className="form-section spiritual-section">
          <h2>Project Vision & Legacy Goals</h2>
          
          <div className="sacred-form-grid">
            <div className="form-group">
              <label htmlFor="serviceType">Sacred Service Needed *</label>
              <select
                id="serviceType"
                value={formData.project.serviceType}
                onChange={(e) => handleProjectChange('serviceType', e.target.value)}
                required
                className="sacred-select"
              >
                <option value="">Choose spiritual service</option>
                <option value="brand_strategy">Sacred Brand Strategy</option>
                <option value="logo_design">Spiritual Logo Creation</option>
                <option value="full_identity">Complete Spiritual Identity</option>
                <option value="website_sacred">Sacred Website Development</option>
                <option value="venture_branding">Venture Spiritual Branding</option>
                <option value="legacy_system">Legacy Building System</option>
                <option value="cultural_preservation">Cultural Preservation</option>
                <option value="community_platform">Community Spiritual Platform</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="spiritualContext">Spiritual/Cultural Context *</label>
              <textarea
                id="spiritualContext"
                value={formData.project.spiritualContext}
                onChange={(e) => handleProjectChange('spiritualContext', e.target.value)}
                required
                className="sacred-textarea"
                placeholder="Describe the spiritual, cultural, or community context of your project..."
                rows={4}
              />
            </div>

            <div className="form-group">
              <label htmlFor="legacyGoals">Legacy Building Goals</label>
              <textarea
                id="legacyGoals"
                value={formData.project.legacyGoals}
                onChange={(e) => handleProjectChange('legacyGoals', e.target.value)}
                className="sacred-textarea"
                placeholder="What long-term impact do you wish to create for future generations?"
                rows={3}
              />
            </div>
          </div>
        </section>

        {/* Scheduling Section */}
        <section className="form-section spiritual-section">
          <h2>Sacred Timing & Communication</h2>
          
          <div className="sacred-form-grid">
            <div className="form-group">
              <label htmlFor="preferredDate">Preferred Consultation Date *</label>
              <input
                type="date"
                id="preferredDate"
                value={formData.scheduling.preferredDate}
                onChange={(e) => handleSchedulingChange('preferredDate', e.target.value)}
                required
                className="sacred-input"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label htmlFor="timezone">Spiritual Time Zone *</label>
              <select
                id="timezone"
                value={formData.scheduling.timezone}
                onChange={(e) => handleSchedulingChange('timezone', e.target.value)}
                required
                className="sacred-select"
              >
                <option value="">Select your time zone</option>
                <option value="Africa/Addis_Ababa">East Africa Time (EAT)</option>
                <option value="UTC">Coordinated Universal Time (UTC)</option>
                {/* Additional time zones would be populated dynamically */}
              </select>
            </div>

            {availableSlots.length > 0 && (
              <div className="form-group">
                <label>Available Sacred Time Slots</label>
                <div className="sacred-time-slots">
                  {availableSlots.map((slot, index) => (
                    <div key={index} className="time-slot-option">
                      <input
                        type="radio"
                        name="timeSlot"
                        value={slot.value}
                        onChange={(e) => handleSchedulingChange('timeSlot', e.target.value)}
                      />
                      <span>{slot.label} ({slot.culturalNotes})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Spiritual Compliance Section */}
        <section className="form-section compliance-section">
          <h2>Sacred Agreements & Ethical Consent</h2>
          
          <div className="sacred-agreements">
            <div className="agreement-item">
              <input
                type="checkbox"
                id="ethicalConsent"
                checked={formData.compliance.ethicalConsent}
                onChange={(e) => handleComplianceChange('ethicalConsent', e.target.checked)}
                required
              />
              <label htmlFor="ethicalConsent">
                I consent to ethical AI processing with spiritual respect and cultural sensitivity
              </label>
            </div>

            <div className="agreement-item">
              <input
                type="checkbox"
                id="culturalSensitivityAcknowledged"
                checked={formData.compliance.culturalSensitivityAcknowledged}
                onChange={(e) => handleComplianceChange('culturalSensitivityAcknowledged', e.target.checked)}
                required
              />
              <label htmlFor="culturalSensitivityAcknowledged">
                I acknowledge and respect the cultural sensitivity requirements of this spiritual platform
              </label>
            </div>

            <div className="agreement-item">
              <input
                type="checkbox"
                id="legacyBuildingAgreement"
                checked={formData.compliance.legacyBuildingAgreement}
                onChange={(e) => handleComplianceChange('legacyBuildingAgreement', e.target.checked)}
                required
              />
              <label htmlFor="legacyBuildingAgreement">
                I agree to participate in legacy-building practices that honor past, present, and future generations
              </label>
            </div>
          </div>

          <div className="data-usage-preferences">
            <label>Spiritual Data Usage Preferences</label>
            <select
              value={formData.compliance.dataUsagePreferences}
              onChange={(e) => handleComplianceChange('dataUsagePreferences', e.target.value)}
              className="sacred-select"
            >
              <option value="minimal">Minimal (Essential Only)</option>
              <option value="balanced">Balanced (With Cultural Context)</option>
              <option value="comprehensive">Comprehensive (Full Spiritual Personalization)</option>
            </select>
          </div>
        </section>

        {/* Validation Errors */}
        {Object.keys(validationErrors).length > 0 && (
          <div className="spiritual-validation-errors">
            <h3>Sacred Guidance Needed</h3>
            {Object.entries(validationErrors).map(([key, error]) => (
              <div key={key} className="validation-error">
                {error}
              </div>
            ))}
          </div>
        )}

        {/* Submission Section */}
        <section className="submission-section">
          <SacredButton
            type="submit"
            disabled={loading}
            loading={loading}
            spiritualContext={formData.personal.culturalBackground}
            className="sacred-submit-button"
          >
            {loading ? (
              <SpiritualLoading text="Connecting with Spiritual Systems..." />
            ) : (
              'Submit with Sacred Intention'
            )}
          </SacredButton>

          <div className="spiritual-assurance">
            <p>
              <strong>Sacred Assurance:</strong> Your booking will be handled with the highest 
              level of spiritual respect, cultural sensitivity, and ethical consideration. 
              Our systems are designed to honor your traditions while building meaningful legacy.
            </p>
          </div>
        </section>
      </form>

      {/* Ethical Dialog for Critical Decisions */}
      <EthicalDialog
        context="booking_submission"
        culturalBackground={formData.personal.culturalBackground}
        onDecision={(approved, reasoning) => {
          if (approved) {
            handleSacredSubmission(new Event('submit'));
          }
        }}
      />
    </div>
  );
}