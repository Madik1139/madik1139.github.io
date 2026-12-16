# Technical Architecture — "The Living Blueprint" Web CV

### 1. Technology Stack
- **Build Tool & Core:** Vite + React 18+ + TypeScript (Strict Mode)
- **Styling:** Tailwind CSS + CSS Custom Properties
- **3D Rendering:** `three`, `@react-three/fiber` (R3F), `@react-three/drei`
- **Scroll & Choreography:** `gsap` (`ScrollTrigger`) + `lenis`
- **Icons:** `lucide-react`
- **Deployment:** GitHub Pages via GitHub Actions (`actions/deploy-pages`)

---

### 2. Project Directory Structure

```text
web-cv-blueprint/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Build & deploy otomatis ke GitHub Pages
├── .agents/
│   ├── rules/
│   │   ├── 01-clean-code-architecture.md
│   │   ├── 02-anti-ai-slop-design.md
│   │   └── 03-execution-guardrails.md
│   └── skills/
│       └── blueprint-audit/
│           └── SKILL.md
├── docs/
│   ├── PRD.md
│   ├── DESIGN_SYSTEM.md
│   ├── ARCHITECTURE.md
│   └── IMPLEMENTATION_PLAN.md
├── public/
│   ├── assets/
│   │   ├── cv-resume.pdf           # File CV PDF siap unduh
│   │   ├── photo-real.webp         # Foto asli (800x1000)
│   │   ├── photo-blueprint.webp    # Lapisan cetak biru/alter-ego (800x1000)
│   │   └── projects/               # Screenshot proyek (.webp)
│   └── models/
│       └── modular-core.glb        # Model final (dimasukkan pada Fase 4)
├── src/
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── SceneCanvas.tsx     # Wrapper tunggal <Canvas> + ErrorBoundary + Fallback
│   │   │   ├── ModularCore.tsx     # Placeholder prosedural / loader GLB dengan kontrak mesh
│   │   │   ├── CameraRig.tsx       # Interpolasi kamera & parallax kursor via useFrame
│   │   │   └── sceneKeyframes.ts   # Tabel keyframe kamera & exploded view (0.0 -> 1.0)
│   │   ├── hud/
│   │   │   ├── TopBar.tsx          # Header sticky + tombol Download PDF
│   │   │   ├── SectionJumpRail.tsx # Navigasi vertikal 00–05
│   │   │   └── BlueprintGridBg.tsx # Lapisan L0 parallax grid & nomor bab
│   │   ├── interactive/
│   │   │   ├── PhotoRevealLens.tsx # Efek kursor clip-path + touch-drag + toggle
│   │   │   └── ProjectModal.tsx    # Modal detail studi kasus proyek
│   │   └── sections/
│   │       ├── HeroSection.tsx     # Bab 00
│   │       ├── AboutSection.tsx    # Bab 01
│   │       ├── SkillsSection.tsx   # Bab 02
│   │       ├── ExperienceSection.tsx # Bab 03
│   │       ├── ProjectsSection.tsx # Bab 04
│   │       └── ContactSection.tsx  # Bab 05
│   ├── data/
│   │   └── cvData.ts               # Sumber kebenaran tunggal seluruh teks CV
│   ├── hooks/
│   │   ├── useReducedMotion.ts     # Deteksi prefers-reduced-motion
│   │   └── useSmoothScroll.ts      # Sinkronisasi Lenis <-> GSAP ScrollTrigger
│   ├── state/
│   │   └── scrollStore.ts          # Mutable ref/store ringan untuk progres scroll 60fps
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

### 3. Core Architectural Patterns

#### 3.1 Zero-Rerender Scroll-to-3D Bridge
Jangan menyimpan nilai progres scroll (`0.0` hingga `1.0`) di dalam `React.useState`, karena memperbarui state React pada setiap frame guliran akan menyebabkan *jank*. Gunakan objek store mutabel di `src/state/scrollStore.ts`:

```ts
import type { SkillHighlightLayer } from '../data/cvData';

export interface ScrollState {
  progress: number;                  // 0.0 -> 1.0 diupdate GSAP ScrollTrigger
  activeChapter: number;             // 0 -> 5 (hanya ini yang memicu UI HUD)
  pointer: { x: number; y: number }; // Normalisasi -1..1 untuk tilt halus
  highlightedLayer: SkillHighlightLayer;
  activeProjectAccent: string;       // Warna cahaya aksen di Bab 04
}

