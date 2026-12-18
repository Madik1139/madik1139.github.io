# Audit Inspirasi, Anti-Duplikasi & Rencana Perbaikan (v2 — Project-Grounded)

Dokumen ini merangkum hasil audit terhadap portofolio referensi (`royyanwibisono.github.io`), perbandingan langsung dengan **`madik1139.github.io` ("The Living Blueprint")**, serta pembaruan strategis berbasis **analisis kode nyata terhadap 14 folder proyek kamu** (detail lengkap tiap proyek ada di `docs/PROJECTS_DOSSIER.md`).

---

## 1. Ringkasan Analisis Referensi (`royyanwibisono.github.io`)

Portofolio referensi terdiri dari 3 komponen utama:
1. **Gerbang Pembuka Retro (`index.html`):** Halaman *splash* bergaya arcade/CRT + animasi CSS/SVG Mars Rover (`Mission Log :: Mars Sector 7`, `Signal Acquired`) yang mengarahkan klik ke `/tunatech`.
2. **Aplikasi CV Utama (`/tunatech/`):** React SPA (Create React App + Tailwind + Framer Motion + Swiper.js + Animate.css) bertema gabungan **Astronot/Luar Angkasa + Terminal SCADA**.
   - Preloader HTML5 Canvas jam matahari (*Tawaf Clock*) dengan jeda buatan `3 detik`.
   - Hero split (`System Online`, `Operator Identified`, bingkai monitor bersiku oranye `Visual Feed / REC`).
   - About + 4 kartu kapabilitas (`MOD-01`–`MOD-04`, modal `"Run Diagnostic"`) + timeline zig-zag (`Career Telemetry ... Service Log`).
   - Portfolio 14 proyek staggered kiri-kanan dengan lightbox **Swiper.js (`Signal Viewer`)**.
   - Tech Stack 27 ikon klikabel (modal cerita personal `"Module Active | Diagnostics"`).
   - Contact form Getform.io di kartu terang + footer ilustrasi 2D parallax 7 layer.
3. **Demo Proyek Ter-hosting Sendiri:** Subfolder `/eltraingraph`, `/eltraingraph-r`, `/tawafclock`, `/news` langsung di repo GitHub Pages miliknya.

### Yang Sebaiknya TIDAK Ditiru
- Gerbang pembuka / splash screen terpisah + jeda buatan `3 detik` (melanggar target *fast-scan < 15 detik* di `docs/PRD.md`).
- Gambar PNG/JPG mentah ukuran `1.9 MB – 7 MB` per file.
- Animasi scroll berulang (`animateOnce: false`) yang terasa ramai saat scroll naik-turun.
- Campuran visual yang tidak seragam (arcade Mars, font tulisan tangan *"Hello Recruiter !!"*, tombol sosmed hijau, astronot, kartu kontak putih).

---

## 2. Audit Duplikasi: `royyanwibisono` vs `madik1139.github.io`

### A. Temuan Kritis Baru: Overlap Perusahaan (`PT Satunol Mikrosistem`)
Hasil analisis 14 proyek menunjukkan bahwa kamu dan Royyan bekerja di perusahaan yang sama (**PT Satunol Mikrosistem**) dan sama-sama bersinggungan dengan ekosistem **TOHO GPS (`toho-gps.com`)**. Ini membuat diferensiasi visual, kosakata, dan sudut pandang teknis menjadi **dua kali lebih penting**:

