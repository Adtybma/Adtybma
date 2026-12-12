import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ResilientImage } from './ResilientImage';

interface AnimatedAvatarProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
}

export function AnimatedAvatar({ src, alt, fallbackLabel }: AnimatedAvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [spinCount, setSpinCount] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 240,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 240,
    damping: 18,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setSpinCount((c) => c + 1)}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      style={{ rotateX, rotateY, transformPerspective: 700 }}
      className="relative h-22 w-22 lg:h-48 lg:w-48 shrink-0 cursor-pointer select-none"
      role="button"
      tabIndex={0}
      aria-label="Interactive animated profile avatar"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSpinCount((c) => c + 1);
        }
      }}
    >
      {/* Breathing Electric Blue + Neon Purple Aura */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [0.96, 1.06, 0.96],
          opacity: [0.45, 0.78, 0.45],
        }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-blue-600/35 via-cyan-400/25 to-purple-600/35 blur-md"
      />

      {/* Outer Rotating Cyan Dashed Ring */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)]"
      >
        <circle
          cx="100"
          cy="100"
          r="96"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.4"
          strokeOpacity="0.65"
          strokeDasharray="18 10 4 10"
        />
      </motion.svg>

      {/* Inner Counter-Rotating Neon Purple Ring */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        animate={{ rotate: -360 }}
        transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-0.5 h-[calc(100%+4px)] w-[calc(100%+4px)]"
      >
        <circle
          cx="100"
          cy="100"
          r="97"
          fill="none"
          stroke="#A855F7"
          strokeWidth="1.5"
          strokeOpacity="0.6"
          strokeDasharray="36 22"
        />
      </motion.svg>

      {/* Main Circular Avatar with Interactive Spin on Click */}
      <motion.div
        animate={{ rotate: spinCount * 360 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full w-full overflow-hidden rounded-full border border-sky-400/45 bg-[#070B19] shadow-[0_0_28px_rgba(34,211,238,0.22)]"
      >
        <ResilientImage
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          fallbackLabel={fallbackLabel}
        />

        {/* Subtle Diagonal Holographic Sheen Sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-130%', '160%'] }}
          transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/18 to-transparent"
        />
      </motion.div>
    </motion.div>
  );
}
