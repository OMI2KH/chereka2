/**
 * Mobile Branding Studio Screen
 * Enterprise-level component for AI-powered spiritual branding creation
 * Features: Logo Generation, Color Harmony, Mockup Preview, Brand Strategy
 * Version: 1.0.0
 */

import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Core Hooks & Contexts
import { useSpiritualBranding } from '../../core/hooks/use-spiritual-branding';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { useDimensionalAnimation } from '../../core/hooks/use-dimensional-animation';

// Components
import SacredLoader from '../../components/feedback/SacredLoader';
import EthicalToast from '../../components/feedback/EthicalToast';
import SpiritualModal from '../../components/modals/SpiritualModal';
import ValueBadge from '../../components/cards/ValueBadge';

// Studio Modules
import LogoGeneratorCanvas from './modules/LogoGeneratorCanvas';
import ColorHarmonyEngine from './modules/ColorHarmonyEngine';
import MockupPreview3D from './modules/MockupPreview3D';
import BrandStrategyWizard from './modules/BrandStrategyWizard';
import SpiritualAnalytics from './modules/SpiritualAnalytics';

// Types
import type { 
  BrandProject, 
  LogoDesign, 
  ColorPalette,
  BrandStrategy,
  SpiritualMetrics 
} from '../../shared/types/branding-types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Main Component
const MobileBrandingStudio: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'logo' | 'color' | 'mockup' | 'strategy' | 'analytics'>('logo');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showEthicalModal, setShowEthicalModal] = useState(false);
  const [currentProject, setCurrentProject] = useState<BrandProject | null>(null);

  // Core Hooks
  const {
    generateLogo,
    generateColorPalette,
    createMockup,
    developStrategy,
    validateBrand,
    spiritualMetrics,
    projects,
    saveProject
  } = useSpiritualBranding();

  const {
    validateContent,
    checkCulturalAppropriateness,
    verifySpiritualAlignment,
    ethicalScore
  } = useEthicalValidation();

  const {
    animateTransition,
    createSacredAnimation,
    dimensionalEffects
  } = useDimensionalAnimation();

  // Memoized Styles
  const containerStyle = useMemo(() => [
    styles.container,
    { paddingTop: insets.top + 20 }
  ], [insets.top]);

  const tabStyle = useMemo(() => [
    styles.tab,
    dimensionalEffects.floating
  ], [dimensionalEffects.floating]);

  // Handlers
  const handleLogoGeneration = useCallback(async (prompt: string, style: string) => {
    try {
      setIsGenerating(true);
      
      // Ethical validation first
      const validation = await validateContent(prompt);
      if (!validation.isValid) {
        EthicalToast.show({
          message: validation.message,
          type: 'warning',
          duration: 4000
        });
        return;
      }

      // Spiritual alignment check
      const spiritualCheck = await verifySpiritualAlignment(prompt);
      if (!spiritualCheck.aligned) {
        setShowEthicalModal(true);
        return;
      }

      // Generate logo with spiritual parameters
      const logoResult = await generateLogo({
        prompt,
        style,
        spiritualParams: {
          includeSacredGeometry: true,
          culturalContext: 'global',
          ethicalGuidelines: 'strict'
        }
      });

      if (logoResult.success) {
        await animateTransition('logoCreation');
        EthicalToast.show({
          message: 'Logo created with spiritual integrity',
          type: 'success',
          duration: 3000
        });
      }

    } catch (error) {
      console.error('Logo generation error:', error);
      EthicalToast.show({
        message: 'Generation failed. Please check spiritual alignment.',
        type: 'error',
        duration: 5000
      });
    } finally {
      setIsGenerating(false);
    }
  }, [generateLogo, validateContent, verifySpiritualAlignment, animateTransition]);

  const handleColorPaletteGeneration = useCallback(async (baseColor: string, mood: string) => {
    try {
      setIsGenerating(true);
      
      const palette = await generateColorPalette({
        baseColor,
        mood,
        culturalContext: 'appropriate',
        accessibility: 'high'
      });

      if (palette) {
        await animateTransition('colorHarmony');
        EthicalToast.show({
          message: 'Color palette harmonized spiritually',
          type: 'success',
          duration: 3000
        });
      }

    } catch (error) {
      console.error('Color generation error:', error);
      EthicalToast.show({
        message: 'Color harmony generation failed',
        type: 'error',
        duration: 5000
      });
    } finally {
      setIsGenerating(false);
    }
  }, [generateColorPalette, animateTransition]);

  const handleMockupCreation = useCallback(async (templateId: string, brandAssets: any) => {
    try {
      setIsGenerating(true);
      
      const mockup = await createMockup({
        templateId,
        brandAssets,
        dimensions: { width: 1080, height: 1920 },
        quality: 'high'
      });

      if (mockup) {
        await animateTransition('mockupPreview');
        EthicalToast.show({
          message: 'Mockup rendered with dimensional quality',
          type: 'success',
          duration: 3000
        });
      }

    } catch (error) {
      console.error('Mockup creation error:', error);
      EthicalToast.show({
        message: 'Mockup generation failed',
        type: 'error',
        duration: 5000
      });
    } finally {
      setIsGenerating(false);
    }
  }, [createMockup, animateTransition]);

  const handleStrategyDevelopment = useCallback(async (businessData: any) => {
    try {
      setIsGenerating(true);
      
      const strategy = await developStrategy({
        businessData,
        spiritualFramework: 'threePillars',
        legacyFocus: true
      });

      if (strategy) {
        await animateTransition('strategyComplete');
        EthicalToast.show({
          message: 'Brand strategy aligned with spiritual values',
          type: 'success',
          duration: 3000
        });
      }

    } catch (error) {
      console.error('Strategy development error:', error);
      EthicalToast.show({
        message: 'Strategy development failed',
        type: 'error',
        duration: 5000
      });
    } finally {
      setIsGenerating(false);
    }
  }, [developStrategy, animateTransition]);

  const handleSaveProject = useCallback(async (projectData: Partial<BrandProject>) => {
    try {
      const savedProject = await saveProject(projectData);
      setCurrentProject(savedProject);
      
      EthicalToast.show({
        message: 'Project saved with spiritual integrity',
        type: 'success',
        duration: 3000
      });
    } catch (error) {
      console.error('Project save error:', error);
      EthicalToast.show({
        message: 'Project save failed',
        type: 'error',
        duration: 5000
      });
    }
  }, [saveProject]);

  // Tab Configuration
  const tabs = useMemo(() => [
    {
      id: 'logo' as const,
      icon: 'diamond-outline' as const,
      label: 'Sacred Logo',
      component: LogoGeneratorCanvas,
      props: { onGenerate: handleLogoGeneration }
    },
    {
      id: 'color' as const,
      icon: 'color-palette-outline' as const,
      label: 'Color Harmony',
      component: ColorHarmonyEngine,
      props: { onGenerate: handleColorPaletteGeneration }
    },
    {
      id: 'mockup' as const,
      icon: 'phone-portrait-outline' as const,
      label: '3D Mockup',
      component: MockupPreview3D,
      props: { onCreate: handleMockupCreation }
    },
    {
      id: 'strategy' as const,
      icon: 'business-outline' as const,
      label: 'Brand Strategy',
      component: BrandStrategyWizard,
      props: { onDevelop: handleStrategyDevelopment }
    },
    {
      id: 'analytics' as const,
      icon: 'stats-chart-outline' as const,
      label: 'Spiritual Analytics',
      component: SpiritualAnalytics,
      props: { metrics: spiritualMetrics }
    }
  ], [
    handleLogoGeneration,
    handleColorPaletteGeneration,
    handleMockupCreation,
    handleStrategyDevelopment,
    spiritualMetrics
  ]);

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;
  const activeProps = tabs.find(tab => tab.id === activeTab)?.props || {};

  return (
    <View style={containerStyle}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Spiritual Background Gradient */}
      <LinearGradient
        colors={['#0A0A0A', '#1A1A2E', '#16213E']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Sacred Branding Studio</Text>
          <Text style={styles.subtitle}>AI-Powered Spiritual Brand Creation</Text>
        </View>
        
        <View style={styles.ethicalScore}>
          <ValueBadge 
            value={ethicalScore} 
            maxValue={100}
            label="Ethical Score"
            size="small"
          />
        </View>
      </View>

      {/* Navigation Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              tabStyle,
              activeTab === tab.id && styles.activeTab
            ]}
            onPress={() => {
              animateTransition('tabSwitch');
              setActiveTab(tab.id);
            }}
            disabled={isGenerating}
          >
            <Ionicons 
              name={tab.icon} 
              size={20} 
              color={activeTab === tab.id ? '#FFD700' : '#FFFFFF80'} 
            />
            <Text style={[
              styles.tabLabel,
              activeTab === tab.id && styles.activeTabLabel
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Main Content Area */}
      <View style={styles.content}>
        {isGenerating ? (
          <View style={styles.loadingContainer}>
            <SacredLoader 
              type="spiritual"
              message="Creating with spiritual integrity..."
            />
          </View>
        ) : (
          <>
            {ActiveComponent && (
              <View style={styles.componentContainer}>
                <ActiveComponent {...activeProps} />
              </View>
            )}
          </>
        )}
      </View>

      {/* Action Buttons */}
      {!isGenerating && currentProject && (
        <BlurView intensity={80} style={styles.actionBar}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => handleSaveProject(currentProject)}
          >
            <Ionicons name="save-outline" size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>Save Project</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.primaryAction]}
            onPress={() => {/* Export functionality */}}
          >
            <Ionicons name="download-outline" size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>Export Brand Kit</Text>
          </TouchableOpacity>
        </BlurView>
      )}

      {/* Ethical Compliance Modal */}
      <SpiritualModal
        visible={showEthicalModal}
        onClose={() => setShowEthicalModal(false)}
        title="Spiritual Alignment Required"
        message="Your brand concept needs spiritual alignment adjustment. Would you like AI guidance?"
        actions={[
          {
            text: 'Get Guidance',
            onPress: () => {
              // Navigate to spiritual guidance
              setShowEthicalModal(false);
            },
            style: 'primary'
          },
          {
            text: 'Adjust Manually',
            onPress: () => setShowEthicalModal(false),
            style: 'secondary'
          }
        ]}
      />

      {/* Ethical Toast Container */}
      <EthicalToast.Component />
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'SacredSans-Bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF80',
    marginTop: 4,
    fontFamily: 'SacredSans-Regular',
  },
  ethicalScore: {
    marginLeft: 15,
  },
  tabsContainer: {
    maxHeight: 70,
    marginBottom: 10,
  },
  tabsContent: {
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 25,
    backgroundColor: '#FFFFFF08',
    borderWidth: 1,
    borderColor: '#FFFFFF15',
  },
  activeTab: {
    backgroundColor: '#FFD70015',
    borderColor: '#FFD70040',
  },
  tabLabel: {
    color: '#FFFFFF80',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 8,
    fontFamily: 'SacredSans-Medium',
  },
  activeTabLabel: {
    color: '#FFD700',
  },
  content: {
    flex: 1,
    marginHorizontal: 15,
    marginBottom: 80, // Space for action bar
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  componentContainer: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF05',
    borderWidth: 1,
    borderColor: '#FFFFFF10',
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 30,
    justifyContent: 'space-between',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    overflow: 'hidden',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 15,
    backgroundColor: '#FFFFFF10',
    borderWidth: 1,
    borderColor: '#FFFFFF20',
  },
  primaryAction: {
    backgroundColor: '#FFD70020',
    borderColor: '#FFD70040',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
    fontFamily: 'SacredSans-Medium',
  },
});

// Performance Optimization
export default React.memo(MobileBrandingStudio);

// Type Definitions for Module Props
interface LogoGeneratorProps {
  onGenerate: (prompt: string, style: string) => Promise<void>;
}

interface ColorHarmonyProps {
  onGenerate: (baseColor: string, mood: string) => Promise<void>;
}

interface MockupPreviewProps {
  onCreate: (templateId: string, brandAssets: any) => Promise<void>;
}

interface BrandStrategyProps {
  onDevelop: (businessData: any) => Promise<void>;
}

interface SpiritualAnalyticsProps {
  metrics: SpiritualMetrics;
}