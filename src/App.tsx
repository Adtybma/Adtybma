/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExternalLink } from 'lucide-react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { GitHubProfilePreview } from './components/GitHubProfilePreview';
import { PROFILE_IDENTITY } from './data/profileData';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#tech-stack', label: 'Tech Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#analytics', label: 'Analytics' },
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050814] text-[#E6ECF8] overflow-x-clip">
        {/* Subtle Ambient Background Glow Mesh */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-500/8 blur-[120px]" />
        </div>

        {/* 3-Zone Top Bar Contract + Scroll Progress Rail */}
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#050814]/88 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <motion.a
              href="#"
              whileHover={{ x: 2 }}
              transition={{ duration: 0.15 }}
              className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
            >
              Adtybma
            </motion.a>

            {/* Zone 2: 5 Single-line Navigation Links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                  className="py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="shrink-0">
              <motion.a
                href={PROFILE_IDENTITY.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(2,132,199,0.28)]"
              >
                <span>Visit Portfolio</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.a>
            </div>
          </div>

          {/* Scroll-linked Neon Progress Bar */}
          <motion.div
            style={{ scaleX }}
            aria-hidden="true"
            className="h-[2px] origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500"
          />
        </header>

        {/* Main Profile Showcase */}
        <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <GitHubProfilePreview />
        </main>

        {/* Quiet Footer */}
        <footer className="relative z-10 border-t border-slate-800/70 py-6 mt-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
            <span>ADTYBMA · IT Operations · Cloud Computing · AI · Technology</span>
            <div className="flex items-center gap-4">
              <a
                href={PROFILE_IDENTITY.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-300 transition-colors"
              >
                Portfolio
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE_IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-300 transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-300 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
