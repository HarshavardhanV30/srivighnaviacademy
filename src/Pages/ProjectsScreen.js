
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROJECT_CATEGORIES, PROJECTS_LIST } from '../Data/mockData';
import {
  BookText,
  FileCode2,
  Presentation,
  HelpCircle,
  Search,
  Sparkles,
  X,
  ChevronRight,
  Layers,
  GraduationCap,
  Cpu,
  Code2,
  Microscope,
  BrainCircuit,
  Rocket,
  Database,
  ShieldCheck,
  Cloud,
  Monitor,
  Award,
  Zap
} from 'lucide-react';

// =====================================================
// DEGREE-WISE BANNER CONFIGURATION
// =====================================================

const degreeBanners = {
  'B.Tech': {
    badge: 'B.Tech Academic Projects',
    title: 'Build Your Future With',
    highlight: 'Innovative Projects',
    description:
      'Explore practical engineering projects, modern technologies and real-world applications. Build your technical knowledge with complete project guidance.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2200&q=90',
    secondaryImage:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    features: [
      { icon: Code2, label: 'Practical Coding' },
      { icon: Cpu, label: 'Latest Technologies' },
      { icon: GraduationCap, label: 'Academic Support' }
    ],
    accent: '#00D4FF'
  },

  'M.Tech': {
    badge: 'M.Tech Research & Innovation',
    title: 'Advance Your Research With',
    highlight: 'Next-Gen Technology',
    description:
      'Discover advanced research projects, intelligent systems, innovative architectures and technology-driven solutions for postgraduate students.',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2200&q=90',
    secondaryImage:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=85',
    features: [
      { icon: BrainCircuit, label: 'Advanced Research' },
      { icon: Microscope, label: 'Innovation' },
      { icon: Award, label: 'Research Guidance' }
    ],
    accent: '#8B8CFF'
  },

  All: {
    badge: 'Academic Projects',
    title: 'Explore Projects For',
    highlight: 'Your Success',
    description:
      'Discover innovative academic projects, practical implementations and research-oriented solutions for engineering students.',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2200&q=90',
    secondaryImage:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    features: [
      { icon: Code2, label: 'Project Development' },
      { icon: Cpu, label: 'Modern Technology' },
      { icon: GraduationCap, label: 'Student Success' }
    ],
    accent: '#00D4FF'
  }
};

// =====================================================
// PROJECT-SPECIFIC UNSPLASH IMAGE COLLECTION
// =====================================================

const projectImageLibrary = {
  ai:
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85',

  machineLearning:
    'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=85',

  dataScience:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',

  web:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',

  mobile:
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1000&q=85',

  cybersecurity:
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=85',

  cloud:
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85',

  iot:
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',

  robotics:
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=85',

  database:
    'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1000&q=85',

  blockchain:
    'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1000&q=85',

  analytics:
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',

  research:
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85',

  education:
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85',

  software:
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85',

  engineering:
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85'
};

// =====================================================
// PROJECT IMAGE MATCHING
// =====================================================

const projectImageRules = [
  {
    keywords: [
      'artificial intelligence',
      'generative ai',
      'chatbot',
      'deep learning',
      'natural language processing',
      'nlp',
      'large language model',
      'llm'
    ],
    image: projectImageLibrary.ai
  },
  {
    keywords: [
      'machine learning',
      'prediction',
      'classification',
      'recommendation system',
      'neural network'
    ],
    image: projectImageLibrary.machineLearning
  },
  {
    keywords: [
      'data science',
      'data analytics',
      'data analysis',
      'power bi',
      'business intelligence',
      'visualization'
    ],
    image: projectImageLibrary.dataScience
  },
  {
    keywords: [
      'cyber security',
      'cybersecurity',
      'encryption',
      'malware',
      'intrusion',
      'phishing',
      'network security'
    ],
    image: projectImageLibrary.cybersecurity
  },
  {
    keywords: [
      'blockchain',
      'cryptocurrency',
      'smart contract'
    ],
    image: projectImageLibrary.blockchain
  },
  {
    keywords: [
      'internet of things',
      'iot',
      'sensor',
      'smart home',
      'embedded system'
    ],
    image: projectImageLibrary.iot
  },
  {
    keywords: [
      'robotics',
      'robot',
      'automation',
      'drone'
    ],
    image: projectImageLibrary.robotics
  },
  {
    keywords: [
      'cloud computing',
      'cloud',
      'devops',
      'kubernetes',
      'aws'
    ],
    image: projectImageLibrary.cloud
  },
  {
    keywords: [
      'database',
      'sql',
      'postgresql',
      'mysql',
      'management system'
    ],
    image: projectImageLibrary.database
  },
  {
    keywords: [
      'android',
      'mobile app',
      'react native',
      'ios application'
    ],
    image: projectImageLibrary.mobile
  },
  {
    keywords: [
      'web development',
      'website',
      'web application',
      'mern',
      'full stack',
      'e-commerce',
      'ecommerce'
    ],
    image: projectImageLibrary.web
  },
  {
    keywords: [
      'research',
      'optimization',
      'algorithm',
      'proposed system',
      'advanced computing'
    ],
    image: projectImageLibrary.research
  },
  {
    keywords: [
      'analytics',
      'dashboard',
      'business analysis'
    ],
    image: projectImageLibrary.analytics
  },
  {
    keywords: [
      'engineering',
      'electrical',
      'mechanical',
      'hardware'
    ],
    image: projectImageLibrary.engineering
  }
];

