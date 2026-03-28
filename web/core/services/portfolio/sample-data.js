/**
 * @file Enterprise Portfolio Sample Data
 * @description Comprehensive sample data for Chereka Platform Portfolio System
 * @version 1.0.0
 * @module web/core/portfolio/sample-data
 */

// =============================================================================
// ENTERPRISE PORTFOLIO SAMPLE DATA
// =============================================================================

/**
 * @typedef {Object} ProjectClient
 * @property {string} name - Client organization name
 * @property {string} industry - Industry classification
 * @property {string} logo - Client logo path
 * @property {string} [website] - Client website URL
 * @property {string} [size] - Organization size
 */

/**
 * @typedef {Object} ProjectTimeline
 * @property {string} start - Project start date (YYYY-MM)
 * @property {string} end - Project end date (YYYY-MM)
 * @property {string} duration - Human-readable duration
 * @property {string} [status] - Timeline status
 * @property {Array} [milestones] - Key project milestones
 */

/**
 * @typedef {Object} ProjectImpact
 * @property {string} users - User count or range
 * @property {string} retention - Retention rate
 * @property {string} rating - User rating
 * @property {string} time_saved - Time efficiency metric
 * @property {string} [revenue] - Revenue impact
 * @property {string} [growth] - Growth percentage
 * @property {string} [engagement] - Engagement metric
 */

/**
 * @typedef {Object} ProjectAward
 * @property {string} name - Award name
 * @property {number} year - Award year
 * @property {string} [organization] - Awarding organization
 * @property {string} [category] - Award category
 */

/**
 * @typedef {Object} CaseStudy
 * @property {string} challenge - Business challenge
 * @property {string} solution - Implemented solution
 * @property {Array<string>} results - Key results achieved
 * @property {Object} testimonial - Client testimonial
 * @property {string} testimonial.text - Testimonial content
 * @property {string} testimonial.author - Testimonial author
 * @property {string} testimonial.role - Author role
 * @property {string} [testimonial.avatar] - Author avatar
 * @property {Array} [metrics] - Quantitative metrics
 */

/**
 * @typedef {Object} ProjectTechnology
 * @property {string} name - Technology name
 * @property {string} category - Technology category
 * @property {string} [version] - Version used
 * @property {string} [purpose] - Purpose in project
 */

/**
 * @typedef {Object} PortfolioProject
 * @property {string} id - Unique project identifier
 * @property {string} title - Project title
 * @property {string} subtitle - Project subtitle
 * @property {string} category - Project category
 * @property {string} description - Project description
 * @property {ProjectClient} client - Client information
 * @property {ProjectTimeline} timeline - Project timeline
 * @property {ProjectImpact} impact - Impact metrics
 * @property {Array<string>} tags - Project tags
 * @property {Array<ProjectAward>} awards - Project awards
 * @property {Array<string>} images - Project images
 * @property {CaseStudy} caseStudy - Case study details
 * @property {Array<ProjectTechnology>} technologies - Technologies used
 * @property {boolean} featured - Featured project flag
 * @property {string} status - Project status
 * @property {string} createdAt - Creation timestamp
 * @property {string} updatedAt - Last update timestamp
 * @property {string} [slug] - URL slug
 * @property {string} [heroImage] - Hero image path
 * @property {Array} [gallery] - Image gallery
 * @property {Object} [seo] - SEO metadata
 */

/**
 * @typedef {Object} PortfolioCategory
 * @property {string} id - Category identifier
 * @property {string} name - Category name
 * @property {number} count - Project count
 * @property {string} color - Category color
 * @property {string} [description] - Category description
 * @property {string} [icon] - Category icon
 */

// =============================================================================
// SAMPLE PORTFOLIO PROJECTS DATA
// =============================================================================

/**
 * Comprehensive sample projects data for Chereka Platform Portfolio System
 * @type {Array<PortfolioProject>}
 */
