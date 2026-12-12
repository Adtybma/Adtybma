import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  GitBranch,
  Globe,
  MapPin,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ANALYTICS_URLS,
  EXPERIENCE_ITEMS,
  PROFILE_IDENTITY,
  PROJECT_SHOWCASE,
  TECH_BADGES,
  TechBadgeItem,
} from '../data/profileData';
import { AnimatedAvatar } from './AnimatedAvatar';
import { ResilientImage } from './ResilientImage';
import { SpotlightCard } from './SpotlightCard';
import { TypingHeadline } from './TypingHeadline';

type TechFilter = 'All' | TechBadgeItem['domain'];
type ProjectFilter = 'All' | 'Platform' | 'Productivity' | 'FinTech & Media';
type AnalyticsView = 'All' | 'Stats & Languages' | 'Streaks & Graph';

const TECH_FILTERS: TechFilter[] = ['All', 'Cloud & Ops', 'Web & Languages', 'Mobile & Tooling'];
const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Platform', 'Productivity', 'FinTech & Media'];
const ANALYTICS_VIEWS: AnalyticsView[] = ['All', 'Stats & Languages', 'Streaks & Graph'];

const CORE_PILLARS = [
  {
    id: 'it-ops',
    title: 'IT Operations & Infrastructure',
    focus: 'Technical support, server & network setup, operational readiness, on-site event systems',
  },
  {
    id: 'network',
    title: 'Network Systems',
    focus: 'Internet & CCTV network checks, school & venue network distribution, field troubleshooting',
  },
  {
    id: 'cloud-ai',
    title: 'Cloud Computing & AI',
    focus: 'Google Cloud labs & facilitation, Firebase services, applied AI workflows',
  },
  {
    id: 'software',
    title: 'Software Development',
    focus: 'Modern web interfaces with React & TypeScript, mobile ecosystems with Android Studio, Java & Kotlin, Python utilities',
  },
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function GitHubProfilePreview() {
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [activePillar, setActivePillar] = useState<string>('it-ops');
  const [techFilter, setTechFilter] = useState<TechFilter>('All');
  const [selectedTech, setSelectedTech] = useState<TechBadgeItem>(TECH_BADGES[0]);
  const [expandedExp, setExpandedExp] = useState<string>('intl-sporting-events');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [analyticsView, setAnalyticsView] = useState<AnalyticsView>('All');

  const handleCopyHandle = async () => {
    await navigator.clipboard.writeText(PROFILE_IDENTITY.handle);
    setCopiedHandle(true);
    setTimeout(() => setCopiedHandle(false), 1800);
  };

  const filteredTech =
    techFilter === 'All' ? TECH_BADGES : TECH_BADGES.filter((t) => t.domain === techFilter);

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECT_SHOWCASE
      : PROJECT_SHOWCASE.filter((p) => p.category === projectFilter);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      {/* Left Column: Interactive Profile Sidebar */}
      <motion.aside
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="lg:col-span-3 lg:sticky lg:top-20 space-y-5"
      >
        <SpotlightCard
          enableTilt={false}
          glowColor="rgba(56, 189, 248, 0.14)"
          className="rounded-2xl border border-slate-800/90 bg-[#0A0F1F]/95 p-6"
        >
          <div className="flex items-center gap-4 lg:flex-col lg:items-start">
            <AnimatedAvatar
              src={PROFILE_IDENTITY.avatarUrl}
              alt="Adtybma GitHub Avatar"
              fallbackLabel="Adtybma"
            />

            <div className="min-w-0 w-full">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold tracking-tight text-slate-100">
                  {PROFILE_IDENTITY.displayName}
                </h2>
                <motion.button
                  type="button"
                  onClick={handleCopyHandle}
                  whileTap={{ scale: 0.92 }}
                  title="Copy username"
                  aria-label="Copy GitHub handle"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-[#070B19] px-2 py-1 text-[11px] font-mono text-slate-300 hover:border-sky-500/50 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  {copiedHandle ? (
                    <>
                      <Check className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>@{PROFILE_IDENTITY.handle}</span>
                    </>
                  )}
                </motion.button>
              </div>
              <p className="mt-1 text-xs font-medium text-sky-400">
                {PROFILE_IDENTITY.headline}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {PROFILE_IDENTITY.tagline}
          </p>

          <div className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
              <span>Indonesia · IT Operations &amp; Cloud</span>
            </div>
            <motion.a
              whileHover={{ x: 3 }}
              transition={{ duration: 0.15 }}
              href={PROFILE_IDENTITY.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sky-400 hover:text-sky-300 transition-colors"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">adtybma.github.io</span>
            </motion.a>
            <motion.a
              whileHover={{ x: 3 }}
              transition={{ duration: 0.15 }}
              href={PROFILE_IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-purple-400 shrink-0" aria-hidden="true" />
              <span className="truncate">linkedin.com/in/adtybma</span>
            </motion.a>
            <motion.a
              whileHover={{ x: 3 }}
              transition={{ duration: 0.15 }}
              href={PROFILE_IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
            >
              <GitBranch className="h-3.5 w-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
              <span className="truncate">github.com/Adtybma</span>
            </motion.a>
          </div>
        </SpotlightCard>
      </motion.aside>

      {/* Right Column: Main Futuristic Profile Canvas */}
      <article className="lg:col-span-9 rounded-2xl border border-[#242D42] bg-[#0D1117]/95 overflow-hidden shadow-[0_24px_80px_rgba(2,6,23,0.75)]">
        <div className="p-5 sm:p-8 space-y-9">
          {/* 1. HERO SECTION */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center text-center space-y-5"
          >
            <SpotlightCard
              enableTilt={true}
              glowColor="rgba(34, 211, 238, 0.18)"
              className="w-full rounded-xl"
            >
              <a
                href={PROFILE_IDENTITY.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full overflow-hidden rounded-xl"
              >
                <ResilientImage
                  src="/assets/hero-banner.svg"
                  alt="Adtybma — IT Operations | Cloud Computing | AI | Technology"
                  className="w-full h-auto"
                />
              </a>
            </SpotlightCard>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="flex w-full justify-center"
            >
              <TypingHeadline />
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              {[
                {
                  href: PROFILE_IDENTITY.portfolioUrl,
                  img: '/assets/btn-portfolio.svg',
                  alt: 'Visit Portfolio',
                },
                {
                  href: PROFILE_IDENTITY.linkedinUrl,
                  img: '/assets/btn-linkedin.svg',
                  alt: 'LinkedIn Profile',
                },
                {
                  href: PROFILE_IDENTITY.githubUrl,
                  img: '/assets/btn-github.svg',
                  alt: 'GitHub Profile',
                },
              ].map((cta) => (
                <motion.a
                  key={cta.alt}
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  className="rounded-xl hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-shadow"
                >
                  <img src={cta.img} alt={cta.alt} className="h-11 w-auto" />
                </motion.a>
              ))}
            </div>
          </motion.section>

          <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

          {/* 2. ABOUT ME */}
          <motion.section
            id="about"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="scroll-mt-20 space-y-5"
          >
            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-100">About Me</h2>
              <p className="text-sm font-semibold text-sky-300">
                {PROFILE_IDENTITY.tagline}
              </p>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-300">
              <p>
                I am <strong className="text-white">Adtybma</strong>, a technology professional focused on delivering reliable infrastructure and practical digital systems across <strong className="text-white">IT Operations</strong>, <strong className="text-white">Network Infrastructure</strong>, <strong className="text-white">Cloud Computing</strong>, <strong className="text-white">Artificial Intelligence</strong>, and <strong className="text-white">Software Development</strong>.
              </p>
              <p>
                My background spans hands-on server network deployment, technical help desk operations, volunteer IT coordination for national multi-sport events, and technology support at international sporting championships—paired with continuous exploration in modern cloud ecosystems and the <strong className="text-white">ZNTH</strong> digital utility initiatives.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CORE_PILLARS.map((pillar) => {
                const isActive = activePillar === pillar.id;
                return (
                  <motion.button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.id)}
                    onMouseEnter={() => setActivePillar(pillar.id)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    className={`relative text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-sky-500/50 bg-[#0B1329]'
                        : 'border-[#242D42] bg-[#0B101E] hover:border-slate-700'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activePillarGlow"
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 via-cyan-400/5 to-purple-500/10"
                      />
                    )}
                    <div className="relative z-10 space-y-1">
                      <div className="text-sm font-semibold text-white">{pillar.title}</div>
                      <div className="text-xs leading-relaxed text-slate-400">{pillar.focus}</div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.section>

          <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

          {/* 3. TECH STACK */}
          <motion.section
            id="tech-stack"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="scroll-mt-20 space-y-5 text-center"
          >
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-slate-100">Tech Stack &amp; Ecosystem</h2>
              <p className="text-sm text-slate-400">
                Select a domain or click any technology badge to inspect its role in the stack.
              </p>
            </div>

            {/* Interactive Segmented Domain Filter */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-800 bg-[#080D1C] p-1">
              {TECH_FILTERS.map((filter) => {
                const isSelected = techFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setTechFilter(filter)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="techFilterPill"
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0 rounded-lg bg-[#172554]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Staggered Shields.io Badges */}
            <motion.div layout className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <AnimatePresence mode="popLayout">
                {filteredTech.map((badge) => {
                  const isFocused = selectedTech.name === badge.name;
                  return (
                    <motion.button
                      key={badge.name}
                      layout
                      type="button"
                      onClick={() => setSelectedTech(badge)}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ y: -4, scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className={`rounded-md p-0.5 transition-shadow cursor-pointer ${
                        isFocused
                          ? 'ring-2 ring-cyan-400/75 shadow-[0_0_20px_rgba(34,211,238,0.28)]'
                          : 'hover:shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                      }`}
                    >
                      <ResilientImage
                        src={badge.badgeUrl}
                        alt={badge.name}
                        className="h-7 w-auto"
                        fallbackLabel={badge.name}
                      />
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {/* Interactive Selected Technology Detail Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTech.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="mx-auto max-w-xl rounded-xl border border-slate-800/90 bg-[#080D1C] px-5 py-3.5 text-center"
              >
                <div className="text-xs font-mono text-sky-400">
                  {selectedTech.name} · {selectedTech.domain}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {selectedTech.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.section>

          <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

          {/* 4. PROFESSIONAL EXPERIENCE */}
          <motion.section
            id="experience"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="scroll-mt-20 space-y-5"
          >
            <div className="text-center space-y-1">
              <h2 className="text-xl font-bold text-slate-100">Professional Experience</h2>
              <p className="text-xs text-slate-400">
                Click any role to expand verified deployment context.
              </p>
            </div>

            <div className="space-y-3">
              {EXPERIENCE_ITEMS.map((item) => {
                const isOpen = expandedExp === item.id;
                return (
                  <SpotlightCard
                    key={item.id}
                    enableTilt={false}
                    glowColor="rgba(168, 85, 247, 0.14)"
                    className={`rounded-xl border transition-colors ${
                      isOpen
                        ? 'border-sky-500/45 bg-[#0B1226]'
                        : 'border-[#242D42] bg-[#0B101E] hover:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedExp(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
                          <span className="text-sky-400">{item.period}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.scope}</span>
                        </div>
                        <div className="text-base font-semibold text-white">
                          {item.role} <span className="text-slate-400 font-normal">—</span>{' '}
                          <span className="text-sky-300">{item.organization}</span>
                        </div>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                        className="shrink-0 text-slate-400"
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-800/80 px-5 py-4 text-sm leading-relaxed text-slate-300 space-y-3">
                            <p>{item.description}</p>
                            {item.highlights && (
                              <ul className="space-y-1.5 text-xs text-slate-300">
                                {item.highlights.map((hl) => (
                                  <li key={hl} className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                                    <span>{hl}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                );
              })}
            </div>
          </motion.section>

          <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

          {/* 5. FEATURED PROJECTS */}
          <motion.section
            id="projects"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="scroll-mt-20 space-y-5"
          >
            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-100">Featured Projects</h2>
              <p className="text-sm text-slate-400">
                Verified public repository and ZNTH digital innovation initiatives showcased on{' '}
                <a
                  href={PROFILE_IDENTITY.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:underline"
                >
                  adtybma.github.io
                </a>
                .
              </p>

              {/* Project Category Filter */}
              <div className="pt-2 flex justify-center">
                <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-800 bg-[#080D1C] p-1">
                  {PROJECT_FILTERS.map((filter) => {
                    const isSelected = projectFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setProjectFilter(filter)}
                        className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="projectFilterPill"
                            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                            className="absolute inset-0 rounded-lg bg-[#172554]"
                          />
                        )}
                        <span className="relative z-10">{filter}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  >
                    <SpotlightCard
                      enableTilt={true}
                      glowColor="rgba(56, 189, 248, 0.16)"
                      className="rounded-xl border border-[#242D42] bg-[#0B101E] p-3 text-center hover:border-sky-500/50 transition-colors"
                    >
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <ResilientImage
                          src={project.cardImage}
                          alt={project.name}
                          className="w-full h-auto rounded-lg"
                          fallbackLabel={project.name}
                        />
                      </a>
                      <div className="mt-2.5 flex items-center justify-center gap-2 text-xs text-slate-400">
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-400 hover:underline"
                        >
                          {project.linkLabel}
                        </a>
                        {project.secondaryHref && project.secondaryLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <a
                              href={project.secondaryHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-cyan-300 hover:underline"
                            >
                              {project.secondaryLabel}
                            </a>
                          </>
                        )}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.section>

          <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

          {/* 6. GITHUB ANALYTICS */}
          <motion.section
            id="analytics"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="scroll-mt-20 space-y-5 text-center"
          >
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-100">GitHub Analytics</h2>

              <div className="flex justify-center">
                <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-800 bg-[#080D1C] p-1">
                  {ANALYTICS_VIEWS.map((view) => {
                    const isSelected = analyticsView === view;
                    return (
                      <button
                        key={view}
                        type="button"
                        onClick={() => setAnalyticsView(view)}
                        className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="analyticsViewPill"
                            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                            className="absolute inset-0 rounded-lg bg-[#172554]"
                          />
                        )}
                        <span className="relative z-10">{view}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={analyticsView}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="space-y-4"
              >
                {(analyticsView === 'All' || analyticsView === 'Stats & Languages') && (
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <SpotlightCard
                      enableTilt={true}
                      glowColor="rgba(56, 189, 248, 0.14)"
                      className="rounded-xl border border-[#242D42] bg-[#070B19] p-1.5"
                    >
                      <ResilientImage
                        src={ANALYTICS_URLS.stats}
                        alt="Adtybma GitHub Stats"
                        className="h-44 w-auto rounded-lg"
                        fallbackLabel="GitHub Stats (Adtybma)"
                      />
                    </SpotlightCard>
                    <SpotlightCard
                      enableTilt={true}
                      glowColor="rgba(168, 85, 247, 0.14)"
                      className="rounded-xl border border-[#242D42] bg-[#070B19] p-1.5"
                    >
                      <ResilientImage
                        src={ANALYTICS_URLS.topLangs}
                        alt="Adtybma Top Languages"
                        className="h-44 w-auto rounded-lg"
                        fallbackLabel="Top Languages (Adtybma)"
                      />
                    </SpotlightCard>
                  </div>
                )}

                {(analyticsView === 'All' || analyticsView === 'Streaks & Graph') && (
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <SpotlightCard
                        enableTilt={true}
                        glowColor="rgba(34, 211, 238, 0.14)"
                        className="rounded-xl border border-[#242D42] bg-[#070B19] p-1.5"
                      >
                        <ResilientImage
                          src={ANALYTICS_URLS.streak}
                          alt="Adtybma GitHub Streak Statistics"
                          className="max-w-full h-auto rounded-lg"
                          fallbackLabel="GitHub Streak Statistics (Adtybma)"
                        />
                      </SpotlightCard>
                    </div>

                    <div className="flex justify-center">
                      <SpotlightCard
                        enableTilt={false}
                        glowColor="rgba(56, 189, 248, 0.12)"
                        className="w-full max-w-3xl rounded-xl border border-[#242D42] bg-[#070B19] p-2"
                      >
                        <ResilientImage
                          src={ANALYTICS_URLS.summaryCard}
                          alt="Adtybma Contribution Graph and Profile Summary"
                          className="w-full h-auto rounded-lg"
                          fallbackLabel="Contribution Graph Summary (Adtybma)"
                        />
                      </SpotlightCard>
                    </div>

                    <SpotlightCard
                      enableTilt={false}
                      glowColor="rgba(34, 211, 238, 0.12)"
                      className="mx-auto max-w-3xl rounded-xl border border-[#242D42] bg-[#070B19] p-4"
                    >
                      <ResilientImage
                        src={ANALYTICS_URLS.heatmap}
                        alt="Adtybma Contribution Heatmap"
                        className="w-full h-auto"
                        fallbackLabel="Contribution Heatmap (Adtybma)"
                      />
                    </SpotlightCard>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.section>

          <img src="/assets/section-divider.svg" alt="" className="w-full h-auto" />

          {/* 7. CONTACT SECTION */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center text-center space-y-4 pb-2"
          >
            <h2 className="text-xl font-bold text-slate-100">Connect &amp; Explore</h2>
            <p className="text-sm text-slate-400">
              Explore technical work, infrastructure initiatives, and professional updates through the official channels below.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              {[
                {
                  href: PROFILE_IDENTITY.portfolioUrl,
                  img: '/assets/btn-portfolio.svg',
                  alt: 'Portfolio — adtybma.github.io',
                },
                {
                  href: PROFILE_IDENTITY.linkedinUrl,
                  img: '/assets/btn-linkedin.svg',
                  alt: 'LinkedIn — linkedin.com/in/adtybma',
                },
                {
                  href: PROFILE_IDENTITY.githubUrl,
                  img: '/assets/btn-github.svg',
                  alt: 'GitHub — github.com/Adtybma',
                },
              ].map((cta) => (
                <motion.a
                  key={cta.alt}
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  className="rounded-xl hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-shadow"
                >
                  <img src={cta.img} alt={cta.alt} className="h-11 w-auto" />
                </motion.a>
              ))}
            </div>
            <p className="pt-2 text-xs text-slate-500">
              ADTYBMA · IT Operations · Cloud Computing · AI · Technology
            </p>
          </motion.section>
        </div>
      </article>
    </div>
  );
}
