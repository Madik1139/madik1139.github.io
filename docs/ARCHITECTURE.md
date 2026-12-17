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
madik1139.github.io/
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
├── public/                         # Opsional — dideteksi otomatis via virtual:public-assets (zero 404 jika kosong)
│   ├── assets/
│   │   ├── cv-resume.pdf           # File CV PDF siap unduh
│   │   ├── photo-real.webp         # Foto asli (800x1000)
│   │   ├── photo-blueprint.webp    # Lapisan cetak biru/alter-ego (800x1000)
│   │   └── projects/               # Screenshot proyek (.webp)
│   └── models/
│       └── modular-core.glb        # Model final Draco (fallback otomatis ke prosedural jika belum ada)
├── src/
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── SceneCanvas.tsx           # Wrapper tunggal <Canvas> + ErrorBoundary + Fallback
│   │   │   ├── ModularCore.tsx           # Entry loader GLB (Draco) + fallback otomatis prosedural
│   │   │   ├── ProceduralModularCore.tsx # Geometri prosedural 5-grup mesh + hollow Layer_Logic
│   │   │   ├── modularCoreGeometry.ts    # Factory & disposal geometri prosedural + EdgesGeometry
│   │   │   ├── modularCoreFrame.ts       # Per-frame imperative animation & material blending
│   │   │   ├── modularCoreGlb.ts         # Loader, validasi 5-node, dan EdgesGeometry overlay GLB
│   │   │   ├── CameraRig.tsx             # Interpolasi kamera scroll + handoff OrbitControls di Bab 06
│   │   │   ├── sceneKeyframes.ts         # Tabel keyframe kamera, exploded view, dan pose Sandbox (0.0 -> 1.0)
│   │   │   ├── StaticBlueprintFallback.tsx # SVG statis fallback bila WebGL tidak tersedia
│   │   │   └── WebGLErrorBoundary.tsx    # ErrorBoundary + probe dukungan WebGL
│   │   ├── hud/
│   │   │   ├── TopBar.tsx          # Header sticky + tombol Download PDF + mobile chapter strip
│   │   │   ├── SectionJumpRail.tsx # Navigasi vertikal 00–06
│   │   │   └── BlueprintGridBg.tsx # Lapisan L0 slow parallax 0.25x grid & watermark nomor bab
│   │   ├── interactive/
│   │   │   ├── PhotoRevealLens.tsx     # Efek kursor clip-path + touch-pan-y drag + toggle
│   │   │   ├── PhotoFallbackVisuals.tsx # SVG fallback portrait blueprint & live optical
│   │   │   └── ProjectModal.tsx        # Modal studi kasus proyek (createPortal -> document.body)
│   │   └── sections/
│   │       ├── ChapterHeader.tsx   # Header standar tiap babak (00 // ... -> 06 // ...)
│   │       ├── HeroSection.tsx     # Bab 00
│   │       ├── AboutSection.tsx    # Bab 01
│   │       ├── SkillsSection.tsx   # Bab 02
│   │       ├── ExperienceSection.tsx # Bab 03 (dengan garis progres timeline dinamis)
│   │       ├── ProjectCard.tsx     # Kartu proyek individual
│   │       ├── ProjectsSection.tsx # Bab 04 (pinned horizontal desktop / vertikal mobile)
│   │       ├── ContactSection.tsx  # Bab 05
│   │       ├── SandboxSection.tsx  # Bab 06 — System Diagnostic Sandbox (stage inspeksi + ScrollTrigger)
│   │       └── SandboxControlPanel.tsx # Panel kendali SCADA (Explode, Wireframe/Solid, Layer, Reset)
│   ├── data/
│   │   ├── assetPaths.ts           # Helper withBase() & hasPublicAsset() berbasis virtual:public-assets
│   │   └── cvData.ts               # Sumber kebenaran tunggal seluruh teks CV
│   ├── hooks/
│   │   ├── useReducedMotion.ts     # Deteksi prefers-reduced-motion
│   │   └── useSmoothScroll.ts      # Sinkronisasi Lenis <-> GSAP ScrollTrigger + resize sync
│   ├── state/
│   │   └── scrollStore.ts          # Mutable store 60fps + pub/sub activeChapter + scroll navigation
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts               # Deklarasi tipe virtual:public-assets
├── index.html
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts                  # Termasuk plugin publicAssetManifestPlugin (virtual:public-assets)
```

---

### 3. Core Architectural Patterns

#### 3.1 Zero-Rerender Scroll-to-3D Bridge
Jangan menyimpan nilai progres scroll (`0.0` hingga `1.0`) di dalam `React.useState`, karena memperbarui state React pada setiap frame guliran akan menyebabkan *jank*. Gunakan objek store mutabel di `src/state/scrollStore.ts`:

```ts
import type { SandboxHighlightLayer, SkillHighlightLayer } from '../data/cvData';

