'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence,
  useScroll,
  useTransform 
} from 'framer-motion';
import { 
  Shield, 
  Award, 
  Users, 
  TrendingUp, 
  Globe,
  Filter,
  Search,
  Grid3X3,
  List,
  Clock,
  Star,
  Heart,
  Share2,
  Eye,
  Download,
  Play
} from 'lucide-react';

// Types
interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  featured: boolean;
  impactMetrics: {
    spiritualAlignment: number;
    communityReach: number;
    ethicalROI: number;
    legacyScore: number;
  };
  media: {
    images: string[];
    videos?: string[];
    mockups: string[];
  };
  caseStudy: {
    challenge: string;
    solution: string;
    results: string;
    testimonial?: {
      text: string;
      author: string;
      role: string;
    };
  };
  technicalStack: string[];
  awards?: string[];
  timeline: {
    start: string;
    end: string;
    duration: string;
  };
  client?: {
    name: string;
    logo: string;
    industry: string;
  };
}

interface PortfolioFilters {
  category: string;
  tags: string[];
  impactLevel: number;
  timeframe: string;
  featuredOnly: boolean;
}

// Mock data - In enterprise, this would come from API
const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'venture-001',
    title: 'Sacred Geometry Brand System',
    description: 'Complete brand identity for spiritual technology startup integrating ancient wisdom with modern design principles.',
    category: 'Brand Identity',
    tags: ['Sacred Geometry', 'AI Branding', 'Ethical Design', 'Spiritual Tech'],
    featured: true,
    impactMetrics: {
      spiritualAlignment: 95,
      communityReach: 87,
      ethicalROI: 92,
      legacyScore: 88
    },
    media: {
      images: ['/api/placeholder/800/600', '/api/placeholder/800/600', '/api/placeholder/800/600'],
      mockups: ['/api/placeholder/400/300', '/api/placeholder/400/300']
    },
    caseStudy: {
      challenge: 'Creating a brand that bridges ancient spiritual symbols with cutting-edge technology without cultural appropriation.',
      solution: 'Developed a proprietary sacred geometry system that respects cultural origins while enabling modern digital applications.',
      results: '300% increase in brand recognition while maintaining 100% cultural compliance across global markets.',
      testimonial: {
        text: 'The Chereka team delivered a brand system that truly honors our spiritual roots while pushing technological boundaries.',
        author: 'Dr. Maya Johnson',
        role: 'Founder, SpiritTech Innovations'
      }
    },
    technicalStack: ['Figma', 'Three.js', 'AI Color Engine', 'Sacred Symbolism Library'],
    awards: ['Ethical Design Award 2024', 'Spiritual Innovation Prize'],
    timeline: {
      start: '2024-01-15',
      end: '2024-03-20',
      duration: '2 months'
    },
    client: {
      name: 'SpiritTech Innovations',
      logo: '/api/placeholder/100/100',
      industry: 'Spiritual Technology'
    }
  },
  // Add more projects...
];

const CATEGORIES = [
  'All Projects',
  'Brand Identity',
  'Web Development',
  'Mobile Apps',
  'AI Solutions',
  'Spiritual Platforms',
  'Enterprise Systems'
];

const IMPACT_LEVELS = [
  { label: 'All Impact Levels', value: 0 },
  { label: 'High Impact (80%+)', value: 80 },
  { label: 'Medium Impact (60%+)', value: 60 },
  { label: 'Emerging Impact (40%+)', value: 40 }
];

const TIMEFRAMES = [
  'All Time',
  'Last 6 Months',
  '2024',
  '2023',
  'Legacy Projects'
];

