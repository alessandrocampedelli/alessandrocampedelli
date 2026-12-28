import type { BadgeTone } from '../types';

const TONE_STYLES: Record<BadgeTone, { color: string; bg: string; border: string }> = {
  systems: {
    color: '#818CF8',
    bg: 'rgba(129, 140, 248, 0.12)',
    border: 'rgba(129, 140, 248, 0.30)',
  },
  rl: {
    color: '#A78BFA',
    bg: 'rgba(167, 139, 250, 0.12)',
    border: 'rgba(167, 139, 250, 0.30)',
  },
  cv: {
    color: '#34D399',
    bg: 'rgba(52, 211, 153, 0.12)',
    border: 'rgba(52, 211, 153, 0.30)',
  },
  nlp: {
    color: '#FBBF24',
    bg: 'rgba(251, 191, 36, 0.12)',
    border: 'rgba(251, 191, 36, 0.30)',
  },
  ds: {
    color: '#38BDF8',
    bg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.30)',
  },
  mobile: {
    color: '#60A5FA',
    bg: 'rgba(96, 165, 250, 0.12)',
    border: 'rgba(96, 165, 250, 0.30)',
  },
  web: {
    color: '#FB7185',
    bg: 'rgba(251, 113, 133, 0.12)',
    border: 'rgba(251, 113, 133, 0.30)',
  },
  db: {
    color: '#FB923C',
    bg: 'rgba(251, 146, 60, 0.12)',
    border: 'rgba(251, 146, 60, 0.30)',
  },
};

interface CategoryBadgeProps {
  tone: BadgeTone;
  label: string;
  className?: string;
}

export function CategoryBadge({ tone, label, className = '' }: CategoryBadgeProps) {
  const style = TONE_STYLES[tone];

  return (
    <span
      className={`inline-flex items-center gap-[7px] rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium leading-none tracking-[0.04em] whitespace-nowrap ${className}`}
      style={{
        color: style.color,
        backgroundColor: style.bg,
        borderColor: style.border,
      }}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: style.color }}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
