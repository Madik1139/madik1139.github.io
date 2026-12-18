# Master Projects Dossier & CV Curation Report

Dokumen ini berisi hasil audit berbasis kode (*code-grounded*) terhadap seluruh **14 folder proyek** (pribadi, akademik, dan kantor di PT Satunol Mikrosistem) ditambah evaluasi proyek web ucapan ulang tahun, lengkap dengan rekomendasi kurasi untuk Web CV **`madik1139.github.io` ("The Living Blueprint")**.

> **Catatan Tanggal & Privasi:**
> - Beberapa timestamp Git/filesystem mencerminkan jam sistem lokal (`2026`); tahun proyek juga divalidasi silang terhadap era rilis dependensi dan metadata internal (`sewa_bus.sql` Jun 2022, `firestore.rules` Oct 2024, dsb.).
> - Untuk seluruh proyek kantor (`D:\SATUNOL\...`), **jangan publikasikan tautan repo privat** dan **sensor nama klien/operator/koordinat sensitif** pada screenshot `.webp` sebelum diunggah ke repo GitHub Pages publik.

---

## 1. Matriks Kurasi Cepat (Masuk CV vs Gabung vs Skip)

| # | Proyek | Kepemilikan | Kematangan | Keputusan CV | Peran / Penempatan di `cvData.ts` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **`toho-web-app`** | Kantor (Satunol) | Produksi (856 file TS, 79 suite test) | **FEATURED #1** | Flagship Web GIS & Fleet Analytics (500k+ GPS spots @ 60 FPS / ~12 MB RAM) |
| 2 | **`timesheet-fe`** | Kantor (Satunol) | Produksi (588 file TS, 5 Web Workers) | **FEATURED #2** | Flagship 3D Mining Excavation (Three.js + AutoCAD DXF + Delaunator LOD) & Road Telemetry |
| 3 | **`toho-gps-react`** | Kantor (Satunol) | Produksi (SSG + 6-Module Admin) | **FEATURED #3** | Flagship B2B Product Portal, 3D Flip-Card ROI Simulator & Operations Console (`toho-gps.com`) |
| 4 | **`kaskita`** | Pribadi | Produksi (`v1.10.0+26`, 37 suite test, CI) | **FEATURED #4** | Flagship Mobile FinTech (Flutter + SQLite Dual-Metric Ledger + MLKit OCR + Gemini BYOK) |
| 5 | **`toho_digital_timesheet` + `toho_digital_report`** | Kantor (Satunol) | Field Beta (`v1.0.12` & `v1.0.13`) | **MERGE → FEATURED #5** | Digabung jadi 1 studi kasus: **Offline P2P Forestry Telemetry Ecosystem (Operator ↔ Supervisor)** |
| 6 | **`wa-uno-bot`** | Pribadi | Produksi (6 game, 26 suite test, CI) | **FEATURED #6** | Flagship Backend & Applied AI (Node/TS + Baileys + Gemini Fallback + Anti-Ban Queue + SQLite WAL) |
| 7 | **`olomed-nextjs-v2`** | Kantor (Satunol) | Beta ~80–85% (Next.js 14 + Firebase) | **SECONDARY / FEATURED #7** | Bagus untuk diversitas domain (*Healthcare / IoT Telemedicine* + migrasi v1 → v2) |
| 8 | **`camera_level_guide`** | Kantor (Satunol) | Produksi (`v1.0.0+1`, Typst CI) | **SECONDARY / COMPACT** | Codebase Flutter sangat bersih (60Hz sensor math + Skia CustomPainter + CameraX) |
| 9 | **`satunol-react`** | Kantor (Satunol) | Statis fungsional (2023) | **EXPERIENCE BULLET** | Cukup masuk poin kerja PT Satunol (migrasi 29 halaman Flutter Web → React/Vite) |
| 10 | **`toho-admin-cms`** | Kantor (Satunol) | Produksi (Go + React + Flutter ERP) | **EXPERIENCE BULLET** | Jangan klaim proyek solo; cantumkan jujur sebagai kontribusi tim lintas stack (Go/React/Flutter) |
| 11 | **`Aplikasi TA` (DIKMA TRANSPORT)** | Akademik (2022) | Selesai (Legacy PHP/CI3) | **EDUCATION NOTE ONLY** | Cantumkan di `education[].note` sebagai topik Tugas Akhir; skip dari kartu Projects |
| 12 | **`olomed-nextjs` (v1)** | Kantor (Satunol) | Prototipe usang (Early 2024) | **SKIP (MERGE KE v2)** | Hanya disebut sebagai *baseline v1* yang dirombak ke `olomed-nextjs-v2` |
| 13 | **`Undangan` (`my-invitation-saas`)** | Pribadi | MVP belum selesai (no payment gateway) | **SKIP (SEMENTARA)** | Simpan dulu; naikkan ke CV nanti jika payment gateway & deploy sudah rampung |
| 14 | **Web Ucapan Ulang Tahun** | Pribadi | Kasual / hadiah personal | **SKIP** | Terlalu personal/kasual; berisiko menurunkan kesan senioritas di samping proyek enterprise & 3D/GIS |

