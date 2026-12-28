import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Lang } from '../types';

interface PilotIdleMarkProps {
  lang: Lang;
}

const SPARKLES = [
  { id: 'tl', x: 18, y: 24, color: '#34D399', size: 7 },
  { id: 'tr', x: 122, y: 22, color: '#FAFAFA', size: 8 },
  { id: 'ml', x: 12, y: 66, color: '#FAFAFA', size: 5.5 },
  { id: 'mr', x: 128, y: 64, color: '#34D399', size: 6.5 },
];

export function PilotIdleMark({ lang }: PilotIdleMarkProps) {
  const [hovered, setHovered] = useState(false);
  const [jumpKey, setJumpKey] = useState(0);
  const [jumping, setJumping] = useState(false);

  const label =
    lang === 'it'
      ? 'Pilota cartoon AC — passa il mouse per salutare o clicca per farlo saltare'
      : 'Playful AC racing pilot mascot — hover to wave or click to jump';

  const handleClick = () => {
    setJumpKey((k) => k + 1);
    setJumping(true);
    window.setTimeout(() => setJumping(false), 620);
  };

  const isHappy = hovered || jumping;

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={label}
      className="group relative flex h-[152px] w-[124px] shrink-0 cursor-pointer items-center justify-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]/40 sm:h-[176px] sm:w-[144px]"
    >
      {/* Ambient soft glow */}
      <motion.span
        aria-hidden="true"
        animate={{
          opacity: isHappy ? 0.95 : 0.45,
          scale: jumping ? 1.18 : hovered ? 1.08 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-3 bottom-6 top-3 rounded-full bg-[#34D399]/12 blur-2xl"
      />

      <svg
        viewBox="0 0 140 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="ac-chibi-visor-clip">
            <path d="M35 43C46 37.5 94 37.5 105 43C107.8 52.5 105.5 64 99.5 69.5C87.5 75.5 52.5 75.5 40.5 69.5C34.5 64 32.2 52.5 35 43Z" />
          </clipPath>

          <linearGradient id="ac-chibi-helmet-grad" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#2A2A32" />
            <stop offset="55%" stopColor="#191920" />
            <stop offset="100%" stopColor="#101015" />
          </linearGradient>

          <linearGradient id="ac-chibi-visor-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#17171D" />
            <stop offset="55%" stopColor="#09090B" />
            <stop offset="100%" stopColor="#0B1B15" />
          </linearGradient>

          <linearGradient id="ac-chibi-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FAFAFA" stopOpacity="0" />
            <stop offset="48%" stopColor="#FAFAFA" stopOpacity="0.24" />
            <stop offset="66%" stopColor="#34D399" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow scaling inversely with bounce / jump */}
        <motion.ellipse
          cx="70"
          cy="167"
          rx="32"
          ry="5.5"
          fill="#000000"
          animate={
            jumping
              ? { scaleX: [1, 0.62, 1.08, 1], opacity: [0.55, 0.25, 0.6, 0.55] }
              : { scaleX: [1, 0.88, 1], opacity: [0.55, 0.38, 0.55] }
          }
          transition={
            jumping
              ? { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ transformOrigin: '70px 167px' }}
        />

        {/* Sparkle bursts on celebratory click jump */}
        <AnimatePresence>
          {jumping &&
            SPARKLES.map((s) => (
              <motion.path
                key={`${jumpKey}-${s.id}`}
                d={`M${s.x} ${s.y - s.size} L${s.x + s.size * 0.28} ${s.y - s.size * 0.28} L${s.x + s.size} ${s.y} L${s.x + s.size * 0.28} ${s.y + s.size * 0.28} L${s.x} ${s.y + s.size} L${s.x - s.size * 0.28} ${s.y + s.size * 0.28} L${s.x - s.size} ${s.y} L${s.x - s.size * 0.28} ${s.y - s.size * 0.28} Z`}
                fill={s.color}
                initial={{ scale: 0, opacity: 0, rotate: -20 }}
                animate={{ scale: [0, 1.15, 0], opacity: [0, 1, 0], rotate: [0, 25, 45] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: `${s.x}px ${s.y}px` }}
              />
            ))}
        </AnimatePresence>

        {/* Full Standing Character Container (bounce + podium jump) */}
        <motion.g
          animate={
            jumping
              ? { y: [0, -20, 2, 0], rotate: [0, -3, 2, 0] }
              : { y: [0, -4.5, 0], rotate: 0 }
          }
          transition={
            jumping
              ? { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ transformOrigin: '70px 160px' }}
        >
          {/* Left Arm (relaxed on side, cheers up on jump) */}
          <motion.g
            animate={
              jumping
                ? { rotate: [0, 62, 48, 0] }
                : hovered
                  ? { rotate: 10 }
                  : { rotate: [0, 4, 0] }
            }
            transition={
              jumping
                ? { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
                : hovered
                  ? { type: 'spring', stiffness: 260, damping: 18 }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '47px 96px' }}
          >
            <path
              d="M47 93C37 97 31 108 32.5 121"
              stroke="#191920"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M47 93C37 97 31 108 32.5 121"
              stroke="#3F3F49"
              strokeWidth="1.35"
              strokeLinecap="round"
              fill="none"
            />
            {/* Emerald arm stripe */}
            <path
              d="M41.5 96.5C35.5 101 32 108.5 32.5 115.5"
              stroke="#34D399"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Chunky cartoon racing glove */}
            <circle cx="33" cy="123" r="8" fill="#111114" stroke="#3F3F49" strokeWidth="1.5" />
            <path d="M27.5 120.5C31 119 35 119 38.5 120.5" stroke="#FAFAFA" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="38" cy="121.5" r="3" fill="#17171B" stroke="#3F3F49" strokeWidth="1.2" />
          </motion.g>

          {/* Right Arm (waves hello on hover, cheers up on jump!) */}
          <motion.g
            animate={
              jumping
                ? { rotate: [0, -56, -42, 0] }
                : hovered
                  ? { rotate: [-18, -36, -12, -36, -18] }
                  : { rotate: [0, -5, 0] }
            }
            transition={
              jumping
                ? { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
                : hovered
                  ? { duration: 0.85, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '93px 96px' }}
          >
            <path
              d="M93 93C103 95 111 89 113 77"
              stroke="#191920"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M93 93C103 95 111 89 113 77"
              stroke="#3F3F49"
              strokeWidth="1.35"
              strokeLinecap="round"
              fill="none"
            />
            {/* Emerald arm stripe */}
            <path
              d="M98.5 93C104.5 92.5 109.5 87.5 111.5 80.5"
              stroke="#34D399"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Chunky waving racing glove */}
            <circle cx="113.5" cy="73.5" r="8.2" fill="#111114" stroke="#3F3F49" strokeWidth="1.5" />
            <path d="M108 77C111.5 78.5 115.5 78.5 119 77" stroke="#FAFAFA" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="106.5" cy="74.5" r="3.2" fill="#17171B" stroke="#3F3F49" strokeWidth="1.2" />
            <rect x="111.5" y="62.5" width="4" height="7" rx="2" fill="#111114" stroke="#3F3F49" strokeWidth="1.1" />
            <rect x="116" y="64" width="3.8" height="6.5" rx="1.9" fill="#111114" stroke="#3F3F49" strokeWidth="1.1" />
          </motion.g>

          {/* Legs & Chunky Cartoon Racing Boots */}
          <g>
            {/* Left leg */}
            <rect x="51" y="122" width="16" height="32" rx="7.5" fill="#191920" stroke="#3F3F49" strokeWidth="1.4" />
            <line x1="55" y1="127" x2="55" y2="147" stroke="#34D399" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
            <line x1="58.5" y1="128" x2="58.5" y2="145" stroke="#FAFAFA" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
            {/* Right leg */}
            <rect x="73" y="122" width="16" height="32" rx="7.5" fill="#191920" stroke="#3F3F49" strokeWidth="1.4" />
            <line x1="85" y1="127" x2="85" y2="147" stroke="#34D399" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
            <line x1="81.5" y1="128" x2="81.5" y2="145" stroke="#FAFAFA" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />

            {/* Left racing boot */}
            <path
              d="M45 157C45 152.5 49 150 55 150H66C68.5 150 69.5 152 69.5 156V161C69.5 163.2 67.8 164.5 65.5 164.5H48C46 164.5 45 162.8 45 160.5V157Z"
              fill="#111114"
              stroke="#3F3F49"
              strokeWidth="1.4"
            />
            <path d="M46 162H68.5" stroke="#FAFAFA" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M48 156.5H56" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />

            {/* Right racing boot */}
            <path
              d="M70.5 156C70.5 152 71.5 150 74 150H85C91 150 95 152.5 95 157V160.5C95 162.8 94 164.5 92 164.5H74.5C72.2 164.5 70.5 163.2 70.5 161V156Z"
              fill="#111114"
              stroke="#3F3F49"
              strokeWidth="1.4"
            />
            <path d="M71.5 162H94" stroke="#FAFAFA" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M84 156.5H92" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Compact Racing Suit Torso */}
          <g>
            <path
              d="M46 95C46 88 52 84.5 70 84.5C88 84.5 94 88 94 95V121C94 126.5 89.5 129.5 83.5 129.5H56.5C50.5 129.5 46 126.5 46 121V95Z"
              fill="#191920"
              stroke="#3F3F49"
              strokeWidth="1.5"
            />
            {/* Crisp white chest/side stripes */}
            <path d="M51 89L54.5 117" stroke="#FAFAFA" strokeOpacity="0.6" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M89 89L85.5 117" stroke="#FAFAFA" strokeOpacity="0.6" strokeWidth="1.7" strokeLinecap="round" />
            {/* Emerald vertical racing accent */}
            <path d="M48 92L51 116" stroke="#34D399" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
            <path d="M92 92L89 116" stroke="#34D399" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
            {/* Suit waist belt */}
            <rect x="45.5" y="116" width="49" height="7" rx="3" fill="#111114" stroke="#3F3F49" strokeWidth="1.3" />
            <rect x="64" y="117.3" width="12" height="4.4" rx="1.8" fill="#17171B" stroke="#34D399" strokeWidth="1.2" />
            {/* Mini AC Minimal Apex chest emblem */}
            <g transform="translate(61 95) scale(0.38)">
              <path
                d="M5.5 33.5L15 13.2L24.5 33.5"
                stroke="#FAFAFA"
                strokeWidth="4.6"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <circle cx="15" cy="29.4" r="2.4" fill="#FAFAFA" />
              <path
                d="M39.9 16.9A8.4 8.4 0 1 0 39.9 30.1"
                stroke="#FAFAFA"
                strokeWidth="4.6"
                strokeLinecap="butt"
              />
            </g>
            {/* Collar */}
            <path
              d="M55 83.5C55 80.5 60 79.5 70 79.5C80 79.5 85 80.5 85 83.5L86 89C79 91.5 61 91.5 54 89L55 83.5Z"
              fill="#111114"
              stroke="#3F3F49"
              strokeWidth="1.3"
            />
          </g>

          {/* Oversized Playful Cartoon Helmet Head */}
          <motion.g
            animate={{ rotate: isHappy ? -6 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            style={{ transformOrigin: '70px 82px' }}
          >
            {/* Subtle top aero fin */}
            <path
              d="M52 17C61 10.5 79 10.5 88 17"
              stroke="#FAFAFA"
              strokeOpacity="0.22"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Side round visor ear-pods */}
            <circle cx="29.5" cy="56" r="7" fill="#17171B" stroke="#3F3F49" strokeWidth="1.4" />
            <circle cx="110.5" cy="56" r="7" fill="#17171B" stroke="#3F3F49" strokeWidth="1.4" />
            <circle cx="110.5" cy="56" r="2.5" fill="#34D399" />

            {/* Rounded oversized cartoon helmet shell */}
            <path
              d="M70 13C44 13 28 31 28 53C28 73 41 86 70 86C99 86 112 73 112 53C112 31 96 13 70 13Z"
              fill="url(#ac-chibi-helmet-grad)"
              stroke="#3F3F49"
              strokeWidth="1.75"
            />

            {/* Cute top-left glossy highlight */}
            <path
              d="M41 30C47 22 57 17.5 68 17"
              stroke="#FAFAFA"
              strokeOpacity="0.2"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Emerald rim-light along right edge */}
            <path
              d="M100 28C107.5 36.5 111 46.5 110 57C109 68 101.5 76.5 92 81"
              stroke="#34D399"
              strokeWidth="2"
              strokeLinecap="round"
              opacity={isHappy ? 0.95 : 0.55}
              style={{ transition: 'opacity 220ms ease' }}
            />

            {/* Exact white AC Minimal Apex logo on forehead */}
            <g transform="translate(59 17.5) scale(0.46)">
              <path
                d="M5.5 33.5L15 13.2L24.5 33.5"
                stroke="#FAFAFA"
                strokeWidth="4.4"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <circle cx="15" cy="29.4" r="2.3" fill="#FAFAFA" />
              <path
                d="M39.9 16.9A8.4 8.4 0 1 0 39.9 30.1"
                stroke="#FAFAFA"
                strokeWidth="4.4"
                strokeLinecap="butt"
              />
            </g>

            {/* Closed glossy dark cartoon visor */}
            <path
              d="M35 43C46 37.5 94 37.5 105 43C107.8 52.5 105.5 64 99.5 69.5C87.5 75.5 52.5 75.5 40.5 69.5C34.5 64 32.2 52.5 35 43Z"
              fill="url(#ac-chibi-visor-grad)"
              stroke="#2E2E36"
              strokeWidth="1.6"
            />

            {/* Inside visor: expressive LED eyes + reflection sweep */}
            <g clipPath="url(#ac-chibi-visor-clip)">
              {/* Idle diagonal glass sheen */}
              <motion.rect
                x="-28"
                y="24"
                width="26"
                height="62"
                fill="url(#ac-chibi-sheen)"
                transform="rotate(20 70 56)"
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: [0, 155], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  repeatDelay: 3.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* Expressive LED Visor Eyes */}
              {isHappy ? (
                <g stroke="#34D399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M47 58.5C50.5 51 58.5 51 62 58.5" />
                  <path d="M78 58.5C81.5 51 89.5 51 93 58.5" />
                </g>
              ) : (
                <g fill="#34D399">
                  <motion.rect
                    x="49"
                    y="49.5"
                    width="11"
                    height="14"
                    rx="5.5"
                    animate={{ scaleY: [1, 1, 0.14, 1, 1] }}
                    transition={{
                      duration: 4.2,
                      times: [0, 0.86, 0.9, 0.94, 1],
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ transformOrigin: '54.5px 56.5px' }}
                  />
                  <motion.rect
                    x="80"
                    y="49.5"
                    width="11"
                    height="14"
                    rx="5.5"
                    animate={{ scaleY: [1, 1, 0.14, 1, 1] }}
                    transition={{
                      duration: 4.2,
                      times: [0, 0.86, 0.9, 0.94, 1],
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ transformOrigin: '85.5px 56.5px' }}
                  />
                  {/* Cute white specular eye glints */}
                  <circle cx="52.5" cy="53" r="2" fill="#FAFAFA" opacity="0.85" />
                  <circle cx="83.5" cy="53" r="2" fill="#FAFAFA" opacity="0.85" />
                </g>
              )}
            </g>

            {/* Chin vents */}
            <g stroke="#2E2E36" strokeWidth="1.5" strokeLinecap="round">
              <line x1="60" y1="77.5" x2="80" y2="77.5" />
              <line x1="63" y1="81" x2="77" y2="81" />
            </g>
          </motion.g>
        </motion.g>
      </svg>
    </button>
  );
}
