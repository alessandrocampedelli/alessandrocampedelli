import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { FilterKey, Lang, Project } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutEducation } from './components/AboutEducation';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactFooter } from './components/ContactFooter';
import { type IntroPhase, IntroSplash } from './components/IntroSplash';

const INTRO_STORAGE_KEY = 'ac-intro-seen';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('ac-portfolio-lang');
    if (saved === 'en' || saved === 'it') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

function shouldPlayIntro(): boolean {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') {
      return false;
    }
  } catch {
    // ignore storage access issues
  }
  return true;
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [playedIntro] = useState<boolean>(shouldPlayIntro);
  const [introPhase, setIntroPhase] = useState<IntroPhase>(playedIntro ? 'drop' : 'done');

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('ac-portfolio-lang', lang);
    } catch {
      // ignore storage access issues
    }
  }, [lang]);

  useEffect(() => {
    if (introPhase === 'done') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [introPhase]);

  const handleMorphStart = useCallback(() => {
    setIntroPhase('morph');
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // ignore storage access issues
    }
    setIntroPhase('done');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <Navbar
          lang={lang}
          onLangChange={setLang}
          logoHidden={introPhase !== 'done'}
          skipLogoDraw={playedIntro}
        />

        <main>
          <Hero lang={lang} revealReady={introPhase !== 'drop'} />
          <AboutEducation lang={lang} />
          <ProjectsSection
            lang={lang}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onSelectProject={setSelectedProject}
          />
          <ContactFooter lang={lang} onLangChange={setLang} />
        </main>

        <CaseStudyModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />

        {introPhase !== 'done' && (
          <IntroSplash
            phase={introPhase}
            onMorphStart={handleMorphStart}
            onComplete={handleIntroComplete}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