---

## 2. Profil Identitas Teknis yang Muncul dari Keseluruhan Proyek

Analisis terhadap 14 folder ini membuktikan bahwa spesialisasi nyata kamu jauh lebih spesifik dan kuat daripada sekadar "Web Developer" umum:
- **Positioning Utama:** **Frontend, Spatial 3D/GIS & Cross-Platform Mobile Systems Engineer** (Full-Stack capable).
- **3 Pilar Keahlian Nyata (cocok dipetakan langsung ke 3 Layer 3D `ModularCore`):**
  1. **`Layer_Frontend` — Web, 3D WebGL & Spatial GIS:** React, TypeScript, Next.js, Three.js, Deck.gl, AutoCAD DXF Parsing, MapLibre GL, Mapbox GL, `@turf/turf`, `proj4`, Apache ECharts, Tailwind CSS.
  2. **`Layer_Logic` — Mobile, Offline-First & AI Systems:** Flutter / Dart, Riverpod, SQLite / Isar / Dexie IndexedDB, Web Workers & Structure-of-Arrays (SoA) TypedArrays, Google Nearby Connections P2P, CameraX & 60Hz Sensor Math, Node.js, Google Gemini API / MLKit OCR / Dify SSE.
  3. **`Layer_Infra` — Architecture, Quality & Delivery:** Clean Architecture & Vertical Slices, Automated Testing (**140+ test suites** gabungan across `toho-web-app` [79], `KasKita` [37], `wa-uno-bot` [26], `timesheet-fe` [15]), GitHub Actions CI/CD, Puppeteer Custom SSG, Typst Automated PDF Manuals, Docker / Nginx / PM2, Go/Fiber collaboration.

---

## 3. Rangkuman Detail Semua Proyek (Dikelompokkan)

### A. Proyek Kantor — Flagship Dashboards & Internal ERP

#### 1. `toho-web-app` — High-Scale Industrial Web GIS & Fleet Analytics Platform
- **Path:** `D:\SATUNOL\Source Code\WEB\APP\toho-web-app`
- **Status & Era:** Produksi / Kematangan Tinggi (Jan–Nov 2026; **856 file TS/TSX**, **79 suite test Vitest**, audit 26 poin kualitas/performa tuntas 100%, 28 diagram `.drawio`, 5 manual Typst).
- **Tech Stack:** React, TypeScript, Vite, Tailwind CSS (custom dark/light design tokens), **MapLibre GL** (`react-map-gl/maplibre`), **Deck.gl** (`ScenegraphLayer`, `OrbitView`, `@loaders.gl/gltf`), **`proj4`**, **Apache ECharts**, **Zustand** (8 sliced persisted stores), `@tanstack/react-query`, **Dexie.js** (`TohoDB` v9, 30+ tabel), **`gisWorker.ts`** Web Worker, `i18next` (EN/ID, 19 namespace), React Hook Form + Zod, DOMPurify, Vitest.
- **Arsitektur:** Vertical Slices (`src/modules/{spot_cultivation, crumbling, road, mining, general}`) + Horizontal Platform (equipment, users, groups, ROI, RAG knowledge base, AI chat, 3D viewer, 27+ industrial config forms).
- **Fitur Inti:**
  - **Spot Cultivation GIS Engine (500k+ GPS spots):** Melacak rencana vs realisasi tanam per area/petak dengan akurasi `<5cm / 5–15cm / >15cm`, status `done/generated/pending/blocked`, dan sinkronisasi offline per area.
  - **Pipeline Performa Ekstrem:** Raw telemetry di IndexedDB dikompakkan oleh Web Worker menjadi **Structure-of-Arrays (SoA) TypedArrays** (`500.530 titik` hanya memakai **~12 MB RAM**), viewport BBox culling (`MAX_RENDERED_RESULT_POINTS = 45.000`), unified boundary polygons (reduksi tiling 50%), dan on-demand lookup saat klik titik.
  - **Client-Side CRS Auto-Reprojection (`proj4`):** Deteksi otomatis & reproyeksi WGS84, DGN95, SRGI2013, UTM Indonesia (46N–54S), dan TM-3° (EPSG:23830–23845) langsung di browser.
  - **Multi-Vertical:** Modul Crumbling/Ripper depth + obstacle timeline, Road Maintenance, Mining, General FMS Dispatch, PBR 3D Asset Inspector (Deck.gl), GPS ROI Calculator 6-tab, RAG Knowledge Base + AI Chat, dan 27+ form konfigurasi industri (Geofence, TKPH ban, gamifikasi operator, safety override).