export interface SandboxState {
  active: boolean; // True saat pengunjung berada di Bab 06 (Diagnostic Sandbox)
  explodeFactor: number; // 0.0 -> 1.0 kontrol manual pemisahan pelat
  wireframe: boolean; // true = WIREFRAME, false = SOLID pada Shell_Outer
  highlightedLayer: SandboxHighlightLayer; // 'all' | 'frontend' | 'logic' | 'infra' | 'core'
  touchControlEnabled: boolean; // Opt-in kontrol sentuh 3D di mobile agar scroll tidak terjebak
  wheelZoomEnabled: boolean; // Opt-in wheel zoom desktop di dalam bingkai inspeksi
  resetToken: number; // Naik tiap tombol RESET ORIENTATION ditekan
  zoomDeltaPending: number; // Delta zoom terbatas yang dikonsumsi CameraRig
  viewportElement: HTMLElement | null; // Elemen DOM stage inspeksi untuk OrbitControls
}

export interface ScrollState {
  progress: number;                  // 0.0 -> 1.0 diupdate GSAP ScrollTrigger
  activeChapter: number;             // 0 -> 6 (hanya ini yang memicu UI HUD)
  pointer: { x: number; y: number }; // Normalisasi -1..1 untuk tilt halus
  highlightedLayer: SkillHighlightLayer;
  activeProjectAccent: string;       // Warna cahaya aksen di Bab 04
  sandbox: SandboxState;             // Override inspeksi manual Bab 06 tanpa re-render per frame
}
```

- `GSAP ScrollTrigger` menulis ke `scrollState.progress` secara sinkron dengan *scroll*.
- `CameraRig.tsx` dan `ModularCore.tsx` membaca `scrollState` di dalam `useFrame()` R3F dan menerapkan interpolasi linear (`THREE.MathUtils.lerp` / `damp`) untuk transisi mulus.
- Saat `scrollState.sandbox.active` bernilai `true` (dipicu `ScrollTrigger` di `SandboxSection`), `CameraRig.tsx` menjeda override kamera berbasis scroll dan menghubungkan `@react-three/drei` `<OrbitControls>` langsung ke elemen DOM stage inspeksi (`domElement={viewportElement}`), sehingga `<Canvas>` tetap pada `z-10 pointer-events-none` tanpa konflik *z-index* maupun *scroll trap*. Saat pengguna menggulir naik meninggalkan Bab `06`, `CameraRig` mengembalikan kendali kamera dan pose `ModularCore` secara mulus ke kurva keyframe *scrollytelling*.
- Perubahan `activeChapter` dikirim melalui pub/sub ringan (`setActiveChapter`, `subscribeActiveChapter`), sinyal diskret sandbox dikirim via `subscribeSandboxConfig` / `subscribeSandboxInvalidate` (untuk `invalidate()` saat `prefers-reduced-motion: reduce`), sedangkan kontrol navigasi & kunci scroll modal ditangani via `scrollToTarget`, `resolveDefaultScrollOffset`, `registerScrollToHandler`, dan `setScrollLocked`.

#### 3.2 3D Asset & Mesh Naming Contract (`ModularCore`)
Baik versi *placeholder* prosedural (Fase 3) maupun file `.glb` final dari Blender (Fase 4) wajib mematuhi hierarki dan nama node berikut, dengan titik pusat (*pivot*) tepat di `(0, 0, 0)`:

| Nama Mesh / Group | Peran Visual | Animasi Utama |
| :--- | :--- | :--- |
| `Shell_Outer` | Kerangka pelindung luar (3 armor shroud 120°) | Progresi *Macro Wireframe* (Bab 00) -> *Detailed Multi-Tone CAD* (Bab 01) -> 100% solid gelap `depthWrite: true` (Bab 02–05); melebar progresif menuju puncak *exploded view* (Bab 02) lalu merakit & mengunci utuh di Bab 04–05 |
| `Layer_Frontend` | Pelat antarmuka atas | Terurai bertahap dari Bab 00–01 menuju puncak `+Y` di Bab 02, lalu merakit utuh di Bab 03–05; menyala saat hover kategori Frontend |
| `Layer_Logic` | Pelat sirkuit & logika tengah | Menjadi titik tengah dengan sirkuit bus bar amber `#F59E0B` yang berpendar kuat di Bab 01 (CAD) & Bab 05 (*Live Signal*); menyala saat hover kategori Backend/Architecture |
| `Layer_Infra` | Blok fondasi bawah | Terurai bertahap dari Bab 00–01 menuju puncak `-Y` di Bab 02, lalu merakit utuh di Bab 03–05; menyala saat hover kategori DevOps/Data/Tools |
| `Core_Signal` | Inti bercahaya di pusat | Intensitas *emissive* meningkat progresif dari `0.40` hingga puncak *live state* (`2.20`) memancar lewat celah ekuator di Bab 05 |

