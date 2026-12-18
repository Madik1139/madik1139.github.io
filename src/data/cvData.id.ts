import { withBase } from './assetPaths';
import type { CVData } from './types';

export const cvDataId: CVData = {
  meta: {
    siteTitle: 'Emienda Qunurul Bahri Mahardika — Software Developer (Web, 3D/GIS & Mobile)',
    siteDescription:
      'CV web interaktif cetak biru 3D milik Emienda Qunurul Bahri Mahardika — Software Developer dengan spesialisasi GIS Spasial (500K+ titik), CAD Three.js, serta sistem mobile offline-first dan AI.',
    lastUpdated: '2026-12',
  },

  chapters: [
    {
      id: 'hero',
      code: '00',
      navLabel: 'Ringkasan',
      chapterTitle: 'Ringkasan',
      blueprintSubtitle: 'CETAK BIRU ARSITEKTUR',
      scrollTarget: 0.0,
    },
    {
      id: 'about',
      code: '01',
      navLabel: 'Profil',
      chapterTitle: 'Di Balik Kode',
      blueprintSubtitle: 'PROFIL ENGINEER',
      scrollTarget: 0.22,
    },
    {
      id: 'skills',
      code: '02',
      navLabel: 'Keahlian',
      chapterTitle: 'Tumpukan Teknologi',
      blueprintSubtitle: 'RAKITAN TERURAI',
      scrollTarget: 0.42,
    },
    {
      id: 'experience',
      code: '03',
      navLabel: 'Pengalaman',
      chapterTitle: 'Pengalaman Kerja',
      blueprintSubtitle: 'REKAM JEJAK TEKNIS',
      scrollTarget: 0.62,
    },
    {
      id: 'projects',
      code: '04',
      navLabel: 'Proyek',
      chapterTitle: 'Proyek Terpilih',
      blueprintSubtitle: 'STUDI KASUS PRODUKSI',
      scrollTarget: 0.82,
    },
    {
      id: 'contact',
      code: '05',
      navLabel: 'Kontak',
      chapterTitle: 'Kontak Langsung',
      blueprintSubtitle: 'KANAL KOLABORASI',
      scrollTarget: 0.94,
    },
    {
      id: 'sandbox',
      code: '06',
      navLabel: 'Lab 3D',
      chapterTitle: 'Inspektur Inti 3D',
      blueprintSubtitle: 'LAB PERAKITAN 3D',
      scrollTarget: 1.0,
    },
  ],

  profile: {
    fullName: 'Emienda Qunurul Bahri Mahardika',
    monogram: 'MAHARDIKA',
    role: 'Software Developer — Sistem Web, 3D/GIS & Mobile',
    tagline:
      'Merancang dasbor GIS spasial berskala besar, penampil CAD Three.js, serta sistem mobile offline-first dan AI yang tangguh di lapangan.',
    location: 'Bandung, Indonesia',
    scrollCueText: 'GULIR UNTUK INSPEKSI RAKITAN',
    availability: {
      state: 'open',
      label: 'TERBUKA UNTUK KOLABORASI',
    },
    resumePdf: {
      url: withBase('assets/cv-resume.pdf'),
      fileName: 'CV-Emienda-Mahardika.pdf',
      buttonLabel: 'Unduh PDF',
      printFallbackLabel: 'Cetak / Simpan PDF',
    },
    about: {
      headline:
        'Merekayasa platform web spasial, perangkat CAD 3D, dan sistem lapangan offline-first.',
      paragraphs: [
        'Software Developer di PT Satunol Mikrosistem, Bandung, berfokus pada arsitektur frontend berkinerja tinggi, WebGL 3D, dan GIS spasial — mulai dari merender 500.530+ titik GPS di 60 FPS menggunakan Web Worker dan TypedArray hingga memvisualisasikan topografi galian tambang AutoCAD DXF di Three.js.',
        'Pada ranah mobile dan backend, saya membangun aplikasi Flutter offline-first dengan sinkronisasi tablet peer-to-peer (Google Nearby Connections & Isar NoSQL), HUD kamera berbasis sensor 60Hz, serta produk pribadi berstandar produksi dengan SQLite, CI/CD otomatis, dan Gemini AI.',
      ],
      metrics: [
        { label: 'PENGALAMAN', value: '3+ THN' },
        { label: 'SUITE PENGUJIAN', value: '140+' },
        { label: 'FOKUS UTAMA', value: '3D / GIS & Mobile' },
      ],
      photoReveal: {
        realImageUrl: withBase('assets/photo-real.webp'),
        blueprintImageUrl: withBase('assets/photo-blueprint.webp'),
        alt: 'Potret interaktif yang menyingkap foto asli di balik lapisan cetak biru CAD',
        scanLabel: 'PINDAI OPTIK',
        toggleLabels: {
          blueprint: 'CETAK BIRU',
          real: 'ASLI',
        },
      },
    },
  },

  skillGroups: [
    {
      id: 'skill-frontend',
      code: 'SPEC-01',
      title: 'Web, 3D WebGL & GIS Spasial',
      description:
        'Rendering peta kepadatan tinggi, inspeksi CAD Three.js interaktif, dan arsitektur antarmuka responsif.',
      meshTarget: 'frontend',
      meshLabel: 'Layer_Frontend',
      skills: [
        { name: 'React', level: 'Inti' },
        { name: 'TypeScript', level: 'Inti' },
        { name: 'Next.js', level: 'Produksi' },
        { name: 'Three.js / Deck.gl', level: 'Produksi' },
        { name: 'AutoCAD DXF', level: 'Produksi' },
        { name: 'MapLibre / Mapbox GL', level: 'Inti' },
        { name: '@turf/turf & proj4', level: 'Produksi' },
        { name: 'Apache ECharts', level: 'Produksi' },
        { name: 'Tailwind CSS', level: 'Inti' },
      ],
    },
    {
      id: 'skill-logic',
      code: 'SPEC-02',
      title: 'Mobile, Offline-First & Sistem AI',
      description:
        'Penyimpanan local-first, pipeline komputasi Web Worker, sinkronisasi P2P lapangan, dan integrasi AI terapan.',
      meshTarget: 'logic',
      meshLabel: 'Layer_Logic',
      skills: [
        { name: 'Flutter / Dart', level: 'Inti' },
        { name: 'Riverpod', level: 'Inti' },
        { name: 'SQLite / Isar / Dexie', level: 'Inti' },
        { name: 'Web Workers & SoA', level: 'Produksi' },
        { name: 'Google Nearby P2P', level: 'Produksi' },
        { name: 'CameraX & Sensors', level: 'Produksi' },
        { name: 'Node.js', level: 'Produksi' },
        { name: 'Gemini AI / MLKit OCR', level: 'Produksi' },
      ],
    },
    {
      id: 'skill-infra',
      code: 'SPEC-03',
      title: 'Arsitektur, Pengujian & Rilis',
      description:
        'Batas modul yang bersih, cakupan pengujian otomatis berlapis, dan alur rilis yang dapat direproduksi.',
      meshTarget: 'infra',
      meshLabel: 'Layer_Infra',
      skills: [
        { name: 'Clean Architecture', level: 'Inti' },
        { name: 'Vertical Slices', level: 'Produksi' },
        { name: 'Vitest & Flutter Test', level: 'Inti' },
        { name: 'GitHub Actions CI/CD', level: 'Inti' },
        { name: 'Puppeteer SSG', level: 'Produksi' },
        { name: 'Typst Docs CI', level: 'Produksi' },
        { name: 'Docker / Nginx / PM2', level: 'Produksi' },
        { name: 'Go / Fiber (Kolaborasi)', level: 'Terbiasa' },
      ],
    },
  ],

  experiences: [
    {
      id: 'exp-01',
      period: 'Jul 2023 — Sekarang',
      yearLabel: '2023–KINI',
      role: 'Software Developer',
      company: 'PT Satunol Mikrosistem',
      location: 'Bandung, Indonesia',
      summary:
        'Merancang dan merilis platform Web GIS industri, penampil CAD 3D tambang berbasis Three.js, portal operasional B2B, dan rangkaian mobile Flutter offline-first untuk sektor kehutanan, pertambangan, dan kesehatan.',
      achievements: [
        'Membangun aplikasi web spasial unggulan: TOHO Web GIS (merender 500.530+ titik GPS di 60 FPS / ~12 MB RAM dengan MapLibre GL, Web Worker SoA TypedArrays, Dexie v9, reproyeksi CRS proj4, dan 79 suite test Vitest) serta penampil galian tambang 3D Three.js yang mem-parsing desain AutoCAD .dxf dengan LOD dinamis Delaunator dan 5 Web Worker.',
        'Mengembangkan portal produksi toho-gps.com (pipeline prerender Puppeteer SSG kustom, simulator ROI/BEP 3D, dan Admin Console 6 modul dengan unggah firmware chunked 5 MB), memigrasikan 29 halaman dari Flutter Web ke React (satunol-react), serta merancang OLOMED v2 (Next.js 14 + Native Firebase Auth + alarm vital-sign real-time).',
        'Membangun perangkat mobile industri offline-first (sinkronisasi tablet Operator <-> Supervisor P2P via Google Nearby Connections + Isar NoSQL dan HUD waterpass CameraX 60Hz), serta berkontribusi lintas stack Go/Fiber, React, dan Flutter pada ERP internal perusahaan (toho-admin-cms).',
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
      degree: 'D3 Manajemen Informatika',
      institution: 'Universitas Merdeka Madiun',
      location: 'Madiun, Indonesia',
      note: 'Tugas Akhir "DIKMA TRANSPORT" — sistem pemesanan bus & travel multi-peran berbasis CodeIgniter 3 & MySQL (2022).',
    },
    {
      id: 'edu-02',
      period: '2016 — 2019',
      degree: 'Teknik Elektronika Industri',
      institution: 'SMKN 1 Ngawi',
      location: 'Ngawi, Indonesia',
      note: 'Juara 1 — Lomba Coding Robotics & IoT (2019).',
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
        'Platform GIS & analitik armada multi-vertikal yang merender 500.530+ titik tanam GPS di 60 FPS (~12 MB RAM) melalui Web Worker SoA TypedArrays dan IndexedDB offline.',
      thumbnailUrl: withBase('assets/projects/project-01.webp'),
      thumbnailAlt: 'Pratinjau mesin peta spasial TOHO Web GIS dan dasbor analitik armada',
      gallery: [
        {
          url: withBase('assets/projects/project-01.webp'),
          alt: 'Viewport rendering 500k+ titik pada TOHO Web GIS',
          caption: 'Mesin GIS Spot Cultivation — 500.530+ titik GPS dirender mulus pada 60 FPS dengan BBox culling.',
          tag: 'VIEW 01 // MESIN GIS',
        },
        {
          url: withBase('assets/projects/project-01-2.webp'),
          alt: 'Reproyeksi otomatis CRS di sisi klien dan analitik multi-vertikal',
          caption: 'Reproyeksi CRS proj4 di browser (WGS84, DGN95, SRGI2013, UTM, TM-3°) & telemetri Apache ECharts.',
          tag: 'VIEW 02 // CRS & ANALITIK',
        },
        {
          url: withBase('assets/projects/project-01-3.webp'),
          alt: 'Inspektor aset 3D PBR Deck.gl dan sinkronisasi offline Dexie',
          caption: 'Inspektor unit 3D PBR berbasis Deck.gl, 8 store Zustand terpisah, sinkronisasi Dexie v9 & 79 suite Vitest.',
          tag: 'VIEW 03 // INSPEKTOR 3D',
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
          'Merender 300rb–500rb titik GPS penanaman (spot cultivation) di 70+ petak memakai GeoJSON standar membuat browser lapangan membeku, sementara operasional meluas ke 5 vertikal industri di atas koneksi situs yang tidak stabil.',
        architecture:
          'Bermigrasi ke MapLibre GL bebas lisensi dan merancang pipeline offline-first Dexie IndexedDB + Web Worker Structure-of-Arrays (SoA) TypedArrays dengan viewport BBox culling (batas 45rb titik), reproyeksi CRS proj4 di klien, modul Vertical Slices, 8 Zustand stores, serta 79 suite test Vitest.',
        result:
          'Merender 500.530+ titik telemetri spasial mulus pada 60 FPS dengan penggunaan RAM ~12 MB di laptop standar, menghadirkan analitik akurasi tanam (<5cm), kedalaman ripper, dan ROI armada secara real-time maupun offline.',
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
        'Penampil topografi galian tambang & AutoCAD .dxf berbasis Three.js di browser dengan LOD dinamis Delaunator, pelacakan excavator .glb live, dan 5 Web Worker analitik jalan.',
      thumbnailUrl: withBase('assets/projects/project-02.webp'),
      thumbnailAlt: 'Pratinjau medan tambang 3D Three.js dan overlay AutoCAD DXF',
      gallery: [
        {
          url: withBase('assets/projects/project-02.webp'),
          alt: 'Permukaan medan tambang 3D Three.js dengan overlay desain DXF',
          caption: 'Mesin medan Three.js kustom memadukan LOD dinamis Delaunator (step 1->20) dan entitas AutoCAD .dxf.',
          tag: 'VIEW 01 // MESIN CAD 3D',
        },
        {
          url: withBase('assets/projects/project-02-2.webp'),
          alt: 'Pelacakan posisi dan elevasi excavator 3D GLB real-time',
          caption: 'Pelacakan model excavator 3D .glb secara live berdasarkan koordinat UTM, elevasi GPS, dan heading.',
          tag: 'VIEW 02 // TELEMETRI LIVE',
        },
        {
          url: withBase('assets/projects/project-02-3.webp'),
          alt: 'Grafik Gantt KM perawatan jalan dan dasbor SLA telemetri',
          caption: 'Line snapping patok KM jalan memakai @turf/turf di 5 Web Worker, Gantt ECharts & deteksi celah SLA.',
          tag: 'VIEW 03 // ANALITIK JALAN',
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
          'Memvisualisasikan point cloud galian tambang berkapasitas besar, desain AutoCAD .dxf, posisi excavator 3D real-time, dan ribuan log GPS perawatan jalan di satu tab browser tanpa membekukan UI thread.',
        architecture:
          'Membangun mesin terrain Three.js dengan streaming point-cloud ke IndexedDB, konversi geometri 3D dari dxf-parser, LOD jarak kamera berbasis Delaunator, dan 5 Web Worker terdedikasi untuk proyeksi UTM, snapping @turf/turf, serta agregasi SLA dalam arsitektur Clean Architecture.',
        result:
          'Memungkinkan engineer tambang dan pengawas jalan memverifikasi kedalaman galian terhadap desain CAD dalam 3D, mengaudit cakupan KM grader terhadap target, dan mendeteksi celah telemetri dalam satu workspace.',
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
        'Portal B2B produksi dengan pipeline prerender Puppeteer SSG kustom, simulator ROI/BEP 3D interaktif, dan Admin Console RBAC 6 modul berfitur unggah firmware chunked 5 MB.',
      thumbnailUrl: withBase('assets/projects/project-03.webp'),
      thumbnailAlt: 'Pratinjau portal publik TOHO GPS dan simulator ROI finansial',
      gallery: [
        {
          url: withBase('assets/projects/project-03.webp'),
          alt: 'Portal B2B TOHO GPS dan halaman hasil prerender Puppeteer SSG',
          caption: 'Portal hardware B2B publik hasil prerender Puppeteer SSG kustom, i18next dwibahasa & SEO terstruktur.',
          tag: 'VIEW 01 // PORTAL B2B',
        },
        {
          url: withBase('assets/projects/project-03-2.webp'),
          alt: 'Simulator ROI dan Break-Even Point interaktif dengan kartu lipat 3D',
          caption: 'Kalkulator ROI / BEP finansial interaktif membandingkan biaya per hektar, output & BEP dengan kartu 3D.',
          tag: 'VIEW 02 // SIMULATOR ROI',
        },
        {
          url: withBase('assets/projects/project-03-3.webp'),
          alt: 'Admin console RBAC 6 modul dengan manajer rilis firmware chunked',
          caption: 'Admin Console 6 modul: CMS Markdown (DOMPurify), tes teknis teknisi CAD/PCB, lisensi GNSS & unggah 5 MB.',
          tag: 'VIEW 03 // KONSOL ADMIN',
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
          'Mengubah situs SPA perangkat keras GNSS industri menjadi mesin akuisisi B2B yang ramah SEO sekaligus menyatukan CMS, asesmen teknis kandidat teknisi, distribusi firmware, dan lisensi perangkat tanpa meninggalkan Vite/React.',
        architecture:
          'Merancang pipeline prerender Puppeteer SSG untuk rute dinamis dari API produksi, pengunggah biner chunked 5 MB dengan telemetri kecepatan/ETA untuk rilis .apk/.bin/.hex, CMS Markdown tersanitasi DOMPurify, Blurhash, dan otentikasi RBAC HttpOnly cookie.',
        result:
          'Meluncurkan satu platform produksi terpadu di toho-gps.com yang mempercepat konversi prospek B2B sekaligus memusatkan konten, asesmen teknisi, rilis firmware, dan manajemen lisensi GNSS.',
      },
      liveUrl: 'https://toho-gps.com',
    },
    {
      id: 'proj-04',
      code: 'BUILD-04',
      title: 'KasKita — Pencatat Keuangan & Utang Offline-First',
      role: 'Kreator & Solo Mobile Engineer',
      year: '2026',
      ownership: 'personal',
      categories: ['mobile', 'backend-ai'],
      shortDescription:
        'Aplikasi keuangan & split-bill Flutter produksi (v1.10.0) yang memisahkan arus kas dompet dari konsumsi murni via SQLite v6, auto-netting utang FIFO, MLKit OCR, dan Gemini BYOK.',
      thumbnailUrl: withBase('assets/projects/project-04.webp'),
      thumbnailAlt: 'Pratinjau buku kas KasKita dan mesin auto-netting piutang',
      gallery: [
        {
          url: withBase('assets/projects/project-04.webp'),
          alt: 'Dasbor buku kas metrik ganda KasKita dan input transaksi <5 detik',
          caption: 'Buku kas SQLite metrik ganda yang memisahkan arus kas dompet fisik dari analitik konsumsi pribadi murni.',
          tag: 'VIEW 01 // BUKU KAS GANDA',
        },
        {
          url: withBase('assets/projects/project-04-2.webp'),
          alt: 'Mesin split-bill pintar dengan pelunasan FIFO dan cross-debt auto-netting',
          caption: 'Sub-ledger split bill dengan pelunasan FIFO otomatis, Cross-Debt Auto-Netting & struk PNG WhatsApp.',
          tag: 'VIEW 02 // MESIN PIUTANG',
        },
        {
          url: withBase('assets/projects/project-04-3.webp'),
          alt: 'Pemindai struk MLKit OCR offline dan integrasi Gemini BYOK',
          caption: 'OCR struk offline MLKit, dikte suara, Gemini Multimodal BYOK, kunci biometrik & 37 suite test otomatis.',
          tag: 'VIEW 03 // OCR & KEAMANAN',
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
          'Aplikasi pencatat pengeluaran konvensional merusak grafik pengeluaran bulanan saat pengguna menalangi tagihan teman (split bill / piutang) dan sering mewajibkan server cloud untuk OCR maupun AI.',
        architecture:
          'Merancang Unified SQLite Ledger atomik (skema v1->v6, 9 tabel, rollback transaksional) yang memisahkan saldo dompet dari konsumsi murni bersama sub-ledger FIFO + Cross-Debt Auto-Netting, MLKit OCR offline, Gemini Multimodal BYOK, 37 suite test, dan CI/CD APK obfuscated split-ABI.',
        result:
          'Merilis produk versi v1.10.0+26 (148 file Dart) yang memenuhi standar kontras WCAG AA & pengujian keamanan dengan alur catat transaksi <5 detik, pelacakan piutang bebas selisih, dan privasi 100% lokal.',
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
        'Ekosistem dua tablet Flutter (Operator <-> Supervisor) yang menyinkronkan log alat berat kehutanan tanpa internet lewat Google Nearby Connections P2P, Isar NoSQL, dan ekspor Excel DMR 33 kolom.',
      thumbnailUrl: withBase('assets/projects/project-05.webp'),
      thumbnailAlt: 'Pratinjau ekosistem tablet kehutanan P2P offline TOHO',
      gallery: [
        {
          url: withBase('assets/projects/project-05.webp'),
          alt: 'Stopwatch kabin operator dan validator integritas Hour Meter',
          caption: 'Tablet Operator (Advertiser): Compartment workfile, stopwatch aktivitas live, checkpoint Isar 10 menit & cek HM 10%.',
          tag: 'VIEW 01 // APLIKASI OPERATOR',
        },
        {
          url: withBase('assets/projects/project-05-2.webp'),
          alt: 'Penemuan perangkat Google Nearby Connections P2P_STAR dan sinkronisasi JSON',
          caption: 'Transfer P2P tanpa sinyal seluler lewat Google Nearby Connections (P2P_STAR) dengan deduplikasi log otomatis.',
          tag: 'VIEW 02 // NEARBY P2P',
        },
        {
          url: withBase('assets/projects/project-05-3.webp'),
          alt: 'Jejak audit supervisor dan ekspor Excel DMR 33 kolom',
          caption: 'Tablet Supervisor (Discoverer): Sintesis Idle >60 detik, audit JSON Before/After permanen & Excel DMR 33 kolom.',
          tag: 'VIEW 03 // AUDIT SUPERVISOR',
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
          'Alat berat kehutanan bekerja di petak hutan tanpa jaringan seluler; timesheet kertas rentan ketidakcocokan Hour Meter (HM), kehilangan catatan breakdown, serta proses rekap Daily Machine Report (DMR) manual yang berjam-jam.',
        architecture:
          'Membangun ekosistem pasangan aplikasi Flutter offline-first (Operator Advertiser v1.0.12 <-> Supervisor Discoverer v1.0.13) yang terhubung via Google Nearby Connections (P2P_STAR) dan Isar NoSQL dengan auto-checkpoint 10 menit, validasi deviasi HM 10%, sintesis waktu Idle >60 detik, dan audit trail Before/After.',
        result:
          'Menghilangkan ketergantungan kertas dan internet di petak hutan sekaligus menghasilkan laporan Excel DMR 33 kolom beserta log audit lengkap tepat saat pergantian shift.',
      },
    },
    {
      id: 'proj-06',
      code: 'BUILD-06',
      title: 'WA-UNO Bot — Platform Multi-Game & Asisten AI',
      role: 'Kreator & Backend Engineer',
      year: '2026',
      ownership: 'personal',
      categories: ['backend-ai'],
      shortDescription:
        'Platform WhatsApp Node.js/TypeScript berarsitektur heksagonal dengan 6 game multiplayer stateful, asisten Gemini AI kontekstual, antrean jitter anti-ban, dan SQLite WAL.',
      thumbnailUrl: withBase('assets/projects/project-06.webp'),
      thumbnailAlt: 'Pratinjau arsitektur plugin heksagonal dan multi-game WA-UNO Bot',
      gallery: [
        {
          url: withBase('assets/projects/project-06.webp'),
          alt: 'Arsitektur plugin GameModule heksagonal dan registri 6 game',
          caption: 'GameModule + GameRegistry heksagonal menjalankan UNO, Domino, Cangkulan, Trivia, 20 Questions & Undercover.',
          tag: 'VIEW 01 // MESIN PLUGIN',
        },
        {
          url: withBase('assets/projects/project-06-2.webp'),
          alt: 'Antrean keluar ber-jitter p-queue dan routing DM kartu rahasia LID',
          caption: 'Penjadwal keluar p-queue berurutan (jitter 450–850ms), routing DM kartu rahasia via LID & stiker WebP 512px.',
          tag: 'VIEW 02 // TRANSPORT & ANTREAN',
        },
        {
          url: withBase('assets/projects/project-06-3.webp'),
          alt: 'Rantai fallback model Gemini dan persistensi SQLite WAL',
          caption: 'Rantai fallback Gemini kontekstual, papan skor SQLite WAL, pemulihan otomatis PM2 & 26 suite test Vitest.',
          tag: 'VIEW 03 // AI & KEANDALAN',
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
          'Menjalankan game kartu/sosial multiplayer stateful dengan kartu rahasia via DM dan asisten LLM secara real-time di atas sesi WebSocket WhatsApp tidak resmi tanpa terkena pembatasan anti-spam, bentrok enkripsi Signal, atau kerusakan state.',
        architecture:
          'Menerapkan pola plugin heksagonal yang memisahkan engine game deterministik dari transport Baileys, dilengkapi antrean keluar p-queue ber-jitter 450–850ms, routing DM native LID, generator 108 kartu WebP via sharp, rantai fallback model Gemini, dan penyimpanan better-sqlite3 mode WAL.',
        result:
          'Menghasilkan platform bot produksi berisi 6 game dan chat AI kontekstual yang teruji 26 suite Vitest serta stabil berjalan jangka panjang dengan pemulihan crash PM2.',
      },
      repoUrl: 'https://github.com/Madik1139/wa-uno-bot',
    },
    {
      id: 'proj-07',
      code: 'BUILD-07',
      title: 'OLOMED v2 — Telemedisin Klinis & Monitoring IoT',
      role: 'Frontend & Full-Stack Engineer',
      year: '2024',
      ownership: 'company',
      categories: ['web-gis', 'backend-ai'],
      shortDescription:
        'Penulisan ulang total platform telemedisin Next.js 14 & Firebase dengan navigasi RBAC 5 peran, alur janji temu 11 status, dan mesin alarm batas tanda vital IoT 9 parameter.',
      thumbnailUrl: withBase('assets/projects/project-07.webp'),
      thumbnailAlt: 'Pratinjau dasbor klinis OLOMED v2 dan pemantauan tanda vital IoT',
      gallery: [
        {
          url: withBase('assets/projects/project-07.webp'),
          alt: 'Workspace klinis RBAC terpadu untuk 5 peran pada OLOMED v2',
          caption: 'Sidebar RBAC dinamis menggantikan 5 navbar terpisah dengan lencana notifikasi Firestore onSnapshot.',
          tag: 'VIEW 01 // RBAC KLINIS',
        },
        {
          url: withBase('assets/projects/project-07-2.webp'),
          alt: 'Mesin alarm ambang min/max 9 parameter tanda vital IoT',
          caption: 'Pemantauan 9 parameter vital (alarm min/max/ack) dengan grafik time-series Chart.js mendukung zoom & pan.',
          tag: 'VIEW 02 // ALARM VITAL',
        },
        {
          url: withBase('assets/projects/project-07-3.webp'),
          alt: 'Migrasi ke Native Firebase Auth dan jadwal janji temu FullCalendar',
          caption: 'Migrasi dari retry token NextAuth v1 ke Native Firebase Auth Context, aturan Firestore & janji temu 11 status.',
          tag: 'VIEW 03 // ROMBAK V1 -> V2',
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
          'Prototipe awal v1 berbasis NextAuth + Firebase Adapter memiliki loop retry custom token yang rapuh, duplikasi 5 komponen navbar per peran, dan sumbu grafik berbasis string yang sulit diskalakan untuk pemantauan vital.',
        architecture:
          'Merombak arsitektur v2 langsung di atas Native Firebase Auth Context dengan Emulator Suite & aturan keamanan Firestore, menyatukan 5 peran dalam satu sidebar RBAC dinamis berbasis onSnapshot, memperluas skema klinis menjadi 181 baris, dan meng-upgrade grafik ke time-series date-fns dengan alarm 9 tanda vital.',
        result:
          'Menghasilkan dasbor dokter, perawat, dan pasien yang fungsional lengkap dengan peringatan ambang tanda vital real-time, penjadwalan FullCalendar, deteksi offline, dan tema gelap/terang.',
      },
    },
    {
      id: 'proj-08',
      code: 'BUILD-08',
      title: 'TOHO Level Guide — Kamera Spirit Level Tertambah',
      role: 'Mobile Engineer',
      year: '2026',
      ownership: 'company',
      categories: ['mobile'],
      shortDescription:
        'HUD penyelarasan optik Flutter CameraX berpresisi tinggi dengan 5 reticle Skia CustomPainter, dual horizon ghost line terfilter IIR 60Hz, snap kroma ±0,5°, dan manual Typst CI.',
      thumbnailUrl: withBase('assets/projects/project-08.webp'),
      thumbnailAlt: 'Pratinjau HUD waterpass optik kamera TOHO Level Guide CameraX',
      gallery: [
        {
          url: withBase('assets/projects/project-08.webp'),
          alt: 'Reticle optik Skia CustomPainter dan dual horizon ghost line',
          caption: '5 mode panduan Skia CustomPainter (Crosshair & Horizon, Grid 3x3, Protractor 360°) dengan snap ±0,5°.',
          tag: 'VIEW 01 // HUD OPTIK',
        },
        {
          url: withBase('assets/projects/project-08-2.webp'),
          alt: 'Penghalusan sensor IIR 60Hz, kalibrasi Tare 0° dan gelembung 2D bullseye',
          caption: 'Matematika akselerometer 60Hz dengan filter IIR (alpha = 0,4), histeresis 4 orientasi, bullseye 2D & Tare 0°.',
          tag: 'VIEW 02 // OLAH SENSOR',
        },
        {
          url: withBase('assets/projects/project-08-3.webp'),
          alt: 'Proteksi race-condition CameraX dan dokumentasi PDF Typst otomatis',
          caption: 'Kunci siklus CameraX mencegah race-condition, skala teks HUD jarak tripod & rilis manual PDF via GitHub Actions.',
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
          'Teknisi lapangan yang menyelaraskan perangkat optik di atas tripod membutuhkan umpan balik kemiringan sub-derajat di atas pratinjau kamera langsung tanpa getaran sensor, kedipan orientasi, atau race condition CameraX.',
        architecture:
          'Membangun arsitektur Flutter 8 file yang ringkas untuk menggerakkan 5 reticle Skia CustomPainter pada 60Hz dengan filter IIR (alpha = 0,4), histeresis 4 orientasi fisik, Dual Horizon Ghost Line + 2D Bullseye Bubble, kalibrasi Tare 0°, dan pengaman inisialisasi CameraX.',
        result:
          'Merilis utilitas penyelarasan deterministik bebas jank (v1.0.0+1) lengkap dengan skala teks HUD untuk pembacaan dari tripod, pinch-to-zoom, dan kompilasi manual PDF Typst otomatis di GitHub Actions.',
      },
    },
  ],

  contact: {
    headline: 'Siap membangun sistem yang presisi?',
    description:
      'Terbuka untuk peran Software Engineer, pengembangan frontend spasial 3D/GIS, sistem mobile offline-first, dan kolaborasi teknis terpilih.',
    email: 'emienda84@gmail.com',
    copyButtonLabel: 'Salin Email',
    copiedFeedbackLabel: 'Tersalin!',
    backToTopLabel: 'Kembali ke Bab 00',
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
    dragHintDesktop: 'SERET-KIRI ORBIT • SERET-KANAN GESER • RODA / +/- ZOOM',
    dragHintMobileLocked: 'MODE AMAN GULIR • KETUK TOMBOL UNTUK ORBIT SENTUH 3D',
    dragHintMobileActive: '1-JARI ORBIT • 2-JARI GESER & ZOOM',
    enableTouchLabel: 'AKTIFKAN KONTROL SENTUH 3D',
    disableTouchLabel: 'NONAKTIFKAN KONTROL SENTUH 3D',
    explodeLabel: 'FAKTOR URAI',
    modeLabel: 'MODE CANGKANG',
    layerLabel: 'SOROTAN LAPISAN',
    resetLabel: 'ATUR ULANG',
    reducedMotionNote: 'GERAKAN MINIMAL AKTIF — RENDER STATIS SESUAI PERMINTAAN',
    layerOptions: [
      { id: 'all', label: 'SEMUA', meshName: 'ModularCore_Root', displayTarget: 'ASSEMBLY_ROOT' },
      { id: 'frontend', label: 'FRONTEND', meshName: 'Layer_Frontend', displayTarget: 'Layer_Frontend' },
      { id: 'logic', label: 'LOGIKA', meshName: 'Layer_Logic', displayTarget: 'Layer_Logic' },
      { id: 'infra', label: 'INFRA', meshName: 'Layer_Infra', displayTarget: 'Layer_Infra' },
      { id: 'core', label: 'INTI', meshName: 'Core_Signal', displayTarget: 'ASSEMBLY_CORE' },
    ],
  },

  ui: {
    skipToContent: 'LOMPAT KE KONTEN',
    topBar: {
      mobileNavAria: 'Navigasi bab mobile',
      languageGroupAria: 'Pemilih bahasa',
      pdfPrintTitle: 'Cetak atau simpan CV ini sebagai PDF melalui dialog cetak browser',
      pdfCompactLabel: 'PDF',
    },
    jumpRail: {
      navAria: 'Navigasi bab',
      jumpToPrefix: 'Lompat ke bab',
    },
    blueprintBg: {
      sysLabel: 'CAD // LIVING_BLUEPRINT',
      gridLabel: 'KISI: 32PX / 160PX',
    },
    hero: {
      inspectProfileLabel: 'LIHAT PROFIL',
      mobileStageLabel: 'PANGGUNG_CAD',
      desktopStageLabel: 'CAD_VIEWPORT // ASSEMBLY_STAGE',
      sheetTag: 'LEMBAR 00 // SKALA 1:1',
      webglLiveLabel: 'WEBGL_AKTIF',
      staticBlueprintLabel: 'BLUEPRINT_STATIS',
    },
    photoReveal: {
      sheetTag: 'DWG-01 // 4:5',
      modeGroupAria: 'Mode tampilan potret',
    },
    skills: {
      corridorTitle: 'TAMPILAN_TERURAI // RAKITAN_CAD',
      pinnedSuffix: 'DISEMATKAN',
      hudIdle: 'ARAHKAN UNTUK PRATINJAU • KLIK UNTUK SEMATKAN',
      hudLayers: {
        frontend: 'AKTIF // Layer_Frontend (+Y)',
        logic: 'AKTIF // Layer_Logic (00)',
        infra: 'AKTIF // Layer_Infra (-Y)',
      },
    },
    experience: {
      detailsLabel: 'DETAIL',
      collapseLabel: 'TUTUP',
      highlightsSuffix: 'PENCAPAIAN',
      educationHeading: 'PENDIDIKAN',
      certificationsHeading: 'SERTIFIKASI',
    },
    projects: {
      totalBuildsLabel: 'KARYA_TAMPIL',
      filterGroupAria: 'Filter proyek berdasarkan kategori',
      categories: [
        { id: 'all', label: 'SEMUA' },
        { id: 'web-gis', label: 'WEB & GIS' },
        { id: '3d-cad', label: '3D & CAD' },
        { id: 'mobile', label: 'MOBILE' },
        { id: 'backend-ai', label: 'BACKEND & AI' },
      ],
      ownershipLabels: {
        company: 'PRODUKSI · KANTOR',
        personal: 'OPEN SOURCE · PRIBADI',
      },
      inspectAriaPrefix: 'Lihat studi kasus untuk',
      caseStudyLabel: 'STUDI KASUS',
      liveLabel: 'LIVE',
      codeLabel: 'KODE',
      previewPendingLabel: 'SKEMATIK_CAD // CUPLIKAN MENYUSUL',
      emptyFilterMessage: 'Tidak ada proyek yang cocok dengan kategori terpilih.',
      resetFilterLabel: 'TAMPILKAN SEMUA',
      modal: {
        closeAria: 'Tutup modal studi kasus',
        challengeHeading: '01 // TANTANGAN',
        architectureHeading: '02 // ARSITEKTUR & SOLUSI',
        resultHeading: '03 // HASIL',
        liveDemoLabel: 'DEMO LANGSUNG',
        sourceCodeLabel: 'KODE SUMBER',
        escToCloseLabel: 'ESC UNTUK TUTUP',
        galleryPrevAria: 'Tampilan cuplikan sebelumnya',
        galleryNextAria: 'Tampilan cuplikan berikutnya',
        galleryViewPrefix: 'TAMPILAN',
      },
    },
    contact: {
      sheetTag: 'DWG-05 // LEMBAR_KONTAK',
      statusBadge: 'SIAP_KOLABORASI // TERBUKA UNTUK PROYEK',
      sendEmailLabel: 'KIRIM EMAIL',
      copiedAriaSuffix: 'tersalin ke papan klip.',
      nextLabCue: 'SELANJUTNYA // LAB PERAKITAN 3D',
      inspectLabLabel: 'INSPEKSI INTI 3D',
    },
    sandbox: {
      sheetTag: 'DWG-06 // LAB_PERAKITAN',
      statusActive: 'KENDALI MANUAL // AKTIF',
      statusStandby: 'KENDALI MANUAL // SIAGA',
      mobileSafeLabel: 'AREA AMAN GULIR',
      fullscreenStageLabel: 'CAD_VIEWPORT // LAYAR PENUH',
      compactStageLabel: 'LAB_PERAKITAN_3D',
      fullscreenBadge: 'LAYAR PENUH',
      wheelZoomOn: 'ZOOM RODA: AKTIF',
      wheelZoomOff: 'ZOOM RODA: MATI',
      wheelZoomTitle:
        'Aktifkan zoom roda mouse di dalam viewport (matikan agar halaman dapat digulir normal)',
      zoomOutAria: 'Perkecil inti 3D',
      zoomInAria: 'Perbesar inti 3D',
      controlsLabel: 'KONTROL',
      hideControlsAria: 'Sembunyikan panel kontrol',
      showControlsAria: 'Tampilkan panel kontrol',
      fullscreenLabel: 'LAYAR PENUH',
      exitLabel: 'KELUAR',
      enterFullscreenAria: 'Masuk mode lab 3D layar penuh',
      exitFullscreenAria: 'Keluar dari mode layar penuh',
      escExitSuffix: '• ESC KELUAR',
      targetPrefix: 'TARGET //',
      orientationLabel: 'ORIENTASI',
      resetAria: 'Atur ulang orientasi kamera, geser, zoom, dan kontrol rakitan',
      shellModeAria: 'Mode tampilan Shell_Outer',
      layerHighlightAria: 'Sorot lapisan ModularCore',
      controlsAria: 'Kontrol rakitan 3D ModularCore',
      wireframeLabel: 'RANGKA',
      solidLabel: 'SOLID',
      footerPrefix: 'DWG-06 // LAB_PERAKITAN — REV',
      returnTopLabel: 'KEMBALI KE BAB 00',
      fullscreenDialogAria: 'Lab Perakitan 3D ModularCore Layar Penuh',
    },
  },
};
