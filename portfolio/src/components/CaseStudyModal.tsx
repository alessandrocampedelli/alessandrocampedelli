import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Globe, X } from 'lucide-react';
import type { Lang, Project } from '../types';
import { COPY } from '../data/content';
import { CategoryBadge } from './CategoryBadge';
import { GitHubIcon } from './BrandIcons';
import { TechChip } from './TechIcons';

interface CaseStudyModalProps {
  project: Project | null;
  lang: Lang;
  onClose: () => void;
}

export function CaseStudyModal({ project, lang, onClose }: CaseStudyModalProps) {
  const t = COPY[lang].modal;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/82 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-[780px] flex-col overflow-hidden rounded-[20px] border border-[#2E2E36] bg-[#111114] shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
          >
            {/* Sticky Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#202026] px-5 py-4 sm:px-8 sm:py-5">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <CategoryBadge tone={project.badgeTone} label={project.badgeLabel[lang]} />
                <span className="font-mono text-[11px] tracking-[0.01em] text-[#71717A]">
                  {project.date[lang]}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeLabel}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[#202026] bg-[#17171B] px-2.5 py-1 text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:text-[#FAFAFA]"
              >
                <span className="font-mono text-[10px] tracking-[0.04em]">ESC</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:space-y-[26px] sm:px-8 sm:py-7">
              <div className="space-y-2.5">
                <h2
                  id="case-study-title"
                  className="text-[22px] font-bold leading-[1.18] tracking-[-0.025em] text-[#FAFAFA] sm:text-[28px]"
                >
                  {project.modalTitle[lang]}
                </h2>
                <p className="text-[14px] leading-[1.6] text-[#A1A1AA] sm:text-[15px]">
                  {project.shortDesc[lang]}
                </p>
              </div>

              {/* 3-col KPI Bar */}
              <div className="grid grid-cols-1 divide-y divide-[#202026] overflow-hidden rounded-[10px] border border-[#202026] bg-[#0D0D10] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {project.kpis.map((kpi) => (
                  <div key={kpi.value} className="flex flex-col gap-1 px-[18px] py-3.5">
                    <span className="font-mono text-[20px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#FAFAFA] tabular-nums sm:text-[22px]">
                      {kpi.value}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.04em] text-[#71717A]">
                      {kpi.label[lang]}
                    </span>
                  </div>
                ))}
              </div>

              {/* 01 / Overview */}
              <div className="space-y-2">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#71717A]">
                  {t.overviewTitle}
                </h3>
                <p className="text-[14px] leading-[1.62] text-[#A1A1AA]">{project.overview[lang]}</p>
              </div>

              {/* 02 / Highlights */}
              <div className="space-y-2.5">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#71717A]">
                  {t.highlightsTitle}
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights[lang].map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[14px] leading-[1.55] text-[#A1A1AA]">
                      <span
                        className="mt-2 h-[5px] w-[5px] shrink-0 rounded-full bg-[#FAFAFA]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 03 / Tech Stack */}
              <div className="space-y-2.5">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#71717A]">
                  {t.techTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <TechChip key={item} name={item} />
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="flex shrink-0 flex-col gap-3 border-t border-[#202026] bg-[#0D0D10] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-[18px]">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.links.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#FAFAFA] px-4 py-2 text-[13px] font-medium text-[#09090B] transition-opacity hover:opacity-90"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>{t.viewRepository}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>

                {project.links.page && (
                  <a
                    href={project.links.page}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#2E2E36] bg-[#111114] px-4 py-2 text-[13px] font-medium text-[#FAFAFA] transition-colors hover:bg-[#17171B]"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#A1A1AA]" />
                    <span>{t.openPage}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                  </a>
                )}

                {project.links.thesisPdf && (
                  <a
                    href={project.links.thesisPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#2E2E36] bg-[#111114] px-4 py-2 text-[13px] font-medium text-[#FAFAFA] transition-colors hover:bg-[#17171B]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#A1A1AA]" />
                    <span>{t.readThesis}</span>
                  </a>
                )}
              </div>

              <span className="font-mono text-[11px] tracking-[0.01em] text-[#71717A]">
                {project.context[lang]}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
