'use client';

import React, { useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { 
  AnimatePresence, 
  motion, 
  useSpring, 
  useTransform 
} from 'framer-motion';
import { 
  SacredSymbol, 
  SpiritualLoader,
  EthicalToggle 
} from '@/components/ui';
import { useSpiritualNavigation } from '@/core/hooks/use-spiritual-navigation';
import { useDimensionalScroll } from '@/core/hooks/use-dimension-scroll';
import { useEthicalValidation } from '@/core/hooks/use-ethical-validation';
import { sacredNavigationConfig } from '@/config/sacred-navigation';
import { spiritualThemes } from '@/styles/sacred-themes';

// Types
interface MobileDrawerNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  currentVenture?: string;
  spiritualMode?: 'light' | 'dark' | 'dimensional';
}

interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  sacredLevel: number;
  requiresValidation?: boolean;
  spiritualGuard?: boolean;
  children?: NavigationItem[];
}

interface DrawerState {
  isAnimating: boolean;
  currentDepth: number;
  activePath: string[];
  spiritualEnergy: number;
}

// Constants
const DRAWER_WIDTH = 320;
const BACKDROP_OPACITY = 0.6;
const ANIMATION_DURATION = 0.4;
const SPIRITUAL_ENERGY_THRESHOLD = 0.7;

