import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from 'lucide-react';
import type { Lang } from '../types';
import { COPY, PROFILE } from '../data/content';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons';
import { BrandLogo } from './BrandLogo';
import { PilotIdleMark } from './PilotIdleMark';

interface ContactFooterProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function ContactFooter({ lang, onLangChange }: ContactFooterProps) {
  const t = COPY[lang].contact;
  const f = COPY[lang].footer;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const cards = [
    {
      key: 'email',
      label: t.channels.email,
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      external: false,
      icon: <Mail className="h-[18px] w-[18px]" />,
      hasCopy: true,
    },
    {
      key: 'github',
      label: t.channels.github,
      value: PROFILE.githubHandle,
      href: PROFILE.githubUrl,
      external: true,
      icon: <GitHubIcon className="h-[18px] w-[18px]" />,
      hasCopy: false,
    },
    {
      key: 'linkedin',
      label: t.channels.linkedin,
      value: PROFILE.linkedinLabel,
      href: PROFILE.linkedinUrl,
      external: true,
      icon: <LinkedInIcon className="h-[18px] w-[18px]" />,
      hasCopy: false,
    },
    {
      key: 'instagram',
      label: t.channels.instagram,
      value: PROFILE.instagramHandle,
      href: PROFILE.instagramUrl,
      external: true,
      icon: <InstagramIcon className="h-[18px] w-[18px]" />,
      hasCopy: false,
    },
  ];

  return (
    <>
      <section
        id="contact"
        aria-label={t.title}
        className="border-t border-[#202026]"
      >
        <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-6 sm:pb-24 sm:pt-16 lg:px-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#71717A] sm:text-[12px]">
                {t.eyebrow}
              </p>
              <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#FAFAFA] sm:text-[40px]">
                {t.title}
              </h2>
              <p className="max-w-[600px] text-[15px] leading-[1.55] text-[#A1A1AA] sm:text-[16px]">
                {t.subtitle}
              </p>
            </div>

            <PilotIdleMark lang={lang} />
          </motion.div>

          {/* 4 Contact Bento Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <a
                key={card.key}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="group flex min-w-0 flex-col justify-between gap-[18px] rounded-[16px] border border-[#202026] bg-[#111114] p-5 transition-colors hover:border-[#2E2E36] hover:bg-[#17171B]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#202026] bg-[#17171B] text-[#FAFAFA]">
                    {card.icon}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {card.hasCopy && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        title={copied ? t.emailCopied : t.copyEmail}
                        aria-label={copied ? t.emailCopied : t.copyEmail}
                        className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[6px] border border-[#202026] bg-[#0D0D10] px-2 font-mono text-[10px] text-[#A1A1AA] transition-colors hover:border-[#2E2E36] hover:text-[#FAFAFA]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-[#34D399]" />
                            <span className="text-[#34D399]">{t.emailCopied}</span>
                          </>
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    )}
                    <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FAFAFA]" />
                  </div>
                </div>

                <div className="min-w-0 space-y-1">
                  <span className="block font-mono text-[11px] tracking-[0.05em] text-[#71717A]">
                    {card.label}
                  </span>
                  <span className="block truncate text-[14px] font-medium tracking-[-0.01em] text-[#FAFAFA]">
                    {card.value}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Document Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FAFAFA] px-[18px] py-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#09090B] transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              <span>{t.downloadCv}</span>
            </a>
            <a
              href={PROFILE.thesisPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#2E2E36] bg-[#111114]/60 px-[18px] py-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#FAFAFA] transition-colors hover:border-[#3F3F49] hover:bg-[#17171B]"
            >
              <FileText className="h-4 w-4 text-[#A1A1AA]" />
              <span>{t.readThesis}</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#202026]">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-0">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="h-5 w-5 text-[#A1A1AA]" />
            <p className="text-[12px] text-[#71717A]">{f.copy}</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onLangChange(lang === 'en' ? 'it' : 'en')}
              className="cursor-pointer font-mono text-[11px] tracking-[0.04em] text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
            >
              {lang === 'en' ? 'Switch to IT' : 'Passa a EN'}
            </button>
            <span className="font-mono text-[11px] tracking-[0.02em] text-[#71717A]">
              {f.built}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