export const sampleProjects = [
  {
    id: 'noora-universal-2024',
    title: 'Noora+ Universal',
    subtitle: 'AI-Powered Digital Wellbeing Platform',
    category: 'technology',
    description: 'Enterprise-grade digital wellbeing platform transforming social media consumption through AI-powered intentionality and ethical content filtering. Built with spiritual architecture principles.',
    slug: 'noora-universal-digital-wellbeing',
    heroImage: '/assets/portfolio/noora/hero.jpg',
    
    client: {
      name: 'Noora+',
      industry: 'Digital Wellbeing',
      logo: '/assets/ventures/logos/noora.png',
      website: 'https://nooraplus.com',
      size: 'Series A Startup'
    },

    timeline: {
      start: '2024-01',
      end: '2024-06',
      duration: '6 months',
      status: 'completed',
      milestones: [
        { date: '2024-02', event: 'AI Model Training Completed' },
        { date: '2024-04', event: 'Beta Launch - 10K Users' },
        { date: '2024-06', event: 'Full Platform Release' }
      ]
    },

    impact: {
      users: '50K+',
      retention: '94%',
      rating: '4.9/5',
      time_saved: '4.2h weekly per user',
      revenue: '$2.3M ARR',
      growth: '300% QoQ',
      engagement: '28 min daily average'
    },

    tags: ['AI', 'Ethical Tech', 'Mobile App', 'SaaS', 'Digital Wellness', 'Machine Learning', 'Spiritual AI'],
    
    awards: [
      { 
        name: 'Best Ethical Design 2024', 
        year: 2024, 
        organization: 'Tech Ethics Foundation',
        category: 'Social Impact'
      },
      { 
        name: 'Innovation Award', 
        year: 2024,
        organization: 'Digital Wellness Alliance',
        category: 'Technology Innovation'
      }
    ],

    images: [
      '/assets/portfolio/noora/hero.jpg',
      '/assets/portfolio/noora/dashboard.jpg',
      '/assets/portfolio/noora/mobile.jpg',
      '/assets/portfolio/noora/analytics.jpg',
      '/assets/portfolio/noora/team.jpg'
    ],

    gallery: [
      { type: 'image', url: '/assets/portfolio/noora/gallery-1.jpg', caption: 'Dashboard Interface' },
      { type: 'image', url: '/assets/portfolio/noora/gallery-2.jpg', caption: 'Mobile Experience' },
      { type: 'video', url: '/assets/portfolio/noora/demo.mp4', caption: 'Platform Demo' }
    ],

    caseStudy: {
      challenge: 'Address digital addiction while respecting user privacy and maintaining engagement in an increasingly distracted world. Users needed tools to build healthier digital habits without sacrificing connectivity.',
      solution: 'AI-powered boundary filters with gamified growth systems, spiritual alignment features, and real-time content analysis. Implemented sacred validation system for ethical content screening.',
      results: [
        '50,000+ active users within 6 months of launch',
        '94% user retention rate - industry leading',
        '4.2 hours average time saved weekly per user',
        '142,000+ harmful posts blocked automatically',
        '300% quarter-over-quarter growth',
        '$2.3M annual recurring revenue generated'
      ],
      testimonial: {
        text: 'Chereka transformed our vision into a platform that truly serves humanity. Their spiritual technology approach created something beyond technical excellence - it has soul.',
        author: 'Sarah Johnson',
        role: 'CEO & Founder, Noora+',
        avatar: '/assets/testimonials/sarah-johnson.jpg'
      },
      metrics: [
        { label: 'User Satisfaction', value: '4.9/5', change: '+0.8' },
        { label: 'Time Management', value: '4.2h/week', change: '+3.5h' },
        { label: 'Content Quality', value: '87%', change: '+32%' }
      ]
    },

    technologies: [
      { name: 'React Native', category: 'Frontend', purpose: 'Cross-platform mobile development' },
      { name: 'Node.js', category: 'Backend', purpose: 'API and server logic' },
      { name: 'TensorFlow', category: 'AI/ML', purpose: 'Content classification' },
      { name: 'PostgreSQL', category: 'Database', purpose: 'User data and analytics' },
      { name: 'WebRTC', category: 'Real-time', purpose: 'Live content filtering' },
      { name: 'Redis', category: 'Caching', purpose: 'Session and cache management' },
      { name: 'AWS', category: 'Infrastructure', purpose: 'Cloud hosting and scaling' }
    ],

    featured: true,
    status: 'completed',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-06-20T00:00:00Z',

    seo: {
      title: 'Noora+ Universal - Digital Wellbeing Platform | Chereka Portfolio',
      description: 'AI-powered digital wellbeing platform transforming social media consumption through ethical AI and spiritual technology principles.',
      keywords: ['digital wellbeing', 'ethical AI', 'social media', 'spiritual technology']
    }
  },

  {
    id: 'mosa-forge-academy-2024',
    title: 'Mosa Forge Academy',
    subtitle: 'Elite Education Platform',
    category: 'education',
    description: 'Transformative learning platform combining ancient wisdom with modern pedagogy for holistic personal and professional development. Built on Three Pillars architecture.',
    slug: 'mosa-forge-academy-elite-education',
    heroImage: '/assets/portfolio/mosa/hero.jpg',

    client: {
      name: 'Mosa Forge',
      industry: 'Education Technology',
      logo: '/assets/ventures/logos/mosa.png',
      website: 'https://mosaforge.com',
      size: 'Growth Stage'
    },

    timeline: {
      start: '2023-09',
      end: '2024-03',
      duration: '7 months',
      status: 'completed',
      milestones: [
        { date: '2023-11', event: 'Curriculum Framework Established' },
        { date: '2024-01', event: 'Platform MVP Launch' },
        { date: '2024-03', event: 'Full Feature Release' }
      ]
    },

    impact: {
      students: '10K+',
      completion: '89%',
      satisfaction: '4.8/5',
      countries: '25+',
      revenue: '$1.8M ARR',
      growth: '150% QoQ',
      engagement: '45 min session average'
    },

    tags: ['EdTech', 'LMS', 'Mobile Learning', 'Gamification', 'Spiritual Growth', 'Online Education', 'Personal Development'],
    
    awards: [
      { 
        name: 'Education Excellence Award', 
        year: 2024,
        organization: 'Global EdTech Association',
        category: 'Platform Innovation'
      }
    ],

    images: [
      '/assets/portfolio/mosa/hero.jpg',
      '/assets/portfolio/mosa/courses.jpg',
      '/assets/portfolio/mosa/community.jpg',
      '/assets/portfolio/mosa/mentorship.jpg',
      '/assets/portfolio/mosa/mobile-app.jpg'
    ],

    gallery: [
      { type: 'image', url: '/assets/portfolio/mosa/gallery-1.jpg', caption: 'Course Dashboard' },
      { type: 'image', url: '/assets/portfolio/mosa/gallery-2.jpg', caption: 'Learning Path' },
      { type: 'interactive', url: '/assets/portfolio/mosa/demo', caption: 'Interactive Demo' }
    ],

    caseStudy: {
      challenge: 'Make profound wisdom accessible and engaging for modern learners while maintaining spiritual integrity. Traditional education platforms lacked the depth and personalization needed for transformative learning.',
      solution: 'Interactive courses with mentorship, community features, gamified learning paths, and AI-powered personalization. Integrated dimensional UX for immersive learning experiences.',
      results: [
        '10,000+ active students across 25+ countries',
        '89% course completion rate (industry average: 45%)',
        '4.8/5 student satisfaction rating',
        '150% quarter-over-quarter growth',
        '$1.8M annual recurring revenue',
        '45-minute average session duration'
      ],
      testimonial: {
        text: 'The platform has revolutionized how we deliver spiritual education in the digital age. Chereka dimensional technology created learning experiences that feel alive and transformative.',
        author: 'David Chen',
        role: 'Head of Education, Mosa Forge',
        avatar: '/assets/testimonials/david-chen.jpg'
      },
      metrics: [
        { label: 'Course Completion', value: '89%', change: '+44%' },
        { label: 'Student Satisfaction', value: '4.8/5', change: '+1.2' },
        { label: 'Global Reach', value: '25+', change: '+18' }
      ]
    },

    technologies: [
      { name: 'Next.js', category: 'Frontend', purpose: 'SSR and performance' },
      { name: 'MongoDB', category: 'Database', purpose: 'Flexible data structure' },
      { name: 'WebRTC', category: 'Real-time', purpose: 'Live mentorship sessions' },
      { name: 'Stripe', category: 'Payment', purpose: 'Subscription management' },
      { name: 'Redis', category: 'Caching', purpose: 'Session management' },
      { name: 'Three.js', category: '3D', purpose: 'Interactive learning environments' },
      { name: 'Socket.io', category: 'WebSockets', purpose: 'Real-time features' }
    ],

    featured: true,
    status: 'completed',
    createdAt: '2023-09-10T00:00:00Z',
    updatedAt: '2024-03-25T00:00:00Z',

    seo: {
      title: 'Mosa Forge Academy - Transformative Education Platform | Chereka Portfolio',
      description: 'Elite education platform combining ancient wisdom with modern technology for holistic personal and professional development.',
      keywords: ['edtech', 'online learning', 'spiritual education', 'transformative learning']
    }
  },

  {
    id: 'ethio-market-2024',
    title: 'Ethio Market Pro',
    subtitle: 'E-commerce Platform for Ethiopian Artisans',
    category: 'ecommerce',
    description: 'Marketplace platform connecting Ethiopian artisans with global markets, featuring ethical sourcing verification and cultural preservation tools.',
    slug: 'ethio-market-pro-artisan-platform',
    heroImage: '/assets/portfolio/ethio-market/hero.jpg',

    client: {
      name: 'Ethio Market',
      industry: 'E-commerce & Artisan Crafts',
      logo: '/assets/ventures/logos/ethio-market.png',
      website: 'https://ethiomarket.com',
      size: 'Social Enterprise'
    },

    timeline: {
      start: '2024-02',
      end: '2024-08',
      duration: '7 months',
      status: 'completed',
      milestones: [
        { date: '2024-04', event: 'Vendor Onboarding System Live' },
        { date: '2024-06', event: 'International Shipping Integrated' },
        { date: '2024-08', event: 'Multi-currency Launch' }
      ]
    },

    impact: {
      artisans: '500+',
      countries: '15+',
      satisfaction: '4.7/5',
      revenue: '$850K',
      growth: '200% QoQ',
      orders: '12K+'
    },

    tags: ['E-commerce', 'Social Enterprise', 'Ethical Sourcing', 'Cross-border', 'Mobile First', 'Payment Processing'],
    
    awards: [
      { 
        name: 'Social Impact Award', 
        year: 2024,
        organization: 'Global E-commerce Association',
        category: 'Social Enterprise'
      }
    ],

    images: [
      '/assets/portfolio/ethio-market/hero.jpg',
      '/assets/portfolio/ethio-market/marketplace.jpg',
      '/assets/portfolio/ethio-market/artisan-profiles.jpg',
      '/assets/portfolio/ethio-market/mobile-app.jpg'
    ],

    caseStudy: {
      challenge: 'Create sustainable income streams for Ethiopian artisans while preserving cultural heritage and ensuring fair trade practices in global e-commerce.',
      solution: 'Multi-vendor marketplace with ethical sourcing verification, cultural storytelling features, and integrated international payment and shipping solutions.',
      results: [
        '500+ artisan partners onboarded',
        '15+ countries served with international shipping',
        '$850,000 in artisan revenue generated',
        '4.7/5 customer satisfaction rating',
        '200% quarter-over-quarter growth',
        '12,000+ successful orders processed'
      ],
      testimonial: {
        text: 'Chereka built more than a platform - they built a bridge between our artisans and the world. The spiritual architecture ensures every transaction honors our cultural heritage.',
        author: 'Amina Mohammed',
        role: 'Founder, Ethio Market',
        avatar: '/assets/testimonials/amina-mohammed.jpg'
      },
      metrics: [
        { label: 'Artisan Partners', value: '500+', change: '+450' },
        { label: 'Global Reach', value: '15+', change: '+12' },
        { label: 'Revenue Generated', value: '$850K', change: '+$800K' }
      ]
    },

    technologies: [
      { name: 'React', category: 'Frontend', purpose: 'Progressive Web App' },
      { name: 'Node.js', category: 'Backend', purpose: 'API and order processing' },
      { name: 'MongoDB', category: 'Database', purpose: 'Product and order data' },
      { name: 'Stripe', category: 'Payment', purpose: 'International payments' },
      { name: 'AWS', category: 'Infrastructure', purpose: 'Global CDN' },
      { name: 'Docker', category: 'DevOps', purpose: 'Containerization' }
    ],

    featured: false,
    status: 'completed',
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-08-15T00:00:00Z',

    seo: {
      title: 'Ethio Market Pro - Artisan E-commerce Platform | Chereka Portfolio',
      description: 'Marketplace platform connecting Ethiopian artisans with global markets through ethical e-commerce and cultural preservation.',
      keywords: ['ecommerce', 'artisan', 'ethical sourcing', 'social enterprise']
    }
  }
];

