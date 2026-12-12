import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const TYPING_LINES = [
  'IT Operations & Network Infrastructure · High-Availability Systems',
  'Cloud Computing & Applied AI · Scalable Modern Software Development',
  'Technology Operations at National & International Sporting Events',
  'Building Technology · Connecting Innovation · Solving Real-World Problems',
];

export function TypingHeadline() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentLine = TYPING_LINES[lineIndex];

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCharCount(currentLine.length);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < currentLine.length) {
      timeout = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 42);
    } else if (!isDeleting && charCount === currentLine.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => {
        setCharCount((c) => c - 1);
      }, 22);
    } else {
      setIsDeleting(false);
      setLineIndex((prev) => (prev + 1) % TYPING_LINES.length);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, currentLine]);

  const handleNextLine = () => {
    setIsDeleting(false);
    setCharCount(0);
    setLineIndex((prev) => (prev + 1) % TYPING_LINES.length);
  };

  const visibleText = currentLine.slice(0, charCount);

  return (
    <motion.button
      type="button"
      onClick={handleNextLine}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      title="Click to cycle next headline"
      className="group relative flex w-full max-w-[820px] items-center justify-between gap-3 rounded-xl border border-sky-500/35 bg-[#070B19] px-4 py-3.5 text-left shadow-[0_0_24px_rgba(37,99,235,0.12)] hover:border-cyan-400/55 transition-colors cursor-pointer"
    >
      <div className="flex min-w-0 items-center gap-3">
        <ChevronRight
          className="h-4 w-4 shrink-0 text-cyan-400 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
        <span className="font-mono text-xs sm:text-sm font-medium text-sky-100 truncate">
          {visibleText}
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
            className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] bg-cyan-400 shadow-[0_0_8px_#22D3EE]"
          />
        </span>
      </div>

      <span className="hidden sm:inline font-mono text-[11px] text-slate-500 shrink-0 tabular-nums">
        {lineIndex + 1}/{TYPING_LINES.length}
      </span>
    </motion.button>
  );
}
