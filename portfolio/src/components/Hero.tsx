import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import type { Lang } from '../types';
import { COPY, PROFILE } from '../data/content';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  lang: Lang;
  revealReady?: boolean;
}

export function Hero({ lang, revealReady = true }: HeroProps) {
  const t = COPY[lang].hero;
  const revealTarget = revealReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 };

  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden">
      {/* Precision Grid + Soft Ambient Glow */}
      <div className="hero-precision-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-44 left-1/2 h-[380px] w-[900px] -translate-x-1/2 rounded-full bg-white/[0.035] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-24 lg:px-0 lg:pt-[104px]">
        <div className="flex flex-col items-start gap-5 sm:gap-6">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={revealTarget}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[#202026] bg-[#111114]/90 px-3 py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            </span>
            <span className="font-mono text-[10px] font-medium tracking-[0.06em] text-[#A1A1AA] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </motion.div>

          {/* Name & Role */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={revealTarget}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5 sm:space-y-3"
          >
            <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#FAFAFA]">
              {PROFILE.name}
            </h1>
            <p className="text-[18px] font-medium leading-[1.25] tracking-[-0.015em] text-[#A1A1AA] sm:text-[24px]">
              {t.role}
            </p>
          </motion.div>

          {/* Bio + Motto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={revealTarget}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[680px] space-y-3"
          >
            <p className="text-[15px] leading-[1.6] tracking-[-0.005em] text-[#A1A1AA] sm:text-[17px]">
              {t.bio}
            </p>
            <p className="font-motto text-[14px] leading-[1.5] text-[#FAFAFA]/85 sm:text-[15px]">
              {t.motto}
            </p>
          </motion.div>

          {/* Actions Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={revealTarget}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FAFAFA] px-[18px] py-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#09090B] transition-opacity hover:opacity-90"
            >
              <span>{t.exploreProjects}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#2E2E36] bg-[#111114]/60 px-[18px] py-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#FAFAFA] transition-colors hover:border-[#3F3F49] hover:bg-[#17171B]"
            >
              <Download className="h-4 w-4 text-[#A1A1AA]" />
              <span>{t.downloadCv}</span>
            </a>

            <span className="hidden h-5 w-px bg-[#202026] sm:mx-1 sm:inline-block" aria-hidden="true" />

            <div className="flex items-center justify-center gap-2.5 pt-1 sm:justify-start sm:pt-0">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#202026] bg-[#111114] text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:bg-[#17171B] hover:text-[#FAFAFA]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#202026] bg-[#111114] text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:bg-[#17171B] hover:text-[#FAFAFA]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#202026] bg-[#111114] text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:bg-[#17171B] hover:text-[#FAFAFA]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* 3-stat mono strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={revealReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 divide-y divide-[#202026] border-y border-[#202026] sm:mt-16 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {t.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-1 py-5 sm:py-6 ${
                idx === 0 ? 'sm:pr-7' : idx === 1 ? 'sm:px-7' : 'sm:pl-7'
              }`}
            >
              <span className="font-mono text-[18px] font-semibold leading-tight tracking-[-0.02em] text-[#FAFAFA] tabular-nums sm:text-[20px]">
                {stat.value}
              </span>
              <span className="font-mono text-[10px] tracking-[0.04em] text-[#71717A] sm:text-[11px]">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
