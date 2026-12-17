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
import { cvData, type ChapterId, type ChapterMeta } from './data/cvData';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const SceneCanvas = lazy(() => import('./components/canvas/SceneCanvas'));

function getChapter(id: ChapterId): ChapterMeta {
  const chapter = cvData.chapters.find((item) => item.id === id);
  if (!chapter) {
    throw new Error(`Missing chapter metadata for "${id}" in cvData.ts`);
  }
  return chapter;
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());

  useSmoothScroll(cvData.chapters, reducedMotion);

  useEffect(() => {
    if (!cvData.meta.siteTitle.includes('[TODO:')) {
      document.title = cvData.meta.siteTitle;
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary">
      {/* L0 — Blueprint Coordinate Grid */}
      <BlueprintGridBg />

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

      {/* L3 — Persistent HUD Top Bar & Section Jump Rail */}
      <TopBar profile={cvData.profile} chapters={cvData.chapters} />
      <SectionJumpRail chapters={cvData.chapters} />

      {/* L2 — 6-Chapter CV Content */}
      <main className="relative z-20 lg:pr-16 xl:pr-24 2xl:pr-0">
        <HeroSection chapter={getChapter('hero')} profile={cvData.profile} />
        <AboutSection chapter={getChapter('about')} profile={cvData.profile} />
        <SkillsSection chapter={getChapter('skills')} skillGroups={cvData.skillGroups} />
        <ExperienceSection
          chapter={getChapter('experience')}
          experiences={cvData.experiences}
        />
        <ProjectsSection chapter={getChapter('projects')} projects={cvData.projects} />
        <ContactSection
          chapter={getChapter('contact')}
          contact={cvData.contact}
          lastUpdated={cvData.meta.lastUpdated}
        />
        <SandboxSection
          chapter={getChapter('sandbox')}
          sandbox={cvData.sandbox}
          reducedMotion={reducedMotion}
          lastUpdated={cvData.meta.lastUpdated}
        />
      </main>
    </div>
  );
}

export default App;