export const PortfolioShowcaseScreen: React.FC = () => {
  const [filters, setFilters] = useState<PortfolioFilters>({
    category: 'All Projects',
    tags: [],
    impactLevel: 0,
    timeframe: 'All Time',
    featuredOnly: false
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry' | 'timeline'>('grid');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter projects based on current filters and search
  const filteredProjects = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter(project => {
      // Category filter
      if (filters.category !== 'All Projects' && project.category !== filters.category) {
        return false;
      }
      
      // Impact level filter
      if (filters.impactLevel > 0 && project.impactMetrics.spiritualAlignment < filters.impactLevel) {
        return false;
      }
      
      // Featured filter
      if (filters.featuredOnly && !project.featured) {
        return false;
      }
      
      // Search query
      if (searchQuery && !project.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !project.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))) {
        return false;
      }
      
      return true;
    });
  }, [filters, searchQuery]);

  // Scroll animations
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [0.8, 1]);

  // Handlers
  const handleFilterChange = useCallback((key: keyof PortfolioFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleProjectSelect = useCallback((project: PortfolioProject) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isModalOpen, handleCloseModal]);

  return (
    <div className="min-h-screen bg-sacred-white dark:bg-sacred-black">
      {/* Spiritual Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-sacred-white/80 dark:bg-sacred-black/80 backdrop-blur-lg border-b border-sacred-gold/20"
        style={{ opacity, scale }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4"
            >
              <Shield className="w-8 h-8 text-sacred-gold" />
              <div>
                <h1 className="text-2xl font-serif font-bold text-sacred-dark dark:text-sacred-light">
                  Sacred Portfolio
                </h1>
                <p className="text-sm text-sacred-gray dark:text-sacred-light/60">
                  {filteredProjects.length} projects showcasing spiritual innovation
                </p>
              </div>
            </motion.div>

            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="flex bg-sacred-light/10 dark:bg-sacred-dark/20 rounded-lg p-1">
                {[
                  { mode: 'grid' as const, icon: Grid3X3, label: 'Grid' },
                  { mode: 'masonry' as const, icon: List, label: 'Masonry' },
                  { mode: 'timeline' as const, icon: Clock, label: 'Timeline' }
                ].map(({ mode, icon: Icon, label }) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`p-2 rounded-md transition-all ${
                      viewMode === mode
                        ? 'bg-sacred-gold text-sacred-dark'
                        : 'text-sacred-gray hover:text-sacred-gold'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Filters Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="bg-sacred-light/5 dark:bg-sacred-dark/10 rounded-2xl p-6 border border-sacred-gold/10">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                {/* Search */}
                <div className="lg:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sacred-gray w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search projects, tags, technologies..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-sacred-white dark:bg-sacred-dark border border-sacred-gold/20 rounded-lg focus:ring-2 focus:ring-sacred-gold focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="px-4 py-3 bg-sacred-white dark:bg-sacred-dark border border-sacred-gold/20 rounded-lg focus:ring-2 focus:ring-sacred-gold focus:border-transparent transition-all"
                >
                  {CATEGORIES.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                {/* Impact Level Filter */}
                <select
                  value={filters.impactLevel}
                  onChange={(e) => handleFilterChange('impactLevel', Number(e.target.value))}
                  className="px-4 py-3 bg-sacred-white dark:bg-sacred-dark border border-sacred-gold/20 rounded-lg focus:ring-2 focus:ring-sacred-gold focus:border-transparent transition-all"
                >
                  {IMPACT_LEVELS.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>

                {/* Featured Toggle */}
                <label className="flex items-center justify-center space-x-2 bg-sacred-white dark:bg-sacred-dark border border-sacred-gold/20 rounded-lg px-4 py-3 cursor-pointer hover:bg-sacred-gold/5 transition-all">
                  <input
                    type="checkbox"
                    checked={filters.featuredOnly}
                    onChange={(e) => handleFilterChange('featuredOnly', e.target.checked)}
                    className="rounded text-sacred-gold focus:ring-sacred-gold"
                  />
                  <span className="text-sm font-medium">Featured Only</span>
                  <Star className="w-4 h-4 text-sacred-gold" />
                </label>
              </div>
            </div>
          </motion.section>

          {/* Projects Grid */}
          <motion.section
            layout
            className={`${
              viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8' :
              viewMode === 'masonry' ? 'columns-1 md:columns-2 xl:columns-3 gap-8 space-y-8' :
              'space-y-12 max-w-4xl mx-auto'
            }`}
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  viewMode={viewMode}
                  index={index}
                  onSelect={handleProjectSelect}
                />
              ))}
            </AnimatePresence>
          </motion.section>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-sacred-light/10 dark:bg-sacred-dark/20 rounded-full flex items-center justify-center">
                <Filter className="w-10 h-10 text-sacred-gray" />
              </div>
              <h3 className="text-xl font-serif font-bold text-sacred-dark dark:text-sacred-light mb-2">
                No projects found
              </h3>
              <p className="text-sacred-gray dark:text-sacred-light/60 mb-6">
                Try adjusting your filters or search terms
              </p>
              <button
                onClick={() => {
                  setFilters({
                    category: 'All Projects',
                    tags: [],
                    impactLevel: 0,
                    timeframe: 'All Time',
                    featuredOnly: false
                  });
                  setSearchQuery('');
                }}
                className="px-6 py-3 bg-sacred-gold text-sacred-dark rounded-lg hover:bg-sacred-gold/90 transition-colors font-medium"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </main>

      {/* Project Modal */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Project Card Component
interface ProjectCardProps {
  project: PortfolioProject;
  viewMode: 'grid' | 'masonry' | 'timeline';
  index: number;
  onSelect: (project: PortfolioProject) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, viewMode, index, onSelect }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.1,
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className={`
        group cursor-pointer bg-sacred-white dark:bg-sacred-dark rounded-2xl overflow-hidden border border-sacred-gold/10
        ${viewMode === 'masonry' ? 'break-inside-avoid' : ''}
        shadow-lg hover:shadow-2xl transition-all duration-500
      `}
      onClick={() => onSelect(project)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-sacred-light/5">
        <div className="aspect-video relative">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-sacred-light/10 dark:bg-sacred-dark/20 animate-pulse" />
          )}
          <img
            src={project.media.images[0]}
            alt={project.title}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-sacred-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-4 left-4">
              <div className="flex items-center space-x-1 bg-sacred-gold text-sacred-dark px-3 py-1 rounded-full text-sm font-medium">
                <Star className="w-3 h-3 fill-current" />
                <span>Featured</span>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex space-x-2">
              <button className="p-2 bg-sacred-white/20 backdrop-blur-sm rounded-full hover:bg-sacred-white/30 transition-colors">
                <Heart className="w-4 h-4 text-sacred-light" />
              </button>
              <button className="p-2 bg-sacred-white/20 backdrop-blur-sm rounded-full hover:bg-sacred-white/30 transition-colors">
                <Share2 className="w-4 h-4 text-sacred-light" />
              </button>
            </div>
          </div>

          {/* Impact Metrics Preview */}
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <div className="grid grid-cols-4 gap-2">
              {Object.entries(project.impactMetrics).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="text-xs text-sacred-light/80 mb-1 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                  <div className="text-sm font-bold text-sacred-light">
                    {value}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category & Tags */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-sacred-gold uppercase tracking-wide">
            {project.category}
          </span>
          <div className="flex items-center space-x-1 text-sacred-gray">
            <Eye className="w-3 h-3" />
            <span className="text-xs">View</span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="font-serif text-xl font-bold text-sacred-dark dark:text-sacred-light mb-2 line-clamp-2">
          {project.title}
        </h3>
        <p className="text-sacred-gray dark:text-sacred-light/60 text-sm line-clamp-3 mb-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 bg-sacred-light/10 dark:bg-sacred-dark/20 text-xs text-sacred-gray rounded-md"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-1 bg-sacred-light/10 dark:bg-sacred-dark/20 text-xs text-sacred-gray rounded-md">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Client & Timeline */}
        <div className="flex items-center justify-between text-xs text-sacred-gray dark:text-sacred-light/60">
          {project.client && (
            <div className="flex items-center space-x-2">
              <img
                src={project.client.logo}
                alt={project.client.name}
                className="w-4 h-4 rounded"
              />
              <span>{project.client.name}</span>
            </div>
          )}
          <span>{project.timeline.duration}</span>
        </div>
      </div>
    </motion.article>
  );
};

