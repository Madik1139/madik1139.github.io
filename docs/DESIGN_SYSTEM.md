# Design System — "The Living Blueprint"

### 1. Visual Direction
Estetika industrial-teknis berpresisi tinggi yang memadukan nuansa ruang kendali modern (*SCADA / technical HUD*) dengan tata letak editorial minimalis. Kontras tegas antara latar belakang *dark slate* dan aksen *industrial amber* memastikan mata pembaca langsung menangkap hierarki informasi.

---

### 2. Color Tokens
Didefinisikan sebagai CSS Custom Properties dan dipetakan ke konfigurasi tema Tailwind CSS.

| Token | Hex | Kegunaan |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0F172A` | Warna dasar halaman dan latar belakang *viewport* |
| `--bg-surface` | `#1E293B` | Permukaan kartu, panel pengalaman, dan modal proyek |
| `--bg-surface-elevated` | `#273549` | State *hover* kartu, *badge* aktif, dan elemen mengambang |
| `--border-subtle` | `rgba(148, 163, 184, 0.18)` | Garis pemisah tipis, bingkai blueprint, dan garis grid |
| `--border-active` | `rgba(245, 158, 11, 0.55)` | Penanda kartu aktif, fokus *keyboard*, dan cincin lensa |
| `--accent-primary` | `#F59E0B` | Industrial Amber — CTA utama, progres scroll, dan *emissive* inti 3D |
| `--accent-secondary` | `#38BDF8` | Blueprint Cyan — garis *wireframe* awal, koordinat teknis, dan sorotan sekunder |
| `--text-primary` | `#F1F5F9` | Judul utama dan teks isi primer |
| `--text-secondary` | `#94A3B8` | Deskripsi pendukung, label tanggal, dan keterangan sekunder |
| `--status-live` | `#10B981` | Indikator ketersediaan kerja dan umpan balik sukses (`Copied!`) |

---

### 3. Typography
Gunakan kombinasi satu huruf *sans-serif* geometris yang bersih dengan satu huruf *monospace* teknis.

- **Primary Sans (`--font-sans`):** `Inter`, `system-ui`, `sans-serif` — aktifkan `font-variant-numeric: tabular-nums` pada angka metrik dan tahun pengalaman agar rata vertikal.
- **Technical Mono (`--font-mono`):** `JetBrains Mono`, `ui-monospace`, `monospace` — khusus nomor bab (`00 // PROLOG`), koordinat grid, label *tech stack*, dan indikator HUD.

| Gaya | Ukuran (Desktop / Mobile) | Weight | Line Height | Kegunaan |
| :--- | :--- | :--- | :--- | :--- |
| `Display Hero` | `4rem` / `2.5rem` | `700` | `1.05` | Nama lengkap di Bab 00 |
| `Chapter Title` | `2.5rem` / `1.75rem` | `700` | `1.15` | Judul tiap babak CV |
| `Card Heading` | `1.25rem` / `1.125rem` | `600` | `1.3` | Jabatan kerja dan nama proyek |
| `Body Regular` | `1rem` / `0.95rem` | `400` | `1.65` | Deskripsi profil, peran, dan studi kasus |
| `HUD / Label Mono` | `0.75rem` / `0.7rem` | `500` | `1.2` | Tag teknologi, nomor bab, label `SCAN`, tombol mini |

---

### 4. Spatial Depth & Layering (Z-Index Contract)
Untuk mencegah tumpang tindih antara objek 3D, teks HTML, dan modal, seluruh komponen wajib mengikuti kontrak *z-index* berikut:

| Lapisan | Z-Index | Posisi & Kecepatan Parallax | Isi |
| :--- | :--- | :--- | :--- |
| **L0 — Blueprint Grid** | `z-0` | Fixed / parallax lambat (`0.25x`) | Grid garis koordinat tipis (`opacity: 0.08`), tipografi nomor bab raksasa semi-transparan |
| **L1 — 3D Scene Canvas** | `z-10` | `position: fixed; inset: 0; pointer-events: none` | Satu `<Canvas>` React Three Fiber yang dikendalikan progres scroll |
| **L2 — CV Content** | `z-20` | Normal flow (`1.0x`) + aksen (`1.12x`) | Seluruh section HTML CV, kartu proyek, *timeline*, dan foto interaktif |
| **L3 — Persistent HUD** | `z-40` | `position: fixed` | Top bar, tombol Download PDF, dan Section Jump Rail di sisi kanan |
| **L4 — Overlays & Modals** | `z-50` | `position: fixed; inset: 0` | Modal studi kasus proyek, menu navigasi mobile, dan *toast* notifikasi |

---

### 5. Component & Interaction Specifications

#### 5.1 Interactive Photo Reveal Frame (Bab 01)
- **Rasio Aspek:** `4:5` (portrait, rekomendasi resolusi sumber `800x1000px` format `.webp`).
- **Bingkai:** Sudut teknis (`rounded-lg`), garis tepi `1px solid var(--border-subtle)`, ditambah penanda siku (*corner brackets*) berwarna `--accent-primary`.
- **Mekanisme Lensa:**
  - Radius lensa default saat *hover*: `96px` (transisi radius `0px -> 96px` dalam `220ms cubic-bezier(0.22, 1, 0.36, 1)`).
  - Pembaruan posisi memakai CSS custom properties (`--lens-x`, `--lens-y`) di dalam `requestAnimationFrame` agar tidak memicu *React re-render* setiap piksel.
  - Cincin reticle tipis mengikuti `--lens-x` dan `--lens-y` dengan label mono kecil `OPTICAL SCAN`.
  - Di perangkat sentuh, tampilkan *pill toggle* di pojok bawah bingkai (`[ BLUEPRINT | REAL ]`) dan dukung geser jari langsung di atas foto.

#### 5.2 Blueprint Cards & Scrim Readability
- Gunakan latar `bg-slate-900/75 backdrop-blur-md border border-slate-400/20` pada kartu konten utama agar teks tetap tajam walau objek 3D melintas di belakangnya.
- Pada viewport kurang dari `768px`, objek 3D berada di tengah belakang dengan skala diperkecil dan `opacity` redup agar teks tidak kehilangan kontras.

#### 5.3 Motion Language
- **Kurva Easing Standar:** `power3.out` (GSAP) / `cubic-bezier(0.22, 1, 0.36, 1)` untuk kesan mekanis yang mantap tanpa memantul berlebihan.
- **Scrubbing Smoothing:** Gunakan nilai `scrub: 0.8` hingga `1.0` pada `ScrollTrigger` utama agar pergerakan kamera 3D terasa halus mengikuti momentum scroll.
- **Reduced Motion:** Saat media query `prefers-reduced-motion: reduce` aktif, matikan Lenis *smooth scroll*, lewati animasi geser/parallax teks, dan tampilkan modul 3D dalam pose statis elegan.
