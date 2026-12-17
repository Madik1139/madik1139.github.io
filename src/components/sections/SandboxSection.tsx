import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Hand } from 'lucide-react';
import type { ChapterMeta, SandboxData, SandboxHighlightLayer } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import {
  DEFAULT_SANDBOX_EXPLODE,
  requestSandboxZoom,
  resetSandboxState,
  scrollState,
  scrollToTarget,
  setSandboxActive,
  setSandboxExplodeFactor,
  setSandboxFullscreen,
  setSandboxHighlightedLayer,
  setSandboxTouchControlEnabled,
  setSandboxViewportElement,
  setSandboxWheelZoomEnabled,
  setSandboxWireframe,
  setScrollLocked,
  subscribeSandboxConfig,
} from '../../state/scrollStore';
import { ChapterHeader } from './ChapterHeader';
import { SandboxControlPanel } from './SandboxControlPanel';
import { SandboxViewportStage } from './SandboxViewportStage';

gsap.registerPlugin(ScrollTrigger);

interface SandboxSectionProps {
  readonly chapter: ChapterMeta;
  readonly sandbox: SandboxData;
  readonly reducedMotion: boolean;
  readonly lastUpdated: string;
}

function detectTouchFirstDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return (
    window.matchMedia('(max-width: 767px)').matches ||
    window.matchMedia('(pointer: coarse)').matches
  );
}

