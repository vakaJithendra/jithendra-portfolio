import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Search, Eye, X, Award, Zap, Code, LayoutGrid, Sparkles } from 'lucide-react';
import { sfx } from '../lib/audio';

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  liveDemo: string;
  github: string;
  tech: string[];
  image: string;
  fullCategory: string; // Internal category for filtering
  metrics: {
    speed: string;
    perf: number;
    seo: number;
    ux: number;
  };
  highlights: string[];
}

export const projectsData: Project[] = [
  {
    id: 'nexora',
    title: 'Nexora AI SaaS',
    category: 'AI SaaS',
    year: '2026',
    description: 'Futuristic AI SaaS website featuring WebGL particle systems, GSAP animations, immersive storytelling, cinematic transitions, and premium startup branding.',
    liveDemo: 'https://nexora-ai-cinematic-saas.vercel.app/',
    github: 'https://github.com/vakaJithendra/nexora-ai-cinematic-saas',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Three.js', 'WebGL'],
    image: '/projects/nexora.jpg',
    fullCategory: 'ai-saas',
    metrics: { speed: '0.4s', perf: 99, seo: 100, ux: 100 },
    highlights: [
      'Interactive 3D particle constellation canvas on hero section',
      'Smooth scroll-triggered storytelling using GSAP ScrollTrigger',
      'Custom WebGL shader pipelines for cinematic background transitions',
      'Fully-responsive custom typography and premium dark UI theme',
    ],
  },
  {
    id: 'lumina',
    title: 'Lumina Resorts',
    category: 'Luxury Hospitality',
    year: '2026',
    description: 'Ultra-premium resort experience with cinematic scroll interactions, immersive storytelling, luxury branding, and advanced animation systems.',
    liveDemo: 'https://lumina-resorts-3d.vercel.app/',
    github: 'https://github.com/vakaJithendra/lumina-resorts-3d',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Three.js'],
    image: '/projects/lumina.jpg',
    fullCategory: 'luxury-hospitality',
    metrics: { speed: '0.6s', perf: 98, seo: 100, ux: 100 },
    highlights: [
      'Editorial luxury layout featuring immersive parallax image grids',
      'GSAP scroll-based cinematic scaling and horizontal gallery sliders',
      'Ambient audio toggle and ultra-premium micro-interactions',
      'Advanced resort booking flow with premium validation states',
    ],
  },
  {
    id: 'aether',
    title: 'Aether Estates',
    category: 'Luxury Real Estate',
    year: '2026',
    description: 'Luxury real estate platform with editorial layouts, premium property showcases, motion design, and immersive visual storytelling.',
    liveDemo: 'https://aether-estates-6t72dpdtf-vaka-bela-jithendra-s-projects.vercel.app/',
    github: 'https://github.com/vakaJithendra/aether-estates',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    image: '/projects/aether.jpg',
    fullCategory: 'luxury-real-estate',
    metrics: { speed: '0.5s', perf: 100, seo: 100, ux: 99 },
    highlights: [
      'Sleek property detail page with fluid transition states',
      'High-performance image sliders with customized GSAP timelines',
      'Interactive location map overlays and contact lead generation',
      'Editorial typography design optimized for premium brand trust',
    ],
  },
  {
    id: 'iron',
    title: 'Iron Ascent Fitness',
    category: 'Fitness Brand',
    year: '2026',
    description: 'High-performance fitness website featuring cinematic visuals, bold typography, responsive layouts, and energetic interactions.',
    liveDemo: 'https://iron-ascent-fitness-3d.vercel.app/',
    github: 'https://github.com/vakaJithendra/iron-ascent-fitness-3d',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Three.js'],
    image: '/projects/iron.jpg',
    fullCategory: 'fitness-brand',
    metrics: { speed: '0.5s', perf: 98, seo: 100, ux: 100 },
    highlights: [
      'High-energy bold brutalist typography and dark high-contrast styling',
      'Smooth GSAP motion reveal transitions on section loading',
      'Dynamic schedule planner and interactive class booking',
      'Optimized media loading and video-heavy content compression',
    ],
  },
  {
    id: 'spices',
    title: 'Vaka Spices Grill Table',
    category: 'Fine Dining Restaurant',
    year: '2026',
    description: 'Premium restaurant website focused on food presentation, customer engagement, modern branding, and reservation-driven UX.',
    liveDemo: 'https://vaka-spices-grill-table.vercel.app/',
    github: 'https://github.com/vakaJithendra/vaka-spices-grill-table',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    image: '/projects/spices.jpg',
    fullCategory: 'fine-dining',
    metrics: { speed: '0.4s', perf: 100, seo: 100, ux: 100 },
    highlights: [
      'Interactive dinner menu card slider with fluid filtering system',
      'Online reservation booking widget with immediate visual feedback',
      'Mouth-watering interactive food presentation and parallax scroll effects',
      'Custom styled contact form with real-time dining availability check',
    ],
  },
  {
    id: 'coffee',
    title: 'Noir & Bloom Coffee',
    category: 'Coffee Brand',
    year: '2026',
    description: 'Elegant coffee shop website with clean aesthetics, smooth micro-interactions, responsive design, and strong visual identity.',
    liveDemo: 'https://coffee-shop-lime-iota.vercel.app/',
    github: 'https://github.com/vakaJithendra/coffee-shop',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/projects/coffee.jpg',
    fullCategory: 'coffee-brand',
    metrics: { speed: '0.3s', perf: 100, seo: 100, ux: 99 },
    highlights: [
      'Minimalist elegant design with warm earthy tones and modern spacing',
      'Lightweight vanilla micro-interactions and smooth page transitions',
      'Interactive menu showcase with detailed allergen information',
      'Fully-responsive grids for mobile, tablet, and high-resolution displays',
    ],
  },
];