export const scrollState: ScrollState = {
  progress: 0,
  activeChapter: 0,
  pointer: { x: 0, y: 0 },
  highlightedLayer: 'none',
  activeProjectAccent: '#F59E0B',
};
```

- `GSAP ScrollTrigger` menulis ke `scrollState.progress` secara sinkron dengan *scroll*.
- `CameraRig.tsx` dan `ModularCore.tsx` membaca `scrollState` di dalam `useFrame()` R3F dan menerapkan interpolasi linear (`THREE.MathUtils.lerp` / `damp`) untuk transisi mulus.
- Perubahan `activeChapter` dapat dikirim melalui *callback* ringan atau *custom event* hanya ketika indeks bab benar-benar berubah (maksimal 6 state diskret).

#### 3.2 3D Asset & Mesh Naming Contract (`ModularCore`)
Baik versi *placeholder* prosedural (Fase 3) maupun file `.glb` final dari Blender (Fase 4) wajib mematuhi hierarki dan nama node berikut, dengan titik pusat (*pivot*) tepat di `(0, 0, 0)`:

| Nama Mesh / Group | Peran Visual | Animasi Utama |
| :--- | :--- | :--- |
| `Shell_Outer` | Kerangka pelindung luar | Transisi *wireframe* (Bab 00) -> solid gelap (Bab 01); membuka sedikit saat *exploded view* |
| `Layer_Frontend` | Pelat antarmuka atas | Mengangkat naik pada sumbu `+Y` di Bab 02; menyala saat hover kategori Frontend |
| `Layer_Logic` | Pelat sirkuit & logika tengah | Menjadi titik tengah dengan aksen amber; menyala saat hover kategori Backend/Architecture |
| `Layer_Infra` | Blok fondasi bawah | Turun pada sumbu `-Y` di Bab 02; menyala saat hover kategori DevOps/Data/Tools |
| `Core_Signal` | Inti bercahaya di pusat | Intensitas *emissive* meningkat progresif dari redup (`0.3`) hingga menyala penuh (`2.0`) di Bab 05 |

#### 3.3 Camera & Exploded View Keyframe Matrix
Digunakan di `src/components/canvas/sceneKeyframes.ts` untuk menginterpolasi adegan secara kontinu (koordinat desktop; di mobile `cameraPos.x` dikunci mendekati `0` dan `z` agak menjauh):

| Progres | Babak | Camera Position `[x, y, z]` | Object Offset X | Explode Factor (`0..1`) | Wireframe Blend (`1..0`) | Core Emissive |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `0.00` | 00 Hero | `[0, 0.4, 5.2]` | `0.0` | `0.0` | `1.0` | `0.35` |
| `0.22` | 01 About | `[0.8, 0.2, 4.6]` | `-1.3` | `0.1` | `0.0` | `0.60` |
| `0.42` | 02 Skills | `[0, 0.9, 6.2]` | `0.0` | `1.0` | `0.0` | `1.00` |
| `0.62` | 03 Experience | `[-0.9, 0.3, 5.0]` | `+1.3` | `0.2` | `0.0` | `1.10` |
| `0.82` | 04 Projects | `[0, -0.2, 7.2]` | `0.0` | `0.0` | `0.15` | `0.70` |
| `1.00` | 05 Contact | `[0, 0.1, 4.5]` | `0.0` | `0.0` | `0.0` | `2.00` |

#### 3.4 Data Layer (`src/data/cvData.ts`)
Seluruh konten CV terpusat di satu file TypeScript bertipe ketat agar mudah diperbarui tanpa menyentuh kode komponen UI atau 3D. Mencakup interface: `ProfileData`, `SkillGroup` (dengan properti `meshTarget: SkillHighlightLayer`), `ExperienceItem`, `ProjectItem`, dan `ContactLink`.

---

### 4. Performance & Error Resilience
- **Lazy Loading 3D:** `SceneCanvas` dimuat via `React.lazy()` di dalam `<Suspense fallback={null}>` sehingga konten HTML Bab 00 langsung ter-render tanpa menunggu unduhan pustaka Three.js.
- **WebGL Guard:** Bungkus `<Canvas>` dengan `ErrorBoundary` dan deteksi dukungan WebGL. Jika perangkat tidak mendukung WebGL atau konteks WebGL terputus, tampilkan ilustrasi SVG blueprint statis secara halus tanpa memunculkan pesan galat yang merusak tampilan.
- **DPR & Shadow Policy:** Atur `dpr={[1, 2]}` di desktop dan `dpr={[1, 1.5]}` di layar sentuh. Hindari *real-time shadow map* mahal; gunakan pencahayaan terarah ringan (`directionalLight`, `ambientLight`, dan preset lingkungan ringan) agar GPU tetap hemat daya.

---

### 5. GitHub Pages Deployment Configuration
- **`vite.config.ts`:** Wajib mengatur `base: '/<NAMA_REPO>/'` (atau `'/'` jika memakai repositori `username.github.io`). Seluruh jalur aset di folder `public/` (PDF, foto, `.glb`) harus memakai `import.meta.env.BASE_URL` agar tidak terkena galat 404 saat online.
- **CI/CD Workflow:** Gunakan workflow resmi GitHub Actions (`actions/checkout`, `actions/setup-node`, `npm ci`, `npm run build`, `actions/upload-pages-artifact`, dan `actions/deploy-pages`) yang berjalan otomatis setiap kali ada `push` ke branch `main`.