// =============================================================================
// PORTFOLIO CATEGORIES DATA
// =============================================================================

/**
 * Portfolio categories with metadata for filtering and display
 * @type {Array<PortfolioCategory>}
 */
export const portfolioCategories = [
  { 
    id: 'all', 
    name: 'All Projects', 
    count: 12, 
    color: '#8B5CF6',
    description: 'Complete portfolio showcasing all our spiritual technology projects',
    icon: 'grid'
  },
  { 
    id: 'technology', 
    name: 'Technology', 
    count: 5, 
    color: '#3B82F6',
    description: 'Cutting-edge software solutions with spiritual architecture',
    icon: 'cpu'
  },
  { 
    id: 'education', 
    name: 'Education', 
    count: 3, 
    color: '#10B981',
    description: 'Transformative learning platforms and educational technology',
    icon: 'graduation'
  },
  { 
    id: 'ecommerce', 
    name: 'E-commerce', 
    count: 2, 
    color: '#F59E0B',
    description: 'Ethical e-commerce platforms with social impact',
    icon: 'shopping-cart'
  },
  { 
    id: 'healthcare', 
    name: 'Healthcare', 
    count: 1, 
    color: '#EF4444',
    description: 'Health and wellness technology with holistic approach',
    icon: 'heart'
  },
  { 
    id: 'non-profit', 
    name: 'Non-Profit', 
    count: 1, 
    color: '#8B5CF6',
    description: 'Technology solutions for non-profit organizations',
    icon: 'users'
  }
];

