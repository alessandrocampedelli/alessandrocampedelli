import { motion } from 'framer-motion';
import type { Lang } from '../types';
import { COPY, PROFILE } from '../data/content';

interface AboutEducationProps {
  lang: Lang;
}

export function AboutEducation({ lang }: AboutEducationProps) {
  const t = COPY[lang].about;

  return (
    <section
      id="about"
      aria-label={t.eyebrow}
      className="mx-auto max-w-[1160px] px-5 py-14 sm:px-6 sm:py-[72px] lg:px-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 space-y-2.5"
      >
        <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#71717A] sm:text-[12px]">
          {t.eyebrow}
        </p>
        <h2 className="text-[26px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#FAFAFA] sm:text-[32px]">
          {t.title}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr] lg:items-center lg:gap-12">
        {/* Bare Portrait Photo */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group relative aspect-square w-full max-w-[280px] overflow-hidden rounded-[14px] bg-[#0D0D10] ring-1 ring-inset ring-white/10 lg:max-w-none"
        >
          <img
            src={PROFILE.portraitPath}
            alt={t.portraitAlt}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </motion.div>

        {/* Bare Editorial About Text (no card container, no eyebrow label) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[680px] space-y-4"
        >
          {t.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'text-[16px] leading-[1.72] text-[#E4E4E7] sm:text-[17px]'
                  : 'text-[15px] leading-[1.72] text-[#A1A1AA] sm:text-[16px]'
              }
            >
              {paragraph}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
