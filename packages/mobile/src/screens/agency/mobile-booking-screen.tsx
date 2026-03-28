'use client';

import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Alert,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { SacredButton } from '../../../components/ui/buttons/sacred-button';
import { EthicalToast } from '../../../components/ui/feedback/ethical-toast';
import { SpiritualLoading } from '../../../components/ui/feedback/spiritual-loading';
import { ValueBadge } from '../../../components/ui/cards/value-badge';
import { sacredColors } from '../../../shared/config/spiritual-guidelines';
import { ethicalRules } from '../../../shared/config/shared-ethical';

// Types
interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceType: string;
  projectDescription: string;
  budgetRange: string;
  timeline: string;
  spiritualAlignment: string;
  culturalContext: string;
}

interface ServicePackage {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  features: string[];
  spiritualBenefits: string[];
  ethicalScore: number;
  legacyImpact: string;
}

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  spiritualOptimal: boolean;
}

// Constants
const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'sacred_brand_strategy',
    name: 'Sacred Brand Strategy',
    description: 'Complete spiritual brand audit and positioning',
    price: '5,000 ETB',
    duration: '2-3 weeks',
    features: [
      'Core Value Identification',
      'Mission Statement Generation',
      'Cultural Positioning Analysis',
      'Legacy Building Framework',
    ],
    spiritualBenefits: [
      'Deep spiritual alignment',
      'Cultural context integration',
      'Generational impact planning',
      'Ethical market positioning',
    ],
    ethicalScore: 95,
    legacyImpact: 'High - Multi-generational brand foundation',
  },
  {
    id: 'ai_logo_suite',
    name: 'AI Logo & Identity Suite',
    description: 'Ethical AI-powered logo and brand identity',
    price: '3,500 ETB',
    duration: '1-2 weeks',
    features: [
      'Spiritual Symbolism Engine',
      'Cultural Appropriateness Check',
      'Sacred Geometry Integration',
      'Complete Brand Kit',
    ],
    spiritualBenefits: [
      'Meaning-based design',
      'Cultural sensitivity assurance',
      'Spiritual compliance validation',
      'Ethical style guide',
    ],
    ethicalScore: 92,
    legacyImpact: 'Medium - Visual identity with spiritual integrity',
  },
  {
    id: 'complete_transformation',
    name: 'Complete Brand Transformation',
    description: 'End-to-end spiritual brand development',
    price: '12,000 ETB',
    duration: '4-6 weeks',
    features: [
      'Full Brand Strategy',
      'Logo & Identity System',
      'Website Development',
      'Ongoing Spiritual Support',
    ],
    spiritualBenefits: [
      'Holistic brand alignment',
      'Continuous ethical monitoring',
      'Legacy growth tracking',
      'Community impact measurement',
    ],
    ethicalScore: 98,
    legacyImpact: 'Very High - Complete spiritual enterprise foundation',
  },
];

const TIME_SLOTS: TimeSlot[] = [
  { id: '1', time: '09:00 AM', available: true, spiritualOptimal: true },
  { id: '2', time: '10:30 AM', available: true, spiritualOptimal: true },
  { id: '3', time: '12:00 PM', available: true, spiritualOptimal: false },
  { id: '4', time: '02:00 PM', available: true, spiritualOptimal: true },
  { id: '5', time: '03:30 PM', available: false, spiritualOptimal: false },
  { id: '6', time: '05:00 PM', available: true, spiritualOptimal: true },
];

const BUDGET_RANGES = [
  '1,000 - 5,000 ETB',
  '5,000 - 15,000 ETB',
  '15,000 - 30,000 ETB',
  '30,000+ ETB',
];

const TIMELINE_OPTIONS = [
  'Immediate (1-2 weeks)',
  'Standard (3-4 weeks)',
  'Flexible (1-2 months)',
  'Long-term (3+ months)',
];