- **Draft Case Study (`Challenge → Architecture → Result`):**
  - *Challenge:* Rendering 300k–500k titik GPS penanaman (*spot cultivation*) lintas 70+ petak menggunakan GeoJSON konvensional membekukan browser lapangan, sementara operasional berkembang ke 5 vertikal industri dengan koneksi situs yang tidak stabil.
  - *Architecture:* Bermigrasi ke MapLibre GL bebas lisensi dan merancang pipeline offline-first Dexie IndexedDB + Web Worker **SoA TypedArrays** dengan viewport BBox culling, reproyeksi koordinat `proj4` di sisi klien, arsitektur Vertical Slices + 8 Zustand stores, serta cakupan 79 suite test Vitest.
  - *Result:* Merender **500.530+ titik spasial mulus di 60 FPS dengan jejak memori ~12 MB RAM** di laptop standar, menghadirkan analitik akurasi tanam (<5 cm), kedalaman ripper, dan ROI armada secara real-time maupun offline.
- **Rekomendasi CV:** **FEATURED #1 (Primary Flagship).**

---

#### 2. `timesheet-fe` — 3D Mining Excavation CAD/DXF & Road Maintenance Telemetry
- **Path:** `D:\SATUNOL\Source Code\WEB\APP\timesheet-fe`
- **Status & Era:** Produksi / Matang (Jul 2025 – Dec 2026; **588 file TS/TSX**, 15 suite test, manual Typst ~4 MB).
- **Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Flowbite React, **Three.js** (`OrbitControls`, `GLTFLoader`, `OBJLoader`, `TubeGeometry`, `TextGeometry`), **`dxf-parser`**, **`Delaunator`**, **Mapbox GL**, **`@turf/turf`**, **Apache ECharts**, `@tanstack/react-query` v5, **Dexie.js** (`TimesheetDB`, 10 tabel), **5 Web Workers**, SSE Dify/DeepSeek AI Chat Drawer.
- **Arsitektur:** Strict Clean Architecture (`domain/`, `data/`, `infrastructure/`, `application/`, `presentation/`, `workers/`).
- **Fitur Inti:**
  - **3D Mining Terrain & AutoCAD DXF Engine:** Streaming chunked point-cloud topografi & target desain ke IndexedDB, proyeksi `latLonToUTM` di Web Worker, parsing entitas AutoCAD `.dxf` (`LINE`, `LWPOLYLINE`, `ARC`, `CIRCLE`, `TEXT` + warna ACI + 3D `TubeGeometry`), triangulasi `.csv` via `Delaunator` dengan **dynamic camera-distance LOD (`step` 1→20)**, serta tracking model **excavator 3D `.glb` live** sesuai koordinat UTM, elevasi GPS, dan heading.
  - **Road Maintenance & Grading/Trimming Analytics:** `GradingTrimmingWorker` melakukan *line snapping* & *slicing* trayektori grader ke patok KM jalan via `@turf/turf`, menampilkan ECharts KM Gantt (Plan vs Actual), Daily Gantt, Mechanical Downtime Heatmap, Utilization & SLA Dashboard, dan deteksi *telemetry data gap*.
  - **Map Playback & AI Assistant:** Pemutaran ulang animasi telemetri historis di Mapbox + overlay DXF-to-GeoJSON, tiket maintenance multi-langkah dengan foto/geolokasi, serta AI Timesheet Assistant berbasis streaming SSE (`<think>` reasoning parser).
- **Perbandingan `timesheet-fe` vs `toho-web-app`:**
  - `toho-web-app` adalah penerus generasi ke-2 (UI baru, MapLibre GL, SoA TypedArrays 500k spot cultivation, crumbling, Zustand, 79 tests), **TETAPI `timesheet-fe` memiliki mesin 3D Mining Excavation (Three.js + AutoCAD DXF + Delaunator LOD + live `.glb` excavator) yang TIDAK ada di `toho-web-app`.**
  - Karena daya tarik teknisnya saling melengkapi (WebGL 3D/CAD vs High-Scale 500k-Point 2D GIS), keduanya sangat kuat ditampilkan sebagai **2 kartu Featured terpisah** (atau digabung sebagai *Gen 1 & Gen 2 Platform Evolution* jika ingin memperkecil jumlah kartu).
- **Draft Case Study (`Challenge → Architecture → Result`):**
  - *Challenge:* Memvisualisasikan *point cloud* galian tambang, gambar desain AutoCAD `.dxf`, posisi excavator 3D real-time, dan ribuan log GPS perawatan jalan (*grading/trimming*) di browser tanpa membekukan main thread.
  - *Architecture:* Membangun mesin terrain 3D kustom berbasis Three.js + `dxf-parser` + triangulasi `Delaunator` ber-LOD dinamis, memindahkan proyeksi UTM, snapping `@turf/turf`, dan agregasi timesheet ke **5 Web Workers**, dengan caching offline Dexie IndexedDB dalam struktur Clean Architecture.
  - *Result:* Memungkinkan engineer tambang dan pengawas jalan memverifikasi kedalaman galian terhadap desain CAD dalam 3D, mengaudit cakupan KM grader terhadap rencana, dan mendeteksi celah telemetri/pelanggaran SLA dalam satu dashboard browser.
