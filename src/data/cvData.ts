// src/data/cvData.ts
import { withBase } from './assetPaths';

/**
 * Target layer pada objek 3D ModularCore.
 * Import tipe ini di src/state/scrollStore.ts agar tetap sinkron.
 */
export type SkillHighlightLayer = 'none' | 'frontend' | 'logic' | 'infra';

export type SandboxHighlightLayer = 'all' | 'frontend' | 'logic' | 'infra' | 'core';

export type SandboxDisplayMode = 'wireframe' | 'solid';

export type ChapterId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'contact'
  | 'sandbox';

export type AvailabilityState = 'open' | 'selective' | 'unavailable';

export type SocialPlatform = 'github' | 'linkedin' | 'website' | 'x' | 'email';

export interface ChapterMeta {
  id: ChapterId;
  code: string; // Contoh: '00', '01', ... '05'
  navLabel: string; // Label singkat di SectionJumpRail
  chapterTitle: string; // Judul resmi di halaman
  blueprintSubtitle: string; // Subjudul tematik (mis. 'INITIALIZING BLUEPRINT')
  scrollTarget: number; // Progres 0.0 -> 1.0 sesuai sceneKeyframes.ts
}

export interface PhotoRevealConfig {
  realImageUrl: string; // Foto asli berwarna (800x1000px .webp)
  blueprintImageUrl: string; // Lapisan cetak biru/alter-ego (800x1000px .webp)
  alt: string;
  scanLabel: string; // Label reticle kursor (mis. 'OPTICAL SCAN')
  toggleLabels: {
    blueprint: string;
    real: string;
  };
}

export interface ProfileMetric {
  label: string;
  value: string;
}

export interface ProfileData {
  fullName: string;
  monogram: string; // Ditampilkan di kiri atas TopBar (2-4 huruf)
  role: string;
  tagline: string; // Satu kalimat proposisi nilai di Bab 00
  location: string;
  scrollCueText: string;
  availability: {
    state: AvailabilityState;
    label: string; // Contoh: 'OPEN FOR COLLABORATION'
  };
  resumePdf: {
    url: string;
    fileName: string;
    buttonLabel: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    metrics: ProfileMetric[];
    photoReveal: PhotoRevealConfig;
  };
}

export interface SkillItem {
  name: string;
  level?: string; // Opsional: 'Core' | 'Production' | 'Familiar'
}

export interface SkillGroup {
  id: string;
  code: string; // Contoh: 'MOD-01'
  title: string;
  description: string;
  meshTarget: Exclude<SkillHighlightLayer, 'none'>; // Memicu sorotan pelat 3D
  meshLabel: string; // Nama modul yang muncul di UI/HUD
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  period: string; // Contoh: '2024 — Present'
  yearLabel: string; // Angka tahun besar untuk lapisan parallax belakang
  role: string;
  company: string;
  location: string;
  summary: string; // Selalu terlihat saat kartu collapsed
  achievements: string[]; // Terlihat saat kartu expanded
  techStack: string[];
  defaultExpanded?: boolean;
}

export interface EducationItem {
  id: string;
  period: string; // Contoh: '2019 — 2023'
  degree: string;
  institution: string;
  location?: string;
  note?: string;
}

export interface CertificationItem {
  id: string;
  year: string;
  name: string;
  issuer: string;
  credentialUrl?: string;
}

export interface ProjectCaseStudy {
  challenge: string;
  architecture: string;
  result: string;
}

export interface ProjectItem {
  id: string;
  code: string; // Contoh: 'BUILD-01'
  title: string;
  role: string;
  year: string;
  shortDescription: string;
  thumbnailUrl: string; // Rasio 16:10 (.webp)
  thumbnailAlt: string;
  accentColor: string; // Hex untuk mengubah warna cahaya aksen 3D di Bab 04
  techStack: string[];
  caseStudy: ProjectCaseStudy;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ContactLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
}

export interface ContactData {
  headline: string;
  description: string;
  email: string;
  copyButtonLabel: string;
  copiedFeedbackLabel: string;
  backToTopLabel: string;
  links: ContactLink[];
}

export interface SandboxLayerOption {
  readonly id: SandboxHighlightLayer;
  readonly label: string;
  readonly meshName: string;
}

