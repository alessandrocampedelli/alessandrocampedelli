import { type MouseEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText, Globe } from 'lucide-react';
import type { FilterKey, Lang, Project } from '../types';
import { COPY } from '../data/content';
import { PROJECTS } from '../data/projects';
import { CategoryBadge } from './CategoryBadge';
import { GitHubIcon } from './BrandIcons';
import { ArchiveIconStrip, TechChip } from './TechIcons';

interface ProjectsSectionProps {
  lang: Lang;
  activeFilter: FilterKey;
  onFilterChange: (filter: FilterKey) => void;
  onSelectProject: (project: Project) => void;
}

const FILTER_KEYS: FilterKey[] = ['all', 'ai', 'systems', 'fullstack'];

interface SpotlightCardProps {
  project: Project;
  lang: Lang;
  onSelect: (project: Project) => void;
}

function FeaturedCard({ project, lang, onSelect }: SpotlightCardProps) {
  const t = COPY[lang].work;
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`${project.title} — ${t.caseStudy}`}
      className="group relative flex h-full cursor-pointer flex-col justify-between gap-6 overflow-hidden rounded-[16px] border border-[#202026] bg-[#111114] p-6 transition-colors duration-200 hover:border-[#2E2E36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]/40 sm:p-7"
    >
      {/* Subtle hover spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, rgba(250, 250, 250, 0.045), transparent 55%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-[18px]">
        {/* Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CategoryBadge tone={project.badgeTone} label={project.badgeLabel[lang]} />
          <span className="font-mono text-[11px] tracking-[0.01em] text-[#71717A]">
            {project.date[lang]}
          </span>
        </div>

        {/* Title & Desc */}
        <div className="space-y-2">
          <h3 className="text-[20px] font-semibold leading-[1.22] tracking-[-0.018em] text-[#FAFAFA] sm:text-[23px]">
            {project.title}
          </h3>
          <p className="text-[14px] leading-[1.58] text-[#A1A1AA]">{project.shortDesc[lang]}</p>
        </div>

        {/* Bold Typographic KPI Strip */}
        <div className="grid grid-cols-2 overflow-hidden rounded-[10px] border border-[#202026] bg-[#0D0D10] sm:grid-cols-3">
          {project.kpis.map((kpi, idx) => (
            <div
              key={kpi.value}
              className={`flex flex-col gap-1 px-3.5 py-3 ${
                idx === 2 ? 'col-span-2 border-t border-[#202026] sm:col-span-1 sm:border-l sm:border-t-0' : ''
              } ${idx === 1 ? 'border-l border-[#202026]' : ''}`}
            >
              <span
                className={`font-mono font-semibold leading-[1.2] tracking-[-0.02em] text-[#FAFAFA] tabular-nums ${
                  kpi.value.length > 10 ? 'text-[13px] sm:text-[14px]' : 'text-[16px] sm:text-[18px]'
                }`}
              >
                {kpi.value}
              </span>
              <span className="font-mono text-[10px] tracking-[0.04em] text-[#71717A]">
                {kpi.label[lang]}
              </span>
            </div>
          ))}
        </div>

        {/* Tech Chips */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 6).map((item) => (
            <TechChip key={item} name={item} />
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-[#202026] pt-4">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[-0.005em] text-[#FAFAFA]">
          <span>{t.caseStudy}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>

        <div
          className="flex flex-wrap items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={project.links.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#202026] bg-[#17171B] px-2.5 py-1.5 text-[12px] font-medium text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:text-[#FAFAFA]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>{t.repository}</span>
            <ArrowUpRight className="h-3 w-3 opacity-65" />
          </a>

          {project.links.page && (
            <a
              href={project.links.page}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#202026] bg-[#17171B] px-2.5 py-1.5 text-[12px] font-medium text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:text-[#FAFAFA]"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{t.page}</span>
              <ArrowUpRight className="h-3 w-3 opacity-65" />
            </a>
          )}

          {project.links.thesisPdf && (
            <a
              href={project.links.thesisPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#202026] bg-[#17171B] px-2.5 py-1.5 text-[12px] font-medium text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:text-[#FAFAFA]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{t.thesisPdf}</span>
              <ArrowUpRight className="h-3 w-3 opacity-65" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({
  lang,
  activeFilter,
  onFilterChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const work = COPY[lang].work;
  const archiveCopy = COPY[lang].archive;

  const matchesFilter = (p: Project) =>
    activeFilter === 'all' || p.categories.includes(activeFilter);

  const countFor = (key: FilterKey) =>
    key === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(key)).length;

  const featuredProjects = PROJECTS.filter((p) => p.featured && matchesFilter(p));
  const archiveProjects = PROJECTS.filter((p) => !p.featured && matchesFilter(p));

  return (
    <section id="projects" aria-label={work.title} className="mx-auto max-w-[1160px] px-5 py-14 sm:px-6 sm:py-16 lg:px-0">
      {/* 02 / SELECTED WORK HEADER + FILTER BAR */}
      <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-2.5"
        >
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#71717A] sm:text-[12px]">
            {work.eyebrow}
          </p>
          <h2 className="text-[26px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#FAFAFA] sm:text-[32px]">
            {work.title}
          </h2>
        </motion.div>

        {/* Interactive Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_KEYS.map((key) => {
            const active = activeFilter === key;
            const count = countFor(key);
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(key)}
                className={`relative cursor-pointer rounded-full px-3.5 py-[7px] text-[13px] font-medium leading-none tracking-[-0.01em] transition-colors ${
                  active
                    ? 'text-[#09090B]'
                    : 'border border-[#202026] bg-[#111114] text-[#A1A1AA] hover:border-[#2E2E36] hover:text-[#FAFAFA]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {key === 'all' ? `${work.filters[key]} (${count})` : work.filters[key]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured 2x2 Bento Grid */}
      {featuredProjects.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {featuredProjects.map((project) => (
              <FeaturedCard
                key={project.id}
                project={project}
                lang={lang}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* 03 / PROJECT ARCHIVE */}
      {archiveProjects.length > 0 && (
        <div className={featuredProjects.length > 0 ? 'mt-16 sm:mt-20' : 'mt-4'}>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#71717A] sm:text-[12px]">
                {archiveCopy.eyebrow}
              </p>
              <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#FAFAFA] sm:text-[26px]">
                {archiveCopy.title}
              </h3>
            </div>
            <span className="font-mono text-[11px] tracking-[0.05em] text-[#71717A]">
              {archiveCopy.entriesLabel(archiveProjects.length)}
            </span>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-[#202026] bg-[#111114] px-4 py-1 sm:px-6">
            <div className="divide-y divide-[#202026]">
              <AnimatePresence mode="popLayout">
                {archiveProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="group -mx-4 flex cursor-pointer flex-col gap-3 px-4 py-[18px] transition-colors hover:bg-[#17171B]/50 sm:-mx-6 sm:px-6 lg:flex-row lg:items-center lg:gap-5"
                  >
                    {/* Year */}
                    <span className="hidden shrink-0 font-mono text-[11px] tracking-[0.01em] text-[#71717A] lg:block lg:w-[104px]">
                      {project.archiveYear}
                    </span>

                    {/* Title & Year (mobile) + Description */}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-[15px] font-medium leading-[1.35] tracking-[-0.005em] text-[#FAFAFA] transition-colors group-hover:text-white">
                          {project.title}
                        </h4>
                        <span className="shrink-0 font-mono text-[10px] text-[#71717A] lg:hidden">
                          {project.archiveYear}
                        </span>
                      </div>
                      <p className="text-[13px] leading-[1.45] text-[#A1A1AA]">
                        {project.archiveDesc[lang]}
                      </p>
                    </div>

                    {/* Badge + Stack + Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5 lg:justify-end lg:gap-5 lg:pt-0">
                      <div className="lg:w-[152px]">
                        <CategoryBadge
                          tone={project.badgeTone}
                          label={project.badgeLabel[lang]}
                        />
                      </div>

                      <div className="hidden lg:flex lg:w-[204px] lg:flex-col lg:gap-1.5">
                        <ArchiveIconStrip tech={project.tech} max={4} />
                        <span className="font-mono text-[11px] leading-[1.3] text-[#71717A]">
                          {project.archiveStack}
                        </span>
                      </div>

                      <div
                        className="flex shrink-0 items-center gap-3.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArchiveIconStrip tech={project.tech} max={3} className="lg:hidden" />
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="cursor-pointer text-[12px] font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                        >
                          {archiveCopy.details}
                        </button>
                        <a
                          href={project.links.repository}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#202026] bg-[#17171B] px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:text-[#FAFAFA]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>{archiveCopy.repository}</span>
                          <ArrowUpRight className="h-3 w-3 opacity-65" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}

      {/* Safety Empty State */}
      {featuredProjects.length === 0 && archiveProjects.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-[16px] border border-[#202026] bg-[#111114] px-6 py-14 text-center">
          <p className="text-[14px] text-[#A1A1AA]">{work.emptyState}</p>
          <button
            type="button"
            onClick={() => onFilterChange('all')}
            className="cursor-pointer rounded-full bg-[#FAFAFA] px-4 py-2 text-[13px] font-medium text-[#09090B]"
          >
            {work.resetFilter}
          </button>
        </div>
      )}
    </section>
  );
}