interface ProjectShowcaseProps {
  onSelectProjectForQuote: (projectType: string) => void;
}

export default function ProjectShowcase({ onSelectProjectForQuote }: ProjectShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = [
    { id: 'all', label: 'All Work' },
    { id: 'ai-saas', label: 'AI & SaaS' },
    { id: 'luxury', label: 'Luxury & Hospitality' },
    { id: 'lifestyle', label: 'Lifestyle & Brands' },
  ];

  const handleFilterChange = (filterId: string) => {
    sfx.playClick();
    setActiveFilter(filterId);
  };

  const filteredProjects = projectsData.filter((project) => {
    // Category match
    let matchesCategory = true;
    if (activeFilter === 'ai-saas') {
      matchesCategory = project.fullCategory === 'ai-saas';
    } else if (activeFilter === 'luxury') {
      matchesCategory =
        project.fullCategory === 'luxury-hospitality' ||
        project.fullCategory === 'luxury-real-estate';
    } else if (activeFilter === 'lifestyle') {
      matchesCategory =
        project.fullCategory === 'fitness-brand' ||
        project.fullCategory === 'fine-dining' ||
        project.fullCategory === 'coffee-brand';
    }

    // Search match
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (project: Project) => {
    sfx.playSuccess();
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    sfx.playClick();
    setSelectedProject(null);
  };

  const handleRequestQuote = (project: Project) => {
    sfx.playSuccess();
    // Map project category to form project type
    let formType = 'Business Website';
    if (project.fullCategory === 'ai-saas') formType = 'SaaS Startup';
    else if (project.fullCategory === 'luxury-hospitality') formType = 'Luxury Hospitality';
    else if (project.fullCategory === 'luxury-real-estate') formType = 'Real Estate Website';
    else if (project.fullCategory === 'fitness-brand') formType = 'Fitness Brand';
    else if (project.fullCategory === 'fine-dining') formType = 'Restaurant Website';
    else if (project.fullCategory === 'coffee-brand') formType = 'Restaurant Website';

    onSelectProjectForQuote(formType);
    setSelectedProject(null);

    // Scroll to contact form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-24 bg-slate-950 font-sans border-t border-slate-900/60 relative">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-xs font-mono font-bold text-primary tracking-wider uppercase mb-4">
            <Award size={12} />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Proven Digital Masterpieces
          </h2>
          <p className="text-slate-400 font-medium text-base sm:text-lg">
            Explore 6 premium custom-built websites crafted to perfection. Each project features cinematic motion, elite performance, and conversion-focused UX.
          </p>
        </div>

        {/* Filters & Search Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12 bg-slate-900/40 border border-slate-900 p-4 rounded-2xl backdrop-blur-sm">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => handleFilterChange(f.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-primary text-slate-950 shadow-[0_2px_15px_rgba(var(--color-primary-rgb),0.25)]'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800/60'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              placeholder="Search projects or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950/90 border border-slate-800/80 hover:border-slate-700/80 focus:border-primary/50 text-slate-200 placeholder-slate-500 text-sm pl-10 pr-4 py-2.5 rounded-xl outline-none transition-all focus:ring-1 focus:ring-primary/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, type: 'spring', stiffness: 100 }}
                className="group relative flex flex-col h-full bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_10px_30px_rgba(var(--color-primary-rgb),0.08)] hover:border-primary/30 transition-all duration-300"
              >
                {/* Project Image Panel */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Dark Vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20" />

                  {/* Year Tag & Category */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5">
                    <span className="bg-slate-950/90 border border-slate-800/80 backdrop-blur-md text-primary font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      {project.year}
                    </span>
                    <span className="bg-primary/95 text-slate-950 font-sans text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover action overlay */}
                  <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => handleOpenModal(project)}
                      className="p-3 bg-primary text-slate-950 hover:bg-white rounded-full transition-all hover:scale-110 cursor-pointer shadow-md"
                      title="Learn More & Performance Specs"
                    >
                      <Eye size={18} />
                    </button>
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-slate-900 border border-slate-800 text-white hover:text-primary rounded-full transition-all hover:scale-110 cursor-pointer shadow-md"
                      title="Open Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                {/* Project Content Panel */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm line-clamp-3 mb-5 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-slate-950 border border-slate-800/80 text-slate-400 font-mono text-[10px] px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions Footer */}
                  <div className="grid grid-cols-2 gap-3 border-t border-slate-800/60 pt-4 mt-auto">
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sfx.playHover()}
                      onClick={() => sfx.playClick()}
                      className="flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-hover text-slate-950 font-bold text-xs py-2.5 px-3 rounded-lg transition-all active:scale-95 cursor-pointer"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={12} />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sfx.playHover()}
                      onClick={() => sfx.playClick()}
                      className="flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 text-slate-300 hover:text-white font-bold text-xs py-2.5 px-3 rounded-lg transition-all active:scale-95 cursor-pointer"
                    >
                      <Github size={12} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-slate-900/20 border border-slate-900 rounded-2xl max-w-md mx-auto mt-8">
            <LayoutGrid className="mx-auto text-slate-600 mb-3" size={36} />
            <span className="text-base font-bold text-slate-300 block mb-1">No Projects Found</span>
            <p className="text-xs text-slate-500 max-w-xs mx-auto mb-4">
              We couldn't find any projects matching "{searchQuery}". Try selecting a different filter or checking your spelling.
            </p>
            <button
              onClick={() => {
                sfx.playClick();
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg text-white transition-all cursor-pointer"
            >
              Reset Search & Filters
            </button>
          </div>
        )}

      </div>

      {/* Immersive Detail Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col font-sans"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer z-20 shadow-md"
              >
                <X size={18} />
              </button>

              <div className="overflow-y-auto flex-grow">
                {/* Header Image banner */}
                <div className="relative h-60 sm:h-72 overflow-hidden bg-slate-950">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-slate-950/40" />

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-primary text-slate-950 font-mono text-xs font-black px-2.5 py-0.5 rounded uppercase">
                        {selectedProject.category}
                      </span>
                      <span className="bg-slate-950/80 border border-slate-800 backdrop-blur-sm text-slate-300 font-mono text-xs px-2 py-0.5 rounded">
                        Year: {selectedProject.year}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Column: Specs & Highlights */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-2 font-mono">
                        Overview & Core Purpose
                      </h4>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-3 font-mono">
                        Project Highlights & Engineering
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedProject.highlights.map((highlight, index) => (
                          <li key={index} className="flex gap-2 text-xs sm:text-sm text-slate-400 leading-normal">
                            <span className="text-primary mt-1 font-bold">✓</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-3 font-mono">
                        Detailed Stack Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((t) => (
                          <span
                            key={t}
                            className="bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs px-3 py-1 rounded-lg flex items-center gap-1.5"
                          >
                            <Code size={12} className="text-primary" />
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Performance scorecard & CTAs */}
                  <div className="lg:col-span-5 flex flex-col gap-6 bg-slate-950/60 border border-slate-800/60 p-5 rounded-xl">
                    <div>
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4 font-mono flex items-center gap-1.5">
                        <Zap size={14} className="text-primary" />
                        <span>Performance Scorecard</span>
                      </h4>

                      {/* Lighthouse scores simulated */}
                      <div className="grid grid-cols-3 gap-2.5 mb-5 text-center">
                        <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
                          <span className="text-xl font-mono font-black text-emerald-400">
                            {selectedProject.metrics.perf}%
                          </span>
                          <span className="text-[9px] text-slate-500 font-bold block uppercase mt-0.5">
                            Performance
                          </span>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
                          <span className="text-xl font-mono font-black text-emerald-400">
                            {selectedProject.metrics.seo}%
                          </span>
                          <span className="text-[9px] text-slate-500 font-bold block uppercase mt-0.5">
                            SEO Score
                          </span>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
                          <span className="text-xl font-mono font-black text-emerald-400">
                            {selectedProject.metrics.ux}%
                          </span>
                          <span className="text-[9px] text-slate-500 font-bold block uppercase mt-0.5">
                            Core UX
                          </span>
                        </div>
                      </div>

                      {/* Loading Speed and hosting spec */}
                      <div className="space-y-2.5 text-xs font-mono text-slate-400 border-b border-slate-800/80 pb-4 mb-4">
                        <div className="flex justify-between">
                          <span>First Contentful Paint:</span>
                          <span className="text-emerald-400 font-bold">{selectedProject.metrics.speed}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hosting Platform:</span>
                          <span className="text-white">Vercel Edge</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Interactive Responsiveness:</span>
                          <span className="text-emerald-400 font-bold">Excellent</span>
                        </div>
                      </div>
                    </div>

                    {/* Call To Actions */}
                    <div className="flex flex-col gap-3 mt-auto">
                      <a
                        href={selectedProject.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.playClick()}
                        className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-slate-950 font-extrabold text-sm py-3.5 px-4 rounded-xl transition-all active:scale-95 cursor-pointer shadow-md"
                      >
                        <span>VISIT LIVE DEMO</span>
                        <ExternalLink size={14} />
                      </a>

                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.playClick()}
                        className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white font-bold text-sm py-3 px-4 rounded-xl transition-all active:scale-95 cursor-pointer"
                      >
                        <Github size={14} />
                        <span>VIEW SOURCE CODE</span>
                      </a>

                      <button
                        onClick={() => handleRequestQuote(selectedProject)}
                        className="flex items-center justify-center gap-2 bg-slate-950 border border-primary/30 hover:border-primary/80 text-primary hover:text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all active:scale-95 cursor-pointer mt-2"
                      >
                        <Sparkles size={12} className="text-primary animate-pulse" />
                        <span>REQUEST SIMILAR WEBSITE</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
