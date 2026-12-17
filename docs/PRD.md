# Product Requirements Document (PRD)
## Interactive 3D Scrollytelling Web CV — "The Living Blueprint"

### 1. Product Vision & Goals
Membangun CV web interaktif berbasis *scrollytelling* yang menampilkan perjalanan visual dari cetak biru mentah (*wireframe*) hingga sistem produksi utuh (*live state*). Situs ini di-hosting secara statis di GitHub Pages dan dirancang untuk menyeimbangkan daya tarik visual 3D dengan keterbacaan instan bagi perekrut maupun klien teknis.

**Primary Objectives:**
- Menyampaikan profil, keahlian, pengalaman kerja, dan studi kasus proyek secara terstruktur dalam satu alur gulir (*scroll*).
- Memamerkan kapabilitas rekayasa *frontend* modern (WebGL/Three.js, sinkronisasi *scroll timeline*, dan mikro-interaksi presisi) tanpa mengorbankan kecepatan muat.
- Memastikan perekrut dapat memindai inti CV atau mengunduh versi PDF dalam waktu singkat (target kurang dari 15 detik sejak halaman terbuka).

---

### 2. Target Audience & User Journeys
1. **Recruiter / HR (Fast-Scan Path):** Membutuhkan ringkasan peran, pengalaman terbaru, tautan kontak, dan tombol **Download PDF** yang langsung terlihat tanpa harus menyelesaikan seluruh animasi scroll.
2. **Engineering Lead / Technical Client (Deep-Dive Path):** Menjelajahi alur 7 babak (`00` hingga `06 // 3D Core Inspector`), menguji interaksi 3D & foto, membuka studi kasus proyek (*Challenge -> Architecture -> Impact*), serta memeriksa kualitas performa halaman.

---

### 3. Functional Requirements

#### 3.1 Global HUD & Persistent Controls
- **Top Bar Minimalis (Sticky):** Menampilkan monogram + peran di kiri, indikator status ketersediaan (`OPEN FOR COLLABORATION`, selalu tampil sejak `md+`), tombol permanen **Download CV (PDF)** di kanan atas, serta garis progres scroll tipis (`1px` amber) di tepi bawah.
- **Section Jump Rail (Desktop):** Bilah indikator vertikal di tepi kanan layar (`00` hingga `06`) sebagai navigasi bab utama desktop yang menunjukkan posisi bab aktif serta memungkinkan klik untuk *smooth scroll* langsung ke titik progres bab terkait.
- **Mobile Navigation Strip:** Strip bab horizontal ringkas di bawah TopBar khusus layar `< 1024px` yang menjaga akses instan ke tombol PDF dan loncat bab.

#### 3.2 Scrollytelling Flow & Interactive Diagnostic Sandbox (`0%` – `100%`)

