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
2. **Engineering Lead / Technical Client (Deep-Dive Path):** Menjelajahi alur 6 babak CV serta ruang inspeksi manual `06 // System Diagnostic Sandbox`, menguji interaksi 3D & foto, membuka studi kasus proyek (*Challenge -> Architecture -> Impact*), serta memeriksa kualitas performa halaman.

---

### 3. Functional Requirements

#### 3.1 Global HUD & Persistent Controls
- **Top Bar Minimalis (Sticky):** Menampilkan identitas singkat/monogram di kiri, indikator status ketersediaan (misalnya `OPEN FOR COLLABORATION`), dan tombol permanen **Download CV (PDF)** di kanan atas.
- **Section Jump Rail (Desktop):** Bilah indikator vertikal di tepi kanan layar (`00` hingga `06`) yang menunjukkan posisi bab aktif serta memungkinkan klik untuk *smooth scroll* langsung ke titik progres bab terkait.
- **Mobile Navigation Drawer / Compact Bar:** Versi ringkas untuk layar di bawah `768px` yang tetap menjaga akses instan ke tombol PDF dan loncat bab.

#### 3.2 Scrollytelling Flow & Interactive Diagnostic Sandbox (`0%` – `100%`)

| Babak | ID | Rentang Scroll | Perilaku Kanvas 3D (Modular Precision Core) | Konten & Interaksi 2D |
| :--- | :--- | :--- | :--- | :--- |
| **00. Prolog** | `hero` | `0% – 15%` | Objek di tengah layar dalam mode *wireframe* dengan aksen redup; miring tipis mengikuti posisi kursor. | Nama, peran utama, satu kalimat proposisi nilai, *scroll cue*, dan grid koordinat latar (*slow parallax*). |
| **01. Identitas** | `about` | `15% – 32%` | Kamera menggeser objek ke kiri layar; material bertransisi dari *wireframe* ke permukaan *matte dark solid*. | Ringkasan profil di kanan + **Interactive Photo Reveal Lens** (lapisan cetak biru/alter-ego tersingkap oleh kursor menjadi foto asli). |
| **02. Arsitektur** | `skills` | `32% – 52%` | Kamera kembali ke tengah dan agak menjauh; objek melakukan *exploded view* memisahkan pelat `Layer_Frontend`, `Layer_Logic`, dan `Layer_Infra`. | 3–4 kelompok *tech stack* bergulir di sisi kiri/kanan. Hover/tap pada kategori menyorot (*highlight*) pelat *mesh* 3D yang sesuai. |
| **03. Rekam Jejak** | `experience` | `52% – 72%` | Pelat merapat kembali dan bergeser ke kanan; kamera mengorbit perlahan mengikuti perpindahan item pengalaman. | *Timeline* vertikal di kiri dengan garis progres dinamis. Item dapat diperluas (*expand/collapse*) untuk melihat detail pencapaian teknis. |
| **04. Karya Pilihan** | `projects` | `72% – 88%` | Objek mundur dan sedikit meredup agar fokus ke karya; warna aksen cahaya berubah tipis mengikuti proyek aktif. | Daftar 3–4 proyek unggulan (horizontal *pinned scroll* di desktop; vertikal standar di mobile). Klik kartu membuka modal studi kasus. |
| **05. Epilog** | `contact` | `88% – 94%` | Objek kembali ke tengah dalam wujud utuh dan *Core_Signal* menyala penuh (*live production state*). | CTA kolaborasi, tombol salin email sekali klik (`Copied!` feedback), tautan GitHub/LinkedIn, dan tombol kembali ke atas. |
| **06. Diagnostic Sandbox** | `sandbox` | `94% – 100%` | Override kamera berbasis scroll dijeda sementara; `OrbitControls` mengambil alih untuk rotasi 360° & zoom terbatas, lalu kembali mulus ke alur scroll saat pengguna menggulir naik ke Bab 05–00. | Bingkai inspeksi 3D transparan + panel kendali SCADA (`EXPLODE FACTOR` 0–100%, toggle `WIREFRAME`/`SOLID`, selector layer `ALL`/`FRONTEND`/`LOGIC`/`INFRA`/`CORE`, `RESET ORIENTATION`, serta toggle `ENABLE 3D TOUCH CONTROL` aman-scroll di mobile). |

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
- [ ] Seluruh 6 babak CV tampil lengkap menggunakan data riil dari `src/data/cvData.ts` tanpa placeholder `[TODO: ...]`.
- [x] Hanya ada satu elemen `<canvas>` WebGL aktif di DOM selama pengguna menggulir dari `0%` hingga `100%`.
- [x] Efek kursor foto berfungsi di desktop (`mousemove`) dan memiliki mode sentuh + tombol *toggle* di mobile.
- [x] Klik pada navigasi *Section Jump Rail* membawa halaman dan state 3D ke babak yang tepat tanpa loncatan visual.
- [x] `npm run build` selesai tanpa error TypeScript dan konfigurasi root domain GitHub Pages (`madik1139.github.io`, `base: '/'`) bebas galat aset 404.