- **Positioning Royyan:** Backend / SCADA / Railway / Go / Python / AI — deskripsi proyek Satunol di situsnya bersifat ringkas umum (3 kalimat tingkat tinggi).
- **Positioning Asli Kamu (terbukti dari 14 codebase):** **Frontend, 3D WebGL/CAD, High-Scale Spatial GIS & Cross-Platform Offline-First Mobile Engineer** (Full-Stack capable):
  - Mesin **500.530+ titik GIS @ 60 FPS (~12 MB RAM)** berbasis MapLibre + Web Worker SoA TypedArrays (`toho-web-app`).
  - Mesin **3D Mining Excavation & AutoCAD `.dxf` Viewer** berbasis Three.js + `Delaunator` dynamic LOD + live `.glb` excavator (`timesheet-fe`).
  - Portal B2B `toho-gps.com` + Puppeteer custom SSG + 6-modul Admin Console & 5 MB chunked firmware uploader (`toho-gps-react`).
  - Ekosistem **Offline P2P Tablet Kehutanan (Operator ↔ Supervisor)** via Google Nearby Connections + Isar NoSQL (`toho_digital_timesheet` + `toho_digital_report`) & Augmented Camera Spirit Level (`camera_level_guide`).
  - Dua produk pribadi berstandar produksi: **`KasKita`** (Flutter + SQLite + Gemini/OCR + 37 test suites + CI) & **`WA-UNO Bot`** (Node/TS + Baileys + Gemini fallback + 26 test suites + CI).

> **Wawasan Kunci:** Tema **"The Living Blueprint" (CAD / Wireframe / Exploded 3D Architecture)** justru **jauh lebih autentik untuk profil kamu** dibanding tema SCADA, karena kamu memang membangun *Three.js AutoCAD DXF viewer*, *500k-point Spatial GIS*, dan *CameraX Optical Alignment HUD* di dunia nyata!

### B. Titik Tumpang Tindih Visual & Kosakata yang Wajib Diubah

| Aspek | Referensi (`royyanwibisono/tunatech`) | `madik1139.github.io` Saat Ini | Risiko | Lokasi di `madik1139` |
| :--- | :--- | :--- | :--- | :--- |
| **Kosakata HUD & Domain** | `MOD-01..04`, `Operator`, `Signal`, `Diagnostic`, narasi `SCADA` | `MOD-01..03`, `OPERATOR PROFILE`, `Open Signal`, `CORE_SIGNAL`, `DIAGNOSTIC SANDBOX`, deskripsi `SCADA` | **Sangat Tinggi** | `src/data/cvData.ts`, `ContactSection.tsx`, `docs/DESIGN_SYSTEM.md`, `docs/PRD.md` |
| **Palet Warna Dasar** | `slate-950/900` + **Orange/Amber** dominan + **Emerald** dot + grid slate | `#0F172A` + **Amber (`#F59E0B`)** dominan + **Emerald (`#10B981`)** dot + grid slate | **Tinggi** | `src/index.css`, `tailwind.config.ts`, `SceneCanvas.tsx` |
| **Motif 4 Corner Brackets** | Siku L oranye di 4 sudut Hero, Foto About, Modal, Contact | Siku L amber di 4 sudut Hero, Foto About, Contact | **Tinggi** | `HeroSection.tsx`, `PhotoRevealLens.tsx`, `ContactSection.tsx` |
| **Framing Hero Kanan** | Kotak monitor bersiku oranye (`Visual Feed / REC`) | Kotak monitor bersiku amber (`VIEWPORT // CORE_STAGE / WEBGL_LIVE`) | **Sedang–Tinggi** | `HeroSection.tsx` |

---

## 3. Rencana Diferensiasi Anti-Duplikat (Personal & Spesifik)

### 3.1 Ganti Total Kosakata Menuju "Spatial CAD / Architectural Drafting"
| Istilah Lama (Terlalu Mirip Referensi) | Pengganti Orisinal (Sesuai Domain 3D/GIS/CAD Kamu) |
| :--- | :--- |
| `SCADA / technical HUD` | `Architectural CAD / Spatial Engineering Blueprint` |
| `OPERATOR PROFILE` | `ENGINEER BRIEF` atau `PROFILE SHEET` |
| `MOD-01` / `MOD-02` / `MOD-03` | `SPEC-01` / `SPEC-02` / `SPEC-03` atau `LAYER-01` / `LAYER-02` / `LAYER-03` |
| `Open Signal` / `CORE_SIGNAL // LIVE PRODUCTION STATE` | `Direct Inquiry` / `BUILD_READY // OPEN FOR COLLABORATION` |
| `INTERACTIVE DIAGNOSTIC SANDBOX` / `DIAGNOSTIC_VIEWPORT` | `3D ASSEMBLY LAB` / `CAD_VIEWPORT // ASSEMBLY_V1` |
| `Core_Signal` (di teks UI) | Pertahankan nama mesh internal `Core_Signal` demi kontrak GLB, tampilkan label UI `CORE` / `ASSEMBLY CORE` |

