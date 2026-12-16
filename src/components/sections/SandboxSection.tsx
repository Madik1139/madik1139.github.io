import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Hand, Lock, Move3d, Unlock, ZoomIn, ZoomOut } from 'lucide-react';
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
  setSandboxHighlightedLayer,
  setSandboxTouchControlEnabled,
  setSandboxViewportElement,
  setSandboxWheelZoomEnabled,
  setSandboxWireframe,
  subscribeSandboxConfig,
} from '../../state/scrollStore';
import { ChapterHeader } from './ChapterHeader';
import { SandboxControlPanel } from './SandboxControlPanel';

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
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [isSandboxActive, setIsSandboxActiveState] = useState<boolean>(
    scrollState.sandbox.active
  );
  const [explodePercent, setExplodePercent] = useState<number>(
    Math.round(DEFAULT_SANDBOX_EXPLODE * 100)
  );
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [highlightedLayer, setHighlightedLayer] = useState<SandboxHighlightLayer>('all');
  const [touchControlEnabled, setTouchControlEnabled] = useState<boolean>(false);
  const [wheelZoomEnabled, setWheelZoomEnabled] = useState<boolean>(false);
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

  // Sync discrete store flags back to local button state (e.g. when leaving sandbox resets touch control)
  useEffect(() => {
    return subscribeSandboxConfig(() => {
      setIsSandboxActiveState(scrollState.sandbox.active);
      setTouchControlEnabled(scrollState.sandbox.touchControlEnabled);
      setWheelZoomEnabled(scrollState.sandbox.wheelZoomEnabled);
    });
  }, []);

  // Register inspection viewport DOM element for OrbitControls
  useEffect(() => {
    const stageEl = stageRef.current;
    setSandboxViewportElement(stageEl);
    return () => {
      setSandboxViewportElement(null);
      setSandboxActive(false);
    };
  }, []);

  // Detect entering/leaving Sandbox zone cleanly without conflicting with Chapter 00-05 ScrollTrigger
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 58%',
        end: 'bottom top',
        onEnter: () => setSandboxActive(true),
        onEnterBack: () => setSandboxActive(true),
        onLeaveBack: () => setSandboxActive(false),
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Support trackpad pinch / Ctrl+Wheel zoom inside inspection stage even when scroll-safe mode is active
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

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
  }, [wheelZoomEnabled]);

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
    setSandboxActive(false);
    scrollToTarget('#hero', { immediate: getPrefersReducedMotion(), offset: 0 });
  };

  const activeLayerMeta =
    sandbox.layerOptions.find((item) => item.id === highlightedLayer) ?? sandbox.layerOptions[0];
  const isOrbitInteractive = isSandboxActive && (!isTouchFirst || touchControlEnabled);
  const shouldPreventLenis = (isTouchFirst && touchControlEnabled) || (!isTouchFirst && wheelZoomEnabled);

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      aria-labelledby="sandbox-heading"
      className="relative py-16 pb-20 sm:py-20 lg:min-h-[calc(100vh-4rem)] lg:py-16 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-10">
        {/* Compact Blueprint Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="w-fit rounded-lg border border-blueprint-border/50 bg-canvas/85 px-4 py-3 backdrop-blur-sm">
            <ChapterHeader chapter={chapter} align="left" headingId="sandbox-heading" />
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded border border-blueprint-border bg-surface/85 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-ink-primary">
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
          <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-blueprint-border bg-surface/90 px-3.5 py-2.5">
            <span className="font-mono text-[10px] tracking-[0.1em] text-ink-secondary">
              {touchControlEnabled ? sandbox.dragHintMobileActive : sandbox.dragHintMobileLocked}
            </span>
            <button
              type="button"
              aria-pressed={touchControlEnabled}
              onClick={handleToggleTouchControl}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded border px-3 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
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

        {/* 3D Inspection Viewport Stage (transparent center reveals persistent L1 WebGL canvas) */}
        <div
          ref={stageRef}
          data-lenis-prevent={shouldPreventLenis ? '' : undefined}
          role="region"
          aria-label="Interactive 3D ModularCore inspection viewport"
          className={`relative mt-4 h-[290px] select-none rounded-lg border bg-transparent transition-colors duration-200 sm:h-[360px] lg:h-[390px] ${
            isOrbitInteractive
              ? 'cursor-grab border-blueprint-active active:cursor-grabbing'
              : 'border-blueprint-border'
          }`}
          style={{ touchAction: isTouchFirst && !touchControlEnabled ? 'pan-y' : undefined }}
        >
          {/* Corner Brackets */}
          <span className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-accent-primary" />
          <span className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-accent-primary" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-accent-primary" />
          <span className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-accent-primary" />

          {/* Subtle Reticle Midpoint Ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-secondary/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-secondary/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-accent-secondary/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-accent-secondary/50"
          />

          {/* Top-Left Stage Label */}
          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded border border-blueprint-border bg-canvas/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-accent-secondary backdrop-blur-sm">
            <Move3d className="h-3.5 w-3.5 text-accent-primary" strokeWidth={1.5} />
            <span className="hidden sm:inline">{sandbox.stageLabel}</span>
            <span className="sm:hidden">CORE_INSPECTOR</span>
          </div>

          {/* Top-Right Bounded Zoom Controls (stop propagation so buttons never initiate orbit drag) */}
          <div
            className="absolute top-3 right-3 flex items-center gap-1.5"
            onPointerDown={(event) => event.stopPropagation()}
          >
            {!isTouchFirst && (
              <button
                type="button"
                aria-pressed={wheelZoomEnabled}
                onClick={handleToggleWheelZoom}
                title="Lock mouse wheel inside viewport for 3D zoom (keeps page scroll safe when off)"
                className={`inline-flex h-8 items-center gap-1.5 rounded border px-2.5 font-mono text-[10px] tracking-[0.1em] backdrop-blur-sm transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
                  wheelZoomEnabled
                    ? 'border-accent-primary bg-accent-primary/20 text-accent-primary'
                    : 'border-blueprint-border bg-canvas/80 text-ink-secondary hover:border-blueprint-active hover:text-ink-primary'
                }`}
              >
                {wheelZoomEnabled ? (
                  <Lock className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Unlock className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                )}
                <span>{wheelZoomEnabled ? 'WHEEL ZOOM: ON' : 'WHEEL ZOOM: OFF'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleZoomStep(0.65)}
              aria-label="Zoom out 3D core"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-blueprint-border bg-canvas/80 text-ink-secondary backdrop-blur-sm transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary"
            >
              <ZoomOut className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleZoomStep(-0.65)}
              aria-label="Zoom in 3D core"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-blueprint-border bg-canvas/80 text-ink-secondary backdrop-blur-sm transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary"
            >
              <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Telemetry Strip inside Stage Frame */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em]">
            <span className="rounded border border-blueprint-border/80 bg-canvas/80 px-2.5 py-1 text-ink-secondary backdrop-blur-sm">
              {isTouchFirst
                ? touchControlEnabled
                  ? '3D TOUCH ORBIT ACTIVE'
                  : 'SCROLL SAFE VIEWPORT'
                : sandbox.dragHintDesktop}
            </span>
            <span className="rounded border border-blueprint-border/80 bg-canvas/80 px-2.5 py-1 text-accent-primary backdrop-blur-sm">
              TARGET // {activeLayerMeta?.meshName ?? 'ModularCore_Root'}
            </span>
          </div>
        </div>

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
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-blueprint-border/70 pt-5 sm:flex-row">
          <p className="tabular-nums-strict font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
            SYS // DIAGNOSTIC_SANDBOX_06 — REV {lastUpdated}
          </p>
          <a
            href="#hero"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 rounded border border-blueprint-border bg-surface/90 px-3.5 py-2 font-mono text-xs tracking-[0.1em] text-ink-primary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>RETURN TO CHAPTER 00</span>
          </a>
        </div>
      </div>
    </section>
  );
}
