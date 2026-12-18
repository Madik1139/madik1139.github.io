import { lazy, Suspense, useEffect, useState } from 'react';
import { StaticBlueprintFallback } from './components/canvas/StaticBlueprintFallback';
import {
  detectWebGLSupport,
  WebGLErrorBoundary,
} from './components/canvas/WebGLErrorBoundary';
import { BlueprintGridBg } from './components/hud/BlueprintGridBg';
import { SectionJumpRail } from './components/hud/SectionJumpRail';
import { TopBar } from './components/hud/TopBar';
import { ViewportFrame } from './components/hud/ViewportFrame';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SandboxSection } from './components/sections/SandboxSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { getCvData, type ChapterId, type ChapterMeta } from './data/cvData';
import { useLanguage } from './hooks/useLanguage';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const SceneCanvas = lazy(() => import('./components/canvas/SceneCanvas'));

function getChapter(chapters: readonly ChapterMeta[], id: ChapterId): ChapterMeta {
  const chapter = chapters.find((item) => item.id === id);
  if (!chapter) {
    throw new Error(`Missing chapter metadata for "${id}" in cvData.ts`);
  }
  return chapter;
}

export function App() {
  const [language, setLanguage] = useLanguage();
  const cv = getCvData(language);
  const reducedMotion = useReducedMotion();
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());

  useSmoothScroll(cv.chapters, reducedMotion);

  useEffect(() => {
    document.title = cv.meta.siteTitle;
    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.content = cv.meta.siteDescription;
    }
  }, [cv.meta.siteTitle, cv.meta.siteDescription]);

  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary">
      {/* L0 — Blueprint Coordinate Grid */}
      <BlueprintGridBg ui={cv.ui.blueprintBg} />

      {/* L1 — Single Persistent Lazy-Loaded R3F 3D Canvas + Static WebGL Fallback */}
      {webglSupported ? (
        <WebGLErrorBoundary fallback={<StaticBlueprintFallback />}>
          <Suspense fallback={null}>
            <SceneCanvas reducedMotion={reducedMotion} />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <StaticBlueprintFallback />
      )}

      {/* L2.5 — Viewport Frame Bezel & Hairline (z-30, clips L1 3D & L2 content cleanly) */}
      <ViewportFrame />

      {/* Accessibility: Skip to main content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded focus:border focus:border-accent-primary focus:bg-canvas focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:tracking-[0.1em] focus:text-accent-primary focus:outline-none"
      >
        {cv.ui.skipToContent}
      </a>

      {/* L3 — Persistent HUD Top Bar & Section Jump Rail */}
      <TopBar
        profile={cv.profile}
        chapters={cv.chapters}
        language={language}
        onChangeLanguage={setLanguage}
        ui={cv.ui.topBar}
      />
      <SectionJumpRail chapters={cv.chapters} ui={cv.ui.jumpRail} />

      {/* L2 — 7-Chapter CV Content (00–06) */}
      <main id="main-content" className="relative z-20 lg:pr-16 xl:pr-24 2xl:pr-0">
        <HeroSection
          chapter={getChapter(cv.chapters, 'hero')}
          profile={cv.profile}
          ui={cv.ui.hero}
          webglSupported={webglSupported}
        />
        <AboutSection
          chapter={getChapter(cv.chapters, 'about')}
          profile={cv.profile}
          photoRevealUi={cv.ui.photoReveal}
        />
        <SkillsSection
          chapter={getChapter(cv.chapters, 'skills')}
          skillGroups={cv.skillGroups}
          ui={cv.ui.skills}
        />
        <ExperienceSection
          chapter={getChapter(cv.chapters, 'experience')}
          experiences={cv.experiences}
          education={cv.education}
          certifications={cv.certifications}
          ui={cv.ui.experience}
        />
        <ProjectsSection
          chapter={getChapter(cv.chapters, 'projects')}
          projects={cv.projects}
          ui={cv.ui.projects}
        />
        <ContactSection
          chapter={getChapter(cv.chapters, 'contact')}
          contact={cv.contact}
          ui={cv.ui.contact}
        />
        <SandboxSection
          chapter={getChapter(cv.chapters, 'sandbox')}
          sandbox={cv.sandbox}
          ui={cv.ui.sandbox}
          reducedMotion={reducedMotion}
          lastUpdated={cv.meta.lastUpdated}
        />
      </main>
    </div>
  );
}

export default App;