export const MobileBookingScreen: React.FC = () => {
  // State management
  const [activeStep, setActiveStep] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    projectDescription: '',
    budgetRange: '',
    timeline: '',
    spiritualAlignment: '',
    culturalContext: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Custom hooks
  const { optimalTiming, calculateSpiritualTiming } = useSpiritualTiming();
  const { validateForm, ethicalErrors, clearErrors } = useEthicalValidation();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  // Memoized values
  const selectedPackageData = useMemo(() => 
    SERVICE_PACKAGES.find(pkg => pkg.id === selectedPackage),
    [selectedPackage]
  );

  const availableTimeSlots = useMemo(() => 
    TIME_SLOTS.filter(slot => slot.available),
    []
  );

  const spiritualOptimalSlots = useMemo(() =>
    availableTimeSlots.filter(slot => slot.spiritualOptimal),
    [availableTimeSlots]
  );

  // Effects
  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [activeStep]);

  // Handlers
  const handleInputChange = useCallback((field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    clearErrors(field);
  }, [clearErrors]);

  const handlePackageSelect = useCallback((packageId: string) => {
    setSelectedPackage(packageId);
    handleInputChange('serviceType', packageId);
  }, [handleInputChange]);

  const handleTimeSlotSelect = useCallback((slotId: string) => {
    setSelectedTimeSlot(slotId);
    const selectedSlot = TIME_SLOTS.find(slot => slot.id === slotId);
    if (selectedSlot) {
      calculateSpiritualTiming(selectedSlot.time);
    }
  }, [calculateSpiritualTiming]);

  const validateStep = useCallback((step: number): boolean => {
    switch (step) {
      case 0:
        return validateForm({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
        }, ['fullName', 'email', 'phone']);
      case 1:
        return !!selectedPackage;
      case 2:
        return validateForm({
          projectDescription: formData.projectDescription,
          budgetRange: formData.budgetRange,
          timeline: formData.timeline,
        }, ['projectDescription', 'budgetRange', 'timeline']);
      case 3:
        return !!selectedTimeSlot;
      default:
        return false;
    }
  }, [formData, selectedPackage, selectedTimeSlot, validateForm]);

  const handleNextStep = useCallback(() => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => Math.min(prev + 1, 3));
    }
  }, [activeStep, validateStep]);

  const handlePreviousStep = useCallback(() => {
    setActiveStep(prev => Math.max(prev - 1, 0));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Spiritual validation
      const spiritualValidation = await validateForm({
        ...formData,
        selectedPackage,
        selectedTimeSlot,
      }, 'all');

      if (spiritualValidation) {
        setShowSuccess(true);
        
        // Reset form after success
        setTimeout(() => {
          setActiveStep(0);
          setSelectedPackage('');
          setSelectedTimeSlot('');
          setFormData({
            fullName: '',
            email: '',
            phone: '',
            company: '',
            serviceType: '',
            projectDescription: '',
            budgetRange: '',
            timeline: '',
            spiritualAlignment: '',
            culturalContext: '',
          });
          setShowSuccess(false);
        }, 3000);
      }
    } catch (error) {
      Alert.alert(
        'Booking Failed',
        'Please check your connection and try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, selectedPackage, selectedTimeSlot, validateForm]);

  // Render methods
  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {[0, 1, 2, 3].map(step => (
        <View
          key={step}
          style={[
            styles.stepDot,
            step === activeStep && styles.stepDotActive,
            step < activeStep && styles.stepDotCompleted,
          ]}
        />
      ))}
    </View>
  );

  const renderServicePackages = () => (
    <ScrollView 
      style={styles.packagesContainer}
      showsVerticalScrollIndicator={false}
    >
      {SERVICE_PACKAGES.map(pkg => (
        <TouchableOpacity
          key={pkg.id}
          style={[
            styles.packageCard,
            selectedPackage === pkg.id && styles.packageCardSelected,
          ]}
          onPress={() => handlePackageSelect(pkg.id)}
        >
          <View style={styles.packageHeader}>
            <Text style={styles.packageName}>{pkg.name}</Text>
            <ValueBadge 
              value={pkg.ethicalScore}
              label="Ethical Score"
              type="spiritual"
            />
          </View>
          <Text style={styles.packageDescription}>{pkg.description}</Text>
          <Text style={styles.packagePrice}>{pkg.price}</Text>
          <Text style={styles.packageDuration}>Duration: {pkg.duration}</Text>
          
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Core Features:</Text>
            {pkg.features.map((feature, index) => (
              <Text key={index} style={styles.feature}>• {feature}</Text>
            ))}
          </View>

          <View style={styles.benefitsContainer}>
            <Text style={styles.benefitsTitle}>Spiritual Benefits:</Text>
            {pkg.spiritualBenefits.map((benefit, index) => (
              <Text key={index} style={styles.benefit}>☆ {benefit}</Text>
            ))}
          </View>

          <View style={styles.legacyContainer}>
            <Text style={styles.legacyLabel}>Legacy Impact:</Text>
            <Text style={styles.legacyValue}>{pkg.legacyImpact}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderTimeSlots = () => (
    <View style={styles.timeSlotsContainer}>
      <Text style={styles.sectionTitle}>Select Consultation Time</Text>
      
      <View style={styles.optimalTimingBanner}>
        <Text style={styles.optimalTimingText}>
          🌟 Spiritual Optimal Times Available
        </Text>
      </View>

      <ScrollView style={styles.slotsGrid}>
        {availableTimeSlots.map(slot => (
          <TouchableOpacity
            key={slot.id}
            style={[
              styles.timeSlot,
              selectedTimeSlot === slot.id && styles.timeSlotSelected,
              slot.spiritualOptimal && styles.timeSlotOptimal,
            ]}
            onPress={() => handleTimeSlotSelect(slot.id)}
            disabled={!slot.available}
          >
            <Text style={[
              styles.timeSlotText,
              selectedTimeSlot === slot.id && styles.timeSlotTextSelected,
              !slot.available && styles.timeSlotTextDisabled,
            ]}>
              {slot.time}
            </Text>
            {slot.spiritualOptimal && (
              <Text style={styles.optimalBadge}>Optimal</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {optimalTiming && (
        <View style={styles.timingRecommendation}>
          <Text style={styles.recommendationTitle}>
            Spiritual Timing Recommendation
          </Text>
          <Text style={styles.recommendationText}>
            {optimalTiming.message}
          </Text>
        </View>
      )}
    </View>
  );

  const renderFormInput = (
    label: string,
    field: keyof BookingFormData,
    placeholder: string,
    multiline: boolean = false,
    options?: string[]
  ) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      {options ? (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.optionsContainer}
        >
          {options.map(option => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                formData[field] === option && styles.optionButtonSelected,
              ]}
              onPress={() => handleInputChange(field, option)}
            >
              <Text style={[
                styles.optionText,
                formData[field] === option && styles.optionTextSelected,
              ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <TextInput
          style={[
            styles.textInput,
            multiline && styles.textArea,
            ethicalErrors[field] && styles.inputError,
          ]}
          placeholder={placeholder}
          placeholderTextColor={sacredColors.textSecondary}
          value={formData[field]}
          onChangeText={(value) => handleInputChange(field, value)}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
        />
      )}
      {ethicalErrors[field] && (
        <Text style={styles.errorText}>{ethicalErrors[field]}</Text>
      )}
    </View>
  );

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Animated.View style={[styles.stepContent, { opacity: fadeAnim }]}>
            <Text style={styles.stepTitle}>Personal Information</Text>
            {renderFormInput('Full Name', 'fullName', 'Enter your full name')}
            {renderFormInput('Email', 'email', 'your.email@example.com')}
            {renderFormInput('Phone', 'phone', '+251 9X XXX XXXX')}
            {renderFormInput('Company', 'company', 'Your company or organization')}
          </Animated.View>
        );
      
      case 1:
        return (
          <Animated.View style={[styles.stepContent, { opacity: fadeAnim }]}>
            <Text style={styles.stepTitle}>Select Service Package</Text>
            <Text style={styles.stepDescription}>
              Choose a package that aligns with your spiritual and business goals
            </Text>
            {renderServicePackages()}
          </Animated.View>
        );
      
      case 2:
        return (
          <Animated.View style={[styles.stepContent, { opacity: fadeAnim }]}>
            <Text style={styles.stepTitle}>Project Details</Text>
            {renderFormInput(
              'Project Description',
              'projectDescription',
              'Describe your project vision, goals, and spiritual alignment...',
              true
            )}
            {renderFormInput(
              'Budget Range',
              'budgetRange',
              'Select budget range',
              false,
              BUDGET_RANGES
            )}
            {renderFormInput(
              'Timeline',
              'timeline',
              'Select project timeline',
              false,
              TIMELINE_OPTIONS
            )}
            {renderFormInput(
              'Spiritual Alignment',
              'spiritualAlignment',
              'Describe your spiritual values and alignment...',
              true
            )}
            {renderFormInput(
              'Cultural Context',
              'culturalContext',
              'Describe relevant cultural context and considerations...',
              true
            )}
          </Animated.View>
        );
      
      case 3:
        return (
          <Animated.View style={[styles.stepContent, { opacity: fadeAnim }]}>
            <Text style={styles.stepTitle}>Schedule Consultation</Text>
            {renderTimeSlots()}
          </Animated.View>
        );
      
      default:
        return null;
    }
  };

  const renderNavigationButtons = () => (
    <View style={styles.navigationContainer}>
      {activeStep > 0 && (
        <SacredButton
          title="Previous"
          onPress={handlePreviousStep}
          variant="secondary"
          style={styles.navButton}
          disabled={isSubmitting}
        />
      )}
      
      <View style={styles.spacer} />
      
      {activeStep < 3 ? (
        <SacredButton
          title="Next"
          onPress={handleNextStep}
          style={styles.navButton}
          disabled={!validateStep(activeStep) || isSubmitting}
        />
      ) : (
        <SacredButton
          title={isSubmitting ? "Booking..." : "Confirm Booking"}
          onPress={handleSubmit}
          style={styles.navButton}
          disabled={!validateStep(3) || isSubmitting}
          loading={isSubmitting}
        />
      )}
    </View>
  );

  if (showSuccess) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.successTitle}>Booking Confirmed! 🌟</Text>
        <Text style={styles.successMessage}>
          Your spiritual consultation has been scheduled. We look forward to 
          helping you build a meaningful legacy.
        </Text>
        <Text style={styles.successDetails}>
          Package: {selectedPackageData?.name}
        </Text>
        <Text style={styles.successDetails}>
          Time: {TIME_SLOTS.find(slot => slot.id === selectedTimeSlot)?.time}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={sacredColors.backgroundPrimary} 
        barStyle="dark-content" 
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Sacred Consultation Booking</Text>
          <Text style={styles.headerSubtitle}>
            Begin your spiritual brand journey with ethical guidance
          </Text>
        </View>

        {renderStepIndicator()}
        {renderStepContent()}
      </ScrollView>

      {renderNavigationButtons()}

      <EthicalToast
        visible={Object.keys(ethicalErrors).length > 0}
        message="Please check the form for spiritual alignment issues"
        type="warning"
      />

      <SpiritualLoading visible={isSubmitting} message="Validating spiritual alignment..." />
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: sacredColors.backgroundPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: sacredColors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: sacredColors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: sacredColors.borderLight,
    marginHorizontal: 6,
  },
  stepDotActive: {
    backgroundColor: sacredColors.primary,
    transform: [{ scale: 1.2 }],
  },
  stepDotCompleted: {
    backgroundColor: sacredColors.success,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: sacredColors.textPrimary,
    marginBottom: 16,
  },
  stepDescription: {
    fontSize: 16,
    color: sacredColors.textSecondary,
    marginBottom: 20,
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: sacredColors.textPrimary,
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 2,
    borderColor: sacredColors.borderLight,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: sacredColors.textPrimary,
    backgroundColor: sacredColors.backgroundSecondary,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: sacredColors.error,
  },
  errorText: {
    color: sacredColors.error,
    fontSize: 14,
    marginTop: 4,
  },
  optionsContainer: {
    flexDirection: 'row',
  },
  optionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: sacredColors.backgroundSecondary,
    borderWidth: 2,
    borderColor: sacredColors.borderLight,
    marginRight: 10,
  },
  optionButtonSelected: {
    backgroundColor: sacredColors.primary,
    borderColor: sacredColors.primary,
  },
  optionText: {
    fontSize: 14,
    color: sacredColors.textSecondary,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: sacredColors.backgroundPrimary,
  },
  packagesContainer: {
    maxHeight: height * 0.6,
  },
  packageCard: {
    backgroundColor: sacredColors.backgroundSecondary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  packageCardSelected: {
    borderColor: sacredColors.primary,
    backgroundColor: `${sacredColors.primary}15`,
  },
  packageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  packageName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: sacredColors.textPrimary,
    flex: 1,
    marginRight: 10,
  },
  packageDescription: {
    fontSize: 14,
    color: sacredColors.textSecondary,
    marginBottom: 8,
    lineHeight: 20,
  },
  packagePrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: sacredColors.primary,
    marginBottom: 4,
  },
  packageDuration: {
    fontSize: 14,
    color: sacredColors.textSecondary,
    marginBottom: 16,
  },
  featuresContainer: {
    marginBottom: 16,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: sacredColors.textPrimary,
    marginBottom: 8,
  },
  feature: {
    fontSize: 14,
    color: sacredColors.textSecondary,
    marginBottom: 4,
    lineHeight: 20,
  },
  benefitsContainer: {
    marginBottom: 16,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: sacredColors.success,
    marginBottom: 8,
  },
  benefit: {
    fontSize: 14,
    color: sacredColors.success,
    marginBottom: 4,
    lineHeight: 20,
  },
  legacyContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: sacredColors.borderLight,
  },
  legacyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: sacredColors.textPrimary,
    marginBottom: 4,
  },
  legacyValue: {
    fontSize: 14,
    color: sacredColors.primary,
    fontStyle: 'italic',
  },
  timeSlotsContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: sacredColors.textPrimary,
    marginBottom: 16,
  },
  optimalTimingBanner: {
    backgroundColor: `${sacredColors.success}20`,
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: sacredColors.success,
  },
  optimalTimingText: {
    color: sacredColors.success,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  slotsGrid: {
    maxHeight: height * 0.4,
  },
  timeSlot: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: sacredColors.backgroundSecondary,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeSlotSelected: {
    borderColor: sacredColors.primary,
    backgroundColor: `${sacredColors.primary}15`,
  },
  timeSlotOptimal: {
    borderLeftWidth: 4,
    borderLeftColor: sacredColors.success,
  },
  timeSlotText: {
    fontSize: 16,
    color: sacredColors.textPrimary,
    fontWeight: '500',
  },
  timeSlotTextSelected: {
    color: sacredColors.primary,
    fontWeight: 'bold',
  },
  timeSlotTextDisabled: {
    color: sacredColors.textDisabled,
  },
  optimalBadge: {
    fontSize: 12,
    color: sacredColors.success,
    fontWeight: '600',
    backgroundColor: `${sacredColors.success}20`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  timingRecommendation: {
    backgroundColor: `${sacredColors.primary}10`,
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: sacredColors.primary,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: sacredColors.primary,
    marginBottom: 8,
  },
  recommendationText: {
    fontSize: 14,
    color: sacredColors.textSecondary,
    lineHeight: 20,
  },
  navigationContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: sacredColors.backgroundPrimary,
    borderTopWidth: 1,
    borderTopColor: sacredColors.borderLight,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navButton: {
    flex: 1,
  },
  spacer: {
    width: 12,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: sacredColors.backgroundPrimary,
  },
  successTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: sacredColors.success,
    textAlign: 'center',
    marginBottom: 20,
  },
  successMessage: {
    fontSize: 18,
    color: sacredColors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 30,
  },
  successDetails: {
    fontSize: 16,
    color: sacredColors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
});

export default MobileBookingScreen;