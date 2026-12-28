import type { FilterKey, Lang } from '../types';

export const PROFILE = {
  name: 'Alessandro Campedelli',
  handle: 'alessandro.campedelli',
  email: 'alessandro.campedelli15@gmail.com',
  githubUrl: 'https://github.com/alessandrocampedelli',
  githubHandle: 'alessandrocampedelli',
  linkedinUrl: 'https://www.linkedin.com/in/alessandro-campedelli/',
  linkedinLabel: 'Alessandro Campedelli',
  instagramUrl: 'https://www.instagram.com/_alessandrocampedelli_/',
  instagramHandle: '_alessandrocampedelli_',
  cvPath: './Alessandro_Campedelli_CV.pdf',
  thesisPath: './campedelli_alessandro_tesi.pdf',
  portraitPath: './portrait.jpg',
  location: 'Santarcangelo di Romagna, IT',
  timezone: 'UTC+1',
};

export interface CopyBundle {
  nav: {
    about: string;
    projects: string;
    contact: string;
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    bio: string;
    motto: string;
    exploreProjects: string;
    downloadCv: string;
    stats: Array<{ value: string; label: string }>;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    portraitAlt: string;
  };
  work: {
    eyebrow: string;
    title: string;
    filters: Record<FilterKey, string>;
    caseStudy: string;
    repository: string;
    page: string;
    thesisPdf: string;
    emptyState: string;
    resetFilter: string;
  };
  archive: {
    eyebrow: string;
    title: string;
    entriesLabel: (count: number) => string;
    details: string;
    repository: string;
  };
  modal: {
    overviewTitle: string;
    highlightsTitle: string;
    techTitle: string;
    viewRepository: string;
    openPage: string;
    readThesis: string;
    closeLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadCv: string;
    readThesis: string;
    emailCopied: string;
    copyEmail: string;
    channels: {
      email: string;
      github: string;
      linkedin: string;
      instagram: string;
    };
  };
  footer: {
    copy: string;
    built: string;
  };
}

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      downloadCv: 'Download CV',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'ALMA MATER STUDIORUM · UNIVERSITY OF BOLOGNA',
      role: "Master's Student in Computer Science",
      bio: "Proactive Computer Science student at the University of Bologna — graduated 110/110 with honours at Bachelor's, holding a 29/30 average at Master's. Focused on building reliable distributed systems, applied AI, and modern full-stack software.",
      motto: '"Build things that work. Make them matter."',
      exploreProjects: 'Explore Projects',
      downloadCv: 'Download CV',
      stats: [
        { value: '110/110 cum laude', label: 'B.S. COMPUTER SCIENCE FOR MANAGEMENT · UNIBO' },
        { value: '29/30 average', label: 'M.S. COMPUTER SCIENCE · CURRENT GPA' },
        { value: '9 shipped projects', label: 'AI, DISTRIBUTED SYSTEMS & FULL-STACK' },
      ],
    },
    about: {
      eyebrow: '01 / ABOUT',
      title: 'Bridging computer science & management.',
      paragraphs: [
        "I'm Alessandro, a Master's student in Computer Science at the University of Bologna with a background in Computer Science for Management. I like working across the full spectrum of technology: designing backend architectures and complex systems, experimenting with AI and data, building products end-to-end, and connecting the technical side with product and management thinking.",
        "In how I work, I'm pragmatic and detail-oriented. I care about precision, clean structure, and building things that actually hold up in practice rather than stopping at theory.",
        "Away from the screen, you'll usually find me playing sports or planning the next trip.",
      ],
      portraitAlt: 'Portrait of Alessandro Campedelli',
    },
    work: {
      eyebrow: '02 / SELECTED WORK',
      title: 'Featured Projects',
      filters: {
        all: 'All',
        ai: 'AI & ML',
        systems: 'Systems & Backend',
        fullstack: 'Full-Stack & Mobile',
      },
      caseStudy: 'Case Study',
      repository: 'Repository',
      page: 'Page',
      thesisPdf: 'Thesis PDF',
      emptyState: 'No featured projects match this filter.',
      resetFilter: 'Show all projects',
    },
    archive: {
      eyebrow: '03 / PROJECT ARCHIVE',
      title: 'More Projects',
      entriesLabel: (count) => `${String(count).padStart(2, '0')} ${count === 1 ? 'ENTRY' : 'ENTRIES'}`,
      details: 'Details',
      repository: 'Repository',
    },
    modal: {
      overviewTitle: '01 / OVERVIEW & PROBLEM',
      highlightsTitle: '02 / ARCHITECTURE & KEY HIGHLIGHTS',
      techTitle: '03 / TECH STACK',
      viewRepository: 'View Repository',
      openPage: 'Open Project Page',
      readThesis: 'Read Thesis PDF',
      closeLabel: 'Close dialog',
    },
    contact: {
      eyebrow: '04 / CONTACT',
      title: "Let's build something together.",
      subtitle: 'Open to collaborations, software engineering opportunities, and technical conversations.',
      downloadCv: 'Download CV (PDF)',
      readThesis: "Read Bachelor's Thesis (PDF)",
      emailCopied: 'Copied',
      copyEmail: 'Copy email address',
      channels: {
        email: 'EMAIL',
        github: 'GITHUB',
        linkedin: 'LINKEDIN',
        instagram: 'INSTAGRAM',
      },
    },
    footer: {
      copy: '© 2026 Alessandro Campedelli · Santarcangelo di Romagna, Italy',
      built: 'EN / IT · Built with React, Vite & Tailwind',
    },
  },
  it: {
    nav: {
      about: 'Chi sono',
      projects: 'Progetti',
      contact: 'Contatti',
      downloadCv: 'Scarica CV',
      openMenu: 'Apri menu di navigazione',
      closeMenu: 'Chiudi menu di navigazione',
    },
    hero: {
      eyebrow: 'ALMA MATER STUDIORUM · UNIVERSITÀ DI BOLOGNA',
      role: 'Studente Magistrale in Informatica',
      bio: "Studente proattivo di Informatica all'Università di Bologna — laureato 110/110 e lode alla triennale, media del 29/30 alla magistrale. Mi concentro su sistemi distribuiti affidabili, AI applicata e sviluppo full-stack moderno.",
      motto: '"Costruisci cose che funzionano. Rendile rilevanti."',
      exploreProjects: 'Esplora Progetti',
      downloadCv: 'Scarica CV',
      stats: [
        { value: '110/110 e lode', label: 'LAUREA TRIENNALE · INFORMATICA PER IL MANAGEMENT' },
        { value: 'Media 29/30', label: 'LAUREA MAGISTRALE · INFORMATICA (UNIBO)' },
        { value: '9 progetti realizzati', label: 'AI, SISTEMI DISTRIBUITI & FULL-STACK' },
      ],
    },
    about: {
      eyebrow: '01 / CHI SONO',
      title: 'Unire informatica e management.',
      paragraphs: [
        "Sono Alessandro, studente magistrale in Informatica all'Università di Bologna con una formazione in Informatica per il Management. Mi piace spaziare tra diversi lati della tecnologia: progettare architetture backend e sistemi complessi, lavorare con AI e dati, costruire prodotti completi end-to-end e fare da ponte tra informatica, prodotto e management.",
        'Nel modo in cui lavoro sono pragmatico, preciso e attento ai dettagli. Preferisco soluzioni concrete e ben strutturate che funzionano davvero, più che fermarmi alla teoria.',
        'Quando non sono davanti allo schermo, mi trovi quasi sempre a fare sport o a organizzare il prossimo viaggio.',
      ],
      portraitAlt: 'Ritratto di Alessandro Campedelli',
    },
    work: {
      eyebrow: '02 / PROGETTI SELEZIONATI',
      title: 'Progetti in Evidenza',
      filters: {
        all: 'Tutti',
        ai: 'AI & ML',
        systems: 'Sistemi & Backend',
        fullstack: 'Full-Stack & Mobile',
      },
      caseStudy: 'Case Study',
      repository: 'Repository',
      page: 'Page',
      thesisPdf: 'Thesis PDF',
      emptyState: 'Nessun progetto in evidenza corrisponde a questo filtro.',
      resetFilter: 'Mostra tutti i progetti',
    },
    archive: {
      eyebrow: '03 / ARCHIVIO PROGETTI',
      title: 'Altri Progetti',
      entriesLabel: (count) => `${String(count).padStart(2, '0')} ${count === 1 ? 'VOCE' : 'VOCI'}`,
      details: 'Dettagli',
      repository: 'Repository',
    },
    modal: {
      overviewTitle: '01 / PANORAMICA & PROBLEMA',
      highlightsTitle: '02 / ARCHITETTURA & PUNTI CHIAVE',
      techTitle: '03 / TECH STACK',
      viewRepository: 'Apri Repository',
      openPage: 'Apri Page del Progetto',
      readThesis: 'Leggi Tesi (PDF)',
      closeLabel: 'Chiudi finestra',
    },
    contact: {
      eyebrow: '04 / CONTATTI',
      title: 'Costruiamo qualcosa insieme.',
      subtitle: 'Disponibile per collaborazioni, opportunità in ambito software engineering e confronti tecnici.',
      downloadCv: 'Scarica CV (PDF)',
      readThesis: 'Leggi Tesi Triennale (PDF)',
      emailCopied: 'Copiata',
      copyEmail: 'Copia indirizzo email',
      channels: {
        email: 'EMAIL',
        github: 'GITHUB',
        linkedin: 'LINKEDIN',
        instagram: 'INSTAGRAM',
      },
    },
    footer: {
      copy: '© 2026 Alessandro Campedelli · Santarcangelo di Romagna, Italia',
      built: 'EN / IT · Realizzato con React, Vite & Tailwind',
    },
  },
};