export function SandboxSection({
  chapter,
  sandbox,
  reducedMotion,
  lastUpdated,
}: SandboxSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inlineStageRef = useRef<HTMLDivElement | null>(null);
  const fullscreenStageRef = useRef<HTMLDivElement | null>(null);
  const enteredNativeFullscreenRef = useRef<boolean>(false);

  const [isSandboxActive, setIsSandboxActiveState] = useState<boolean>(
    scrollState.sandbox.active
  );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(scrollState.sandbox.fullscreen);
  const [fullscreenControlsVisible, setFullscreenControlsVisible] = useState<boolean>(true);
  const [explodePercent, setExplodePercent] = useState<number>(
    Math.round(DEFAULT_SANDBOX_EXPLODE * 100)
  );
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [highlightedLayer, setHighlightedLayer] = useState<SandboxHighlightLayer>('all');
  const [touchControlEnabled, setTouchControlEnabled] = useState<boolean>(false);
  const [wheelZoomEnabled, setWheelZoomEnabled] = useState<boolean>(
    scrollState.sandbox.wheelZoomEnabled
  );
  const [isTouchFirst, setIsTouchFirst] = useState<boolean>(detectTouchFirstDevice);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const sync = () => setIsTouchFirst(detectTouchFirstDevice());

    sync();
    mobileQuery.addEventListener('change', sync);
    coarseQuery.addEventListener('change', sync);
    return () => {
      mobileQuery.removeEventListener('change', sync);
      coarseQuery.removeEventListener('change', sync);
    };
  }, []);

  // Sync discrete store flags back to local button state (e.g. when leaving sandbox resets flags)
  useEffect(() => {
    return subscribeSandboxConfig(() => {
      setIsSandboxActiveState(scrollState.sandbox.active);
      setIsFullscreen(scrollState.sandbox.fullscreen);
      setTouchControlEnabled(scrollState.sandbox.touchControlEnabled);
      setWheelZoomEnabled(scrollState.sandbox.wheelZoomEnabled);
    });
  }, []);

  // Register active inspection viewport DOM element for OrbitControls & camera framing
  useEffect(() => {
    const activeStage = isFullscreen ? fullscreenStageRef.current : inlineStageRef.current;
    setSandboxViewportElement(activeStage);
  }, [isFullscreen]);

  // Clean up store references on unmount
  useEffect(() => {
    return () => {
      setSandboxViewportElement(null);
      setSandboxFullscreen(false);
      setSandboxActive(false);
    };
  }, []);

  // Manage fullscreen scroll lock, Escape key exit, and progressive native Fullscreen API sync
  useEffect(() => {
    if (!isFullscreen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setScrollLocked(true);

    const requestNativeFullscreen = async () => {
      try {
        if (
          typeof document.documentElement.requestFullscreen === 'function' &&
          !document.fullscreenElement
        ) {
          await document.documentElement.requestFullscreen();
          enteredNativeFullscreenRef.current = true;
        }
      } catch {
        // Fallback cleanly to full-viewport CSS overlay when native fullscreen is unavailable/blocked
        enteredNativeFullscreenRef.current = false;
      }
    };

    void requestNativeFullscreen();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSandboxFullscreen(false);
      }
    };

    const handleFullscreenChange = () => {
      if (enteredNativeFullscreenRef.current && !document.fullscreenElement) {
        enteredNativeFullscreenRef.current = false;
        setSandboxFullscreen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.body.style.overflow = previousOverflow;
      setScrollLocked(false);

      if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
        void document.exitFullscreen().catch(() => {});
      }
      enteredNativeFullscreenRef.current = false;
    };
  }, [isFullscreen]);

  // Detect entering/leaving Sandbox zone cleanly without conflicting with Chapter 00-05 ScrollTrigger
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const isAtDocumentBottom = (): boolean => {
      const docHeight = document.documentElement.scrollHeight;
      return window.scrollY + window.innerHeight >= docHeight - 24;
    };

    const syncBottomActivation = () => {
      if (isAtDocumentBottom() && !scrollState.sandbox.active) {
        setSandboxActive(true);
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 45%',
        end: 'bottom top',
        onEnter: () => setSandboxActive(true),
        onEnterBack: () => setSandboxActive(true),
        onLeaveBack: () => {
          if (!scrollState.sandbox.fullscreen && !isAtDocumentBottom()) {
            setSandboxActive(false);
          }
        },
        onRefresh: syncBottomActivation,
      });
    }, sectionRef);

    window.addEventListener('scroll', syncBottomActivation, { passive: true });
    syncBottomActivation();

    return () => {
      window.removeEventListener('scroll', syncBottomActivation);
      ctx.revert();
    };
  }, []);

  // Support trackpad pinch / Ctrl+Wheel zoom inside inline inspection stage when wheel zoom is off
  useEffect(() => {
    const stageEl = inlineStageRef.current;
    if (!stageEl || isFullscreen) return;

    const handleCtrlWheel = (event: WheelEvent) => {
      if (!event.ctrlKey || wheelZoomEnabled) return;
      event.preventDefault();
      event.stopPropagation();
      setSandboxActive(true);
      requestSandboxZoom(Math.sign(event.deltaY) * 0.45);
    };

    stageEl.addEventListener('wheel', handleCtrlWheel, { passive: false });
    return () => {
      stageEl.removeEventListener('wheel', handleCtrlWheel);
    };
  }, [wheelZoomEnabled, isFullscreen]);

  const ensureSandboxActive = () => {
    if (!scrollState.sandbox.active) {
      setSandboxActive(true);
    }
  };

  const handleExplodeChange = (percent: number) => {
    ensureSandboxActive();
    setExplodePercent(percent);
    setSandboxExplodeFactor(percent / 100);
  };

  const handleWireframeChange = (nextWireframe: boolean) => {
    ensureSandboxActive();
    setWireframe(nextWireframe);
    setSandboxWireframe(nextWireframe);
  };

  const handleHighlightChange = (layer: SandboxHighlightLayer) => {
    ensureSandboxActive();
    setHighlightedLayer(layer);
    setSandboxHighlightedLayer(layer);
  };

  const handleToggleTouchControl = () => {
    ensureSandboxActive();
    const next = !touchControlEnabled;
    setTouchControlEnabled(next);
    setSandboxTouchControlEnabled(next);
  };

  const handleToggleWheelZoom = () => {
    ensureSandboxActive();
    const next = !wheelZoomEnabled;
    setWheelZoomEnabled(next);
    setSandboxWheelZoomEnabled(next);
  };

  const handleToggleFullscreen = () => {
    const next = !isFullscreen;
    if (next) {
      ensureSandboxActive();
      setFullscreenControlsVisible(!isTouchFirst);
    }
    setSandboxFullscreen(next);
  };

  const handleZoomStep = (delta: number) => {
    ensureSandboxActive();
    requestSandboxZoom(delta);
  };

  const handleReset = () => {
    ensureSandboxActive();
    setExplodePercent(Math.round(DEFAULT_SANDBOX_EXPLODE * 100));
    setWireframe(false);
    setHighlightedLayer('all');
    resetSandboxState();
  };

  const handleBackToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setSandboxFullscreen(false);
    setSandboxActive(false);
    scrollToTarget('#hero', { immediate: getPrefersReducedMotion(), offset: 0 });
  };

  const activeLayerMeta =
    sandbox.layerOptions.find((item) => item.id === highlightedLayer) ?? sandbox.layerOptions[0];
  const activeMeshName = activeLayerMeta?.meshName ?? 'ModularCore_Root';
  const isOrbitInteractive =
    isSandboxActive && (!isTouchFirst || touchControlEnabled || isFullscreen);
  const shouldPreventLenis =
    isSandboxActive &&
    (isFullscreen ||
      (isTouchFirst && touchControlEnabled) ||
      (!isTouchFirst && wheelZoomEnabled));

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      aria-labelledby="sandbox-heading"
      className="relative py-14 pb-16 sm:py-16 lg:min-h-screen lg:pt-24 lg:pb-8"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Compact Blueprint Header Row */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="w-fit rounded-lg border border-blueprint-border/50 bg-canvas/85 px-4 py-2.5 backdrop-blur-sm">
            <ChapterHeader chapter={chapter} align="left" headingId="sandbox-heading" />
          </div>

          <div className="inline-flex h-11 w-fit items-center gap-2 rounded border border-blueprint-border bg-surface/85 px-3 font-mono text-[11px] tracking-[0.12em] text-ink-primary sm:h-10">
            <span
              className={`h-2 w-2 rounded-full ${
                isSandboxActive ? 'bg-status-live' : 'bg-accent-primary'
              }`}
              aria-hidden="true"
            />
            <span>
              {isSandboxActive ? 'MANUAL OVERRIDE // ACTIVE' : 'MANUAL OVERRIDE // STANDBY'}
            </span>
          </div>
        </div>

        {/* Mobile Touch-Control Opt-In Bar (keeps vertical scrolling safe by default) */}
        {isTouchFirst && (
          <div className="mt-3 flex flex-col items-stretch justify-between gap-2.5 rounded-lg border border-blueprint-border bg-surface/90 px-3.5 py-2.5 sm:flex-row sm:items-center">
            <span className="font-mono text-[10px] tracking-[0.1em] text-ink-secondary">
              {touchControlEnabled ? sandbox.dragHintMobileActive : sandbox.dragHintMobileLocked}
            </span>
            <button
              type="button"
              aria-pressed={touchControlEnabled}
              onClick={handleToggleTouchControl}
              className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded border px-3 font-mono text-[11px] font-semibold tracking-[0.08em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10 ${
                touchControlEnabled
                  ? 'border-accent-primary bg-accent-primary text-canvas'
                  : 'border-accent-secondary bg-canvas text-accent-secondary hover:bg-surface-elevated'
              }`}
            >
              <Hand className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>
                {touchControlEnabled ? sandbox.disableTouchLabel : sandbox.enableTouchLabel}
              </span>
            </button>
          </div>
        )}

        {/* Inline 3D Inspection Viewport Stage */}
        <SandboxViewportStage
          stageRef={inlineStageRef}
          sandbox={sandbox}
          activeMeshName={activeMeshName}
          isFullscreen={false}
          isTouchFirst={isTouchFirst}
          touchControlEnabled={touchControlEnabled}
          wheelZoomEnabled={wheelZoomEnabled}
          isOrbitInteractive={isOrbitInteractive}
          shouldPreventLenis={shouldPreventLenis}
          onToggleWheelZoom={handleToggleWheelZoom}
          onZoomStep={handleZoomStep}
          onToggleFullscreen={handleToggleFullscreen}
        />

        {/* SCADA Diagnostic Control Console */}
        <SandboxControlPanel
          sandbox={sandbox}
          explodePercent={explodePercent}
          wireframe={wireframe}
          highlightedLayer={highlightedLayer}
          reducedMotion={reducedMotion}
          onExplodeChange={handleExplodeChange}
          onWireframeChange={handleWireframeChange}
          onHighlightChange={handleHighlightChange}
          onReset={handleReset}
        />

        {/* Closing System Footer */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-blueprint-border/70 pt-4 sm:flex-row">
          <p className="tabular-nums-strict font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
            SYS // DIAGNOSTIC_SANDBOX_06 — REV {lastUpdated}
          </p>
          <a
            href="#hero"
            onClick={handleBackToTop}
            className="inline-flex h-11 items-center gap-2 rounded border border-blueprint-border bg-surface/90 px-4 font-mono text-xs tracking-[0.1em] text-ink-primary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary sm:h-10"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>RETURN TO CHAPTER 00</span>
          </a>
        </div>
      </div>

      {/* Fullscreen Sandbox Overlay Portal (sits above elevated L0 Blueprint Grid z-45 & L1 Canvas z-50) */}
      {isFullscreen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen 3D ModularCore Diagnostic Sandbox"
            className="fixed inset-0 z-[60] flex flex-col p-3 sm:p-4"
          >
            <SandboxViewportStage
              stageRef={fullscreenStageRef}
              sandbox={sandbox}
              activeMeshName={activeMeshName}
              isFullscreen
              isTouchFirst={isTouchFirst}
              touchControlEnabled={touchControlEnabled}
              wheelZoomEnabled
              isOrbitInteractive
              shouldPreventLenis
              controlsVisible={fullscreenControlsVisible}
              onToggleControls={() => setFullscreenControlsVisible((prev) => !prev)}
              onToggleWheelZoom={handleToggleWheelZoom}
              onZoomStep={handleZoomStep}
              onToggleFullscreen={handleToggleFullscreen}
            />

            {fullscreenControlsVisible && (
              <div className="mx-auto w-full max-w-6xl shrink-0">
                <SandboxControlPanel
                  sandbox={sandbox}
                  explodePercent={explodePercent}
                  wireframe={wireframe}
                  highlightedLayer={highlightedLayer}
                  reducedMotion={reducedMotion}
                  onExplodeChange={handleExplodeChange}
                  onWireframeChange={handleWireframeChange}
                  onHighlightChange={handleHighlightChange}
                  onReset={handleReset}
                />
              </div>
            )}
          </div>,
          document.body
        )}
    </section>
  );
}
