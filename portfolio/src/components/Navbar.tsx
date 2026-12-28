import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import type { Lang } from '../types';
import { COPY, PROFILE } from '../data/content';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  logoHidden?: boolean;
  skipLogoDraw?: boolean;
}

const SECTION_IDS = ['about', 'projects', 'contact'] as const;

export function Navbar({
  lang,
  onLangChange,
  logoHidden = false,
  skipLogoDraw = false,
}: NavbarProps) {
  const t = COPY[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { id: 'about', label: t.about },
    { id: 'projects', label: t.projects },
    { id: 'contact', label: t.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#202026] bg-[#09090B]/88 backdrop-blur-md'
          : 'border-[#202026]/80 bg-[#09090B]/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1160px] items-center justify-between px-5 sm:h-[68px] sm:px-6 lg:px-0">
        {/* Brand */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]/40 rounded-md"
          aria-label="Home"
        >
          <span
            data-brand-logo-slot
            className={`inline-flex shrink-0 transition-opacity duration-150 ${
              logoHidden ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <BrandLogo
              animated={!skipLogoDraw}
              className="h-[30px] w-[30px] text-[#FAFAFA] transition-transform duration-200 group-hover:scale-105 sm:h-[32px] sm:w-[32px]"
            />
          </span>
          <span className="hidden font-mono text-[12px] tracking-[-0.01em] text-[#A1A1AA] transition-colors group-hover:text-[#FAFAFA] sm:inline">
            {PROFILE.handle}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                  isActive ? 'text-[#FAFAFA]' : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#FAFAFA]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Segmented EN | IT Toggle */}
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center gap-0.5 rounded-full border border-[#202026] bg-[#111114] p-[3px]"
          >
            {(['en', 'it'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  aria-pressed={active}
                  className={`relative cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] uppercase leading-none tracking-[0.04em] transition-colors ${
                    active ? 'font-semibold text-[#FAFAFA]' : 'text-[#71717A] hover:text-[#A1A1AA]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      className="absolute inset-0 rounded-full border border-[#2E2E36] bg-[#17171B]"
                      transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop CV Button */}
          <a
            href={PROFILE.cvPath}
            download
            className="hidden items-center gap-1.5 rounded-[10px] bg-[#FAFAFA] px-3 py-[7px] text-[13px] font-medium tracking-[-0.01em] text-[#09090B] transition-opacity hover:opacity-90 md:inline-flex"
          >
            {t.downloadCv}
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[8px] border border-[#202026] bg-[#111114] text-[#FAFAFA] transition-colors hover:border-[#2E2E36] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#202026] bg-[#0D0D10] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-5 py-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#17171B] hover:text-[#FAFAFA]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.cvPath}
                download
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FAFAFA] px-4 py-2.5 text-[14px] font-medium text-[#09090B]"
              >
                <Download className="h-4 w-4" />
                {t.downloadCv}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
