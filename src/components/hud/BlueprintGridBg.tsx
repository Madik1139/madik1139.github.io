import { useEffect, useRef, useState } from 'react';
import type { UIStrings } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import {
  scrollState,
  subscribeActiveChapter,
  subscribeSandboxConfig,
} from '../../state/scrollStore';

interface BlueprintGridBgProps {
  readonly ui: UIStrings['blueprintBg'];
}

export function BlueprintGridBg({ ui }: BlueprintGridBgProps) {
  const minorGridRef = useRef<HTMLDivElement | null>(null);
  const majorGridRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState<number>(scrollState.activeChapter);
  const [isSandboxFullscreen, setIsSandboxFullscreen] = useState<boolean>(
    scrollState.sandbox.fullscreen
  );

  useEffect(() => {
    setActiveChapter(scrollState.activeChapter);
    return subscribeActiveChapter((nextChapter) => {
      setActiveChapter(nextChapter);
    });
  }, []);

  useEffect(() => {
    setIsSandboxFullscreen(scrollState.sandbox.fullscreen);
    return subscribeSandboxConfig(() => {
      setIsSandboxFullscreen(scrollState.sandbox.fullscreen);
    });
  }, []);

  useEffect(() => {
    if (getPrefersReducedMotion()) return;

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const offsetY = window.scrollY * 0.25;
      if (minorGridRef.current) {
        minorGridRef.current.style.backgroundPosition = `0px ${-(offsetY % 32)}px`;
      }
      if (majorGridRef.current) {
        majorGridRef.current.style.backgroundPosition = `0px ${-(offsetY % 160)}px`;
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const chapterCode = String(activeChapter).padStart(2, '0');

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden bg-canvas ${
        isSandboxFullscreen ? 'z-[45]' : 'z-0'
      }`}
    >
      {/* Minor 32px technical coordinate grid (0.25x slow parallax) */}
      <div ref={minorGridRef} className="blueprint-grid-minor absolute inset-0 opacity-90" />

      {/* Major 160px blueprint grid (0.25x slow parallax) */}
      <div ref={majorGridRef} className="blueprint-grid-major absolute inset-0 opacity-75" />

      {/* Subtle radial vignette to preserve center focus without neon blobs */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 0%, rgba(15, 23, 42, 0.55) 75%, rgba(15, 23, 42, 0.92) 100%)',
        }}
      />

      {/* Giant semi-transparent chapter index watermark per DESIGN_SYSTEM.md L0 (subtle ambient texture) */}
      <span className="tabular-nums-strict pointer-events-none absolute right-8 bottom-12 hidden select-none font-mono text-[11rem] font-bold leading-none tracking-tighter text-ink-secondary/[0.06] lg:block xl:text-[14rem]">
        {chapterCode}
      </span>

      {/* Corner calibration markers (shown only on wide >= 2xl margins to avoid card overlap) */}
      <div className="absolute left-9 bottom-6 hidden font-mono text-[11px] tracking-[0.18em] text-ink-secondary/50 2xl:block">
        {ui.sysLabel}
      </div>
      <div className="absolute right-9 bottom-6 hidden font-mono text-[11px] tracking-[0.18em] text-ink-secondary/50 2xl:block">
        {ui.gridLabel}
      </div>
    </div>
  );
}
