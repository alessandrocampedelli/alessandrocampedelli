import { motion } from 'framer-motion';

interface BrandLogoProps {
  className?: string;
  animated?: boolean;
}

export function BrandLogo({ className = 'h-8 w-8', animated = false }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M5.5 33.5L15 13.2L24.5 33.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={animated ? { pathLength: 0, opacity: 0.4 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="15"
        cy="29.4"
        r="2.1"
        fill="currentColor"
        initial={animated ? { scale: 0, opacity: 0 } : false}
        animate={animated ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '15px 29.4px' }}
      />
      <motion.path
        d="M39.9 16.9A8.4 8.4 0 1 0 39.9 30.1"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="butt"
        initial={animated ? { pathLength: 0, opacity: 0.4 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
