import { withBase } from './assetPaths';
import type { CVData } from './types';

export const cvDataEn: CVData = {
  meta: {
    siteTitle: 'Emienda Qunurul Bahri Mahardika — Software Developer (Web, 3D/GIS & Mobile)',
    siteDescription:
      'Interactive 3D architectural blueprint CV of Emienda Qunurul Bahri Mahardika — Software Developer specializing in Spatial GIS (500K+ pts), Three.js CAD, and offline-first mobile & AI systems.',
    lastUpdated: '2026-12',
  },

  chapters: [
    {
      id: 'hero',
      code: '00',
      navLabel: 'Overview',
      chapterTitle: 'Overview',
      blueprintSubtitle: 'ARCHITECTURAL BLUEPRINT',
      scrollTarget: 0.0,
    },
    {
      id: 'about',
      code: '01',
      navLabel: 'About',
      chapterTitle: 'Behind the Code',
      blueprintSubtitle: 'ENGINEER BRIEF',
      scrollTarget: 0.22,
    },
    {
      id: 'skills',
      code: '02',
      navLabel: 'Skills',
      chapterTitle: 'Technical Stack',
      blueprintSubtitle: 'EXPLODED ASSEMBLY',
      scrollTarget: 0.42,
    },
    {
      id: 'experience',
      code: '03',
      navLabel: 'Experience',
      chapterTitle: 'Work Experience',
      blueprintSubtitle: 'ENGINEERING LOG',
      scrollTarget: 0.62,
    },
    {
      id: 'projects',
      code: '04',
      navLabel: 'Projects',
      chapterTitle: 'Selected Projects',
      blueprintSubtitle: 'PRODUCTION CASE STUDIES',
      scrollTarget: 0.82,
    },
    {
      id: 'contact',
      code: '05',
      navLabel: 'Contact',
      chapterTitle: 'Direct Inquiry',
      blueprintSubtitle: 'COLLABORATION CHANNEL',
      scrollTarget: 0.94,
    },
    {
      id: 'sandbox',
      code: '06',
      navLabel: '3D Lab',
      chapterTitle: '3D Core Inspector',
      blueprintSubtitle: '3D ASSEMBLY LAB',
      scrollTarget: 1.0,
    },
  ],

  profile: {
    fullName: 'Emienda Qunurul Bahri Mahardika',
    monogram: 'MAHARDIKA',
    role: 'Software Developer — Web, 3D/GIS & Mobile Systems',
    tagline:
      'Building high-scale spatial GIS dashboards, Three.js CAD viewers, and offline-first mobile & AI systems built for real-world field constraints.',
    location: 'Bandung, Indonesia',
    scrollCueText: 'SCROLL TO INSPECT ASSEMBLY',
    availability: {
      state: 'open',
      label: 'OPEN FOR COLLABORATION',
    },
    resumePdf: {
      url: withBase('assets/cv-resume.pdf'),
      fileName: 'CV-Emienda-Mahardika.pdf',
      buttonLabel: 'Download PDF',
      printFallbackLabel: 'Save / Print PDF',
    },
    about: {
      headline:
        'Engineering spatial web platforms, 3D CAD tools, and offline-first field systems.',
      paragraphs: [
        'Software Developer at PT Satunol Mikrosistem in Bandung, focused on performance-critical frontend, 3D WebGL, and spatial GIS architectures — from rendering 500,530+ GPS points at 60 FPS using Web Workers and TypedArrays to streaming AutoCAD DXF mining topography in Three.js.',
        'Across mobile and backend systems, I build offline-first Flutter suites with peer-to-peer tablet sync (Google Nearby Connections & Isar NoSQL), 60Hz sensor camera alignment HUDs, and production personal products backed by SQLite, automated CI/CD, and Gemini AI.',
      ],
      metrics: [
        { label: 'EXPERIENCE', value: '3+ YRS' },
        { label: 'TEST SUITES', value: '140+' },
        { label: 'CORE FOCUS', value: '3D / GIS & Mobile' },
      ],
      photoReveal: {
        realImageUrl: withBase('assets/photo-real.webp'),
        blueprintImageUrl: withBase('assets/photo-blueprint.webp'),
        alt: 'Interactive portrait revealing the real photo underneath a CAD blueprint overlay',
        scanLabel: 'OPTICAL SCAN',
        toggleLabels: {
          blueprint: 'BLUEPRINT',
          real: 'REAL',
        },
      },
    },
  },

  skillGroups: [
    {
      id: 'skill-frontend',
      code: 'SPEC-01',
      title: 'Web, 3D WebGL & Spatial GIS',
      description:
        'High-density map rendering, interactive Three.js CAD inspection, and responsive UI architecture.',
      meshTarget: 'frontend',
      meshLabel: 'Layer_Frontend',
      skills: [
        { name: 'React', level: 'Core' },
        { name: 'TypeScript', level: 'Core' },
        { name: 'Next.js', level: 'Production' },
        { name: 'Three.js / Deck.gl', level: 'Production' },
        { name: 'AutoCAD DXF', level: 'Production' },
        { name: 'MapLibre / Mapbox GL', level: 'Core' },
        { name: '@turf/turf & proj4', level: 'Production' },
        { name: 'Apache ECharts', level: 'Production' },
        { name: 'Tailwind CSS', level: 'Core' },
      ],
    },
    {
      id: 'skill-logic',
      code: 'SPEC-02',
      title: 'Mobile, Offline-First & AI Systems',
      description:
        'Local-first storage, Web Worker compute pipelines, P2P field sync, and applied AI integrations.',
      meshTarget: 'logic',
      meshLabel: 'Layer_Logic',
      skills: [
        { name: 'Flutter / Dart', level: 'Core' },
        { name: 'Riverpod', level: 'Core' },
        { name: 'SQLite / Isar / Dexie', level: 'Core' },
        { name: 'Web Workers & SoA', level: 'Production' },
        { name: 'Google Nearby P2P', level: 'Production' },
        { name: 'CameraX & Sensors', level: 'Production' },
        { name: 'Node.js', level: 'Production' },
        { name: 'Gemini AI / MLKit OCR', level: 'Production' },
      ],
    },
    {
      id: 'skill-infra',
      code: 'SPEC-03',
      title: 'Architecture, Testing & Delivery',
      description:
        'Clean modular boundaries, multi-layer automated test coverage, and reproducible release workflows.',
      meshTarget: 'infra',
      meshLabel: 'Layer_Infra',
      skills: [
        { name: 'Clean Architecture', level: 'Core' },
        { name: 'Vertical Slices', level: 'Production' },
        { name: 'Vitest & Flutter Test', level: 'Core' },
        { name: 'GitHub Actions CI/CD', level: 'Core' },
        { name: 'Puppeteer SSG', level: 'Production' },
        { name: 'Typst Docs CI', level: 'Production' },
        { name: 'Docker / Nginx / PM2', level: 'Production' },
        { name: 'Go / Fiber (Collab)', level: 'Familiar' },
      ],
    },
  ],

  experiences: [
    {
      id: 'exp-01',
      period: 'Jul 2023 — Present',
      yearLabel: '2023–NOW',
      role: 'Software Developer',
      company: 'PT Satunol Mikrosistem',
      location: 'Bandung, Indonesia',
      summary:
        'Architect and ship industrial Web GIS platforms, Three.js 3D CAD mining viewers, B2B operational portals, and offline-first Flutter suites for forestry, mining, and healthcare systems.',
      achievements: [
        'Built flagship spatial web apps: TOHO Web GIS (rendering 500,530+ GPS spots at 60 FPS / ~12 MB RAM using MapLibre GL, Web Worker SoA TypedArrays, Dexie v9, and proj4 CRS reprojection with 79 Vitest suites) and a Three.js 3D mining excavation viewer parsing AutoCAD .dxf designs with Delaunator dynamic LOD and 5 Web Workers.',
        'Developed and evolved toho-gps.com (Puppeteer custom SSG prerendering, 3D ROI/BEP simulator, 6-module RBAC admin console with 5 MB chunked firmware upload), migrated 29 pages from Flutter Web to React (satunol-react), and architected OLOMED v2 (Next.js 14 + Native Firebase Auth + real-time clinical vital alarms).',
        'Engineered offline-first industrial mobile tools (Operator <-> Supervisor P2P tablet sync via Google Nearby Connections + Isar NoSQL and a 60Hz CameraX spirit level HUD) and contributed across Go/Fiber, React, and Flutter modules on the internal enterprise ERP (toho-admin-cms).',
      ],
      techStack: [
        'React',
        'TypeScript',
        'Three.js',
        'MapLibre GL',
        'Next.js',
        'Flutter',
        'Go / Fiber',
        'Vitest',
      ],
      defaultExpanded: true,
    },
  ],

  education: [
    {
      id: 'edu-01',
      period: '2019 — 2022',
      degree: 'Associate Degree (D3) in Informatics Management',
      institution: 'Universitas Merdeka Madiun',
      location: 'Madiun, Indonesia',
      note: 'Final Project "DIKMA TRANSPORT" — multi-role bus & travel booking web system built with CodeIgniter 3 & MySQL (2022).',
    },
    {
      id: 'edu-02',
      period: '2016 — 2019',
      degree: 'Industrial Electronics Engineering',
      institution: 'SMKN 1 Ngawi',
      location: 'Ngawi, Indonesia',
      note: '1st Place — Robotics & IoT Coding Competition (2019).',
    },
  ],

  certifications: [],

  projects: [
    {
      id: 'proj-01',
      code: 'BUILD-01',
      title: 'TOHO Web GIS & Fleet Analytics Platform',
      role: 'Lead Frontend & GIS Engineer',
      year: '2026',
      ownership: 'company',
      categories: ['web-gis', '3d-cad'],
      shortDescription:
        'Enterprise multi-vertical GIS & fleet platform rendering 500,530+ GPS cultivation spots at 60 FPS (~12 MB RAM) via Web Worker SoA TypedArrays and offline IndexedDB.',
      thumbnailUrl: withBase('assets/projects/project-01.webp'),
      thumbnailAlt: 'TOHO Web GIS spatial map engine and fleet analytics dashboard preview',
      gallery: [
        {
          url: withBase('assets/projects/project-01.webp'),
          alt: 'TOHO Web GIS 500k+ point map rendering viewport',
          caption: 'Spot Cultivation GIS Engine — 500,530+ GPS points rendered smoothly at 60 FPS with BBox culling.',
          tag: 'VIEW 01 // GIS ENGINE',
        },
        {
          url: withBase('assets/projects/project-01-2.webp'),
          alt: 'Client-side CRS auto-reprojection and multi-vertical analytics',
          caption: 'Client-side proj4 CRS auto-reprojection (WGS84, DGN95, SRGI2013, UTM, TM-3°) & ECharts telemetry.',
          tag: 'VIEW 02 // CRS & ANALYTICS',
        },
        {
          url: withBase('assets/projects/project-01-3.webp'),
          alt: 'Deck.gl 3D PBR asset inspector and offline Dexie sync',
          caption: 'Deck.gl PBR 3D machine inspector, 8 sliced Zustand stores, Dexie v9 offline sync & 79 Vitest suites.',
          tag: 'VIEW 03 // 3D INSPECTOR',
        },
      ],
      accentColor: '#38BDF8',
      techStack: [
        'React',
        'TypeScript',
        'MapLibre GL',
        'Deck.gl',
        'Web Workers',
        'Dexie.js',
        'proj4',
        'Apache ECharts',
        'Vitest',
      ],
      caseStudy: {
        challenge:
          'Rendering 300k–500k forestry spot cultivation GPS records across 70+ plots using standard GeoJSON froze field browsers, while operations expanded across 5 industrial verticals over unstable site connections.',
        architecture:
          'Migrated to license-free MapLibre GL and built an offline-first Dexie IndexedDB + Web Worker Structure-of-Arrays (SoA) TypedArray pipeline with viewport BBox culling (45k point cap), client-side proj4 CRS reprojection, Vertical Slice modules, 8 Zustand stores, and 79 Vitest suites.',
        result:
          'Renders 500,530+ spatial telemetry points smoothly at 60 FPS within a ~12 MB RAM footprint on standard laptops, delivering real-time and offline accuracy analytics (<5cm), ripper depth logs, and fleet ROI.',
      },
    },
    {
      id: 'proj-02',
      code: 'BUILD-02',
      title: '3D Mining Excavation CAD/DXF & Road Telemetry',
      role: 'Lead Frontend & 3D WebGL Engineer',
      year: '2025–2026',
      ownership: 'company',
      categories: ['3d-cad', 'web-gis'],
      shortDescription:
        'Browser-based Three.js mining terrain & AutoCAD .dxf viewer with Delaunator dynamic LOD, live .glb excavator tracking, and 5 Web Workers for road grading analytics.',
      thumbnailUrl: withBase('assets/projects/project-02.webp'),
      thumbnailAlt: 'Three.js 3D mining terrain and AutoCAD DXF overlay viewport preview',
      gallery: [
        {
          url: withBase('assets/projects/project-02.webp'),
          alt: 'Three.js 3D mining terrain surface with AutoCAD DXF overlay',
          caption: 'Custom Three.js terrain engine combining Delaunator dynamic LOD (step 1->20) with parsed AutoCAD .dxf entities.',
          tag: 'VIEW 01 // 3D CAD ENGINE',
        },
        {
          url: withBase('assets/projects/project-02-2.webp'),
          alt: 'Live 3D GLB excavator position and UTM elevation tracking',
          caption: 'Live .glb excavator pose tracking driven by UTM coordinates, GPS elevation, and machine heading.',
          tag: 'VIEW 02 // LIVE TELEMETRY',
        },
        {
          url: withBase('assets/projects/project-02-3.webp'),
          alt: 'Road grading KM Gantt chart and telemetry SLA dashboard',
          caption: 'Road maintenance KM snapping via @turf/turf across 5 Web Workers, ECharts Gantt & SLA gap detection.',
          tag: 'VIEW 03 // ROAD ANALYTICS',
        },
      ],
      accentColor: '#F59E0B',
      techStack: [
        'React',
        'TypeScript',
        'Three.js',
        'dxf-parser',
        'Delaunator',
        'Mapbox GL',
        '@turf/turf',
        'Web Workers',
      ],
      caseStudy: {
        challenge:
          'Visualizing massive mining excavation point clouds, AutoCAD .dxf design drawings, real-time 3D excavator poses, and thousands of road grading GPS logs in a single browser tab without stalling the UI thread.',
        architecture:
          'Engineered a custom Three.js terrain pipeline with chunked IndexedDB point-cloud streaming, dxf-parser 3D geometry conversion, Delaunator camera-distance LOD, and 5 dedicated Web Workers handling UTM projection, @turf/turf KM line snapping, and SLA aggregation inside Clean Architecture.',
        result:
          'Enabled mining engineers and road supervisors to audit excavation depth against CAD targets in 3D, verify grader KM coverage against plan, and catch telemetry gaps or SLA breaches in one responsive workspace.',
      },
    },
    {
      id: 'proj-03',
      code: 'BUILD-03',
      title: 'TOHO GPS B2B Portal & Operations Console',
      role: 'Frontend & Full-Stack Engineer',
      year: '2024–2026',
      ownership: 'company',
      categories: ['web-gis'],
      shortDescription:
        'Production B2B portal featuring custom Puppeteer SSG prerendering, interactive 3D ROI/BEP simulator, and a 6-module RBAC admin console with 5 MB chunked firmware upload.',
      thumbnailUrl: withBase('assets/projects/project-03.webp'),
      thumbnailAlt: 'TOHO GPS public portal and financial ROI simulator preview',
      gallery: [
        {
          url: withBase('assets/projects/project-03.webp'),
          alt: 'TOHO GPS B2B portal and Puppeteer SSG landing pages',
          caption: 'Public B2B hardware portal prerendered with custom Puppeteer SSG, bilingual i18next & structured SEO.',
          tag: 'VIEW 01 // B2B PORTAL',
        },
        {
          url: withBase('assets/projects/project-03-2.webp'),
          alt: 'Interactive ROI and Break-Even Point 3D flip-card simulator',
          caption: 'Interactive Financial ROI / BEP Calculator comparing cost per hectare, monthly output & payback with 3D flip cards.',
          tag: 'VIEW 02 // ROI SIMULATOR',
        },
        {
          url: withBase('assets/projects/project-03-3.webp'),
          alt: '6-module RBAC admin console with chunked firmware release manager',
          caption: '6-module Admin Console: Markdown CMS (DOMPurify), technician CAD/PCB hiring test, GNSS licenses & 5 MB chunked uploader.',
          tag: 'VIEW 03 // ADMIN CONSOLE',
        },
      ],
      accentColor: '#38BDF8',
      techStack: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Puppeteer SSG',
        'i18next',
        'DOMPurify',
        'Chart.js',
        'Service Worker',
      ],
      caseStudy: {
        challenge:
          'Turning an industrial GNSS hardware SPA into an SEO-indexable B2B lead engine while unifying CMS publishing, technician hardware assessments, firmware release distribution, and device licensing without migrating away from Vite/React.',
        architecture:
          'Built a custom Puppeteer prerendering pipeline fetching live article/job slugs at build time, a 5 MB chunked binary uploader with live throughput/ETA telemetry for .apk/.bin/.hex releases, DOMPurify-sanitized Markdown CMS, Blurhash placeholders, and HttpOnly cookie RBAC auth.',
        result:
          'Shipped a unified production platform at toho-gps.com accelerating B2B lead conversion while centralizing content, engineering candidate screening, firmware distribution, and GNSS hardware licensing.',
      },
      liveUrl: 'https://toho-gps.com',
    },
    {
      id: 'proj-04',
      code: 'BUILD-04',
      title: 'KasKita — Offline-First Finance & Debt Ledger',
      role: 'Creator & Solo Mobile Engineer',
      year: '2026',
      ownership: 'personal',
      categories: ['mobile', 'backend-ai'],
      shortDescription:
        'Production Flutter finance & split-bill app (v1.10.0) separating wallet cashflow from pure consumption via SQLite v6, FIFO debt auto-netting, MLKit OCR, and Gemini BYOK.',
      thumbnailUrl: withBase('assets/projects/project-04.webp'),
      thumbnailAlt: 'KasKita mobile ledger and smart debt auto-netting preview',
      gallery: [
        {
          url: withBase('assets/projects/project-04.webp'),
          alt: 'KasKita dual-metric wallet dashboard and <5s transaction flow',
          caption: 'Dual-metric SQLite ledger separating physical wallet cashflow from pure personal consumption analytics.',
          tag: 'VIEW 01 // DUAL LEDGER',
        },
        {
          url: withBase('assets/projects/project-04-2.webp'),
          alt: 'Smart split-bill engine with FIFO repayment and cross-debt auto-netting',
          caption: 'Split-bill sub-ledger with automated FIFO settlement, Cross-Debt Auto-Netting & PNG WhatsApp receipts.',
          tag: 'VIEW 02 // DEBT ENGINE',
        },
        {
          url: withBase('assets/projects/project-04-3.webp'),
          alt: 'Offline MLKit OCR receipt scan and Gemini BYOK integration',
          caption: 'Offline MLKit receipt OCR, voice input, Gemini Multimodal BYOK, biometric lock & 37 automated test suites.',
          tag: 'VIEW 03 // OCR & SECURITY',
        },
      ],
      accentColor: '#10B981',
      techStack: [
        'Flutter',
        'Dart',
        'Riverpod',
        'SQLite',
        'MLKit OCR',
        'Gemini AI (BYOK)',
        'GitHub Actions',
      ],
      caseStudy: {
        challenge:
          'Conventional expense trackers distort monthly spending graphs whenever users cover group bills (split bills / receivables) and commonly force cloud servers for receipt OCR or AI parsing.',
        architecture:
          'Designed an atomic Unified SQLite Ledger (schema v1->v6, 9 tables, transactional rollback) isolating wallet balances from pure consumption alongside a FIFO + Cross-Debt Auto-Netting sub-ledger, offline MLKit OCR, BYOK Gemini Multimodal AI, 37 test suites, and split-ABI obfuscated APK CI/CD.',
        result:
          'Delivered a production release (v1.10.0+26, 148 Dart files) compliant with WCAG AA contrast and security checks, enabling <5s transaction entry, zero-drift debt tracking, and 100% local data privacy.',
      },
      liveUrl: 'https://github.com/Madik1139/kaskita/releases/tag/v1.10.0',
      repoUrl: 'https://github.com/Madik1139/kaskita',
    },
    {
      id: 'proj-05',
      code: 'BUILD-05',
      title: 'TOHO Offline P2P Forestry Telemetry Suite',
      role: 'Lead Mobile Engineer',
      year: '2025–2026',
      ownership: 'company',
      categories: ['mobile'],
      shortDescription:
        'Paired Operator <-> Supervisor Flutter tablet ecosystem syncing field machine logs offline via Google Nearby Connections P2P, Isar NoSQL, and 33-column Excel DMR export.',
      thumbnailUrl: withBase('assets/projects/project-05.webp'),
      thumbnailAlt: 'TOHO offline P2P forestry operator and supervisor tablet suite preview',
      gallery: [
        {
          url: withBase('assets/projects/project-05.webp'),
          alt: 'Operator cabin stopwatch and Hour Meter integrity validator',
          caption: 'Operator Tablet (Advertiser): Compartment workfiles, live activity stopwatch, 10-min Isar checkpoint & 10% HM check.',
          tag: 'VIEW 01 // OPERATOR APP',
        },
        {
          url: withBase('assets/projects/project-05-2.webp'),
          alt: 'Google Nearby Connections P2P_STAR peer discovery and JSON sync',
          caption: 'Zero-internet P2P transfer over Google Nearby Connections (P2P_STAR) with automatic log deduplication.',
          tag: 'VIEW 02 // NEARBY P2P',
        },
        {
          url: withBase('assets/projects/project-05-3.webp'),
          alt: 'Supervisor audit trail and 33-column Excel DMR export',
          caption: 'Supervisor Tablet (Discoverer): >60s auto-Idle synthesis, immutable Before/After audit JSON & 33-col Excel DMR.',
          tag: 'VIEW 03 // SUPERVISOR AUDIT',
        },
      ],
      accentColor: '#38BDF8',
      techStack: [
        'Flutter',
        'Dart',
        'Riverpod',
        'Isar NoSQL',
        'Nearby Connections P2P',
        'fl_chart',
        'Excel Export',
      ],
      caseStudy: {
        challenge:
          'Forestry heavy machinery operates in remote compartments without cellular connectivity; paper timesheets invited Hour Meter (HM) discrepancies, lost breakdown logs, and hours of manual Daily Machine Report (DMR) compilation.',
        architecture:
          'Built a paired offline-first Flutter suite (Operator Advertiser v1.0.12 <-> Supervisor Discoverer v1.0.13) synchronizing via Google Nearby Connections (P2P_STAR) and Isar NoSQL, enforcing 10-minute auto-checkpoints, 10% HM deviation validation, >60s Idle gap synthesis, and immutable Before/After audit records.',
        result:
          'Eliminated paper logs and cellular dependency in forest plots while exporting ready-to-submit 33-column Excel DMRs and complete audit trails immediately at shift handover.',
      },
    },
    {
      id: 'proj-06',
      code: 'BUILD-06',
      title: 'WA-UNO Bot — Multi-Game & AI Platform',
      role: 'Creator & Backend Engineer',
      year: '2026',
      ownership: 'personal',
      categories: ['backend-ai'],
      shortDescription:
        'Hexagonal Node.js/TypeScript WhatsApp platform running 6 stateful multiplayer games and a context-aware Gemini AI assistant with anti-ban jitter queue and SQLite WAL.',
      thumbnailUrl: withBase('assets/projects/project-06.webp'),
      thumbnailAlt: 'WA-UNO Bot hexagonal plugin architecture and multi-game platform preview',
      gallery: [
        {
          url: withBase('assets/projects/project-06.webp'),
          alt: 'Hexagonal GameModule plugin architecture and multi-game registry',
          caption: 'Hexagonal GameModule + GameRegistry running UNO, Domino, Cangkulan, Trivia, 20 Questions & Undercover.',
          tag: 'VIEW 01 // PLUGIN ENGINE',
        },
        {
          url: withBase('assets/projects/project-06-2.webp'),
          alt: 'Anti-ban p-queue outgoing jitter and LID DM secret card routing',
          caption: 'Serialized p-queue outgoing scheduler (450–850ms jitter), native LID DM secret-card routing & dynamic 512px WebP cards.',
          tag: 'VIEW 02 // TRANSPORT & QUEUE',
        },
        {
          url: withBase('assets/projects/project-06-3.webp'),
          alt: 'Gemini model fallback cascade and SQLite WAL persistence',
          caption: 'Context-aware Gemini fallback cascade, SQLite WAL leaderboard, PM2 crash recovery & 26 Vitest suites.',
          tag: 'VIEW 03 // AI & RELIABILITY',
        },
      ],
      accentColor: '#F59E0B',
      techStack: [
        'Node.js',
        'TypeScript',
        'Baileys',
        'better-sqlite3 (WAL)',
        'p-queue',
        'Gemini AI',
        'sharp',
        'Vitest',
      ],
      caseStudy: {
        challenge:
          'Running real-time multiplayer card/social games with private DMs and an LLM assistant over unofficial WhatsApp WebSocket sessions without triggering anti-spam bans, Signal encryption collisions, or cross-game state corruption.',
        architecture:
          'Implemented a hexagonal plugin registry isolating deterministic game engines from Baileys transport, paired with a serialized p-queue outgoing rate limiter (450–850ms jitter), native LID DM routing, sharp 108-card WebP generation, Gemini model fallback cascade, and better-sqlite3 WAL storage.',
        result:
          'Delivered a resilient production bot hosting 6 games and context-aware AI chat validated by 26 Vitest suites and automated PM2 recovery for continuous group operation.',
      },
      repoUrl: 'https://github.com/Madik1139/wa-uno-bot',
    },
    {
      id: 'proj-07',
      code: 'BUILD-07',
      title: 'OLOMED v2 — Clinical Telemedicine & IoT Monitoring',
      role: 'Frontend & Full-Stack Engineer',
      year: '2024',
      ownership: 'company',
      categories: ['web-gis', 'backend-ai'],
      shortDescription:
        'Ground-up Next.js 14 & Firebase telemedicine rewrite featuring 5-role RBAC navigation, 11-state clinical scheduling, and a 9-parameter IoT vital-sign threshold alarm engine.',
      thumbnailUrl: withBase('assets/projects/project-07.webp'),
      thumbnailAlt: 'OLOMED v2 clinical telemedicine dashboard and IoT vital monitoring preview',
      gallery: [
        {
          url: withBase('assets/projects/project-07.webp'),
          alt: 'OLOMED v2 unified 5-role RBAC clinical workspace',
          caption: 'Unified dynamic RBAC sidebar replacing 5 fragmented navbars with real-time Firestore onSnapshot badges.',
          tag: 'VIEW 01 // CLINICAL RBAC',
        },
        {
          url: withBase('assets/projects/project-07-2.webp'),
          alt: '9-parameter IoT vital sign min/max threshold alarm engine',
          caption: '9-parameter vital-sign monitoring (min/max/ack alarms) with true time-series Chart.js zoom & pan.',
          tag: 'VIEW 02 // VITAL ALARMS',
        },
        {
          url: withBase('assets/projects/project-07-3.webp'),
          alt: 'Native Firebase Auth rewrite and FullCalendar appointment lifecycle',
          caption: 'Migrated from v1 NextAuth token retries to Native Firebase Auth Context, Firestore rules & 11-state appointments.',
          tag: 'VIEW 03 // V1 -> V2 REWRITE',
        },
      ],
      accentColor: '#38BDF8',
      techStack: [
        'Next.js 14',
        'TypeScript',
        'Firebase Auth',
        'Firestore',
        'Chart.js',
        'FullCalendar',
        'Tailwind CSS',
      ],
      caseStudy: {
        challenge:
          'The initial v1 NextAuth + Firebase Adapter prototype suffered from brittle server custom-token retry loops, duplicated per-role navigation bars, and string-based chart axes unable to scale clinical vital monitoring.',
        architecture:
          'Re-architected v2 directly onto Native Firebase Auth Context with Emulator Suite & Firestore security rules, unified 5 roles into one dynamic RBAC sidebar with onSnapshot notification badges, expanded clinical types to 181 lines, and upgraded graphs to date-fns time-series with 9-vital alarm thresholds.',
        result:
          'Delivered functional doctor, nurse, and patient clinical dashboards with real-time vital threshold alerts, FullCalendar scheduling, offline status awareness, and dark/light theme support.',
      },
    },
    {
      id: 'proj-08',
      code: 'BUILD-08',
      title: 'TOHO Level Guide — Augmented Camera Spirit Level',
      role: 'Mobile Engineer',
      year: '2026',
      ownership: 'company',
      categories: ['mobile'],
      shortDescription:
        'Precision Flutter CameraX optical alignment HUD with 5 Skia CustomPainter reticles, 60Hz IIR-smoothed dual horizon ghost lines, ±0.5° chroma snap, and automated Typst CI.',
      thumbnailUrl: withBase('assets/projects/project-08.webp'),
      thumbnailAlt: 'TOHO Level Guide CameraX augmented optical spirit level HUD preview',
      gallery: [
        {
          url: withBase('assets/projects/project-08.webp'),
          alt: 'Skia CustomPainter optical reticle and dual horizon ghost lines',
          caption: '5 Skia CustomPainter guide modes (Crosshair & Horizon, 3x3 Grid, 360° Protractor) with ±0.5° snap glow.',
          tag: 'VIEW 01 // OPTICAL HUD',
        },
        {
          url: withBase('assets/projects/project-08-2.webp'),
          alt: '60Hz sensor IIR smoothing, Tare 0° calibration and 2D bullseye bubble',
          caption: '60Hz accelerometer math with IIR filter (alpha = 0.4), 4-orientation hysteresis, 2D bullseye & Tare 0° calibration.',
          tag: 'VIEW 02 // SENSOR MATH',
        },
        {
          url: withBase('assets/projects/project-08-3.webp'),
          alt: 'CameraX race-condition lock and GitHub Actions Typst user manual',
          caption: 'CameraX lifecycle lock preventing init races, scalable tripod HUD text & GitHub Actions Typst PDF manual.',
          tag: 'VIEW 03 // CAMERAX & CI',
        },
      ],
      accentColor: '#38BDF8',
      techStack: [
        'Flutter',
        'Dart',
        'CameraX',
        'sensors_plus (60Hz)',
        'Skia CustomPainter',
        'Typst CI',
      ],
      caseStudy: {
        challenge:
          'Field technicians aligning optical equipment on tripods needed sub-degree pitch/roll feedback overlaid cleanly on live camera feeds without jitter, orientation flicker, or CameraX lifecycle race conditions.',
        architecture:
          'Built a lightweight 8-file Flutter architecture driving 5 Skia CustomPainter reticles at 60Hz with IIR smoothing (alpha = 0.4), 4-way physical orientation hysteresis, Dual Horizon Ghost Line + 2D Bullseye Bubble, Tare 0° calibration, and strict CameraX initialization guards.',
        result:
          'Shipped a deterministic, zero-jank alignment utility (v1.0.0+1) complete with tripod-readable HUD scaling, pinch-to-zoom, and automated GitHub Actions Typst PDF documentation.',
      },
    },
  ],

  contact: {
    headline: 'Ready to build something precise?',
    description:
      'Open for software engineering roles, spatial 3D/GIS frontend architecture, offline-first mobile systems, and select technical collaborations.',
    email: 'emienda84@gmail.com',
    copyButtonLabel: 'Copy Email',
    copiedFeedbackLabel: 'Copied!',
    backToTopLabel: 'Return to Chapter 00',
    links: [
      {
        id: 'link-github',
        platform: 'github',
        label: 'GitHub',
        handle: '@Madik1139',
        url: 'https://github.com/Madik1139',
      },
      {
        id: 'link-linkedin',
        platform: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/emienda-qunurul-bahri-mahardika',
        url: 'https://www.linkedin.com/in/emienda-qunurul-bahri-mahardika-9093a9284/',
      },
    ],
  },

  sandbox: {
    stageLabel: 'CAD_VIEWPORT // ASSEMBLY_V1',
    dragHintDesktop: 'L-DRAG ORBIT • R-DRAG PAN • WHEEL / +/- ZOOM',
    dragHintMobileLocked: 'SCROLL SAFE MODE • TAP BELOW FOR 3D TOUCH ORBIT',
    dragHintMobileActive: '1-FINGER ORBIT • 2-FINGER PAN & ZOOM',
    enableTouchLabel: 'ENABLE 3D TOUCH CONTROL',
    disableTouchLabel: 'DISABLE 3D TOUCH CONTROL',
    explodeLabel: 'EXPLODE FACTOR',
    modeLabel: 'SHELL MODE',
    layerLabel: 'LAYER HIGHLIGHT',
    resetLabel: 'RESET',
    reducedMotionNote: 'REDUCED MOTION ACTIVE — STATIC ON-DEMAND RENDERING',
    layerOptions: [
      { id: 'all', label: 'ALL', meshName: 'ModularCore_Root', displayTarget: 'ASSEMBLY_ROOT' },
      { id: 'frontend', label: 'FRONTEND', meshName: 'Layer_Frontend', displayTarget: 'Layer_Frontend' },
      { id: 'logic', label: 'LOGIC', meshName: 'Layer_Logic', displayTarget: 'Layer_Logic' },
      { id: 'infra', label: 'INFRA', meshName: 'Layer_Infra', displayTarget: 'Layer_Infra' },
      { id: 'core', label: 'CORE', meshName: 'Core_Signal', displayTarget: 'ASSEMBLY_CORE' },
    ],
  },

  ui: {
    skipToContent: 'SKIP TO CONTENT',
    topBar: {
      mobileNavAria: 'Mobile chapters',
      languageGroupAria: 'Language selector',
      pdfPrintTitle: 'Print or save this CV as PDF via browser print dialog',
      pdfCompactLabel: 'PDF',
    },
    jumpRail: {
      navAria: 'Section jump rail',
      jumpToPrefix: 'Jump to chapter',
    },
    blueprintBg: {
      sysLabel: 'CAD // LIVING_BLUEPRINT',
      gridLabel: 'GRID: 32PX / 160PX',
    },
    hero: {
      inspectProfileLabel: 'INSPECT PROFILE',
      mobileStageLabel: 'CAD_STAGE',
      desktopStageLabel: 'CAD_VIEWPORT // ASSEMBLY_STAGE',
      sheetTag: 'SHEET 00 // SCALE 1:1',
      webglLiveLabel: 'WEBGL_LIVE',
      staticBlueprintLabel: 'STATIC_BLUEPRINT',
    },
    photoReveal: {
      sheetTag: 'DWG-01 // 4:5',
      modeGroupAria: 'Portrait display mode',
    },
    skills: {
      corridorTitle: 'EXPLODED_VIEW // CAD_ASSEMBLY',
      pinnedSuffix: 'PINNED',
      hudIdle: 'HOVER TO PREVIEW • CLICK TO PIN',
      hudLayers: {
        frontend: 'ACTIVE // Layer_Frontend (+Y)',
        logic: 'ACTIVE // Layer_Logic (00)',
        infra: 'ACTIVE // Layer_Infra (-Y)',
      },
    },
    experience: {
      detailsLabel: 'DETAILS',
      collapseLabel: 'COLLAPSE',
      highlightsSuffix: 'HIGHLIGHTS',
      educationHeading: 'EDUCATION',
      certificationsHeading: 'CERTIFICATIONS',
    },
    projects: {
      totalBuildsLabel: 'VISIBLE_BUILDS',
      filterGroupAria: 'Filter projects by category',
      categories: [
        { id: 'all', label: 'ALL' },
        { id: 'web-gis', label: 'WEB & GIS' },
        { id: '3d-cad', label: '3D & CAD' },
        { id: 'mobile', label: 'MOBILE' },
        { id: 'backend-ai', label: 'BACKEND & AI' },
      ],
      ownershipLabels: {
        company: 'PRODUCTION · COMPANY',
        personal: 'OPEN SOURCE · PERSONAL',
      },
      inspectAriaPrefix: 'Inspect case study for',
      caseStudyLabel: 'CASE STUDY',
      liveLabel: 'LIVE',
      codeLabel: 'CODE',
      previewPendingLabel: 'CAD_SCHEMATIC // SCREENSHOT PENDING',
      emptyFilterMessage: 'No builds match the selected category.',
      resetFilterLabel: 'SHOW ALL BUILDS',
      modal: {
        closeAria: 'Close case study modal',
        challengeHeading: '01 // CHALLENGE',
        architectureHeading: '02 // ARCHITECTURE & SOLUTION',
        resultHeading: '03 // RESULT',
        liveDemoLabel: 'LIVE DEMO',
        sourceCodeLabel: 'SOURCE CODE',
        escToCloseLabel: 'ESC TO CLOSE',
        galleryPrevAria: 'Previous screenshot view',
        galleryNextAria: 'Next screenshot view',
        galleryViewPrefix: 'VIEW',
      },
    },
    contact: {
      sheetTag: 'DWG-05 // CONTACT_SHEET',
      statusBadge: 'BUILD_READY // OPEN FOR COLLABORATION',
      sendEmailLabel: 'SEND EMAIL',
      copiedAriaSuffix: 'copied to clipboard.',
      nextLabCue: 'NEXT // 3D ASSEMBLY LAB',
      inspectLabLabel: 'INSPECT 3D CORE',
    },
    sandbox: {
      sheetTag: 'DWG-06 // ASSEMBLY_LAB',
      statusActive: 'MANUAL OVERRIDE // ACTIVE',
      statusStandby: 'MANUAL OVERRIDE // STANDBY',
      mobileSafeLabel: 'SCROLL SAFE VIEWPORT',
      fullscreenStageLabel: 'CAD_VIEWPORT // FULLSCREEN',
      compactStageLabel: '3D_ASSEMBLY_LAB',
      fullscreenBadge: 'FULLSCREEN',
      wheelZoomOn: 'WHEEL ZOOM: ON',
      wheelZoomOff: 'WHEEL ZOOM: OFF',
      wheelZoomTitle:
        'Toggle mouse wheel 3D zoom inside the viewport (turn off to scroll the page over the viewport)',
      zoomOutAria: 'Zoom out 3D core',
      zoomInAria: 'Zoom in 3D core',
      controlsLabel: 'CONTROLS',
      hideControlsAria: 'Hide assembly controls',
      showControlsAria: 'Show assembly controls',
      fullscreenLabel: 'FULLSCREEN',
      exitLabel: 'EXIT',
      enterFullscreenAria: 'Enter fullscreen 3D lab',
      exitFullscreenAria: 'Exit fullscreen 3D lab',
      escExitSuffix: '• ESC EXIT',
      targetPrefix: 'TARGET //',
      orientationLabel: 'ORIENTATION',
      resetAria: 'Reset camera orientation, pan, zoom, and assembly controls',
      shellModeAria: 'Shell_Outer display mode',
      layerHighlightAria: 'Highlight ModularCore layer',
      controlsAria: 'ModularCore 3D assembly controls',
      wireframeLabel: 'WIREFRAME',
      solidLabel: 'SOLID',
      footerPrefix: 'DWG-06 // ASSEMBLY_LAB — REV',
      returnTopLabel: 'RETURN TO CHAPTER 00',
      fullscreenDialogAria: 'Fullscreen 3D ModularCore Assembly Lab',
    },
  },
};