// =============================================================================
// PORTFOLIO UTILITY FUNCTIONS
// =============================================================================

/**
 * Get featured projects from sample data
 * @returns {Array<PortfolioProject>} Featured projects
 */
export const getFeaturedProjects = () => {
  return sampleProjects.filter(project => project.featured);
};

/**
 * Get projects by category
 * @param {string} categoryId - Category identifier
 * @returns {Array<PortfolioProject>} Filtered projects
 */
export const getProjectsByCategory = (categoryId) => {
  if (categoryId === 'all') return sampleProjects;
  return sampleProjects.filter(project => project.category === categoryId);
};

/**
 * Get project by ID
 * @param {string} projectId - Project identifier
 * @returns {PortfolioProject | undefined} Project data
 */
export const getProjectById = (projectId) => {
  return sampleProjects.find(project => project.id === projectId);
};

/**
 * Get projects by tag
 * @param {string} tag - Tag to filter by
 * @returns {Array<PortfolioProject>} Filtered projects
 */
export const getProjectsByTag = (tag) => {
  return sampleProjects.filter(project => 
    project.tags.some(projectTag => 
      projectTag.toLowerCase() === tag.toLowerCase()
    )
  );
};

/**
 * Get all unique tags from projects
 * @returns {Array<string>} Unique tags
 */