- **Rekomendasi CV:** **FEATURED #2 (3D WebGL & CAD Showcase — sangat sinkron dengan tema 3D Web CV kamu!).**

---

#### 3. `toho-admin-cms` — Internal Enterprise ERP, Manufacturing & Field CMS (Kontribusi Tim)
- **Path:** `D:\SATUNOL\Source Code\WEB\APP\toho-admin-cms`
- **Status & Era:** Produksi Enterprise (aktif Oct–Dec 2026; monorepo 580+ file: 130 file Go, 372 file TS/TSX, 103 file Dart).
- **Tech Stack:** Backend **Go 1.24 + Fiber v2 + PostgreSQL (`pgx/v5` dual isolated pools `app_core`/`app_finance`) + FF1 FPE + FCM + Mouser/DigiKey API**; Web **React 18 + TS + Ant Design 6 + TanStack Query + `@dnd-kit` + Vitest**; Mobile **Flutter 3 + Riverpod v2 + `mobile_scanner` + OTA APK updater**; DevOps **Docker Compose + Nginx + CI**.
- **Fitur Utama Sistem:** Multi-level BOM & MRP manufaktur elektronik, serialisasi aset + scan barcode, sinkronisasi harga komponen Mouser/DigiKey + kurs otomatis, approval expense 5 tingkat terisolasi, daily field report ber-watermark GPS, Kanban tugas, dan generator kontrak Go → TS/Dart otomatis.
- **Rekomendasi CV:** **EXPERIENCE BULLET ONLY (bukan kartu proyek solo).** Karena peran kamu di sini adalah berkontribusi/membantu (bukan membangun dari awal), mencantumkannya secara jujur di poin pengalaman kerja PT Satunol (menyebutkan kontribusi lintas stack Go/React/Flutter pada modul inventory, daily report, dan expense) menjaga kredibilitas 100% saat *technical interview*.

---

### B. Proyek Kantor — Web Profil & Healthcare

#### 4. `toho-gps-react` — TOHO GPS B2B Enterprise Portal, ROI Simulator & Operations Console
- **Path:** `D:\SATUNOL\Source Code\WEB\APP\Landing Page\toho-gps-react`
- **Status & Era:** Produksi / Battle-Tested (mulai 2023–2024, redesain besar aktif hingga Mei–Des 2026; publik di `https://toho-gps.com`).
- **Tech Stack:** React 18, Vite 4, Tailwind CSS (custom tokens), React Router 6, **`i18next` (EN/ID, 8 namespace)**, **Puppeteer custom SSG prerenderer**, `marked` + **`DOMPurify`** (XSS-safe Markdown), Chart.js, `blurhash`, `sharp` / `vite-plugin-image-optimizer`, `browser-image-compression`, Custom Service Worker (`sw.js`), HttpOnly Cookie RBAC Auth.
- **Fitur Inti:**
  - **Custom Puppeteer Prerendering Pipeline (`scripts/prerender.js`):** Mengambil slug artikel & lowongan hidup dari API produksi lalu mem-prerender seluruh rute statis + dinamis ke HTML matang agar SPA Vite tetap SEO-ready (`hreflang`, canonical, JSON-LD `Organization`/`LocalBusiness`/`BreadcrumbList`).
  - **Interactive Financial ROI / BEP Calculator:** Simulasi perbandingan biaya/Ha, produktivitas bulanan, profit, dan *Break-Even Point* (tanpa vs dengan TOHO GPS) lengkap dengan **3D Flip Cards**.
  - **6-Module RBAC Admin Console:** CMS Artikel Markdown (split preview + upload MinIO), Career CMS, Lead Quote Inbox, Portal Rekrutmen & **Asesmen Teknis Teknisi 14-item (Hardware/PCB/CAD)**, **Release Manager Firmware/APK dengan 5 MB Chunked Binary Upload + telemetri speed (MB/s) & ETA**, serta **GNSS License Management** (binding MAC/hardware fingerprint).
- **Draft Case Study (`Challenge → Architecture → Result`):**
  - *Challenge:* Mengubah situs profil SPA untuk perangkat keras GNSS industri menjadi mesin akuisisi B2B yang ramah SEO sekaligus konsol operasional terpadu (CMS, rekrutmen teknisi, distribusi firmware, dan lisensi perangkat) tanpa berpindah dari stack Vite/React yang ringan.
  - *Architecture:* Membangun pipeline prerendering SSG kustom berbasis Puppeteer untuk rute dinamis, pengunggah biner *chunked* 5 MB dengan indikator kecepatan/ETA untuk rilis firmware IoT, simulator ROI/BEP interaktif, sanitasi Markdown via DOMPurify, i18n EN/ID 8 namespace, Blurhash, dan Service Worker.
  - *Result:* Meluncurkan satu platform produksi terpadu (`toho-gps.com`) yang mempercepat konversi prospek B2B sekaligus memusatkan manajemen artikel, asesmen kandidat teknisi, rilis biner `.apk/.bin/.hex`, dan lisensi GNSS.