// Find the best image using the project's actual information
const getProjectImage = (project) => {
  // Allow an image URL supplied directly by your project data
  if (project.image && typeof project.image === 'string') {
    return project.image;
  }

  const searchText = [
    project.title || '',
    project.category || '',
    project.description || ''
  ]
    .join(' ')
    .toLowerCase();

  const matchedRule = projectImageRules.find((rule) =>
    rule.keywords.some((keyword) => searchText.includes(keyword))
  );

  return matchedRule
    ? matchedRule.image
    : projectImageLibrary.software;
};

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function ProjectsScreen({ type = 'B.Tech' }) {
  const navigate = useNavigate();

  const [selectedCat, setSelectedCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  // Select the appropriate degree banner
  const degreeConfig = degreeBanners[type] || degreeBanners.All;

  // Project package deliverables
  const badges = [
    { label: 'Abstract', icon: BookText },
    { label: 'Modules', icon: FileCode2 },
    { label: 'Documentation', icon: BookText },
    { label: 'Source Code', icon: FileCode2 },
    { label: 'PPT', icon: Presentation },
    { label: 'Demo', icon: Presentation },
    { label: 'Viva Support', icon: HelpCircle }
  ];

  // Dynamic degree, category and search filtering
  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS_LIST.filter((p) => {
      const matchDegree =
        type === 'All' ||
        p.degree === 'Both' ||
        p.degree === type;

      const matchCat =
        selectedCat === 'All' ||
        p.category === selectedCat;

      const matchSearch =
        !query ||
        [
          p.title || '',
          p.category || '',
          p.description || ''
        ]
          .join(' ')
          .toLowerCase()
          .includes(query);

      return matchDegree && matchCat && matchSearch;
    });
  }, [type, selectedCat, searchQuery]);

  // Enquiry navigation
  const handleEnquiry = (projectTitle) => {
    navigate('/project-enquiry', {
      state: { initialDomain: projectTitle }
    });
  };

  return (
    <div className="min-h-screen bg-[#000000] relative overflow-hidden font-sans text-[#EAEFF8]">

      {/* =================================================
          BACKGROUND GLOW EFFECTS
      ================================================= */}

      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#005BFF]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-[#00D4FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-[#C0C8D6]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* =================================================
          DEGREE-WISE BACKGROUND BANNER
      ================================================= */}

      <section className="relative w-full min-h-[490px] sm:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden">

        {/* Background image */}
        <img
          key={degreeConfig.image}
          src={degreeConfig.image}
          alt={`${type} academic project banner`}
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2200&q=85';
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/90 to-[#000000]/40" />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

        {/* Degree-specific glow */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-30 pointer-events-none"
          style={{ backgroundColor: degreeConfig.accent }}
        />

        {/* Banner content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 py-20">

          <div className="max-w-3xl space-y-7">

            <div
              key={degreeConfig.badge}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#005BFF]/20 border border-[#00D4FF]/40 text-[#00D4FF] text-xs sm:text-sm font-bold uppercase tracking-widest backdrop-blur-md shadow-[0_0_20px_rgba(0,212,255,0.15)]"
            >
              <Sparkles className="w-4 h-4" />
              {degreeConfig.badge}
            </div>

            <div className="space-y-3">

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight text-white">
                {degreeConfig.title}
              </h1>

              <h2
                className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#005BFF]"
              >
                {degreeConfig.highlight}
              </h2>

            </div>

            <p className="max-w-2xl text-[#C0C8D6] text-base sm:text-lg leading-relaxed">
              {degreeConfig.description}
            </p>

            {/* Banner features */}
            <div className="flex flex-wrap gap-3 pt-2">

              {degreeConfig.features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.label}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#00D4FF]/60 hover:bg-[#005BFF]/20 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 text-[#00D4FF]" />

                    <span className="text-xs sm:text-sm font-semibold text-[#EAEFF8]">
                      {feature.label}
                    </span>
                  </div>
                );
              })}

            </div>

            <div className="flex items-center gap-3 pt-2">

              <div className="h-1 w-14 rounded-full bg-gradient-to-r from-[#005BFF] to-[#00D4FF]" />

              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#C0C8D6]">
                Vighnavi Academy
              </span>

            </div>

          </div>
        </div>

        {/* Bottom banner transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      </section>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 relative z-10">

        {/* Section heading */}
        <div className="text-center max-w-3xl mx-auto space-y-5">

          <div className="inline-flex items-center space-x-2 bg-[#005BFF]/10 text-[#00D4FF] border border-[#00D4FF]/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(0,212,255,0.2)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Excellence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-[#EAEFF8] to-[#8b99b3] leading-tight">
            Explore Premium{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#005BFF]">
              {type} Projects
            </span>
          </h2>

          <p className="text-[#a4b4cb] text-base sm:text-lg font-medium">
            IEEE standard source code, architecture modules, comprehensive
            documentation, and complete defense support for final semester
            students.
          </p>

        </div>

        {/* =================================================
            SEARCH AND CATEGORY FILTER
        ================================================= */}

        <div className="max-w-4xl mx-auto bg-[#060a13]/80 backdrop-blur-xl border border-[#1a2b4c] rounded-2xl p-4 shadow-[0_0_30px_rgba(0,91,255,0.1)] flex flex-col sm:flex-row gap-4">

          <div className="relative flex-1">

            <Search className="absolute left-4 top-3.5 text-[#00D4FF] w-5 h-5 opacity-70" />

            <input
              type="text"
              placeholder="Search project titles, technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0a1122] border border-[#1a2b4c] rounded-xl pl-12 pr-4 py-3 text-[#EAEFF8] text-sm placeholder-[#4a5b7c] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] transition-all"
            />

          </div>

          <div className="relative sm:w-64">

            <Layers className="absolute left-4 top-3.5 text-[#00D4FF] w-5 h-5 opacity-70 pointer-events-none" />

            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full bg-[#0a1122] border border-[#1a2b4c] rounded-xl pl-12 pr-10 py-3 text-[#EAEFF8] text-sm focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] transition-all appearance-none cursor-pointer"
            >

              <option value="All" className="bg-[#060a13]">
                All Categories
              </option>

              {PROJECT_CATEGORIES.map((cat) => (
                <option
                  key={cat}
                  value={cat}
                  className="bg-[#060a13]"
                >
                  {cat}
                </option>
              ))}

            </select>

          </div>
        </div>

        {/* =================================================
            PROJECT PACKAGE DELIVERABLES
        ================================================= */}

        <div className="bg-[#060a13]/60 backdrop-blur-md border border-[#005BFF]/20 rounded-2xl p-6 shadow-inner">

          <p className="text-xs uppercase tracking-widest text-[#00D4FF] font-bold text-center mb-5">
            All Project Packages Include Following Deliverables
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">

            {badges.map((b, i) => {
              const Icon = b.icon;

              return (
                <span
                  key={i}
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-[#005BFF]/10 text-[#C0C8D6] border border-[#00D4FF]/20 text-xs font-semibold shadow-[0_0_10px_rgba(0,212,255,0.05)] hover:border-[#00D4FF]/50 hover:bg-[#005BFF]/20 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Icon className="w-4 h-4 text-[#00D4FF]" />
                  <span>{b.label}</span>
                </span>
              );
            })}

          </div>
        </div>

        {/* Project count */}
        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {type} Project Collection
            </h3>

            <p className="text-sm text-[#8b99b3] mt-1">
              Explore projects and choose your next innovation.
            </p>
          </div>

          <div className="px-4 py-2 rounded-xl bg-[#005BFF]/10 border border-[#00D4FF]/30 text-[#00D4FF] text-sm font-bold">
            {filtered.length} Projects Available
          </div>

        </div>

        {/* =================================================
            PROJECT CARDS
        ================================================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filtered.length > 0 ? (

            filtered.map((proj) => {

              const image = getProjectImage(proj);

              return (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(proj);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group relative bg-[#060a13]/80 backdrop-blur-xl border border-[#1a2b4c] hover:border-[#00D4FF]/60 rounded-3xl flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(0,212,255,0.3)] overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
                >

                  {/* Top gradient */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#005BFF] to-[#00D4FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

                  {/* Project image */}
                  <div className="relative h-52 sm:h-56 overflow-hidden bg-[#0a1122]">

                    <img
                      src={image}
                      alt={`${proj.title} project`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          projectImageLibrary.software;
                      }}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060a13] via-[#060a13]/10 to-transparent" />

                    {/* Project category */}
                    <div className="absolute bottom-4 left-5">

                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#005BFF]/80 backdrop-blur-md text-white border border-[#00D4FF]/40 text-[10px] font-extrabold uppercase tracking-wider shadow-lg">
                        {proj.category}
                      </span>

                    </div>

                    {/* Degree label */}
                    <div className="absolute top-4 right-4">

                      <span className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 text-[#EAEFF8] text-[10px] font-bold uppercase tracking-wider">
                        {proj.degree}
                      </span>

                    </div>

                  </div>

                  {/* Project details */}
                  <div className="p-7 flex flex-col flex-1 justify-between space-y-6">

                    <div className="space-y-4">

                      <h3 className="text-xl font-bold text-[#EAEFF8] group-hover:text-[#00D4FF] transition-colors duration-300 leading-snug line-clamp-2">
                        {proj.title}
                      </h3>

                      <p className="text-sm text-[#8b99b3] line-clamp-3 leading-relaxed">
                        {proj.description ||
                          'Complete modular backend routes, responsive frontend views, optimized database design, and comprehensive research base paper included.'}
                      </p>

                    </div>

                    {/* Card footer */}
                    <div className="pt-5 border-t border-[#1a2b4c] flex items-center justify-between gap-3">

                      <span className="text-xs text-[#a4b4cb] group-hover:text-[#EAEFF8] transition-colors font-medium">
                        Click for details
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEnquiry(proj.title);
                        }}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#005BFF] to-[#00D4FF] hover:from-[#004bbd] hover:to-[#00bfff] text-white text-xs font-bold shadow-[0_0_15px_rgba(0,91,255,0.4)] hover:shadow-[0_0_25px_rgba(0,212,255,0.5)] transition-all duration-300 hover:-translate-y-1 flex items-center space-x-1"
                      >
                        <span>Enquire</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                    </div>
                  </div>
                </div>
              );
            })

          ) : (

            <div className="col-span-full py-20 text-center border border-dashed border-[#1a2b4c] rounded-3xl bg-[#060a13]/50">

              <BookText className="w-12 h-12 text-[#4a5b7c] mx-auto mb-4" />

              <h3 className="text-xl font-bold text-[#EAEFF8]">
                No Projects Found
              </h3>

              <p className="text-[#8b99b3] mt-2">
                Try adjusting your search or category filters.
              </p>

            </div>
          )}

        </div>

        {/* =================================================
            STUDENT SUPPORT BANNER
        ================================================= */}

        <div className="relative overflow-hidden rounded-3xl border border-[#005BFF]/30 bg-[#060a13] p-7 sm:p-10">

          <div className="absolute inset-0 opacity-20">

            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85"
              alt=""
              loading="lazy"
              className="w-full h-full object-cover"
            />

          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#060a13] via-[#060a13]/95 to-[#005BFF]/30" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="max-w-2xl">

              <div className="flex items-center gap-2 text-[#00D4FF] text-xs font-bold uppercase tracking-widest mb-3">
                <Zap className="w-4 h-4" />
                Your Success Starts Here
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Need Help Choosing Your Project?
              </h3>

              <p className="text-[#a4b4cb] text-sm sm:text-base mt-3 leading-relaxed">
                Get project guidance, technical support and documentation
                assistance from Vighnavi Academy.
              </p>

            </div>

            <button
              onClick={() => navigate('/project-enquiry')}
              className="shrink-0 px-7 py-4 rounded-xl bg-gradient-to-r from-[#005BFF] to-[#00D4FF] hover:from-[#004bbd] hover:to-[#00bfff] text-white font-extrabold flex items-center gap-2 shadow-[0_0_25px_rgba(0,91,255,0.4)] hover:shadow-[0_0_35px_rgba(0,212,255,0.5)] transition-all duration-300 hover:-translate-y-1"
            >
              Get Project Guidance
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>
        </div>

      </div>

      {/* =================================================
          PROJECT DETAILS MODAL
      ================================================= */}

      {selectedProject && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/85 backdrop-blur-md overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >

          <div
            className="bg-[#060a13]/95 backdrop-blur-2xl border border-[#00D4FF]/30 rounded-[2rem] max-w-2xl w-full p-6 sm:p-10 space-y-7 relative shadow-[0_0_50px_rgba(0,91,255,0.25)] my-8"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 z-20 text-[#a4b4cb] hover:text-[#00D4FF] p-2 rounded-xl bg-[#0a1122] border border-[#1a2b4c] transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Selected project image */}
            <div className="relative h-48 sm:h-60 rounded-2xl overflow-hidden bg-[#0a1122]">

              <img
                src={getProjectImage(selectedProject)}
                alt={`${selectedProject.title} project`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = projectImageLibrary.software;
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#060a13]/80 to-transparent" />

              <div className="absolute bottom-4 left-5">
                <span className="px-3 py-1.5 rounded-lg bg-[#005BFF]/80 border border-[#00D4FF]/40 text-white text-xs font-bold">
                  {selectedProject.degree}
                </span>
              </div>

            </div>

            {/* Project title */}
            <div className="space-y-4 pr-8">

              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-md bg-[#005BFF]/20 text-[#00D4FF] border border-[#005BFF]/40 shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                {selectedProject.category} | {selectedProject.degree}
              </span>

              <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#C0C8D6] leading-tight">
                {selectedProject.title}
              </h2>

            </div>

            {/* Project overview */}
            <div className="space-y-4">

              <h4 className="text-sm font-bold text-[#00D4FF] uppercase tracking-widest">
                Project Overview
              </h4>

              <p className="text-[#a4b4cb] text-sm sm:text-base leading-relaxed">
                {selectedProject.description ||
                  'This project includes a complete implementation of modular backend components, an interactive and responsive frontend interface, an optimized relational/NoSQL database architecture, and a detailed research base paper adhering to IEEE standards. It is designed specifically to help final year students defend their academic projects successfully.'}
              </p>

            </div>

            {/* Included deliverables */}
            <div className="space-y-4">

              <h4 className="text-sm font-bold text-[#00D4FF] uppercase tracking-widest">
                Included Deliverables
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                {badges.map((b, i) => {
                  const Icon = b.icon;

                  return (
                    <div
                      key={i}
                      className="flex items-center space-x-2 bg-[#0a1122] border border-[#1a2b4c] p-2.5 rounded-xl hover:border-[#00D4FF]/50 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#00D4FF]" />

                      <span className="text-xs font-medium text-[#C0C8D6]">
                        {b.label}
                      </span>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* Modal actions */}
            <div className="pt-6 border-t border-[#1a2b4c] flex flex-col sm:flex-row gap-4">

              <button
                onClick={() => {
                  handleEnquiry(selectedProject.title);
                  setSelectedProject(null);
                }}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#005BFF] to-[#00D4FF] hover:from-[#004bbd] hover:to-[#00bfff] text-white font-extrabold flex items-center justify-center space-x-2 shadow-[0_0_25px_rgba(0,91,255,0.4)] transition-all transform hover:-translate-y-1"
              >
                <span>Request This Project</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setSelectedProject(null)}
                className="py-4 px-6 rounded-xl bg-[#0a1122] hover:bg-[#1a2b4c] border border-[#1a2b4c] hover:border-[#00D4FF]/50 text-[#C0C8D6] font-bold transition-all"
              >
                Close Details
              </button>

            </div>

          </div>
        </div>
      )}

      <style>{`
        img {
          -webkit-user-drag: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .transition-all,
          .transition-colors,
          .transition-opacity,
          .transition-transform {
            transition: none !important;
          }
        }
      `}</style>

    </div>
  );
}
