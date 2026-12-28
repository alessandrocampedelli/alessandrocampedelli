import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'acme-mobility',
    featured: true,
    categories: ['systems', 'fullstack'],
    badgeTone: 'systems',
    badgeLabel: {
      en: 'MICROSERVICES · FULL-STACK',
      it: 'MICROSERVIZI · FULL-STACK',
    },
    badgeShortLabel: {
      en: 'MICROSERVICES',
      it: 'MICROSERVIZI',
    },
    date: { en: 'Mar – Jun 2026', it: 'Mar – Giu 2026' },
    archiveYear: '2026',
    title: 'ACME Mobility',
    modalTitle: {
      en: 'ACME Mobility — Urban Electric Vehicle Sharing',
      it: 'ACME Mobility — Sharing Urbano di Veicoli Elettrici',
    },
    shortDesc: {
      en: 'Urban electric vehicle sharing platform across 7 Bologna stations. Orchestrated with Camunda 8 BPMN workflows, real-time SSE telemetry, and 9 decoupled microservices speaking REST, gRPC, SOAP, and Redis Pub/Sub.',
      it: 'Piattaforma di sharing di veicoli elettrici urbani su 7 stazioni a Bologna. Orchestrata tramite workflow BPMN su Camunda 8, telemetria SSE in tempo reale e 9 microservizi disaccoppiati via REST, gRPC, SOAP e Redis Pub/Sub.',
    },
    archiveDesc: {
      en: 'Urban EV sharing platform across 7 Bologna stations with Camunda 8 BPMN.',
      it: 'Piattaforma EV sharing a Bologna su 7 stazioni con BPMN su Camunda 8.',
    },
    kpis: [
      { value: '9', label: { en: 'MICROSERVICES', it: 'MICROSERVIZI' } },
      { value: '7', label: { en: 'STATIONS', it: 'STAZIONI' } },
      { value: 'REST/gRPC/SOAP', label: { en: 'PROTOCOLS', it: 'PROTOCOLLI' } },
    ],
    tech: ['Java 21', 'Spring Boot', 'Angular 21', 'Camunda 8', 'Jolie', 'gRPC', 'PostgreSQL', 'Redis', 'Docker', 'BPMN'],
    archiveStack: 'Java 21 · Spring Boot · Angular 21',
    context: {
      en: 'Collaborative Team Project · University of Bologna',
      it: 'Progetto di Team · Università di Bologna',
    },
    overview: {
      en: 'Coordinating real-time urban electric vehicle rentals requires reliable communication across heterogeneous domains: fleet inventory, battery telemetry, station availability, scheduled maintenance, and external bank authorization. The goal was to design a fault-tolerant, formally choreographed SOA architecture capable of streaming live ride updates to end users without tight coupling.',
      it: 'Coordinare il noleggio in tempo reale di veicoli elettrici urbani richiede una comunicazione affidabile tra domini eterogenei: flotta, telemetria batterie, disponibilità stazioni, manutenzione programmata e autorizzazione bancaria esterna. L’obiettivo era progettare un’architettura SOA disaccoppiata e formalmente coreografata capace di inviare aggiornamenti live senza accoppiamento rigido.',
    },
    highlights: {
      en: [
        '9 decoupled microservices: Rental, Bank (SOAP/Jolie), Fleet, Stations, Maintenance, Tracking (gRPC), Battery (gRPC), and SSE gateway.',
        'End-to-end BPMN process orchestration with Camunda 8 / Zeebe managing booking, unlock, ride monitoring, and billing lifecycles.',
        'Real-time telemetry pushed via Redis Pub/Sub and Server-Sent Events (SSE) with route simulation powered by GraphHopper.',
        'Formal global choreography and role projections across 8 system participants, modeled with UML TinySOA and Angular 21 dashboard.',
      ],
      it: [
        '9 microservizi disaccoppiati: Rental, Bank (SOAP/Jolie), Fleet, Stations, Maintenance, Tracking (gRPC), Battery (gRPC) e gateway SSE.',
        'Orchestrazione end-to-end di processi BPMN con Camunda 8 / Zeebe per prenotazione, sblocco, monitoraggio corsa e pagamenti.',
        'Telemetria in tempo reale via Redis Pub/Sub e Server-Sent Events (SSE) con simulazione percorsi tramite GraphHopper.',
        'Coreografia globale formale e proiezioni di ruolo su 8 partecipanti, modellazione UML TinySOA e dashboard Angular 21.',
      ],
    },
    links: {
      repository: 'https://github.com/NicolasCola7/MSA-Project',
      page: 'https://nicolascola7.github.io/MSA-Project/',
    },
  },
  {
    id: 'vendee-globe-rl',
    featured: true,
    categories: ['ai'],
    badgeTone: 'rl',
    badgeLabel: {
      en: 'REINFORCEMENT LEARNING',
      it: 'REINFORCEMENT LEARNING',
    },
    badgeShortLabel: {
      en: 'RL · AI',
      it: 'RL · AI',
    },
    date: { en: 'Jan – Mar 2026', it: 'Gen – Mar 2026' },
    archiveYear: '2026',
    title: 'Vendée Globe RL',
    modalTitle: {
      en: 'Vendée Globe RL — Autonomous Sailing Agent',
      it: 'Vendée Globe RL — Agente di Navigazione Autonomo',
    },
    shortDesc: {
      en: 'PPO reinforcement learning agent that autonomously sails an IMOCA 60 around the globe using real ERA5 wind fields. Trained on 2016–17 and 2020–21 seasons and validated on unseen 2024–25 conditions.',
      it: 'Agente di reinforcement learning (PPO) che governa autonomamente una IMOCA 60 attorno al globo usando campi di vento reali ERA5. Addestrato sulle stagioni 2016–17 e 2020–21 e validato sull’edizione 2024–25 mai vista.',
    },
    archiveDesc: {
      en: 'PPO sailing agent navigating real ERA5 wind fields on unseen 2024–25 conditions.',
      it: 'Agente PPO che naviga attorno al mondo usando venti reali ERA5.',
    },
    kpis: [
      { value: '80%', label: { en: 'COMPLETION', it: 'COMPLETAMENTO' } },
      { value: '~85 DAYS', label: { en: 'AVG RACE', it: 'DURATA MEDIA' } },
      { value: 'ERA5', label: { en: 'REAL WIND', it: 'VENTO REALE' } },
    ],
    tech: ['Python', 'PyTorch', 'Stable-Baselines3', 'Gymnasium', 'Pandas', 'NumPy', 'Plotly', 'ERA5'],
    archiveStack: 'Python · PyTorch · Stable-Baselines3',
    context: {
      en: 'Reinforcement Learning Project · University of Bologna',
      it: 'Progetto di Reinforcement Learning · Università di Bologna',
    },
    overview: {
      en: 'The Vendée Globe is one of the hardest solo round-the-world sailing races due to constantly shifting ocean winds and strict geographic waypoints. We modeled the physics and weather constraints inside a custom Gymnasium environment to evaluate whether a model-free RL policy can generalize across unseen meteorological seasons.',
      it: 'La Vendée Globe è una delle regate oceaniche in solitaria più complesse a causa della variabilità dei venti e dei vincoli geografici. Abbiamo modellato fisica dell’imbarcazione e meteo in un ambiente Gymnasium personalizzato per valutare la capacità di generalizzazione di una policy RL su stagioni mai viste.',
    },
    highlights: {
      en: [
        'Custom Gymnasium environment with trilinear spatial-temporal interpolation over real ECMWF ERA5 wind reanalysis data.',
        'Physics-informed IMOCA 60 polar speed curve modeling realistic upwind, beam reach, and downwind sailing dynamics.',
        'PPO agent trained with Stable-Baselines3 on 2016–17 and 2020–21 seasons, reaching ~80% completion on unseen 2024–25 winds.',
        'Interactive 3D globe trajectory visualization built with Plotly to inspect routing choices around the three great capes.',
      ],
      it: [
        'Ambiente Gymnasium custom con interpolazione trilineare spazio-temporale su dati reali ERA5 (ECMWF).',
        'Modello polare IMOCA 60 per calcolare realisticamente la velocità in funzione di angolo e intensità del vento.',
        'Agente PPO (Stable-Baselines3) addestrato su 2016–17 e 2020–21, con ~80% di completamento sull’edizione 2024–25.',
        'Visualizzazione interattiva 3D delle traiettorie con Plotly attorno ai tre grandi capi.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/VendeeGlobeRL',
      page: 'https://alessandrocampedelli.github.io/VendeeGlobeRL/',
    },
  },
  {
    id: 'retinal-super-resolution',
    featured: true,
    categories: ['ai'],
    badgeTone: 'cv',
    badgeLabel: {
      en: 'COMPUTER VISION · MEDICAL AI',
      it: 'COMPUTER VISION · MEDICAL AI',
    },
    badgeShortLabel: {
      en: 'COMP. VISION',
      it: 'COMP. VISION',
    },
    date: { en: 'Apr – Jun 2026', it: 'Apr – Giu 2026' },
    archiveYear: '2026',
    title: 'Retinal Image Super-Resolution',
    modalTitle: {
      en: 'Retinal Image Super-Resolution — Paradigm Benchmark',
      it: 'Retinal Image Super-Resolution — Benchmark Comparativo',
    },
    shortDesc: {
      en: 'Comparative benchmark of three super-resolution paradigms on medical retinal imaging across four degradation scenarios: FISTA Wavelet L1 optimization, Hybrid Attention U-Net, and DiffPIR diffusion models.',
      it: 'Studio comparativo di tre paradigmi di super-risoluzione su immagini retiniche mediche in quattro scenari di degradazione: ottimizzazione classica FISTA Wavelet L1, Hybrid Attention U-Net e diffusione DiffPIR.',
    },
    archiveDesc: {
      en: 'Comparison of FISTA Wavelet, Attention U-Net, and DiffPIR on retinal scans.',
      it: 'Confronto tra FISTA Wavelet, Attention U-Net e DiffPIR su immagini retiniche.',
    },
    kpis: [
      { value: '3', label: { en: 'PARADIGMS', it: 'PARADIGMI' } },
      { value: '4', label: { en: 'SCENARIOS', it: 'SCENARI' } },
      { value: 'PSNR & SSIM', label: { en: 'BENCHMARK', it: 'METRICHE' } },
    ],
    tech: ['Python', 'PyTorch', 'DiffPIR', 'Attention U-Net', 'FISTA', 'NumPy', 'Jupyter', 'IPPy'],
    archiveStack: 'Python · PyTorch · DiffPIR',
    context: {
      en: 'Computer Vision & Inverse Problems · University of Bologna',
      it: 'Computer Vision e Problemi Inversi · Università di Bologna',
    },
    overview: {
      en: 'Medical retinal imaging often suffers from resolution limits and acquisition noise that obscure fine vascular structures. This project systematically benchmarks classical variational optimization, supervised deep learning, and generative diffusion priors under four controlled blur, downsampling, and noise scenarios.',
      it: 'Le immagini retiniche mediche soffrono spesso di limiti di risoluzione e rumore che offuscano le strutture vascolari sottili. Questo progetto confronta sistematicamente ottimizzazione variazionale classica, deep learning supervisionato e modelli generativi a diffusione su quattro scenari di sfocatura, downsampling e rumore.',
    },
    highlights: {
      en: [
        'Iterative FISTA solver incorporating multi-level wavelet L1 sparsity regularization as a classical mathematical baseline.',
        'Custom Hybrid Attention U-Net combining channel and spatial attention blocks for fine vessel reconstruction.',
        'DiffPIR plug-and-play framework leveraging score-based diffusion models as zero-shot denoisers.',
        'Quantitative and visual evaluation across PSNR, SSIM, and vascular sharpness metrics under 4 degradation settings.',
      ],
      it: [
        'Risolutore iterativo FISTA con regolarizzazione sparsa Wavelet L1 multi-livello come baseline matematica classica.',
        'Hybrid Attention U-Net custom con blocchi di channel e spatial attention per preservare i dettagli vascolari.',
        'Framework plug-and-play DiffPIR basato su modelli a diffusione come denoiser generativi.',
        'Valutazione quantitativa e visiva su PSNR, SSIM e nitidezza vascolare nei 4 scenari di degradazione.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/retinal-superResolution',
    },
  },
  {
    id: 'cast-thesis',
    featured: true,
    categories: ['ai'],
    badgeTone: 'nlp',
    badgeLabel: {
      en: "NLP · BACHELOR'S THESIS",
      it: 'NLP · TESI TRIENNALE',
    },
    badgeShortLabel: {
      en: 'NLP · THESIS',
      it: 'NLP · TESI',
    },
    date: { en: 'Jun – Oct 2025', it: 'Giu – Ott 2025' },
    archiveYear: '2025',
    title: 'CAST — Screenplay Transformer',
    modalTitle: {
      en: 'CAST — Cinematic Analysis & Screenplay Transformer',
      it: 'CAST — Analisi Quantitativa di Sceneggiature Cinematografiche',
    },
    shortDesc: {
      en: "Bachelor's thesis (UniBO, supervised by Prof. Angelo Di Iorio). Automated pipeline converting film screenplays from PDF/HTML into TEI-XML P5, with WordNet semantic analysis and a Streamlit dashboard.",
      it: 'Tesi triennale (UniBO, relatore Prof. Angelo Di Iorio). Pipeline automatizzata che converte sceneggiature da PDF/HTML in TEI-XML P5, con analisi semantica WordNet e dashboard interattiva Streamlit.',
    },
    archiveDesc: {
      en: 'Automated screenplay-to-TEI-XML P5 pipeline with WordNet semantic dashboard.',
      it: 'Pipeline PDF/HTML → TEI-XML P5 con analisi semantica WordNet e dashboard.',
    },
    kpis: [
      { value: '100', label: { en: 'FILMS', it: 'FILM' } },
      { value: '15,000+', label: { en: 'SCENES', it: 'SCENE' } },
      { value: 'TEI-XML P5', label: { en: 'ENCODING', it: 'STANDARD' } },
    ],
    tech: ['Python', 'NLTK WordNet', 'pdfminer.six', 'BeautifulSoup4', 'Streamlit', 'Plotly', 'TEI-XML'],
    archiveStack: 'Python · NLTK · Streamlit · Plotly',
    context: {
      en: "Bachelor's Thesis · 110/110 cum laude · Prof. Angelo Di Iorio",
      it: 'Tesi Triennale · 110/110 e lode · Prof. Angelo Di Iorio',
    },
    overview: {
      en: 'Film screenplays are widely available online only in inconsistent PDF and HTML formats, making quantitative narratological analysis difficult. CAST automates ingestion, structural parsing, standard XML encoding, and semantic classification across large corpora so researchers can compare spatial and temporal patterns across films.',
      it: 'Le sceneggiature cinematografiche sono disponibili quasi sempre in formati PDF o HTML eterogenei, ostacolando analisi quantitative su larga scala. CAST automatizza estrazione, parsing strutturale, codifica XML standard e classificazione semantica per confrontare pattern spaziali e temporali tra film.',
    },
    highlights: {
      en: [
        'Dual-source extraction engine supporting PDF scripts (pdfminer.six) and HTML archives (BeautifulSoup4).',
        'Regex-driven structural parser outputting valid TEI-XML P5 representations of acts, scenes, settings, and dialogue.',
        'Semantic classification of scene environments and interior/exterior temporal patterns via NLTK WordNet.',
        'Deployed Streamlit + Plotly dashboard enabling interactive comparison across 100 films and 15,000+ scenes.',
      ],
      it: [
        'Motore di estrazione dual-source per sceneggiature in PDF (pdfminer.six) e archivi HTML (BeautifulSoup4).',
        'Parser strutturale basato su regex che produce codifica standard TEI-XML P5 di atti, scene, luoghi e dialoghi.',
        'Classificazione semantica di ambienti e pattern temporali (interni/esterni, giorno/notte) tramite NLTK WordNet.',
        'Dashboard pubblicata con Streamlit e Plotly per il confronto interattivo di 100 film e oltre 15.000 scene.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/CAST',
      page: 'https://alessandrocampedelli-cast.streamlit.app/',
      thesisPdf: './campedelli_alessandro_tesi.pdf',
    },
  },
  {
    id: 'eu-loneliness',
    featured: false,
    categories: ['ai'],
    badgeTone: 'ds',
    badgeLabel: {
      en: 'DATA SCIENCE',
      it: 'DATA SCIENCE',
    },
    badgeShortLabel: {
      en: 'DATA SCIENCE',
      it: 'DATA SCIENCE',
    },
    date: { en: '2025 – 2026', it: '2025 – 2026' },
    archiveYear: '2025–2026',
    title: 'Social Media & Loneliness in Europe',
    modalTitle: {
      en: 'Social Media & Loneliness in Europe (EU-27)',
      it: 'Social Media e Solitudine in Europa (EU-27)',
    },
    shortDesc: {
      en: 'Statistical and ML investigation of whether social media use predicts loneliness across EU-27 countries using OLS, Random Forest, and SHAP explainability.',
      it: 'Analisi statistica e ML sulla relazione tra uso dei social media e solitudine nei paesi EU-27 tramite regressione OLS, Random Forest ed explainability SHAP.',
    },
    archiveDesc: {
      en: 'OLS, Random Forest & SHAP explainability on the EU-27 Loneliness Survey 2022.',
      it: 'OLS, Random Forest e SHAP sulla EU-27 Loneliness Survey 2022.',
    },
    kpis: [
      { value: 'EU-27', label: { en: 'COUNTRIES', it: 'PAESI' } },
      { value: '2', label: { en: 'MODELS (OLS/RF)', it: 'MODELLI (OLS/RF)' } },
      { value: 'SHAP', label: { en: 'EXPLAINABILITY', it: 'EXPLAINABILITY' } },
    ],
    tech: ['Python', 'scikit-learn', 'Pandas', 'statsmodels', 'SHAP', 'Seaborn'],
    archiveStack: 'Python · scikit-learn · SHAP',
    context: {
      en: 'Data Science Research Project · EU Loneliness Survey 2022',
      it: 'Progetto di Data Science · EU Loneliness Survey 2022',
    },
    overview: {
      en: 'Using microdata from the European Commission EU Loneliness Survey 2022, this project tests whether intensity and type of social media usage correlate with self-reported loneliness after controlling for demographic, social, and economic factors across all 27 member states.',
      it: 'A partire dai microdati della EU Loneliness Survey 2022, il progetto verifica se intensità e modalità d’uso dei social media predicano la solitudine percepita nei 27 paesi UE controllando per fattori demografici, sociali ed economici.',
    },
    highlights: {
      en: [
        'Data cleaning and feature engineering pipeline across multi-country survey responses from EU-27.',
        'Dual modeling approach: interpretable OLS regression alongside non-linear Random Forest ensembles.',
        'SHAP feature importance and local attribution plots to disentangle age, offline ties, and platform habits.',
      ],
      it: [
        'Pipeline di pulizia dati e feature engineering sulle risposte della survey europea EU-27.',
        'Approccio a doppio modello: regressione OLS interpretabile affiancata a ensemble Random Forest.',
        'Analisi SHAP per scomporre il contributo di età, legami offline e abitudini digitali.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/eu-loneliness-socialmedia',
    },
  },
  {
    id: 'travel-companion',
    featured: false,
    categories: ['fullstack'],
    badgeTone: 'mobile',
    badgeLabel: {
      en: 'ANDROID · KOTLIN',
      it: 'ANDROID · KOTLIN',
    },
    badgeShortLabel: {
      en: 'ANDROID',
      it: 'ANDROID',
    },
    date: { en: 'Jul – Sep 2025', it: 'Lug – Set 2025' },
    archiveYear: 'Jul–Sep 2025',
    title: 'TravelCompanion',
    modalTitle: {
      en: 'TravelCompanion — Native Android Trip Tracker',
      it: 'TravelCompanion — App Android per Pianificazione Viaggi',
    },
    shortDesc: {
      en: 'Native Android app built with Kotlin and Jetpack Compose for planning, tracking, and documenting trips with GPS, geofencing alerts, photo gallery, and heatmaps.',
      it: 'Applicazione Android nativa in Kotlin e Jetpack Compose per pianificare, tracciare e documentare viaggi con GPS, notifiche geofencing, galleria fotografica e heatmap.',
    },
    archiveDesc: {
      en: 'Native Android GPS trip tracker with geofencing alerts, gallery & heatmaps.',
      it: 'App Android nativa con tracking GPS, geofencing, galleria e heatmap.',
    },
    kpis: [
      { value: 'MVVM', label: { en: 'ARCHITECTURE', it: 'ARCHITETTURA' } },
      { value: 'GPS', label: { en: 'LIVE TRACKING', it: 'TRACKING LIVE' } },
      { value: 'COMPOSE', label: { en: 'UI TOOLKIT', it: 'UI TOOLKIT' } },
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt', 'Retrofit', 'Google Maps API'],
    archiveStack: 'Kotlin · Compose · Room',
    context: {
      en: 'Mobile Applications Course · University of Bologna',
      it: 'Corso di Applicazioni Mobili · Università di Bologna',
    },
    overview: {
      en: 'TravelCompanion streamlines the full travel lifecycle inside a single offline-capable Android app — from planning itineraries and receiving location-triggered geofencing notifications to visualizing past trips via geo-tagged galleries and statistical heatmaps.',
      it: 'TravelCompanion accompagna l’intero ciclo di vita del viaggio in un’unica app Android — dalla pianificazione degli itinerari alle notifiche geofencing basate sulla posizione, fino alla galleria geo-taggata e alle heatmap statistiche.',
    },
    highlights: {
      en: [
        'Clean MVVM architecture with Hilt dependency injection and local persistence via Room.',
        'Real-time foreground GPS tracking integrated with Google Maps SDK and route rendering.',
        'Geofencing alerts for saved points of interest and interactive travel activity heatmaps.',
      ],
      it: [
        'Architettura MVVM pulita con dependency injection Hilt e persistenza locale tramite Room.',
        'Tracking GPS in tempo reale integrato con Google Maps SDK e tracciamento dei percorsi.',
        'Notifiche geofencing sui punti di interesse salvati e heatmap interattive delle attività.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/TravelCompanion',
    },
  },
  {
    id: 'selfie',
    featured: false,
    categories: ['fullstack'],
    badgeTone: 'web',
    badgeLabel: {
      en: 'FULL-STACK WEB',
      it: 'FULL-STACK WEB',
    },
    badgeShortLabel: {
      en: 'FULL-STACK',
      it: 'FULL-STACK',
    },
    date: { en: 'Apr – Jun 2025', it: 'Apr – Giu 2025' },
    archiveYear: 'Apr–Jun 2025',
    title: 'Selfie — Student Life Planner',
    modalTitle: {
      en: 'Selfie — Full-Stack Student Life Planner',
      it: 'Selfie — Web App per Organizzazione Universitaria',
    },
    shortDesc: {
      en: 'Mobile-first full-stack web app helping university students coordinate calendars, recurring events, Pomodoro sessions, Markdown/LaTeX notes, and AI study assistance.',
      it: 'Web app full-stack mobile-first per aiutare gli studenti universitari a gestire calendario, eventi ricorrenti, timer Pomodoro, note Markdown/LaTeX e supporto studio AI.',
    },
    archiveDesc: {
      en: 'Academic calendar, Pomodoro timer, Markdown/LaTeX notes & OpenAI helper.',
      it: 'Calendario accademico, Pomodoro, note Markdown/LaTeX e assistente OpenAI.',
    },
    kpis: [
      { value: 'MEAN', label: { en: 'STACK', it: 'STACK' } },
      { value: 'MOBILE-1ST', label: { en: 'UX DESIGN', it: 'UX DESIGN' } },
      { value: 'OPENAI', label: { en: 'STUDY HELPER', it: 'ASSISTENTE AI' } },
    ],
    tech: ['TypeScript', 'Angular', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
    archiveStack: 'Angular · Node.js · MongoDB',
    context: {
      en: 'Web Technologies Course · University of Bologna',
      it: 'Corso di Tecnologie Web · Università di Bologna',
    },
    overview: {
      en: 'Selfie brings schedules, study timers, and structured notes into one unified student workspace. It supports recurring exams and lectures, a Time Machine mode for deterministic testing, and Markdown + LaTeX authoring enhanced with OpenAI-powered study prompts.',
      it: 'Selfie riunisce orari, timer di studio e appunti strutturati in un unico spazio per studenti. Supporta esami e lezioni ricorrenti, una modalità Time Machine per test deterministici e note Markdown/LaTeX integrate con suggerimenti di studio via OpenAI.',
    },
    highlights: {
      en: [
        'Interactive calendar supporting one-time and recurring academic events with custom notification rules.',
        'Integrated Pomodoro focus timer synchronized with task deadlines and session logs.',
        'Rich Markdown and LaTeX notes editor paired with an OpenAI API study assistant.',
      ],
      it: [
        'Calendario interattivo con eventi singoli e ricorrenti e gestione personalizzata delle notifiche.',
        'Timer Pomodoro integrato sincronizzato con scadenze e registro delle sessioni di studio.',
        'Editor note con supporto Markdown/LaTeX abbinato a un assistente di studio tramite OpenAI API.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/Selfie',
    },
  },
  {
    id: 'bostarter',
    featured: false,
    categories: ['systems', 'fullstack'],
    badgeTone: 'db',
    badgeLabel: {
      en: 'DATABASE · WEB',
      it: 'DATABASE · WEB',
    },
    badgeShortLabel: {
      en: 'DATABASE',
      it: 'DATABASE',
    },
    date: { en: 'Dec 2024 – Mar 2025', it: 'Dic 2024 – Mar 2025' },
    archiveYear: 'Dec 24–Mar 25',
    title: 'Bostarter',
    modalTitle: {
      en: 'Bostarter — Hybrid SQL & NoSQL Crowdfunding Platform',
      it: 'Bostarter — Piattaforma Crowdfunding Ibrida SQL/NoSQL',
    },
    shortDesc: {
      en: 'Crowdfunding platform covering the complete database engineering lifecycle: ER modeling, normalization, MySQL triggers/procedures/events, MongoDB logs, and Dockerized deployment.',
      it: 'Piattaforma di crowdfunding che copre l’intero ciclo di progettazione database: modello ER, normalizzazione, trigger/procedure/eventi MySQL, MongoDB e deploy via Docker.',
    },
    archiveDesc: {
      en: 'Crowdfunding platform covering full DB lifecycle with MySQL & MongoDB.',
      it: 'Piattaforma crowdfunding con ciclo completo DB su MySQL e MongoDB.',
    },
    kpis: [
      { value: 'SQL+NoSQL', label: { en: 'HYBRID DB', it: 'DB IBRIDO' } },
      { value: '3 ROLES', label: { en: 'ACCESS CONTROL', it: 'RUOLI UTENTE' } },
      { value: 'DOCKER', label: { en: 'CONTAINERIZED', it: 'CONTAINER' } },
    ],
    tech: ['MySQL', 'MongoDB', 'PHP', 'Apache', 'Docker', 'phpMyAdmin'],
    archiveStack: 'MySQL · MongoDB · PHP · Docker',
    context: {
      en: 'Databases Course · University of Bologna',
      it: 'Corso di Basi di Dati · Università di Bologna',
    },
    overview: {
      en: 'Designed from conceptual ER diagrams to production-ready Docker containers, Bostarter demonstrates rigorous relational integrity alongside flexible NoSQL event logging across three distinct user roles: normal user, creator, and administrator.',
      it: 'Progettata dai diagrammi ER concettuali fino ai container Docker, Bostarter unisce rigore relazionale MySQL e flessibilità NoSQL (MongoDB) per gestire tre ruoli distinti: utente, creatore e amministratore.',
    },
    highlights: {
      en: [
        'Complete database lifecycle: conceptual ER diagram, normalization, logical schema, and indexing.',
        'Business rules enforced inside MySQL via stored procedures, triggers, views, and scheduled events.',
        'Hybrid persistence with MongoDB event auditing, containerized with Docker Compose, Apache, and phpMyAdmin.',
      ],
      it: [
        'Ciclo di vita database completo: diagramma ER, normalizzazione, schema logico e indicizzazione.',
        'Logica applicativa garantita in MySQL tramite stored procedure, trigger, viste ed eventi schedulati.',
        'Persistenza ibrida con logging su MongoDB, containerizzata con Docker, Apache e phpMyAdmin.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/Bostarter',
    },
  },
  {
    id: 'spaccagoal',
    featured: false,
    categories: ['systems'],
    badgeTone: 'db',
    badgeLabel: {
      en: 'JAVA',
      it: 'JAVA',
    },
    badgeShortLabel: {
      en: 'JAVA',
      it: 'JAVA',
    },
    date: { en: '2023', it: '2023' },
    archiveYear: '2023',
    title: 'SpaccaGoal',
    modalTitle: {
      en: 'SpaccaGoal — Java & JavaFX Football Card Game',
      it: 'SpaccaGoal — Gioco di Carte Calcistico in Java',
    },
    shortDesc: {
      en: 'Turn-based football card game for 2 players (human vs. human or human vs. AI) with knock-out tournament brackets, serialization save/load, admin mode, and PDF leaderboards.',
      it: 'Gioco di carte calcistico a turni per 2 giocatori (umano vs umano o contro AI) con tornei ad eliminazione diretta, salvataggio via serializzazione, modalità admin e classifiche PDF.',
    },
    archiveDesc: {
      en: 'Turn-based 2-player & AI football card game with knock-out tournaments.',
      it: 'Gioco di carte calcistico a turni (PvP e AI) con tornei ad eliminazione.',
    },
    kpis: [
      { value: '2 MODES', label: { en: 'MATCH & CUP', it: 'PARTITA E COPPA' } },
      { value: 'JAVA FX', label: { en: 'DESKTOP UI', it: 'UI DESKTOP' } },
      { value: 'PDF', label: { en: 'LEADERBOARDS', it: 'CLASSIFICHE' } },
    ],
    tech: ['Java', 'JavaFX', 'CSS', 'OOP', 'Serialization'],
    archiveStack: 'Java · JavaFX · OOP',
    context: {
      en: 'University Programming Project · Object-Oriented Design',
      it: 'Progetto Universitario di Programmazione ad Oggetti',
    },
    overview: {
      en: 'SpaccaGoal is an early university desktop project applying object-oriented design and event-driven programming to build a complete, playable football-themed card game with persistent state and tournament brackets.',
      it: 'SpaccaGoal è un progetto universitario che applica programmazione ad oggetti e gestione ad eventi per realizzare un gioco di carte calcistico completo, con salvataggio persistente e tabelloni torneo.',
    },
    highlights: {
      en: [
        'Three card classes: attack (striker, penalty, bicycle kick), defense (defender, goalkeeper), and special (goal, offside, VAR, manager).',
        'Supports single matches and knock-out tournaments against either a second player or a rule-based AI opponent.',
        'Persistent save/load via Java file serialization, dedicated admin panel, and PDF leaderboard export.',
      ],
      it: [
        'Tre categorie di carte: attacco (attaccante, rigore, rovesciata), difesa (difensore, portiere) e speciali (gol, fuorigioco, VAR, mister).',
        'Modalità partita singola e torneo ad eliminazione diretta contro un secondo giocatore o un avversario AI.',
        'Salvataggio persistente tramite serializzazione Java, modalità admin dedicata ed export PDF delle classifiche.',
      ],
    },
    links: {
      repository: 'https://github.com/alessandrocampedelli/SpaccaGoal',
    },
  },
];