#### 3.3 Camera & Exploded View Keyframe Matrix
Digunakan di `src/components/canvas/sceneKeyframes.ts` untuk menginterpolasi adegan secara kontinu (koordinat desktop; di mobile `cameraPos.x` dikunci mendekati `0` dan `z` agak menjauh):

| Progres | Babak | Camera Position `[x, y, z]` | Object Offset `[x, y]` | Explode (`0..1`) | Wireframe Blend (`1..0`) | CAD Detail (`0..1`) | Core Emissive |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `0.00` | 00 Overview | `[-0.20, 0.32, 6.60]` *(diselaraskan via `heroStageFraming`)* | `[+1.45, +0.04]` | `0.32` | `1.0` | `0.0` | `0.40` |
| `0.22` | 01 About | `[0.80, 0.22, 5.15]` | `[-1.30, 0.00]` | `0.62` | `1.0` | `1.0` | `0.65` |
| `0.42` | 02 Skills | `[0.00, 0.72, 6.50]` | `[0.00, -0.26]` | `1.00` | `0.0` | `1.0` | `1.00` |
| `0.62` | 03 Experience | `[-0.90, 0.30, 5.30]` | `[+1.30, 0.00]` | `0.42` | `0.0` | `1.0` | `1.15` |
| `0.82` | 04 Projects | `[0.00, -0.20, 7.20]` | `[0.00, +0.15]` | `0.00` | `0.0` | `1.0` | `0.75` |
| `0.94` | 05 Contact | `[0.00, 0.55, 5.75]` | `[0.00, +0.62]` | `0.00` | `0.0` | `1.0` | `2.20` |
| `1.00` | 06 3D Lab | `[2.40, 1.30, 6.30]` | `[0.00, 0.00]` | `0.35` *(manual)* | `0.0` *(manual)* | `1.0` | `1.45` |

#### 3.4 Data Layer (`src/data/cvData.ts`)
Seluruh konten CV terpusat di satu file TypeScript bertipe ketat agar mudah diperbarui tanpa menyentuh kode komponen UI atau 3D. Mencakup interface: `ProfileData`, `SkillGroup` (dengan properti `meshTarget: SkillHighlightLayer`), `ExperienceItem`, `EducationItem`, `CertificationItem`, `ProjectItem`, `ContactLink`, dan `SandboxData`.

---

### 4. Performance & Error Resilience
- **Lazy Loading 3D:** `SceneCanvas` dimuat via `React.lazy()` di dalam `<Suspense fallback={null}>` sehingga konten HTML Bab 00 langsung ter-render tanpa menunggu unduhan pustaka Three.js.
- **WebGL Guard:** Bungkus `<Canvas>` dengan `ErrorBoundary` dan deteksi dukungan WebGL. Jika perangkat tidak mendukung WebGL atau konteks WebGL terputus, tampilkan ilustrasi SVG blueprint statis secara halus tanpa memunculkan pesan galat yang merusak tampilan.
- **DPR & Shadow Policy:** Atur `dpr={[1, 2]}` di desktop dan `dpr={[1, 1.5]}` di layar sentuh. Hindari *real-time shadow map* mahal; gunakan pencahayaan terarah ringan (`directionalLight`, `ambientLight`, dan preset lingkungan ringan) agar GPU tetap hemat daya.

---

### 5. GitHub Pages Deployment Configuration
- **`vite.config.ts`:** Mengatur `base: '/'` untuk root domain GitHub Pages (`https://madik1139.github.io/`), serta menggunakan plugin `publicAssetManifestPlugin` (`virtual:public-assets`) + `withBase()` (`import.meta.env.BASE_URL`) sehingga seluruh jalur aset di `public/` bebas 404 saat online maupun ketika aset opsional belum ditambahkan.
- **CI/CD Workflow:** Gunakan workflow resmi GitHub Actions (`actions/checkout`, `actions/setup-node`, `npm ci`, `npm run build`, `actions/upload-pages-artifact`, dan `actions/deploy-pages`) yang berjalan otomatis setiap kali ada `push` ke branch `main`.