- **Rekomendasi CV:** **FEATURED #3 (memiliki `liveUrl` publik `https://toho-gps.com` yang bisa langsung dicek perekrut!).**

---

#### 5. `satunol-react` — PT Satunol Mikrosistem Company Profile (Migrasi Flutter → React)
- **Path:** `D:\SATUNOL\Source Code\WEB\APP\Landing Page\satunol-react`
- **Status & Era:** Situs statis fungsional (Pertengahan–Akhir 2023; 29 rute statis: 6 vertikal industri + 15 halaman produk IoT).
- **Tech Stack:** React 18, Vite 4, Tailwind CSS 3, React Router 6, `react-helmet-async`, AOS, Animate.css, `react-headroom`, Getform.io, `gh-pages`.
- **Sorotan:** Migrasi dari Flutter Web (lambat & kurang ramah SEO) ke React + Vite dengan metadata per rute, fallback HTML pra-hidrasi di `index.html`, pengalihan kompatibilitas hash-URL Flutter lama, serta dark/light mode. *(Catatan: Login/Register masih shell statis dan sebagian meta tag masih membawa sisa template TOHO GPS).*
- **Rekomendasi CV:** **EXPERIENCE BULLET** di pengalaman kerja PT Satunol (jangan jadikan kartu terpisah agar tidak tumpang tindih dengan `toho-gps-react` yang jauh lebih matang).

---

#### 6. `olomed-nextjs` (v1) vs `olomed-nextjs-v2` (v2) — OLOMED Telemedicine & IoT Vital Monitoring
- **Path:** `D:\SATUNOL\Source Code\WEB\APP\olomed-nextjs` (v1) & `...\olomed-nextjs-v2` (v2)
- **Perbedaan Kunci v1 vs v2 (Jawaban atas pertanyaan kamu):**
  - **`olomed-nextjs` (v1 — Awal 2024):** Prototipe awal memakai **NextAuth v4 + Firebase Adapter** yang rumit (mencetak Firebase Custom Token via `firebase-admin` + retry loop 3x di client), punya 5 komponen navbar terpisah per peran, hanya light mode, `app/type.ts` cuma 13 baris (ada bug `Role.DOCTOR = "INACTIVE"`), dan sumbu waktu grafik masih string manual.
  - **`olomed-nextjs-v2` (v2 — Pertengahan–Akhir 2024, VERSI ASLI/TERBARU):** Penulisan ulang arsitektur besar-besaran — **menghapus NextAuth sepenuhnya** dan beralih ke **Native Firebase Auth Context** (`js-cookie` token + Emulator Suite + `firebase.json`/`firestore.rules`), menyatukan 5 navbar menjadi 1 **RBAC Sidebar dinamis** dengan badge notifikasi `onSnapshot`, Dark/Light mode, dan deteksi offline; memperluas skema tipe klinis menjadi 181 baris (5 peran, alur janji temu 11 status, 14 jenis konsultasi, **sistem alarm batas vital-sign `min/max/ack`** pada 9 parameter vital, pengingat pasien, `react-quill`), serta upgrade grafik ke sumbu waktu sesungguhnya (`chartjs-adapter-date-fns` + zoom).
- **Kematangan v2:** ~80–85% fungsional (dashboard dokter/perawat/pasien, grafik vital, alarm, jadwal FullCalendar, rekam medis & edit routes tersambung ke Firestore; sisa halaman admin/lab & Cloud Functions masih starter/placeholder).
- **Rekomendasi CV:** **SKIP v1 secara terpisah**; tampilkan **OLOMED v2** sebagai **SECONDARY / OPTIONAL FEATURED #7** (sangat bagus untuk menambah variasi domain **Healthcare / Next.js + Firebase** di luar industri alat berat).

---

### C. Proyek Kantor — Aplikasi Mobile & Tablet Industri (Flutter)

#### 7 & 8. `toho_digital_timesheet` + `toho_digital_report` — Ekosistem Offline P2P Forestry Telemetry
- **Paths:**
  - `D:\SATUNOL\Source Code\Mobile\APP\toho_digital_timesheet` (`toho_timesheet` v1.0.12+12)
  - `D:\SATUNOL\Source Code\Mobile\APP\toho_digital_report` (`toho_timesheet_sv` v1.0.13+13)