### 3.2 Geser Rasio Warna Menjadi "Blueprint Cyan-First"
- Jadikan **Blueprint Cyan (`#38BDF8`)** sebagai **aksen struktural utama** (border aktif, marker bab, garis timeline, highlight drafting, indikator aktif) di atas latar *Deep Prussian/Slate* (`#0B132B` atau `#0F172A`).
- Turunkan **Amber (`#F59E0B`)** menjadi *secondary micro-highlight* super hemat (misalnya 1 tombol CTA primer atau pendar inti 3D saja) — atau ganti dengan aksen hangat berbeda seperti **Champagne Brass (`#D9B675`)** agar lepas 100% dari nuansa "dark slate + orange" milik Royyan.
- **Perbaikan Teknis Terkait:**
  - Di `tailwind.config.ts` baris 26, ubah `blueprint.active` dari hardcode `rgb(245 158 11 / ...)` menjadi `rgb(var(--accent-primary-rgb) / calc(0.55 * <alpha-value>))`.
  - Selaraskan warna `directionalLight` / `Lightformer` di `SceneCanvas.tsx` dan warna SVG favicon di `index.html`.

### 3.3 Ganti Motif 4 Corner Brackets ke "CAD Registration Marks"
- Ganti 4 siku L (`border-t-2 border-l-2`) di `HeroSection.tsx`, `PhotoRevealLens.tsx`, dan `ContactSection.tsx` dengan **CAD Crosshair Registration Marks (`+`)** tipis 1px di sudut + label lembar gambar teknik (`SHEET 01 // SCALE 1:1`, `DWG-04`).

---

## 4. Pemetaan Konten Nyata ke Arsitektur `madik1139.github.io`

Berdasarkan `docs/PROJECTS_DOSSIER.md`, berikut struktur konten final yang paling kuat untuk mengisi `src/data/cvData.ts`:

### 4.1 Pemetaan 3 Layer `SkillsSection` (`ModularCore`)
- **`Layer_Frontend` (`SPEC-01` — Web, 3D WebGL & Spatial GIS):** React, TypeScript, Next.js, Three.js / Deck.gl, AutoCAD DXF, MapLibre / Mapbox GL, `@turf/turf`, `proj4`, Apache ECharts, Tailwind CSS.
- **`Layer_Logic` (`SPEC-02` — Mobile, Offline-First & AI Systems):** Flutter / Dart, Riverpod, SQLite / Isar / Dexie IndexedDB, Web Workers & SoA TypedArrays, Google Nearby P2P, CameraX & Sensors, Node.js, Gemini AI / MLKit OCR.
- **`Layer_Infra` (`SPEC-03` — Architecture, Testing & Delivery):** Clean Architecture & Vertical Slices, Vitest & Flutter Tests (140+ suites), GitHub Actions CI/CD, Puppeteer SSG, Typst Automated Docs, Docker / Nginx / PM2, Go/Fiber collaboration.

### 4.2 Kurasi `ProjectsSection` (6 Featured Case Studies + Kategori)
Karena kita memilih **6 Featured Projects** (`>= 4`), mode *pinned horizontal scroll* desktop di `ProjectsSection.tsx` akan aktif secara otomatis:
1. **`BUILD-01` — TOHO Web GIS & Fleet Analytics Platform** (`toho-web-app` · Company · 500k+ GPS spots @ 60 FPS / ~12 MB RAM)
2. **`BUILD-02` — 3D Mining Excavation CAD/DXF & Road Telemetry** (`timesheet-fe` · Company · Three.js + DXF + Delaunator LOD + 5 Web Workers)
3. **`BUILD-03` — TOHO GPS B2B Portal & Operations Console** (`toho-gps-react` · Company · Live: `https://toho-gps.com`, Puppeteer SSG, 6-module Admin)
4. **`BUILD-04` — KasKita Smart Finance & Debt Ledger** (`kaskita` · Personal · Flutter + SQLite v6 + MLKit OCR + Gemini BYOK + 37 tests)
5. **`BUILD-05` — TOHO Offline P2P Forestry Telemetry Suite** (`toho_digital_timesheet` + `toho_digital_report` · Company · Merged Operator↔Supervisor Nearby P2P + Isar + Excel DMR)
6. **`BUILD-06` — WA-UNO Multi-Game & AI Bot Platform** (`wa-uno-bot` · Personal · Node/TS + Baileys + 6 games + Gemini fallback + 26 tests)