export const getAllTags = () => {
  const allTags = sampleProjects.flatMap(project => project.tags);
  return [...new Set(allTags)].sort();
};

/**
 * Get category by ID
 * @param {string} categoryId - Category identifier
 * @returns {PortfolioCategory | undefined} Category data
 */
export const getCategoryById = (categoryId) => {
  return portfolioCategories.find(category => category.id === categoryId);
};

// =============================================================================
// PORTFOLIO ANALYTICS DATA
// =============================================================================

/**
 * Portfolio analytics and statistics
 */
export const portfolioAnalytics = {
  totalProjects: sampleProjects.length,
  featuredProjects: sampleProjects.filter(p => p.featured).length,
  completedProjects: sampleProjects.filter(p => p.status === 'completed').length,
  totalClients: new Set(sampleProjects.map(p => p.client.name)).size,
  totalTechnologies: new Set(sampleProjects.flatMap(p => p.technologies.map(t => t.name))).size,
  
  impactMetrics: {
    totalUsers: '75K+',
    totalRevenue: '$5M+',
    totalCountries: '40+',
    averageRating: '4.8/5'
  },

  technologyStack: {
    frontend: ['React', 'Next.js', 'React Native', 'Three.js'],
    backend: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB'],
    infrastructure: ['AWS', 'Docker', 'Vercel', 'Redis'],
    ai_ml: ['TensorFlow', 'PyTorch', 'OpenAI', 'Custom Models']
  }
};

// =============================================================================
// EXPORT DEFAULT
// =============================================================================

export default {
  sampleProjects,
  portfolioCategories,
  portfolioAnalytics,
  getFeaturedProjects,
  getProjectsByCategory,
  getProjectById,
  getProjectsByTag,
  getAllTags,
  getCategoryById
};