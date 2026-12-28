import {
  siAndroid,
  siAngular,
  siApache,
  siCamunda,
  siCss,
  siDocker,
  siExpress,
  siGooglemaps,
  siJetpackcompose,
  siJupyter,
  siKotlin,
  siMongodb,
  siMysql,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPhp,
  siPlotly,
  siPostgresql,
  siPython,
  siPytorch,
  siRedis,
  siScikitlearn,
  siSpringboot,
  siStreamlit,
  siTypescript,
} from 'simple-icons';

interface MonochromeIcon {
  path: string;
  title: string;
}

// Clean monochrome fallback glyph for OpenAI (Sparkle/flower knot style)
const OPENAI_MONO_PATH =
  'M12 2.25a.75.75 0 0 1 .72.54l1.56 5.45 5.45 1.56a.75.75 0 0 1 0 1.44l-5.45 1.56-1.56 5.45a.75.75 0 0 1-1.44 0l-1.56-5.45-5.45-1.56a.75.75 0 0 1 0-1.44l5.45-1.56 1.56-5.45a.75.75 0 0 1 .72-.54Z';

const TECH_ICON_MAP: Record<string, MonochromeIcon> = {
  java: siOpenjdk,
  'java 21': siOpenjdk,
  javafx: siOpenjdk,
  'spring boot': siSpringboot,
  angular: siAngular,
  'angular 21': siAngular,
  postgresql: siPostgresql,
  redis: siRedis,
  docker: siDocker,
  'camunda 8': siCamunda,
  python: siPython,
  pytorch: siPytorch,
  pandas: siPandas,
  numpy: siNumpy,
  plotly: siPlotly,
  jupyter: siJupyter,
  streamlit: siStreamlit,
  'scikit-learn': siScikitlearn,
  kotlin: siKotlin,
  android: siAndroid,
  'jetpack compose': siJetpackcompose,
  'google maps api': siGooglemaps,
  typescript: siTypescript,
  'node.js': siNodedotjs,
  express: siExpress,
  mongodb: siMongodb,
  'openai api': { path: OPENAI_MONO_PATH, title: 'OpenAI API' },
  mysql: siMysql,
  php: siPhp,
  apache: siApache,
  css: siCss,
};

export function getTechIcon(name: string): MonochromeIcon | null {
  return TECH_ICON_MAP[name.trim().toLowerCase()] ?? null;
}

interface TechIconProps {
  icon: MonochromeIcon;
  className?: string;
}

export function TechIcon({ icon, className = 'h-3.5 w-3.5' }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

interface TechChipProps {
  name: string;
}

export function TechChip({ name }: TechChipProps) {
  const icon = getTechIcon(name);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#202026] bg-[#17171B] px-2.5 py-1 font-mono text-[11px] leading-none tracking-[0.01em] text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:text-[#FAFAFA]">
      {icon && <TechIcon icon={icon} className="h-3.5 w-3.5 text-[#D4D4D8]" />}
      <span>{name}</span>
    </span>
  );
}

interface ArchiveIconStripProps {
  tech: string[];
  max?: number;
  className?: string;
}

export function ArchiveIconStrip({ tech, max = 4, className = '' }: ArchiveIconStripProps) {
  const seen = new Set<string>();
  const icons: Array<{ key: string; icon: MonochromeIcon }> = [];

  for (const name of tech) {
    const icon = getTechIcon(name);
    if (!icon || seen.has(icon.title)) continue;
    seen.add(icon.title);
    icons.push({ key: name, icon });
    if (icons.length >= max) break;
  }

  if (icons.length === 0) return null;

  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="Technologies">
      {icons.map(({ key, icon }) => (
        <span
          key={key}
          title={key}
          className="inline-flex items-center justify-center text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
        >
          <TechIcon icon={icon} className="h-3.5 w-3.5" />
        </span>
      ))}
    </div>
  );
}
