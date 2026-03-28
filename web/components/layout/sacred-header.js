// web/components/layout/sacred-header.js

'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalContext } from '../../../core/contexts/ethical-context';
import { useScrollContext } from '../../../core/contexts/scroll-context';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { validateSpiritualNavigation } from '../../../core/services/validation/spiritual-guard';
import { trackSacredEngagement } from '../../../core/services/spiritual-analytics';

/**
 * Sacred Header Component
 * Enterprise-grade navigation with spiritual integrity and dimensional UX
 * Features: Ethical validation, 4D scroll integration, spiritual analytics
 */
const SacredHeader = () => {
  // Spiritual Context Integration
  const { 
    spiritualState, 
    updateSpiritualPresence, 
    validateSacredPath,
    getSpiritualAlignment 
  } = useSpiritualContext();
  
  // Ethical Context Integration
  const { 
    ethicalGuidelines, 
    validateContent, 
    logEthicalAction,
    currentEthicalScore 
  } = useEthicalContext();
  
  // Scroll Context Integration
  const { 
    scrollState, 
    registerScrollElement,
    triggerDimensionalTransition 
  } = useScrollContext();
  
  // Custom Hooks
  const { currentDimension, navigateToDimension } = useDimensionScroll();
  const { validateWithEthicalGuardrails } = useEthicalValidation();
  
  // Next.js Router
  const router = useRouter();
  const pathname = usePathname();
  
  // Refs
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const orbRef = useRef(null);
  
  // State Management
  const [isSacredActive, setIsSacredActive] = useState(false);
  const [ethicalStatus, setEthicalStatus] = useState('validating');
  const [spiritualPresence, setSpiritualPresence] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPillar, setCurrentPillar] = useState('truth');
  
  // Spiritual Navigation Paths
  const SACRED_PATHS = {
    home: { path: '/', pillar: 'truth', ethicalLevel: 1 },
    philosophy: { path: '/philosophy', pillar: 'faith', ethicalLevel: 2 },
    ventures: { path: '/ventures', pillar: 'discipline', ethicalLevel: 3 },
    portfolio: { path: '/portfolio', pillar: 'truth', ethicalLevel: 2 },
    studio: { path: '/studio', pillar: 'faith', ethicalLevel: 3 },
    agency: { path: '/agency', pillar: 'discipline', ethicalLevel: 2 }
  };

  /**
   * Initialize Sacred Header with Spiritual Validation
   */
  useEffect(() => {
    const initializeSacredHeader = async () => {
      try {
        // Register with scroll system
        if (headerRef.current) {
          registerScrollElement('sacred-header', headerRef.current, {
            dimensionalWeight: 0.8,
            spiritualSignificance: 'high',
            ethicalRequirements: ['truth', 'clarity']
          });
        }

        // Validate ethical compliance
        const ethicalValidation = await validateWithEthicalGuardrails({
          component: 'SacredHeader',
          content: 'navigation',
          context: 'global',
          spiritualRequirements: ['truth', 'discipline', 'faith']
        });

        setEthicalStatus(ethicalValidation.isValid ? 'valid' : 'invalid');
        
        if (ethicalValidation.isValid) {
          await logEthicalAction('sacred_header_initialized', {
            status: 'blessed',
            spiritualAlignment: getSpiritualAlignment(),
            timestamp: new Date().toISOString()
          });
        }

        // Initialize spiritual presence
        updateSpiritualPresence('header', 'active');
        setSpiritualPresence(calculateSpiritualPresence());

      } catch (error) {
        console.error('Sacred Header Initialization Error:', error);
        setEthicalStatus('error');
      }
    };

    initializeSacredHeader();
  }, []);

  /**
   * Calculate Spiritual Presence based on multiple factors
   */
  const calculateSpiritualPresence = () => {
    const basePresence = 0.7;
    const ethicalBonus = currentEthicalScore / 100;
    const scrollBonus = scrollState.depth * 0.1;
    const timeBonus = Math.sin(Date.now() * 0.0001) * 0.1;
    
    return Math.min(1, basePresence + ethicalBonus + scrollBonus + timeBonus);
  };

  /**
   * Sacred Navigation Handler with Ethical Validation
   */
  const handleSacredNavigation = async (targetPath, pillar) => {
    try {
      // Validate spiritual permission
      const spiritualValidation = await validateSpiritualNavigation({
        from: pathname,
        to: targetPath,
        pillar: pillar,
        userIntent: 'conscious_navigation'
      });

      if (!spiritualValidation.allowed) {
        await logEthicalAction('navigation_blocked', {
          reason: spiritualValidation.reason,
          from: pathname,
          to: targetPath
        });
        return;
      }

      // Trigger dimensional transition
      await triggerDimensionalTransition({
        from: currentDimension,
        to: getDimensionForPath(targetPath),
        duration: 800,
        spiritualIntensity: spiritualPresence
      });

      // Track sacred engagement
      trackSacredEngagement('navigation_completed', {
        path: targetPath,
        pillar: pillar,
        spiritualAlignment: spiritualValidation.alignment,
        ethicalScore: currentEthicalScore
      });

      // Execute navigation
      router.push(targetPath);
      setCurrentPillar(pillar);
      
    } catch (error) {
      console.error('Sacred Navigation Error:', error);
      await logEthicalAction('navigation_error', {
        error: error.message,
        path: targetPath
      });
    }
  };

  /**
   * Get Dimension for Path based on Spiritual Architecture
   */
  const getDimensionForPath = (path) => {
    const dimensionMap = {
      '/': 'home',
      '/philosophy': 'philosophical',
      '/ventures': 'ecosystem', 
      '/portfolio': 'showcase',
      '/studio': 'creative',
      '/agency': 'service'
    };
    return dimensionMap[path] || 'base';
  };

  /**
   * Render Ethical Status Indicator
   */
  const renderEthicalStatus = () => {
    const statusConfig = {
      validating: { color: 'text-yellow-500', label: 'Validating Integrity' },
      valid: { color: 'text-green-500', label: 'Ethical Integrity Confirmed' },
      invalid: { color: 'text-red-500', label: 'Integrity Compromised' },
      error: { color: 'text-orange-500', label: 'Validation System Error' }
    };

    const config = statusConfig[ethicalStatus];
    
    return (
      <div className={`ethical-status ${config.color} text-xs font-mono`}>
        <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
        <span className="ml-2">{config.label}</span>
      </div>
    );
  };

  /**
   * Render Spiritual Pillar Navigation
   */
  const renderPillarNavigation = () => {
    return Object.entries(SACRED_PATHS).map(([key, config]) => (
      <button
        key={key}
        onClick={() => handleSacredNavigation(config.path, config.pillar)}
        className={`
          pillar-nav-item 
          ${currentPillar === config.pillar ? 'pillar-active' : ''}
          ethical-level-${config.ethicalLevel}
          transform transition-all duration-500
          hover:scale-105 hover:translate-y-[-2px]
        `}
        data-pillar={config.pillar}
        data-ethical-level={config.ethicalLevel}
      >
        <div className="pillar-icon">
          <div className={`pillar-orb pillar-${config.pillar}`}></div>
        </div>
        <span className="pillar-label capitalize">{key}</span>
        <div className="ethical-glow"></div>
      </button>
    ));
  };

  /**
   * Render Mobile Sacred Menu
   */
  const renderMobileSacredMenu = () => {
    if (!mobileMenuOpen) return null;

    return (
      <div className="sacred-mobile-menu">
        <div className="mobile-menu-backdrop" onClick={() => setMobileMenuOpen(false)} />
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <h3>Sacred Navigation</h3>
            {renderEthicalStatus()}
          </div>
          <nav className="mobile-pillar-nav">
            {renderPillarNavigation()}
          </nav>
          <div className="mobile-spiritual-info">
            <div className="spiritual-presence">
              <span>Spiritual Presence: {Math.round(spiritualPresence * 100)}%</span>
              <div className="presence-bar">
                <div 
                  className="presence-fill" 
                  style={{ width: `${spiritualPresence * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <header 
        ref={headerRef}
        className={`
          sacred-header
          dimensional-layer-1
          spiritual-presence-${Math.floor(spiritualPresence * 10)}
          ethical-status-${ethicalStatus}
          pillar-${currentPillar}
          ${scrollState.isScrolling ? 'scroll-active' : ''}
          ${isSacredActive ? 'sacred-active' : ''}
        `}
        data-spiritual-component="sacred-header"
        data-ethical-status={ethicalStatus}
        data-current-pillar={currentPillar}
      >
        {/* Dimensional Background Effects */}
        <div className="dimensional-background">
          <div className="depth-layer-1"></div>
          <div className="depth-layer-2"></div>
          <div className="spiritual-particle-field"></div>
        </div>

        {/* Main Header Content */}
        <div className="header-container">
          {/* Logo with Spiritual Significance */}
          <div className="sacred-logo">
            <div 
              className="logo-orb"
              ref={orbRef}
              onClick={() => handleSacredNavigation('/', 'truth')}
            >
              <div className="orb-core"></div>
              <div className="orb-rings">
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="ring ring-3"></div>
              </div>
            </div>
            <div className="logo-text">
              <span className="logo-primary">Chereka</span>
              <span className="logo-subtitle">Sacred Technology</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="sacred-navigation">
            <div className="pillar-navigation">
              {renderPillarNavigation()}
            </div>
          </nav>

          {/* Spiritual Status Area */}
          <div className="spiritual-status-area">
            {renderEthicalStatus()}
            
            <div className="spiritual-presence-indicator">
              <div className="presence-visual">
                <div 
                  className="presence-level" 
                  style={{ height: `${spiritualPresence * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Mobile Menu Trigger */}
            <button 
              className="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Sacred Navigation Menu"
            >
              <div className="trigger-line"></div>
              <div className="trigger-line"></div>
              <div className="trigger-line"></div>
            </button>
          </div>
        </div>

        {/* Spiritual Progress Bar */}
        <div className="spiritual-progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${spiritualPresence * 100}%` }}
          ></div>
        </div>
      </header>

      {/* Mobile Menu */}
      {renderMobileSacredMenu()}

      <style jsx>{`
        .sacred-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transform: translateY(0);
        }

        .sacred-header.scroll-active {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(30px);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .dimensional-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .depth-layer-1,
        .depth-layer-2 {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, 
            rgba(106, 17, 203, 0.02) 0%,
            rgba(37, 117, 252, 0.02) 100%);
          transition: transform 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .sacred-header.scroll-active .depth-layer-1 {
          transform: translateY(-1px) scale(1.02);
        }

        .sacred-header.scroll-active .depth-layer-2 {
          transform: translateY(-2px) scale(1.04);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 2rem;
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
        }

        .sacred-logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          transition: all 0.4s ease;
        }

        .sacred-logo:hover {
          transform: scale(1.02);
        }

        .logo-orb {
          position: relative;
          width: 40px;
          height: 40px;
          cursor: pointer;
        }

        .orb-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 12px;
          height: 12px;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          border-radius: 50%;
          animation: spiritual-pulse 3s ease-in-out infinite;
        }

        .orb-rings {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 1px solid rgba(106, 17, 203, 0.3);
          border-radius: 50%;
          animation: orb-rotate 6s linear infinite;
        }

        .ring-1 {
          width: 24px;
          height: 24px;
          animation-delay: 0s;
        }

        .ring-2 {
          width: 32px;
          height: 32px;
          animation-delay: -2s;
        }

        .ring-3 {
          width: 40px;
          height: 40px;
          animation-delay: -4s;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-primary {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .logo-subtitle {
          font-size: 0.7rem;
          color: #666;
          letter-spacing: 0.5px;
        }

        .sacred-navigation {
          display: flex;
          align-items: center;
        }

        .pillar-navigation {
          display: flex;
          gap: 2rem;
        }

        .pillar-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          position: relative;
          border-radius: 12px;
        }

        .pillar-nav-item:hover {
          background: rgba(106, 17, 203, 0.05);
        }

        .pillar-nav-item.pillar-active {
          background: rgba(106, 17, 203, 0.1);
        }

        .pillar-icon {
          width: 24px;
          height: 24px;
          position: relative;
        }

        .pillar-orb {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          transition: all 0.4s ease;
        }

        .pillar-truth { background: linear-gradient(135deg, #ff6b6b, #ee5a24); }
        .pillar-discipline { background: linear-gradient(135deg, #4834d4, #686de0); }
        .pillar-faith { background: linear-gradient(135deg, #00d2d3, #54a0ff); }

        .pillar-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #333;
          transition: color 0.3s ease;
        }

        .pillar-nav-item:hover .pillar-label {
          color: #6a11cb;
        }

        .ethical-glow {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          border-radius: 14px;
          background: linear-gradient(135deg, 
            rgba(106, 17, 203, 0.3), 
            rgba(37, 117, 252, 0.3));
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: -1;
        }

        .pillar-nav-item:hover .ethical-glow {
          opacity: 1;
        }

        .spiritual-status-area {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .ethical-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .spiritual-presence-indicator {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid #e0e0e0;
          position: relative;
          overflow: hidden;
        }

        .presence-visual {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, #6a11cb, #2575fc);
          transition: height 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .mobile-menu-trigger {
          display: none;
          flex-direction: column;
          gap: 4px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .trigger-line {
          width: 20px;
          height: 2px;
          background: #333;
          transition: all 0.3s ease;
        }

        .spiritual-progress-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #6a11cb, #2575fc);
          transition: width 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        /* Mobile Menu Styles */
        .sacred-mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 999;
        }

        .mobile-menu-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(10px);
        }

        .mobile-menu-content {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 300px;
          background: white;
          padding: 2rem;
          box-shadow: -8px 0 32px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .mobile-pillar-nav {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .mobile-spiritual-info {
          margin-top: auto;
          padding-top: 2rem;
          border-top: 1px solid #e0e0e0;
        }

        .spiritual-presence {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .presence-bar {
          width: 100%;
          height: 4px;
          background: #e0e0e0;
          border-radius: 2px;
          overflow: hidden;
        }

        .presence-fill {
          height: 100%;
          background: linear-gradient(90deg, #6a11cb, #2575fc);
          transition: width 1.2s ease;
        }

        /* Animations */
        @keyframes spiritual-pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.8; }
        }

        @keyframes orb-rotate {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .sacred-navigation {
            display: none;
          }

          .mobile-menu-trigger {
            display: flex;
          }

          .header-container {
            padding: 1rem;
          }
        }

        @media (max-width: 768px) {
          .logo-text {
            display: none;
          }

          .ethical-status span {
            display: none;
          }
        }

        /* Spiritual Presence States */
        .spiritual-presence-0 { opacity: 0.8; }
        .spiritual-presence-1 { opacity: 0.82; }
        .spiritual-presence-2 { opacity: 0.84; }
        .spiritual-presence-3 { opacity: 0.86; }
        .spiritual-presence-4 { opacity: 0.88; }
        .spiritual-presence-5 { opacity: 0.9; }
        .spiritual-presence-6 { opacity: 0.92; }
        .spiritual-presence-7 { opacity: 0.94; }
        .spiritual-presence-8 { opacity: 0.96; }
        .spiritual-presence-9 { opacity: 0.98; }
        .spiritual-presence-10 { opacity: 1; }

        /* Ethical Status Visual Effects */
        .ethical-status-valid {
          border-left: 3px solid #10b981;
        }

        .ethical-status-invalid {
          border-left: 3px solid #ef4444;
        }

        .ethical-status-validating {
          border-left: 3px solid #f59e0b;
        }

        .ethical-status-error {
          border-left: 3px solid #f97316;
        }
      `}</style>
    </>
  );
};

// Export with spiritual validation
export default React.memo(SacredHeader);