export interface SandboxData {
  readonly stageLabel: string;
  readonly dragHintDesktop: string;
  readonly dragHintMobileLocked: string;
  readonly dragHintMobileActive: string;
  readonly enableTouchLabel: string;
  readonly disableTouchLabel: string;
  readonly explodeLabel: string;
  readonly modeLabel: string;
  readonly layerLabel: string;
  readonly resetLabel: string;
  readonly reducedMotionNote: string;
  readonly layerOptions: readonly SandboxLayerOption[];
}

export interface CVData {
  meta: {
    siteTitle: string;
    siteDescription: string;
    lastUpdated: string;
  };
  chapters: ChapterMeta[];
  profile: ProfileData;
  skillGroups: SkillGroup[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  contact: ContactData;
  sandbox: SandboxData;
}

export const cvData: CVData = {
  meta: {
    siteTitle: '[TODO: Nama Kamu] — Software & Web Developer',
    siteDescription:
      'Interactive 3D blueprint CV showcasing frontend architecture, full-stack systems, and production engineering.',
    lastUpdated: '2026-12',
  },

  chapters: [
    {
      id: 'hero',
      code: '00',
      navLabel: 'Overview',
      chapterTitle: 'Overview',
      blueprintSubtitle: 'INITIALIZING BLUEPRINT',
      scrollTarget: 0.0,
    },
    {
      id: 'about',
      code: '01',
      navLabel: 'About',
      chapterTitle: 'Behind the Code',
      blueprintSubtitle: 'OPERATOR PROFILE',
      scrollTarget: 0.22,
    },
    {
      id: 'skills',
      code: '02',
      navLabel: 'Skills',
      chapterTitle: 'Technical Stack',
      blueprintSubtitle: 'EXPLODED ARCHITECTURE',
      scrollTarget: 0.42,
    },
    {
      id: 'experience',
      code: '03',
      navLabel: 'Experience',
      chapterTitle: 'Work Experience',
      blueprintSubtitle: 'CAREER TIMELINE',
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
      chapterTitle: 'Open Signal',
      blueprintSubtitle: 'DIRECT CONNECTION',
      scrollTarget: 0.94,
    },
    {
      id: 'sandbox',
      code: '06',
      navLabel: '3D Lab',
      chapterTitle: '3D Core Inspector',
      blueprintSubtitle: 'INTERACTIVE DIAGNOSTIC SANDBOX',
      scrollTarget: 1.0,
    },
  ],

  profile: {
    fullName: '[TODO: Nama Lengkap Kamu]',
    monogram: '[TODO: INISIAL]', // Contoh: 'DK' atau 'DEV'
    role: 'Software & Web Developer',
    tagline:
      '[TODO: Satu kalimat nilai utama — mis. Building high-contrast web platforms, interactive interfaces, and resilient production systems.]',
    location: '[TODO: Kota, Negara]',
    scrollCueText: 'SCROLL TO INSPECT SYSTEM',
    availability: {
      state: 'open',
      label: 'OPEN FOR COLLABORATION',
    },
    resumePdf: {
      url: withBase('assets/cv-resume.pdf'),
      fileName: 'CV-Resume.pdf',
      buttonLabel: 'Download PDF',
    },
    about: {
      headline:
        '[TODO: Judul singkat tentang pendekatan kerjamu — mis. Architecture-first engineering with visual precision.]',
      paragraphs: [
        '[TODO: Paragraf 1 — Fokus utama pekerjaanmu saat ini, jenis produk yang kamu bangun, dan kekuatan teknismu.]',
        '[TODO: Paragraf 2 — Cara kerjamu dalam tim, perhatian pada performa/UX, serta hal yang sedang kamu eksplorasi.]',
      ],
      metrics: [
        { label: 'YEARS BUILDING', value: '[TODO: 3+]' },
        { label: 'PRODUCTION APPS', value: '[TODO: 10+]' },
        { label: 'CORE FOCUS', value: 'Web & UI Systems' },
      ],
      photoReveal: {
        realImageUrl: withBase('assets/photo-real.webp'),
        blueprintImageUrl: withBase('assets/photo-blueprint.webp'),
        alt: 'Interactive portrait revealing the real photo underneath a technical blueprint overlay',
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
      code: 'MOD-01',
      title: 'Frontend & Interactive UI',
      description:
        'Crafting responsive interfaces, design systems, and fluid visual interactions.',
      meshTarget: 'frontend',
      meshLabel: 'Layer_Frontend',
      skills: [
        { name: 'TypeScript', level: 'Core' },
        { name: 'React', level: 'Core' },
        { name: 'Next.js', level: 'Core' },
        { name: 'Tailwind CSS', level: 'Core' },
        { name: 'Three.js / R3F', level: 'Production' },
        { name: 'GSAP', level: 'Production' },
      ],
    },
    {
      id: 'skill-logic',
      code: 'MOD-02',
      title: 'Application Logic & Data',
      description:
        'Structuring API integrations, state architecture, validation, and data visualization.',
      meshTarget: 'logic',
      meshLabel: 'Layer_Logic',
      skills: [
        { name: 'Node.js', level: 'Core' },
        { name: 'REST APIs', level: 'Core' },
        { name: 'SQL / SQLite', level: 'Production' },
        { name: 'State Machines', level: 'Production' },
        { name: '[TODO: Tambah skill logic/backend]', level: 'Production' },
      ],
    },
    {
      id: 'skill-infra',
      code: 'MOD-03',
      title: 'Infrastructure & Delivery',
      description:
        'Maintaining reliable deployments, automated builds, and clean engineering workflows.',
      meshTarget: 'infra',
      meshLabel: 'Layer_Infra',
      skills: [
        { name: 'Git & GitHub Actions', level: 'Core' },
        { name: 'Linux / SSH Deploy', level: 'Production' },
        { name: 'Docker', level: 'Familiar' },
        { name: 'Performance Auditing', level: 'Production' },
        { name: '[TODO: Tambah skill infra/tools]', level: 'Production' },
      ],
    },
  ],

  experiences: [
    {
      id: 'exp-01',
      period: '[TODO: MMM YYYY — Present]',
      yearLabel: '2026',
      role: '[TODO: Software / Frontend Developer]',
      company: '[TODO: Nama Perusahaan Saat Ini]',
      location: '[TODO: Kota / Remote]',
      summary:
        '[TODO: Ringkasan 1–2 kalimat tanggung jawab inti yang langsung terbaca sebelum kartu dibuka.]',
      achievements: [
        '[TODO: Pencapaian terukur #1 — sebutkan fitur/sistem yang dibangun dan dampaknya.]',
        '[TODO: Pencapaian terukur #2 — peningkatan performa, stabilitas, atau alur kerja tim.]',
        '[TODO: Pencapaian terukur #3 — kolaborasi lintas tim atau rilis produksi penting.]',
      ],
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      defaultExpanded: true,
    },
    {
      id: 'exp-02',
      period: '[TODO: MMM YYYY — MMM YYYY]',
      yearLabel: '2024',
      role: '[TODO: Posisi Sebelumnya / Freelance]',
      company: '[TODO: Nama Perusahaan atau Klien]',
      location: '[TODO: Kota / Remote]',
      summary:
        '[TODO: Ringkasan peran dan lingkup proyek yang dikerjakan pada periode ini.]',
      achievements: [
        '[TODO: Pencapaian #1 pada peran ini.]',
        '[TODO: Pencapaian #2 pada peran ini.]',
      ],
      techStack: ['Next.js', 'TypeScript', 'REST API'],
      defaultExpanded: false,
    },
  ],

  education: [
    {
      id: 'edu-01',
      period: '[TODO: YYYY — YYYY]',
      degree: '[TODO: Gelar & Jurusan — mis. S.Kom. Teknik Informatika]',
      institution: '[TODO: Nama Universitas / Institusi]',
      location: '[TODO: Kota]',
      note: '[TODO: Opsional — IPK, topik skripsi, atau fokus studi]',
    },
  ],

  certifications: [
    {
      id: 'cert-01',
      year: '[TODO: YYYY]',
      name: '[TODO: Nama Sertifikasi / Kursus Relevan]',
      issuer: '[TODO: Lembaga Penerbit]',
    },
  ],

  projects: [
    {
      id: 'proj-01',
      code: 'BUILD-01',
      title: '[TODO: Nama Proyek Unggulan #1]',
      role: 'Lead Frontend Developer',
      year: '2026',
      shortDescription:
        '[TODO: Deskripsi singkat 1–2 kalimat untuk kartu proyek utama.]',
      thumbnailUrl: withBase('assets/projects/project-01.webp'),
      thumbnailAlt: 'Preview screenshot of Project 01',
      accentColor: '#F59E0B', // Industrial Amber
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      caseStudy: {
        challenge:
          '[TODO: Masalah nyata yang dihadapi pengguna atau tim sebelum sistem ini dibuat.]',
        architecture:
          '[TODO: Keputusan teknis, struktur komponen, atau strategi data yang kamu pilih untuk menyelesaikannya.]',
        result:
          '[TODO: Hasil konkret — kecepatan muat, kemudahan operasional, atau adopsi pengguna.]',
      },
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/username/project-01',
    },
    {
      id: 'proj-02',
      code: 'BUILD-02',
      title: '[TODO: Nama Proyek Unggulan #2]',
      role: 'Full-Stack Developer',
      year: '2025',
      shortDescription:
        '[TODO: Deskripsi singkat proyek kedua dengan penekanan pada masalah yang diselesaikan.]',
      thumbnailUrl: withBase('assets/projects/project-02.webp'),
      thumbnailAlt: 'Preview screenshot of Project 02',
      accentColor: '#38BDF8', // Blueprint Cyan
      techStack: ['Next.js', 'TypeScript', 'SQLite'],
      caseStudy: {
        challenge: '[TODO: Tantangan teknis atau batasan lingkungan proyek.]',
        architecture: '[TODO: Desain arsitektur dan alur kerja solusi.]',
        result: '[TODO: Dampak yang dirasakan setelah proyek rilis.]',
      },
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/username/project-02',
    },
    {
      id: 'proj-03',
      code: 'BUILD-03',
      title: '[TODO: Nama Proyek Unggulan #3]',
      role: 'UI Engineer',
      year: '2025',
      shortDescription:
        '[TODO: Deskripsi singkat proyek ketiga — cocok untuk eksperimen visual, dashboard, atau tooling.]',
      thumbnailUrl: withBase('assets/projects/project-03.webp'),
      thumbnailAlt: 'Preview screenshot of Project 03',
      accentColor: '#10B981', // Emerald Signal
      techStack: ['React', 'Three.js', 'GSAP'],
      caseStudy: {
        challenge: '[TODO: Tantangan utama pada proyek ini.]',
        architecture: '[TODO: Solusi teknis dan optimasi performa yang diterapkan.]',
        result: '[TODO: Hasil akhir dan pembelajaran utama.]',
      },
      repoUrl: 'https://github.com/username/project-03',
    },
  ],

  contact: {
    headline: 'Ready to build something precise?',
    description:
      '[TODO: Ajakan singkat — mis. Open for software engineering roles, frontend architecture consulting, and select technical collaborations.]',
    email: '[TODO: emailkamu@example.com]',
    copyButtonLabel: 'Copy Email',
    copiedFeedbackLabel: 'Copied!',
    backToTopLabel: 'Reboot to Top',
    links: [
      {
        id: 'link-github',
        platform: 'github',
        label: 'GitHub',
        handle: '@[TODO: username]',
        url: 'https://github.com/[TODO: username]',
      },
      {
        id: 'link-linkedin',
        platform: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/[TODO: username]',
        url: 'https://linkedin.com/in/[TODO: username]',
      },
    ],
  },

  sandbox: {
    stageLabel: 'DIAGNOSTIC_VIEWPORT // MODULAR_CORE_V1',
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
      { id: 'all', label: 'ALL', meshName: 'ModularCore_Root' },
      { id: 'frontend', label: 'FRONTEND', meshName: 'Layer_Frontend' },
      { id: 'logic', label: 'LOGIC', meshName: 'Layer_Logic' },
      { id: 'infra', label: 'INFRA', meshName: 'Layer_Infra' },
      { id: 'core', label: 'CORE', meshName: 'Core_Signal' },
    ],
  },
};