| Babak | ID | Rentang Scroll | Perilaku Kanvas 3D (Modular Precision Core) | Konten & Interaksi 2D |
| :--- | :--- | :--- | :--- | :--- |
| **00. Overview** | `hero` | `0% – 15%` | Objek terkunci presisi di dalam bingkai transparan `VIEWPORT // CORE_STAGE` (desktop) & jendela pratinjau ringkas (mobile) dalam mode **Macro CAD Wireframe** (`explodeFactor: 0.32`) bersiluet 1:1 dengan wujud solidnya; miring tipis mengikuti posisi kursor. | Nama, peran utama, satu kalimat proposisi nilai, *scroll cue*, dan grid koordinat latar (*slow parallax*). |
| **01. About** | `about` | `15% – 32%` | Kamera menggeser objek ke kiri layar dan makin terurai progresif (`explodeFactor: 0.62`) dalam mode **Detailed Multi-Tone CAD Schematic** (`wireframeBlend: 1.0`, `cadDetailBlend: 1.0` — rangka shroud cyan `#38BDF8`, detail mesin slate `#94A3B8`, bus bar `Layer_Logic` & kristal amber `#F59E0B`, 0% pelat solid keruh). | Ringkasan profil di kanan + **Interactive Photo Reveal Lens** (lapisan cetak biru/alter-ego tersingkap oleh kursor menjadi foto asli). |
| **02. Skills** | `skills` | `32% – 52%` | Kamera kembali ke tengah dan agak menjauh; material mengeras mulus menjadi **100% Matte Dark Solid** (`wireframeBlend: 0.0`, `depthWrite: true`) di puncak *exploded view* penuh (`explodeFactor: 1.0`) memisahkan `Layer_Frontend`, `Layer_Logic`, dan `Layer_Infra`. | 3–4 kelompok *tech stack* tersusun asimetris mengapit koridor 3D tengah. Hover untuk pratinjau sorotan, klik/Enter untuk mengunci (*pin*) sorotan pelat 3D. |
| **03. Experience** | `experience` | `52% – 72%` | Pelat mulai dirakit menyatu (`explodeFactor: 0.42`) tetap 100% solid dan bergeser ke kanan mengikuti perpindahan item pengalaman. | *Timeline* vertikal di kiri dengan garis progres dinamis (expand/collapse pencapaian) + sub-panel ringkas **Education & Certifications**. |
| **04. Projects** | `projects` | `72% – 88%` | Objek kini **terkunci utuh** (`explodeFactor: 0.0`), mundur dan meredup via CSS opacity kanvas agar fokus ke karya; warna aksen cahaya inti berubah mengikuti proyek aktif. | Daftar proyek unggulan (grid editorial 3 kolom untuk `<= 3` proyek; horizontal *pinned scroll* otomatis di desktop bila `>= 4` proyek; vertikal standar di mobile). Klik kartu membuka modal studi kasus. |
| **05. Contact** | `contact` | `88% – 94%` | Objek **tetap terkunci utuh** (`explodeFactor: 0.0`) dan diangkat di atas kartu kontak sebagai sistem produksi siap pakai, dengan puncak cahaya *Core_Signal* (`coreEmissive: 2.2`) dan bus bar amber (*live production state*). | CTA kolaborasi, tombol salin email sekali klik (`Copied!` feedback), tautan GitHub/LinkedIn, dan transisi halus ke Bab 06. |
| **06. 3D Lab** | `sandbox` | `94% – 100%` | Override kamera berbasis scroll dijeda sementara; `OrbitControls` mengambil alih untuk rotasi 360° & zoom terbatas (wheel zoom inline *opt-in* agar bebas *scroll trap*), lalu kembali mulus ke alur scroll saat pengguna menggulir naik ke Bab 05–00. Default **100% Matte Dark Solid** (`explodeFactor: 0.35`), dengan toggle `WIREFRAME` memakai skema CAD multi-tone bersih. | Bingkai inspeksi 3D transparan + panel kendali SCADA (`EXPLODE FACTOR` 0–100%, toggle `WIREFRAME`/`SOLID`, selector layer `ALL`/`FRONTEND`/`LOGIC`/`INFRA`/`CORE`, `RESET`, mode `FULLSCREEN`, toggle `ENABLE 3D TOUCH CONTROL` aman-scroll di mobile, serta satu footer resmi penutup halaman). |

#### 3.3 Interactive Photo Reveal Component (Chapter 01)
- Menumpuk dua gambar berdimensi piksel identik: **Base Layer** (foto asli berwarna) dan **Mask/Overlay Layer** (versi cetak biru/sketsa *alter-ego*).
- **Desktop (`pointer: fine`):** Menggerakkan kursor di area bingkai memperbarui koordinat `clip-path: circle()` secara halus untuk menyingkap foto asli di sekitar kursor, disertai cincin penanda tipis berlabel `SCAN`.
- **Mobile / Touch (`pointer: coarse`):** Mendukung gestur geser jari (*touch-drag*) untuk menggeser lensa, ditambah tombol *toggle* eksplisit (`Reveal Photo` / `Blueprint Mode`) agar fitur tetap jelas dan mudah digunakan di ponsel.