*(Opsional: tambah `BUILD-07` **OLOMED v2** bila ingin variasi domain Healthcare/Next.js + Firebase, atau simpan di daftar arsip ringkas bersama `TOHO Level Guide` (`camera_level_guide`).)*

### 4.3 Penempatan Proyek Lainnya (Agar Jujur, Rapi & Kredibel)
- **`toho-admin-cms` (Kontribusi Tim) & `satunol-react` (Migrasi Flutter → React):** Masuk sebagai **poin pencapaian di `ExperienceSection`** (PT Satunol Mikrosistem) — bukan kartu proyek solo.
- **`Aplikasi TA` (DIKMA TRANSPORT, CodeIgniter 3, 2022):** Masuk 1 baris di **`Education` (`education[0].note`)** sebagai catatan Tugas Akhir, tidak perlu di kartu Projects.
- **SKIP dari CV:** `olomed-nextjs` v1 (cukup jadi konteks migrasi v1→v2), `Undangan` (`my-invitation-saas`, tunda sampai payment gateway & deploy selesai), dan **Web Ucapan Ulang Tahun** (terlalu kasual/personal).

---

## 5. Rekomendasi Peningkatan Fitur & Teknis (`madik1139.github.io`)

### A. Adaptasi Bernilai Tinggi dari Referensi (Versi Orisinal)
1. **Multi-Screenshot Gallery di `ProjectModal.tsx`:** Tambahkan `gallery?: readonly { url: string; alt: string; caption?: string }[]` pada `ProjectItem` dengan kontrol slide ringan berbasis React + tombol panah keyboard (tanpa menambah Swiper.js).
2. **Inline Skill Proof + Cross-Link Proyek di `SkillsSection.tsx`:** Tambahkan `note?: string` dan `relatedProjectId?: string` pada `SkillItem`; klik chip skill menampilkan strip bukti nyata inline + tombol lompat langsung ke studi kasus proyek terkait (mis. klik `Three.js` → buka `BUILD-02`, klik `Flutter` → buka `BUILD-04` / `BUILD-05`).
3. **Self-Hosted Live Demo (khusus Proyek Pribadi/Publik):** Pertimbangkan menaruh demo web ringan atau halaman rilis `KasKita` / showcase 3D interaktif agar perekrut bisa mencoba langsung tanpa tautan mati.