- **Temuan Penting (Jawaban atas pertanyaan kamu):** Keduanya **BUKAN duplikat**, melainkan **2 aplikasi pasangan (Client–Hub) yang membentuk 1 ekosistem offline tanpa internet** untuk operasional alat berat kehutanan (Harvester, Extraction, Loader, Excavator) di petak hutan tanpa sinyal seluler:
  - **`toho_digital_timesheet` (Aplikasi Operator di Dalam Kabin):** Berperan sebagai **Advertiser** (`Google Nearby Connections P2P_STAR`). Operator membuat *Compartment Workfile* (Species, Gang, Sector, Vendor), menjalankan stopwatch aktivitas real-time (`Utilized`, `Breakdown`, `Not Utilized`), dilindungi **auto-checkpoint Isar tiap 10 menit**, Pause/Resume breakdown persisten, **validasi integritas Hour Meter (HM)** (cek kontinuitas `hmEnd` sebelumnya, batas deviasi 10% waktu vs HM), dashboard donut `fl_chart` target 8 jam kerja, lalu mendorong paket JSON secara otomatis saat Supervisor terhubung.
  - **`toho_digital_report` (Aplikasi Supervisor / Auditor Lapangan — `sv`):** Berperan sebagai **Discoverer**. Menemukan tablet operator di sekitar tanpa internet, mengunduh & mendeduplikasi log JSON ke database **Isar NoSQL**, menyisipkan **baris Idle otomatis untuk jeda >60 detik**, menyediakan form koreksi Supervisor dengan **Audit Trail Before/After JSON permanen (`TimesheetHistory`)**, dan mengekspor laporan **Excel `.xlsx` 33 kolom (DMR)** serta **Excel Audit Log** langsung dari tablet.
- **Tech Stack:** Flutter 3.x / Dart 3.4+, `flutter_riverpod`, **Isar NoSQL (`isar`)**, **`nearby_connections` (`Strategy.P2P_STAR`)**, `fl_chart`, `excel`, `csv`, `saf`, optimalisasi grid (`OptimizedGridView`) & benchmark FPS/memori untuk tablet rugged berspesifikasi rendah.
- **Draft Case Study Gabungan (`Challenge → Architecture → Result`):**
  - *Challenge:* Armada alat berat kehutanan beroperasi di petak hutan tanpa jaringan seluler/internet; pencatatan timesheet kertas rawan manipulasi Hour Meter (HM), catatan breakdown hilang, dan rekap Daily Machine Report (DMR) manual memakan waktu berjam-jam.
  - *Architecture:* Membangun ekosistem dua tablet Flutter offline-first (Operator ↔ Supervisor) yang tersinkronisasi peer-to-peer tanpa internet lewat **Google Nearby Connections (`P2P_STAR`)** + **Isar NoSQL**, lengkap dengan validasi deviasi HM 10%, auto-checkpoint 10 menit, sintesis waktu Idle >60 detik, dan jejak audit JSON *Before/After* yang tidak dapat dimanipulasi.
  - *Result:* Menghilangkan ketergantungan kertas & sinyal seluler di lapangan serta menghasilkan laporan Excel DMR 33-kolom dan Audit Log yang siap kirim tepat setelah pergantian shift.
- **Rekomendasi CV:** **MERGE menjadi 1 FEATURED #5** (jauh lebih memukau sebagai ekosistem P2P utuh daripada dipecah dua).

---

#### 9. `camera_level_guide` ("TOHO Level Guide") — Optical Spirit Level / Augmented Camera HUD
- **Path:** `D:\SATUNOL\Source Code\Mobile\APP\camera_level_guide`
- **Status & Era:** Produksi / Sangat Bersih (`v1.0.0+1`, Sep–Oct 2026; 8 file `lib/` terstruktur rapi, `docs/blueprint.md`, `CHANGELOG.md`, GitHub Actions auto-compile manual Typst → PDF).
- **Tech Stack:** Flutter 3.22 / Dart 3.4, `camera` + `camera_android_camerax`, `sensors_plus` (60Hz accelerometer), `wakelock_plus`, `shared_preferences`, `permission_handler`, Typst + GitHub Actions.
- **Fitur Inti:** 5 gaya garis panduan Skia `CustomPainter` (Crosshair & Horizon, Single Line, Grid 3x3, Protractor 360°, Parallel Lines), **Dual Horizon Ghost Line + 3-tier chroma glow snap** (hijau neon dalam toleransi ±0.5°), **2D Bullseye Bubble**, deteksi otomatis 4 orientasi fisik dengan histeresis + IIR smoothing (`alpha = 0.4`), kalibrasi Tare 0°, Freeze, skala teks HUD untuk pembacaan jarak tripod, pinch-to-zoom, dan proteksi race-condition CameraX.
- **Rekomendasi CV:** **SECONDARY / COMPACT BUILD** (atau Featured pengganti jika ingin menonjolkan rekayasa sensor & grafis Skia custom di Flutter).

---

### D. Proyek Pribadi & Akademik