export const MobileDrawerNavigation: React.FC<MobileDrawerNavigationProps> = ({
  isOpen,
  onClose,
  currentVenture = 'main',
  spiritualMode = 'dimensional'
}) => {
  // Core Hooks
  const { 
    navigateWithIntent, 
    validateSpiritualPath,
    currentSpiritualLevel 
  } = useSpiritualNavigation();
  
  const { 
    getDimensionalOffset, 
    applyScrollPhysics 
  } = useDimensionalScroll();
  
  const { 
    validateContent, 
    ethicalGuardrails 
  } = useEthicalValidation();

  // State Management
  const [drawerState, setDrawerState] = React.useState<DrawerState>({
    isAnimating: false,
    currentDepth: 0,
    activePath: ['root'],
    spiritualEnergy: 0
  });

  // Spiritual Animation Springs
  const drawerSpring = useSpring(0, {
    stiffness: 300,
    damping: 30,
    mass: 0.5
  });

  const energySpring = useSpring(0, {
    stiffness: 200,
    damping: 25
  });

  // Transformations
  const drawerTransform = useTransform(drawerSpring, [0, 1], [-DRAWER_WIDTH, 0]);
  const backdropOpacity = useTransform(drawerSpring, [0, 1], [0, BACKDROP_OPACITY]);
  const spiritualGlow = useTransform(energySpring, [0, 1], [0.3, 1]);

  // Memoized Navigation Data
  const navigationData = useMemo((): NavigationItem[] => {
    const baseNavigation = sacredNavigationConfig[currentVenture] || 
                          sacredNavigationConfig.main;

    return baseNavigation.map(item => ({
      ...item,
      spiritualGuard: item.sacredLevel <= currentSpiritualLevel
    }));
  }, [currentVenture, currentSpiritualLevel]);

  // Spiritual Energy Calculation
  const calculateSpiritualEnergy = useCallback((items: NavigationItem[]): number => {
    const totalEnergy = items.reduce((acc, item) => {
      const baseEnergy = item.sacredLevel * 0.1;
      const validationBonus = item.requiresValidation ? 0.2 : 0;
      return acc + baseEnergy + validationBonus;
    }, 0);
    
    return Math.min(totalEnergy / items.length, 1);
  }, []);

  // Animation Controls
  const animateDrawer = useCallback(async (open: boolean) => {
    setDrawerState(prev => ({ ...prev, isAnimating: true }));
    
    if (open) {
      // Calculate spiritual energy for current navigation
      const energy = calculateSpiritualEnergy(navigationData);
      energySpring.set(energy);
      
      // Animate drawer opening with dimensional physics
      await applyScrollPhysics(drawerSpring, 1, 'sacred');
    } else {
      // Animate drawer closing
      await applyScrollPhysics(drawerSpring, 0, 'sacred');
      energySpring.set(0);
    }
    
    setDrawerState(prev => ({ ...prev, isAnimating: false }));
  }, [navigationData, drawerSpring, energySpring, applyScrollPhysics, calculateSpiritualEnergy]);

  // Navigation Handler with Spiritual Validation
  const handleNavigation = useCallback(async (
    item: NavigationItem, 
    event?: React.MouseEvent
  ) => {
    event?.preventDefault();
    
    if (drawerState.isAnimating) return;
    
    // Spiritual validation check
    if (item.requiresValidation) {
      const validationResult = await validateSpiritualPath(item.path);
      if (!validationResult.approved) {
        await ethicalGuardrails.showWarning(validationResult.message);
        return;
      }
    }

    // Ethical content validation
    if (item.spiritualGuard) {
      const ethicalCheck = await validateContent({
        type: 'navigation',
        content: item.label,
        context: 'mobile_drawer'
      });
      
      if (!ethicalCheck.valid) {
        console.warn('Ethical validation failed:', ethicalCheck.reasons);
        return;
      }
    }

    // Navigate with spiritual intent
    await navigateWithIntent(item.path, {
      source: 'mobile_drawer',
      spiritualEnergy: drawerState.spiritualEnergy,
      dimensionalOffset: getDimensionalOffset()
    });

    // Close drawer after successful navigation
    onClose();
  }, [
    drawerState.isAnimating,
    drawerState.spiritualEnergy,
    validateSpiritualPath,
    ethicalGuardrails,
    validateContent,
    navigateWithIntent,
    onClose,
    getDimensionalOffset
  ]);

  // Backdrop Handler
  const handleBackdropClick = useCallback((event: React.MouseEvent) => {
    if (event.target === event.currentTarget && !drawerState.isAnimating) {
      onClose();
    }
  }, [drawerState.isAnimating, onClose]);

  // Keyboard Navigation
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen && !drawerState.isAnimating) {
      onClose();
    }
  }, [isOpen, drawerState.isAnimating, onClose]);

  // Effects
  React.useEffect(() => {
    if (isOpen) {
      animateDrawer(true);
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      animateDrawer(false);
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, animateDrawer, handleKeyDown]);

  // Render Navigation Item
  const renderNavigationItem = useCallback((item: NavigationItem, depth: number = 0) => {
    const isActive = drawerState.activePath.includes(item.id);
    const hasChildren = item.children && item.children.length > 0;
    const isValidated = !item.requiresValidation || item.spiritualGuard;

    return (
      <motion.div
        key={item.id}
        className={`sacred-nav-item depth-${depth}`}
        initial={false}
        animate={{ 
          opacity: 1,
          x: 0,
          transition: { delay: depth * 0.1 }
        }}
        exit={{ 
          opacity: 0,
          x: -20 
        }}
      >
        <motion.button
          className={`nav-button ${isActive ? 'active' : ''} ${
            !isValidated ? 'pending-validation' : ''
          }`}
          onClick={(e) => handleNavigation(item, e)}
          disabled={drawerState.isAnimating || !isValidated}
          whileHover={{ 
            scale: 1.02,
            backgroundColor: spiritualThemes[spiritualMode].hover
          }}
          whileTap={{ scale: 0.98 }}
          style={{
            filter: `brightness(${spiritualGlow.get()})`
          }}
        >
          <div className="nav-icon">
            <SacredSymbol 
              type={item.icon}
              energyLevel={item.sacredLevel}
              size="sm"
            />
          </div>
          
          <span className="nav-label">
            {item.label}
          </span>

          {item.requiresValidation && (
            <div className="validation-indicator">
              {isValidated ? (
                <div className="sacred-badge validated">
                  ✓
                </div>
              ) : (
                <SpiritualLoader size="xs" />
              )}
            </div>
          )}

          {hasChildren && (
            <div className="nav-chevron">
              ›
            </div>
          )}
        </motion.button>

        {hasChildren && isActive && (
          <motion.div
            className="nav-children"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {item.children!.map(child => 
              renderNavigationItem(child, depth + 1)
            )}
          </motion.div>
        )}
      </motion.div>
    );
  }, [
    drawerState.activePath,
    drawerState.isAnimating,
    handleNavigation,
    spiritualGlow,
    spiritualMode
  ]);

  // Portal-based rendering for proper z-index management
  if (typeof window === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <div className="mobile-drawer-container">
          {/* Backdrop */}
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: BACKDROP_OPACITY }}
            exit={{ opacity: 0 }}
            onClick={handleBackdropClick}
            style={{ opacity: backdropOpacity }}
          />
          
          {/* Drawer Content */}
          <motion.div
            className="drawer-content"
            initial={{ x: -DRAWER_WIDTH }}
            animate={{ x: 0 }}
            exit={{ x: -DRAWER_WIDTH }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30
            }}
            style={{ 
              x: drawerTransform,
              transform: `translateX(${drawerTransform.get()}px)`
            }}
          >
            {/* Drawer Header */}
            <div className="drawer-header">
              <div className="spiritual-energy">
                <EthicalToggle 
                  energyLevel={drawerState.spiritualEnergy}
                  threshold={SPIRITUAL_ENERGY_THRESHOLD}
                />
              </div>
              
              <button
                className="close-button"
                onClick={onClose}
                disabled={drawerState.isAnimating}
                aria-label="Close navigation"
              >
                <SacredSymbol type="close" size="sm" />
              </button>
            </div>

            {/* Navigation Items */}
            <nav 
              className="sacred-navigation"
              role="navigation"
              aria-label="Main spiritual navigation"
            >
              <div className="nav-section main-navigation">
                <h3 className="nav-section-title">
                  Sacred Pathways
                </h3>
                
                <div className="nav-items">
                  {navigationData.map(item => 
                    renderNavigationItem(item)
                  )}
                </div>
              </div>

              {/* Venture-specific navigation */}
              {currentVenture !== 'main' && (
                <div className="nav-section venture-navigation">
                  <h3 className="nav-section-title">
                    Venture Tools
                  </h3>
                  
                  <div className="nav-items">
                    {sacredNavigationConfig.ventures?.map(item => 
                      renderNavigationItem(item)
                    )}
                  </div>
                </div>
              )}
            </nav>

            {/* Spiritual Footer */}
            <div className="drawer-footer">
              <div className="spiritual-metrics">
                <span className="energy-level">
                  Spiritual Energy: {Math.round(drawerState.spiritualEnergy * 100)}%
                </span>
                <span className="validation-status">
                  Pathways Validated: {
                    navigationData.filter(item => 
                      !item.requiresValidation || item.spiritualGuard
                    ).length
                  }/{navigationData.length}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

// Performance optimization
export default React.memo(MobileDrawerNavigation);