// Project Modal Component
interface ProjectModalProps {
  project: PortfolioProject;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Overlay */}
      <motion.div
        variants={overlayVariants}
        className="absolute inset-0 bg-sacred-dark/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <motion.div
        variants={modalVariants}
        className="relative bg-sacred-white dark:bg-sacred-dark rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        <div className="flex flex-col lg:flex-row h-full">
          {/* Image Gallery */}
          <div className="lg:w-1/2 relative">
            <div className="aspect-square lg:aspect-auto lg:h-full relative">
              {!imageLoaded && (
                <div className="absolute inset-0 bg-sacred-light/10 dark:bg-sacred-dark/20 animate-pulse" />
              )}
              <img
                src={project.media.images[activeImage]}
                alt={project.title}
                onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                } transition-opacity duration-500`}
              />
            </div>

            {/* Image Navigation */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex space-x-2 overflow-x-auto">
                {project.media.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg border-2 transition-all ${
                      activeImage === index
                        ? 'border-sacred-gold'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="w-full h-full object-cover rounded-md"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-sacred-white/20 backdrop-blur-sm rounded-full hover:bg-sacred-white/30 transition-colors"
            >
              <svg className="w-6 h-6 text-sacred-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="lg:w-1/2 p-8 overflow-y-auto">
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-sacred-gold text-sacred-dark rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                    {project.featured && (
                      <div className="flex items-center space-x-1 px-3 py-1 bg-sacred-gold/20 text-sacred-gold rounded-full text-sm">
                        <Star className="w-3 h-3 fill-current" />
                        <span>Featured</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {project.awards?.map((award, index) => (
                      <div key={index} className="flex items-center space-x-1 px-2 py-1 bg-sacred-light/10 dark:bg-sacred-dark/20 rounded text-xs">
                        <Award className="w-3 h-3 text-sacred-gold" />
                        <span>{award}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <h2 className="font-serif text-3xl font-bold text-sacred-dark dark:text-sacred-light mb-4">
                  {project.title}
                </h2>
                
                <p className="text-lg text-sacred-gray dark:text-sacred-light/60 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Impact Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-y border-sacred-gold/10">
                {Object.entries(project.impactMetrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-2xl font-bold text-sacred-gold mb-1">
                      {value}%
                    </div>
                    <div className="text-xs text-sacred-gray dark:text-sacred-light/60 uppercase tracking-wide">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Case Study */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-sacred-dark dark:text-sacred-light">
                  Case Study
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-sacred-gold mb-2">Challenge</h4>
                    <p className="text-sacred-gray dark:text-sacred-light/60">
                      {project.caseStudy.challenge}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sacred-gold mb-2">Solution</h4>
                    <p className="text-sacred-gray dark:text-sacred-light/60">
                      {project.caseStudy.solution}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sacred-gold mb-2">Results</h4>
                    <p className="text-sacred-gray dark:text-sacred-light/60">
                      {project.caseStudy.results}
                    </p>
                  </div>
                </div>

                {/* Testimonial */}
                {project.caseStudy.testimonial && (
                  <div className="bg-sacred-light/5 dark:bg-sacred-dark/10 rounded-xl p-4 border border-sacred-gold/10">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 bg-sacred-gold rounded-full self-stretch" />
                      <div>
                        <p className="text-sacred-gray dark:text-sacred-light/60 italic mb-2">
                          "{project.caseStudy.testimonial.text}"
                        </p>
                        <div className="text-sm">
                          <div className="font-medium text-sacred-dark dark:text-sacred-light">
                            {project.caseStudy.testimonial.author}
                          </div>
                          <div className="text-sacred-gray dark:text-sacred-light/60">
                            {project.caseStudy.testimonial.role}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Stack */}
              <div>
                <h4 className="font-medium text-sacred-gold mb-3">Technical Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technicalStack.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-sacred-light/10 dark:bg-sacred-dark/20 text-sacred-gray rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-6">
                <button className="flex-1 bg-sacred-gold text-sacred-dark py-3 px-6 rounded-lg hover:bg-sacred-gold/90 transition-colors font-medium flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download Case Study</span>
                </button>
                <button className="flex-1 border border-sacred-gold text-sacred-gold py-3 px-6 rounded-lg hover:bg-sacred-gold/10 transition-colors font-medium">
                  Similar Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PortfolioShowcaseScreen;