#### 10. `kaskita` — KasKita (Offline-First Personal Finance & Smart Debt Ledger)
- **Path:** `D:\DIKA\kaskita` (`v1.10.0+26`)
- **Status & Era:** **Produksi / Sangat Matang** (Nov–Des 2026; 40 commit terstruktur, **148 file Dart**, **37 suite test** termasuk unit/widget/regression/a11y/security, migrasi SQLite v1→v6, CI/CD GitHub Releases building split-ABI obfuscated APKs + Typst PDF user manual).
- **Tech Stack:** Flutter `3.41.5` / Dart `3.11+`, `flutter_riverpod`, **SQLite (`sqflite` + `sqflite_common_ffi`, 9 tabel + 9 index)**, **Google MLKit OCR**, **`speech_to_text`**, **Google Gemini Multimodal REST API (BYOK: AI Studio & Vertex AI Express)**, `fl_chart`, `table_calendar`, `pdf`, `csv`, `archive`, `local_auth` (biometrik + PIN), `flutter_secure_storage`, `flutter_local_notifications`, i18n ID/EN, Typst CI.
- **Fitur Inti:**
  - **Dual-Metric Accounting Ledger:** Memisahkan arus kas fisik dompet (`total_wallet_amount`) dari konsumsi pribadi murni (`pure_consumption_amount`) agar analitik bulanan tidak rusak saat menalangi teman.
  - **Smart Debt & Split-Bill Engine:** Split bill multi-teman, pelunasan FIFO otomatis, **Cross-Debt Auto-Netting**, pelunasan traktiran/barang, batas pinjaman (*lending cap*), trust badge kontak, dan cetak struk tagihan PNG/WhatsApp.
  - **Hybrid Offline + BYOK AI Input:** Input <5 detik dengan kalkulator numpad bawaan, OCR struk offline (MLKit), dikte suara, plus peningkatan opsional Gemini Multimodal AI (BYOK tanpa server perantara).
  - **E-Statement & Keamanan:** Anggaran bulanan, tagihan berulang, ekspor PDF/CSV bank-style, kunci PIN/biometrik, backup tervalidasi ZIP/JSON/DB, dan pengecek OTA update dari GitHub Releases.
- **Draft Case Study (`Challenge → Architecture → Result`):**
  - *Challenge:* Aplikasi pencatat keuangan standar merusak grafik pengeluaran bulanan saat pengguna menalangi tagihan teman (*split bill/piutang*) dan sering bergantung pada server cloud untuk OCR/AI.
  - *Architecture:* Merancang *Unified SQLite Ledger* atomik (skema v1→v6, 9 tabel, transactional rollback) yang memisahkan metrik kas dompet vs konsumsi murni dengan sub-ledger utang berfitur FIFO & *Auto-Netting*, dipadukan dengan pipeline OCR/suara offline-first + Gemini Multimodal BYOK, 37 suite test otomatis, dan CI/CD APK obfuscated split-ABI.
  - *Result:* Menghasilkan aplikasi mobile produksi (`v1.10.0`) berstandar keamanan & aksesibilitas WCAG AA dengan alur catat transaksi <5 detik, pelacakan piutang bebas selisih, dan privasi data 100% lokal.
- **Rekomendasi CV:** **FEATURED #4 (Flagship Personal Mobile — kode publik / bisa dipamerkan utuh!).**

---

#### 11. `wa-uno-bot` — Multi-Game WhatsApp Platform & Context-Aware AI Bot
- **Path:** `D:\DIKA\wa-uno-bot` (`v1.0.0`)
- **Status & Era:** **Produksi / Matang** (Nov–Des 2026; 17 commit termasuk audit keamanan & concurrency, **52 file TS**, **26 suite test Vitest**, CI GitHub Actions, 10 dokumen arsitektur/ops, PM2).
- **Tech Stack:** Node.js 20+, TypeScript 5.7 (ESM), `@whiskeysockets/baileys`, **`p-queue`**, **`better-sqlite3` (WAL mode)**, `sharp` (generator 108 stiker kartu WebP 512×512), **Google Gemini REST API (model fallback cascade & retry)**, `pino`, Vitest, PM2.
- **Fitur Inti:**
  - **Plugin-Based Multi-Game Registry:** Menjalankan **6 game terisolasi** (`UNO`, `Domino/Gaple`, `Remi Cangkulan` dengan kartu rahasia via DM; plus `Trivia`, `20 Questions`, dan `Undercover/Mr. White` bertenaga Gemini AI) dengan aturan 1 grup = maks 1 game aktif.
  - **Production Reliability & Anti-Ban:** Serialized `OutgoingQueue` (`p-queue` concurrency 1 + randomized jitter 450–850ms), incoming rate limiter, native **LID DM routing** untuk mencegah bentrok enkripsi Signal session, graceful shutdown + deteksi fatal crash noise-handler untuk auto-recovery PM2.
  - **Context-Aware AI Assistant & Persistence:** Memori bergulir per chat, injeksi konteks pesan kutipan & state game aktif, kontrol kuota harian/cooldown, fallback berjenjang antar model Gemini, dan leaderboard SQLite WAL.
