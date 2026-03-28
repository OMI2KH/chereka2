// web/components/portfolio/client-logos.js
'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import SacredTooltip from '../ui/feedback/sacred-tooltip';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Enterprise-Grade Client Logos Component
 * Features: Spiritual Animation, Ethical Validation, Dimensional Effects
 */

const ClientLogos = ({ 
  clients = [], 
  category = 'all',
  maxLogos = 24,
  enableSacredAnimation = true,
  showEthicalBadges = true,
  autoRotate = true,
  rotationInterval = 8000
}) => {
  const containerRef = useRef(null);
  const logosRef = useRef([]);
  const isInView = useInView(containerRef, { once: true, margin: '-10%' });
  const [validatedClients, setValidatedClients] = useState([]);
  const [currentRotation, setCurrentRotation] = useState(0);
  
  const { spiritualMode, culturalContext } = useSpiritualContext();
  const { validateContent } = useEthicalValidation();

  // Sample enterprise clients with spiritual metadata
  const defaultClients = [
    {
      id: 1,
      name: 'Sacred Ventures Group',
      logo: '/assets/ventures/logos/sacred-ventures.svg',
      category: 'spiritual',
      years: 3,
      ethicalScore: 98,
      culturalAlignment: 'high',
      testimonial: 'Transformative partnership built on shared values',
      url: 'https://sacredventures.example'
    },
    {
      id: 2,
      name: 'Legacy Builders International',
      logo: '/assets/ventures/logos/legacy-builders.svg',
      category: 'enterprise',
      years: 5,
      ethicalScore: 95,
      culturalAlignment: 'high',
      testimonial: 'Ethical technology that honors our heritage',
      url: 'https://legacybuilders.example'
    },
    {
      id: 3,
      name: 'Cultural Preservation Trust',
      logo: '/assets/ventures/logos/cultural-trust.svg',
      category: 'cultural',
      years: 4,
      ethicalScore: 99,
      culturalAlignment: 'very-high',
      testimonial: 'Preserving traditions through modern technology',
      url: 'https://culturaltrust.example'
    },
    {
      id: 4,
      name: 'Ethical Innovation Labs',
      logo: '/assets/ventures/logos/ethical-labs.svg',
      category: 'technology',
      years: 2,
      ethicalScore: 96,
      culturalAlignment: 'medium',
      testimonial: 'Innovation guided by spiritual principles',
      url: 'https://ethicalinnovation.example'
    },
    {
      id: 5,
      name: 'Heritage Digital Agency',
      logo: '/assets/ventures/logos/heritage-digital.svg',
      category: 'creative',
      years: 3,
      ethicalScore: 94,
      culturalAlignment: 'high',
      testimonial: 'Digital storytelling that honors our roots',
      url: 'https://heritagedigital.example'
    },
    {
      id: 6,
      name: 'Sustainable Futures Inc',
      logo: '/assets/ventures/logos/sustainable-futures.svg',
      category: 'sustainability',
      years: 4,
      ethicalScore: 97,
      culturalAlignment: 'high',
      testimonial: 'Building tomorrow with yesterday\'s wisdom',
      url: 'https://sustainablefutures.example'
    }
  ];

  // Ethical validation for client data
  useEffect(() => {
    const validateClients = async () => {
      const clientsToValidate = clients.length > 0 ? clients : defaultClients;
      
      const validationResults = await Promise.all(
        clientsToValidate.slice(0, maxLogos).map(async (client) => {
          const validation = await validateContent({
            type: 'client_logo',
            content: client.name,
            metadata: {
              category: client.category,
              culturalAlignment: client.culturalAlignment,
              ethicalScore: client.ethicalScore
            }
          });

          return {
            ...client,
            ethicallyValidated: validation.isValid,
            validationScore: validation.score,
            culturalAppropriateness: validation.culturalAppropriateness
          };
        })
      );

      setValidatedClients(validationResults.filter(client => client.ethicallyValidated));
    };

    validateClients();
  }, [clients, maxLogos, validateContent]);

  // Sacred animation system
  useEffect(() => {
    if (!enableSacredAnimation || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Main entrance animation
      gsap.fromTo(logosRef.current,
        {
          opacity: 0,
          scale: 0.8,
          y: 60
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          stagger: {
            amount: 1.5,
            grid: 'auto',
            from: 'center'
          },
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Continuous subtle animation for spiritual mode
      if (spiritualMode) {
        logosRef.current.forEach((logo, index) => {
          gsap.to(logo, {
            y: Math.sin(index * 0.5) * 3,
            rotation: Math.sin(index * 0.3) * 1,
            duration: 2 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          });
        });
      }

      // Hover effects
      logosRef.current.forEach(logo => {
        if (!logo) return;

        logo.addEventListener('mouseenter', () => {
          gsap.to(logo, {
            scale: 1.1,
            y: -5,
            duration: 0.3,
            ease: 'power2.out'
          });
        });

        logo.addEventListener('mouseleave', () => {
          gsap.to(logo, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [enableSacredAnimation, spiritualMode, isInView]);

  // Auto-rotation system for large client sets
  useEffect(() => {
    if (!autoRotate || validatedClients.length <= 8) return;

    const interval = setInterval(() => {
      setCurrentRotation(prev => (prev + 1) % validatedClients.length);
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [autoRotate, validatedClients.length, rotationInterval]);

  // Cultural context styling
  const getCulturalStyle = (culturalAlignment) => {
    const styles = {
      'very-high': {
        glow: '0 0 20px rgba(76, 175, 80, 0.3)',
        border: '2px solid rgba(76, 175, 80, 0.5)'
      },
      'high': {
        glow: '0 0 15px rgba(139, 195, 74, 0.2)',
        border: '1px solid rgba(139, 195, 74, 0.3)'
      },
      'medium': {
        glow: '0 0 10px rgba(255, 193, 7, 0.1)',
        border: '1px solid rgba(255, 193, 7, 0.2)'
      },
      'default': {
        glow: '0 0 5px rgba(33, 150, 243, 0.1)',
        border: '1px solid rgba(33, 150, 243, 0.1)'
      }
    };

    return styles[culturalAlignment] || styles.default;
  };

  // Render ethical badge
  const renderEthicalBadge = (client) => {
    if (!showEthicalBadges || client.ethicalScore < 90) return null;

    return (
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-white">
        <div className="absolute inset-0 animate-ping bg-green-400 rounded-full opacity-75" />
      </div>
    );
  };

  // Filter clients by category
  const filteredClients = category === 'all' 
    ? validatedClients 
    : validatedClients.filter(client => client.category === category);

  // Apply rotation for auto-rotate mode
  const displayClients = autoRotate && filteredClients.length > 8
    ? [...filteredClients.slice(currentRotation), ...filteredClients.slice(0, currentRotation)].slice(0, 8)
    : filteredClients;

  if (validatedClients.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="sacred-spinner w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-sacred-600 dark:text-sacred-400">
            Validating client partnerships...
          </p>
        </div>
      </div>
    );
  }

  return (
    <section 
      ref={containerRef}
      className="client-logos-section py-16 bg-sacred-50/30 dark:bg-sacred-900/20"
      data-spiritual-element="client-showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-sacred-900 dark:text-sacred-100 mb-4">
            Trusted by Visionary Organizations
          </h2>
          <p className="text-lg text-sacred-600 dark:text-sacred-400 max-w-2xl mx-auto">
            Partnering with enterprises that share our commitment to ethical innovation 
            and spiritual integrity
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="relative">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {displayClients.map((client, index) => {
              const culturalStyle = getCulturalStyle(client.culturalAlignment);
              
              return (
                <SacredTooltip
                  key={client.id}
                  content={
                    <div className="p-3 text-center">
                      <div className="font-semibold text-sacred-900 dark:text-sacred-100 mb-2">
                        {client.name}
                      </div>
                      <div className="text-sm text-sacred-600 dark:text-sacred-400 mb-2">
                        {client.testimonial}
                      </div>
                      <div className="flex items-center justify-center space-x-4 text-xs">
                        <span className="flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-1" />
                          {client.years} years
                        </span>
                        <span className="flex items-center">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-1" />
                          {client.ethicalScore}% ethical
                        </span>
                      </div>
                    </div>
                  }
                  spiritual={spiritualMode}
                >
                  <div
                    ref={el => logosRef.current[index] = el}
                    className="relative group bg-white dark:bg-sacred-800 rounded-xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer sacred-logo-item"
                    style={{
                      boxShadow: culturalStyle.glow,
                      border: culturalStyle.border
                    }}
                    onClick={() => window.open(client.url, '_blank', 'noopener,noreferrer')}
                    data-client-id={client.id}
                    data-cultural-alignment={client.culturalAlignment}
                    data-ethical-score={client.ethicalScore}
                  >
                    {/* Client Logo */}
                    <div className="relative w-20 h-12 mx-auto">
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        fill
                        className="object-contain filter group-hover:brightness-110 transition-all duration-300"
                        sizes="80px"
                        loading="lazy"
                      />
                    </div>

                    {/* Ethical Badge */}
                    {renderEthicalBadge(client)}

                    {/* Cultural Alignment Indicator */}
                    <div 
                      className={`absolute bottom-1 right-1 w-2 h-2 rounded-full ${
                        client.culturalAlignment === 'very-high' ? 'bg-green-500' :
                        client.culturalAlignment === 'high' ? 'bg-green-400' :
                        client.culturalAlignment === 'medium' ? 'bg-yellow-500' : 'bg-gray-400'
                      }`}
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-sacred-500/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </SacredTooltip>
              );
            })}
          </div>

          {/* Rotation Indicators */}
          {autoRotate && filteredClients.length > 8 && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: Math.min(5, filteredClients.length) }).map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === (currentRotation % 5) 
                      ? 'bg-sacred-600 dark:bg-sacred-400 w-4' 
                      : 'bg-sacred-300 dark:bg-sacred-600'
                  }`}
                  onClick={() => setCurrentRotation(index * Math.floor(filteredClients.length / 5))}
                />
              ))}
            </div>
          )}
        </div>

        {/* Spiritual Mode Enhancements */}
        {spiritualMode && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
            <div className="absolute top-0 left-0 w-32 h-32 bg-sacred-200/10 rounded-full blur-xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-sacred-300/10 rounded-full blur-lg animate-pulse delay-1000" />
          </div>
        )}

        {/* Performance Metrics */}
        <div className="text-center mt-12 pt-8 border-t border-sacred-200 dark:border-sacred-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <div className="text-2xl font-bold text-sacred-900 dark:text-sacred-100">
                {validatedClients.length}+
              </div>
              <div className="text-sacred-600 dark:text-sacred-400">
                Ethical Partners
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sacred-900 dark:text-sacred-100">
                {Math.round(validatedClients.reduce((acc, client) => acc + client.years, 0) / validatedClients.length)}+
              </div>
              <div className="text-sacred-600 dark:text-sacred-400">
                Avg. Partnership Years
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sacred-900 dark:text-sacred-100">
                {Math.round(validatedClients.reduce((acc, client) => acc + client.ethicalScore, 0) / validatedClients.length)}%
              </div>
              <div className="text-sacred-600 dark:text-sacred-400">
                Avg. Ethical Score
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sacred-900 dark:text-sacred-100">
                {validatedClients.filter(c => c.culturalAlignment === 'high' || c.culturalAlignment === 'very-high').length}
              </div>
              <div className="text-sacred-600 dark:text-sacred-400">
                Cultural Alignment
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .client-logos-section {
          position: relative;
          background: linear-gradient(135deg, 
            rgba(249, 250, 251, 0.8) 0%,
            rgba(236, 253, 245, 0.6) 50%,
            rgba(249, 250, 251, 0.8) 100%
          );
        }

        .dark .client-logos-section {
          background: linear-gradient(135deg, 
            rgba(17, 24, 39, 0.8) 0%,
            rgba(6, 78, 59, 0.3) 50%,
            rgba(17, 24, 39, 0.8) 100%
          );
        }

        .sacred-spinner {
          animation: sacred-spin 1s linear infinite;
        }

        @keyframes sacred-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .sacred-logo-item {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .sacred-logo-item:hover {
          transform: translateY(-4px) scale(1.05);
        }

        /* Spiritual mode enhancements */
        [data-spiritual-element="client-showcase"] {
          position: relative;
        }

        .spiritual-mode [data-spiritual-element="client-showcase"]::before {
          content: '';
          position: absolute;
          top: -10px;
          left: -10px;
          right: -10px;
          bottom: -10px;
          background: linear-gradient(45deg, 
            transparent 0%,
            rgba(139, 92, 246, 0.1) 50%,
            transparent 100%
          );
          border-radius: 24px;
          animation: spiritual-glow 3s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes spiritual-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </section>
  );
};

export default React.memo(ClientLogos);