### B. Temuan & Peningkatan Teknis Langsung dari Kode `madik1139.github.io`
1. **Badge Kepemilikan & Filter Kategori Proyek (`ProjectsSection.tsx`):** Karena kini ada 6 proyek lintas domain (`COMPANY` vs `PERSONAL`; `WEB & GIS`, `3D & CAD`, `MOBILE`, `BACKEND & AI`), tambahkan pill filter kategori + badge tipe (`PRODUCTION · COMPANY` / `OPEN SOURCE · PERSONAL`) di `ProjectCard` agar perekrut bisa langsung memfilter dan memahami konteks privasi repo (proyek kantor tanpa tombol `CODE`, proyek pribadi dengan tautan `CODE` / release).
2. **Fallback `window.print()` untuk Tombol Download PDF (`TopBar.tsx`, `HeroSection.tsx`):** `src/index.css` baris `207–262` sudah memiliki `@media print` bersih (putih + auto-expand accordion pengalaman), tetapi tombol PDF saat ini `disabled` jika `cv-resume.pdf` belum ada. Hubungkan fallback `window.print()` agar tombol selalu aktif.
3. **Lengkapi `og:image`, Canonical, JSON-LD & `<noscript>` di `index.html`:** `twitter:card` sudah `summary_large_image` tetapi `og:image`/`twitter:image` (`1200×630px`) belum terpasang. Tambahkan `public/assets/og-preview.png`, `<link rel="canonical" />`, JSON-LD `Person`, dan `<noscript>` ringkasan CV.
4. **Deep-Link Studi Kasus Proyek (`?project=proj-01`):** Sinkronkan `selectedProject` di `ProjectsSection.tsx` dengan `URLSearchParams` agar studi kasus spesifik bisa langsung dibagikan ke HR/klien.
5. **Quick Command Palette (`Ctrl+K` / `Cmd+K`):** Navigasi cepat tanpa library tambahan (lompat bab, buka proyek, copy email, download/print CV, kontrol 3D Lab) — 0% mirip referensi dan sangat disukai Engineering Lead.
6. **Pause WebGL Saat Tab Background (`SceneCanvas.tsx`):** Tambahkan listener `visibilitychange` agar `frameloop` beralih ke `'demand'` ketika `document.hidden === true`.
7. **Keamanan & Privasi Aset Publik:** Kompres semua screenshot ke `.webp` (`< 200 KB`), hapus metadata EXIF, sensor nama klien/operator/koordinat tambang asli pada screenshot proyek Satunol, dan jangan unggah dokumen sensitif (scan ijazah/alamat lengkap/nomor pribadi) ke repo publik.

---

## 6. Data Profil Final Terkonfirmasi (Siap Eksekusi ke `src/data/cvData.ts`)

Seluruh informasi berikut sudah dikonfirmasi langsung oleh pemilik CV:
- **Nama Lengkap:** `Emienda Qunurul Bahri Mahardika`
- **Monogram TopBar:** `MAHARDIKA`
- **Peran Utama:** `Software Developer` *(EN: `Software Developer — Web, 3D/GIS & Mobile Systems` / ID: `Software Developer — Sistem Web, 3D/GIS & Mobile`)*
- **Domisili / Lokasi:** `Bandung, Indonesia`
- **Status Ketersediaan:** `open` → EN: `OPEN FOR COLLABORATION` / ID: `TERBUKA UNTUK KOLABORASI`
- **Bahasa Web CV:** **Bilingual `EN | ID`** dengan toggle `[ EN | ID ]` di `TopBar` (disimpan di `localStorage`, tanpa dependency npm tambahan).
- **Kontak & Tautan Publik:**
  - Email: `emienda84@gmail.com`
  - GitHub: `https://github.com/Madik1139`
  - LinkedIn: `https://www.linkedin.com/in/emienda-qunurul-bahri-mahardika-9093a9284/`
  - KasKita Repo: `https://github.com/Madik1139/kaskita` | Release: `https://github.com/Madik1139/kaskita/releases/tag/v1.10.0` (atau `/releases/latest`)
  - WA-UNO Bot Repo: `https://github.com/Madik1139/wa-uno-bot`
  - TOHO GPS Live: `https://toho-gps.com`
- **Pengalaman Kerja:**
  - **PT Satunol Mikrosistem** — `Software Developer` (`Jul 2023 — Present`, `Bandung, Indonesia`) — mencakup pengembangan flagship `toho-web-app`, `timesheet-fe`, `toho-gps-react`, ekosistem mobile P2P `toho_digital_timesheet` + `toho_digital_report`, `olomed-nextjs-v2`, `camera_level_guide`, migrasi `satunol-react`, serta kontribusi tim lintas stack pada `toho-admin-cms` (Go/Fiber, React, Flutter).
- **Pendidikan (Kartu penuh tanpa panel `Certifications` terpisah):**
  - `2019 — 2022`: **D3 Manajemen Informatika** — Universitas Merdeka Madiun *(catatan: Tugas Akhir `DIKMA TRANSPORT` — sistem pemesanan bus & travel multi-peran berbasis CodeIgniter 3 & MySQL)*
  - `2016 — 2019`: **Teknik Elektronika Industri** — SMKN 1 Ngawi *(catatan: Juara 1 Lomba Coding Robotics & IoT 2019)*