#### 3.4 Project Case Study Modal (Chapter 04)
- Membuka panel/modal aksesibel (`Esc` untuk menutup, fokus terkunci di dalam modal).
- Menampilkan: Judul, peran, tahun, *tech stack badges*, gambar pratinjau `.webp`, ringkasan terstruktur (**Challenge**, **Architecture / Solution**, **Result**), serta tombol **Live Demo** dan **Source Code**.

#### 3.5 System Diagnostic Sandbox (Chapter 06)
- Ruang inspeksi interaktif di bagian penutup halaman tepat di bawah `ContactSection`, tetap memakai satu `<Canvas>` WebGL persisten (`L1`) tanpa duplikasi konteks WebGL.
- **Kontrol Teknis SCADA:** Drag/orbit 360° & zoom terbatas, slider `EXPLODE FACTOR` (`0% – 100%`), toggle tampilan `Shell_Outer` (`WIREFRAME` / `SOLID`), selector sorotan komponen (`ALL` / `FRONTEND` / `LOGIC` / `INFRA` / `CORE`), serta tombol `RESET ORIENTATION`.
- **Keamanan UX Mobile & Aksesibilitas:** Di layar sentuh/mobile (`< 768px` atau `pointer: coarse`), gestur gulir vertikal tetap aman secara default (`touch-action: pan-y`) hingga pengguna menekan tombol opt-in eksplisit `ENABLE 3D TOUCH CONTROL`. Saat `prefers-reduced-motion: reduce` aktif, seluruh kontrol sandbox tetap merespons secara deterministik menggunakan rendering *on-demand* (`invalidate()`).

---

### 4. Non-Functional Requirements
- **Hosting & Delivery:** 100% aset statis yang dapat di-build dan di-deploy otomatis ke GitHub Pages melalui GitHub Actions.
- **Performance Targets (Typical):**
  - First Contentful Paint (FCP) konten teks CV muncul sebelum aset 3D selesai dimuat (*lazy-loaded canvas*).
  - Total ukuran aset model `.glb` final berada di kisaran `0.6 MB – 2.0 MB` (terkompresi Draco + tekstur WebP).
  - Animasi scroll dan interaksi lensa foto berjalan mulus pada target `60 fps` di laptop kelas menengah; di mobile, beban GPU dibatasi lewat `dpr={[1, 1.5]}`.
- **Graceful Degradation & Accessibility:**
  - Mendeteksi `prefers-reduced-motion: reduce`: menonaktifkan efek *parallax* agresif dan *smooth scroll* kustom, serta menampilkan objek 3D dalam keadaan statis atau gambar *fallback* ringan.
  - Kontras teks memenuhi rasio keterbacaan standar (target minimal WCAG AA) di atas latar gelap, dibantu *backdrop scrim* saat teks melintasi area kanvas 3D di layar kecil.
  - Seluruh teks CV tetap berbasis DOM HTML asli (bukan teks di dalam WebGL) agar mudah diseleksi, disalin, dan diindeks.

---

### 5. Out of Scope (Version 1.0)
- Backend API, CMS dinamis, atau formulir kontak dengan server email kustom (cukup tautan `mailto:` + *copy email*).
- Multi-halaman dengan *client-side routing* kompleks (seluruh CV hidup dalam satu halaman *Single Page Application*).
- Efek *post-processing* berat seperti *raytracing* atau *real-time reflections* yang membebani GPU terintegrasi.

---

### 6. Acceptance Criteria
- [ ] Seluruh 7 babak (`00–06`) tampil lengkap menggunakan data riil dari `src/data/cvData.ts` tanpa placeholder `[TODO: ...]`.
- [x] Hanya ada satu elemen `<canvas>` WebGL aktif di DOM selama pengguna menggulir dari `0%` hingga `100%`.
- [x] Efek kursor foto berfungsi di desktop (`mousemove`) dan memiliki mode sentuh + tombol *toggle* di mobile.
- [x] Klik pada navigasi *Section Jump Rail* membawa halaman dan state 3D ke babak yang tepat tanpa loncatan visual.
- [x] `npm run build` selesai tanpa error TypeScript dan konfigurasi root domain GitHub Pages (`madik1139.github.io`, `base: '/'`) bebas galat aset 404.
