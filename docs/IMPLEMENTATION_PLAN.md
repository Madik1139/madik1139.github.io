# Implementation Plan — Phased Execution for Antigravity IDE

### Agent Execution Rules
1. **Spec-First Verification:** Sebelum menulis kode di setiap fase, baca ulang `docs/PRD.md`, `docs/DESIGN_SYSTEM.md`, dan `docs/ARCHITECTURE.md` agar penamaan token, *z-index*, dan kontrak *mesh* tetap konsisten.
2. **One Phase at a Time:** Selesaikan seluruh tugas dan checklist verifikasi pada satu fase sebelum melanjutkan ke fase berikutnya.
3. **Strict Path Handling:** Selalu awali jalur aset statis (`public/...`) dengan `import.meta.env.BASE_URL` agar kompatibel dengan sub-path GitHub Pages.
4. **Clean Verification:** Pastikan `npm run build` dan `npx tsc --noEmit` bebas galat pada setiap akhir fase.

---

### Phase 1: Scaffold, Design Tokens, Data Layer & Static 6-Chapter Layout
**Objective:** Menghasilkan situs CV 6 babak yang rapi, responsif, dan sudah siap di-deploy ke GitHub Pages sebelum menambahkan kompleksitas animasi atau WebGL.

**Tasks:**
- [x] Inisialisasi proyek Vite + React + TypeScript + Tailwind CSS + `lucide-react`.
- [x] Atur vite.config.ts dengan base path '/' untuk GitHub Pages root domain (madik1139.github.io) dan buat workflow GitHub Actions (.github/workflows/deploy.yml).
- [x] Implementasikan CSS variables warna, font (`Inter` & `JetBrains Mono`), dan kelas utilitas *blueprint grid* di `src/index.css` serta `tailwind.config.ts`.
- [x] Pertahankan dan gunakan `src/data/cvData.ts` lengkap dengan tipe TypeScript yang sudah disediakan.
- [x] Bangun tata letak statis seluruh 6 section (`HeroSection` hingga `ContactSection`) beserta `TopBar` (termasuk tombol Download PDF) dan `BlueprintGridBg`.

**Exit Verification:**
- Halaman terbuka mulus di browser desktop (`1440px`) dan mobile (`390px`) tanpa *horizontal overflow*.
- Seluruh teks terbaca jelas dengan kontras tinggi dan `npm run build` berhasil tanpa warning kritis.

---

### Phase 2: 2D Micro-Interactions, Photo Reveal Lens & HUD Navigation
**Objective:** Mengaktifkan seluruh interaksi UI berbasis DOM/CSS agar pengalaman pengguna sudah terasa hidup dan fungsional meski 3D belum dipasang.

**Tasks:**
- [x] Bangun `PhotoRevealLens.tsx` pada Bab 01 dengan dua lapisan gambar identik, efek `clip-path: circle()` berbasis `mousemove` di dalam `requestAnimationFrame`, cincin penanda `OPTICAL SCAN`, dukungan `touchmove` untuk mobile, serta tombol *toggle* `Blueprint / Real`.
- [x] Bangun `ProjectModal.tsx` dengan dukungan tombol `Esc`, *backdrop click close*, dan struktur studi kasus (*Challenge -> Architecture -> Result*).
- [x] Tambahkan interaksi *expand/collapse* pada item `ExperienceSection` dan tombol salin email sekali klik dengan umpan balik `Copied!` di `ContactSection`.
- [x] Bangun `SectionJumpRail.tsx` di sisi kanan layar lengkap dengan deteksi bab aktif (`IntersectionObserver` atau `ScrollTrigger`) dan navigasi klik ke tiap section.

**Exit Verification:**
- Efek lensa foto berjalan mulus di desktop tanpa lag, dan tombol *toggle* + geser jari berfungsi normal di *device emulator* mobile.
- Modal proyek terbuka dan tertutup rapi serta aksesibel lewat keyboard.

---

### Phase 3: Persistent R3F Canvas, Procedural Modular Core & Scroll Sync
**Objective:** Menambahkan satu kanvas 3D persisten yang terikat penuh dengan guliran halaman serta interaksi *hover* kategori keahlian.

**Tasks:**
- [x] Pasang `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, dan `lenis`.
- [x] Buat `src/state/scrollStore.ts` dan hook `useSmoothScroll.ts` untuk menyinkronkan Lenis dengan `GSAP ScrollTrigger` (termasuk *cleanup* saat unmount).
- [x] Buat `ModularCore.tsx` menggunakan geometri prosedural Three.js (`BoxGeometry`, `OctahedronGeometry`, `EdgesGeometry`) yang mematuhi kontrak 5 grup mesh: `Shell_Outer`, `Layer_Frontend`, `Layer_Logic`, `Layer_Infra`, dan `Core_Signal`.
- [x] Buat `sceneKeyframes.ts` dan `CameraRig.tsx` untuk menginterpolasi kamera, *exploded view*, transisi *wireframe -> solid*, serta efek *tilt* tipis mengikuti kursor di dalam `useFrame`.
- [x] Hubungkan *hover/focus* kartu kategori di `SkillsSection` ke `scrollState.highlightedLayer` agar pelat 3D yang relevan menyala dengan warna aksen.
- [x] Terapkan *pinned horizontal scroll* pada `ProjectsSection` khusus desktop (`>= 1024px`) menggunakan `gsap.matchMedia()`, sementara mobile tetap memakai daftar vertikal standar.

**Exit Verification:**
- Inspeksi DOM memastikan hanya terdapat **satu** elemen `<canvas>` di seluruh halaman.
- Menggulir naik-turun dengan cepat dari `0%` ke `100%` dan melompat via `SectionJumpRail` tidak menyebabkan kamera 3D macet atau melompat patah.

---

### Phase 4: Final GLB Integration, Optimization & Production Launch
**Objective:** Menukar objek prosedural dengan model `.glb` final (jika sudah siap), memangkas ukuran bundle, menguji mode aksesibilitas, dan memublikasikan situs.

**Tasks:**
- [x] Tambahkan dukungan loader `useGLTF` (dengan Draco decoder) di `ModularCore.tsx` yang memetakan node `Shell_Outer`, `Layer_Frontend`, `Layer_Logic`, `Layer_Infra`, dan `Core_Signal` dari `public/models/modular-core.glb`, dengan opsi fallback otomatis ke geometri prosedural bila file belum tersedia.
- [x] Bungkus `SceneCanvas` dengan `React.lazy`, `Suspense`, dan `WebGLErrorBoundary`.
- [x] Implementasikan `useReducedMotion.ts` untuk menonaktifkan Lenis/parallax agresif dan membekukan pose 3D secara elegan saat `prefers-reduced-motion: reduce` aktif.
- [ ] Optimasi aset: isi data final `src/data/cvData.ts`, tambahkan PDF & gambar `.webp` ke `public/assets/`, kompres `.glb` (jika memakai model kustom, target di bawah `2 MB`), dan verifikasi *Lighthouse Performance & Accessibility*.
- [ ] Push ke branch `main` GitHub, aktifkan GitHub Pages (Source: GitHub Actions), dan uji tautan publik di mode Incognito desktop serta ponsel.

**Exit Verification:**
- Situs publik dapat diakses tanpa login di `https://madik1139.github.io/`.
- Tidak ada galat `404` pada tab Network untuk gambar, file PDF, maupun model `.glb`.