- **Draft Case Study (`Challenge → Architecture → Result`):**
  - *Challenge:* Menjalankan game multiplayer stateful ber-kartu rahasia dan asisten LLM secara real-time di atas protokol WhatsApp tidak resmi (Baileys) tanpa terkena blokir anti-spam, bentrok sesi enkripsi Signal, atau kerusakan state antar-game.
  - *Architecture:* Menerapkan pola plugin *hexagonal* (`GameModule` + `GameRegistry`) yang memisahkan engine game deterministik dari transport Baileys, antrean keluar ber-jitter acak (`p-queue`), routing native LID untuk DM rahasia, klien Gemini dengan rantai fallback model otomatis, dan penyimpanan `better-sqlite3` mode WAL.
  - *Result:* Menghasilkan platform bot produksi berisi 6 game + asisten AI kontekstual yang teruji oleh 26 suite test Vitest, stabil untuk operasional jangka panjang via PM2, dan bebas bentrok sesi.
- **Rekomendasi CV:** **FEATURED #6 (Flagship Personal Backend & Applied AI — kontras kuat terhadap proyek UI/Mobile!).**

---

#### 12. `Undangan` (`my-invitation-saas`) — Multi-Tenant Wedding Invitation SaaS (WIP)
- **Path:** `D:\DIKA\Undangan`
- **Status & Era:** **MVP Belum Selesai** (Mei 2026, sprint 1 minggu, 66 file TS/TSX, tanpa Git/CI/test).
- **Tech Stack:** Next.js 16.2 (App Router & Server Actions), React 19, TypeScript, Tailwind CSS 4, Supabase (PostgreSQL + RLS + Auth + Storage), Framer Motion, React Hook Form + Zod, Swiper.
- **Alasan SKIP Sementara:** Belum ada integrasi payment gateway otomatis (checkout masih hardcode ke nomor WA admin), belum ada test suite/Git/deployment, baru 2 tema, dan ada beberapa type bypass (`any`/`@ts-ignore`). Layak naik ke CV nanti *setelah* pembayaran otomatis & deployment selesai.

---

#### 13. `Aplikasi TA` — DIKMA TRANSPORT (Bus & Travel Booking Web)
- **Path:** `D:\DIKA\Aplikasi TA`
- **Status & Era:** Selesai sebagai Tugas Akhir (**2021–2022**, SQL dump Jun 2022).
- **Tech Stack:** PHP 5.6+, CodeIgniter 3.1.11 (MVC), MySQL/MariaDB (4 tabel), Bootstrap 4 + Stisla Admin.
- **Fitur:** Portal 3 peran (Admin, Customer, Sopir), katalog armada, booking dengan proteksi bentrok tanggal, hitung tarif berbasis jarak, unggah bukti transfer & invoice cetak, update status perjalanan oleh sopir.
- **Alasan SKIP dari Kartu Projects:** Stack legacy (CI3/PHP 5.6/MD5/raw SQL) tidak merepresentasikan level teknis kamu sekarang. **Pindahkan ke panel `Education` (`note`)** sebagai catatan Tugas Akhir 2022.

---

#### 14. Proyek Web Ucapan Ulang Tahun
- **Status:** Proyek pribadi kasual / hadiah personal.
- **Keputusan:** **SKIP.** Tidak relevan dengan target perekrut/Engineering Lead dan berisiko melemahkan bobot portofolio yang berisi proyek skala produksi (`500k-point GIS`, `Three.js DXF Engine`, `KasKita`, `WA-UNO Bot`).

---

## 4. Rekomendasi Paket Akhir Proyek untuk `src/data/cvData.ts`

Di [ProjectsSection.tsx](file:///d:/DIKA/madik1139.github.io/src/components/sections/ProjectsSection.tsx), mode *pinned horizontal scroll* desktop aktif otomatis saat `projects.length >= 4`. Berikut susunan **6 Featured Projects** paling ideal (seimbang antara **Kantor vs Pribadi**, **Web 3D/GIS vs Mobile vs Backend/AI**):

1. **`BUILD-01` — TOHO Web GIS & Fleet Analytics Platform** (`toho-web-app` · Company · Web GIS / Performance)
2. **`BUILD-02` — 3D Mining Excavation CAD/DXF & Road Telemetry** (`timesheet-fe` · Company · Three.js / WebGL / CAD)
3. **`BUILD-03` — TOHO GPS B2B Portal & Operations Console** (`toho-gps-react` · Company · React / Puppeteer SSG / Live: `toho-gps.com`)
4. **`BUILD-04` — KasKita Smart Finance & Debt Ledger** (`kaskita` · Personal · Flutter / SQLite / Gemini AI & OCR)
5. **`BUILD-05` — TOHO Offline P2P Forestry Telemetry Suite** (`toho_digital_timesheet` + `toho_digital_report` · Company · Flutter / Nearby P2P / Isar)
6. **`BUILD-06` — WA-UNO Multi-Game & AI Bot Platform** (`wa-uno-bot` · Personal · Node.js / TypeScript / Gemini AI / SQLite WAL)

*(Opsional jika ingin 7 proyek lintas domain termasuk Healthcare: tambahkan `BUILD-07` — **OLOMED Clinical Telemedicine & IoT Vital Monitoring** (`olomed-nextjs-v2`), atau gabungkan `BUILD-01` + `BUILD-02` bila ingin membatasi tepat 5–6 kartu.)*