- **8 Proyek Terkurasi di `ProjectsSection`** (lengkap dengan Filter Kategori `ALL / WEB & GIS / 3D & CAD / MOBILE / BACKEND & AI` + badge `COMPANY` / `PERSONAL`):
  1. `BUILD-01`: **TOHO Web GIS & Fleet Analytics Platform** (`toho-web-app` · Company)
  2. `BUILD-02`: **3D Mining Excavation CAD/DXF & Road Telemetry** (`timesheet-fe` · Company)
  3. `BUILD-03`: **TOHO GPS B2B Portal & Operations Console** (`toho-gps-react` · Company · Live: `https://toho-gps.com`)
  4. `BUILD-04`: **KasKita — Offline-First Finance & Debt Ledger** (`kaskita` · Personal · Repo + Release v1.10.0)
  5. `BUILD-05`: **TOHO Offline P2P Forestry Telemetry Suite** (`toho_digital_timesheet` + `toho_digital_report` · Company)
  6. `BUILD-06`: **WA-UNO Bot — Multi-Game & AI Platform** (`wa-uno-bot` · Personal · Repo)
  7. `BUILD-07`: **OLOMED v2 — Clinical Telemedicine & IoT Vital Monitoring** (`olomed-nextjs-v2` · Company)
  8. `BUILD-08`: **TOHO Level Guide — Augmented Camera Spirit Level** (`camera_level_guide` · Company)
- **Keamanan Privasi Repo Publik:**
  - Tambahkan `docs/CV - Emienda Qunurul B M.pdf` ke `.gitignore` (karena mengandung nomor HP & alamat desa lengkap).
  - Jangan cantumkan nomor HP, alamat detail, atau tautan repo privat Satunol di `cvData.ts`.

---

## 7. Checklist Prioritas Eksekusi

### Prioritas 0 — Diferensiasi & Data Nyata (Wajib Sebelum Publikasi)
- [ ] Terapkan **De-duplikasi Identitas**: hapus kosakata `SCADA / Operator / Signal / Diagnostic / MOD-01`, ubah rasio warna menjadi *Blueprint Cyan-first* (termasuk perbaiki hardcode `blueprint.active` di `tailwind.config.ts`), dan ganti 4 corner brackets ke *CAD registration marks*.
- [ ] Isi data riil ke `src/data/cvData.ts` (profil Mahardika, 3 pilar skill nyata, pengalaman PT Satunol termasuk kontribusi `toho-admin-cms` & `satunol-react`, pendidikan + catatan TA 2022, dan **6 Featured Projects** dari `docs/PROJECTS_DOSSIER.md`).
- [ ] Tambahkan aset `.webp` teroptimasi & tersensor ke `public/assets/` (`photo-real.webp`, `photo-blueprint.webp`, `cv-resume.pdf`, screenshot proyek, dan `og-preview.png`).

### Prioritas 1 — Upgrade Pengalaman Perekrut & SEO
- [ ] Tambahkan **Badge Ownership (`COMPANY`/`PERSONAL`) + Filter Kategori** & **Multi-Screenshot Gallery** ringan di `ProjectCard.tsx` / `ProjectModal.tsx`.
- [ ] Aktifkan **fallback `window.print()`** jika `cv-resume.pdf` belum tersedia.
- [ ] Tambahkan **`og:image`**, `canonical`, **JSON-LD `Person`**, dan `<noscript>` di `index.html`.
- [ ] Tambahkan **Deep-Link `?project=<id>`** di `ProjectsSection.tsx`.

### Prioritas 2 — Polish & Diferensiasi Lanjutan
- [ ] Tambahkan **Inline Skill Proof + Cross-Link ke Proyek** di `SkillsSection.tsx`.
- [ ] Tambahkan **Command Palette (`Ctrl+K` / `Cmd+K`)** tanpa dependency tambahan.
- [ ] Tambahkan listener `visibilitychange` di `SceneCanvas.tsx` untuk efisiensi baterai.
- [ ] Jalankan verifikasi `npx tsc --noEmit`, `npm run build`, uji responsif desktop (`1440px`) & mobile (`390px`), dan cek Lighthouse sebelum rilis ke `https://madik1139.github.io/`.
