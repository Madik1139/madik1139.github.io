import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, TouchEvent } from 'react';
import type { PhotoRevealConfig } from '../../data/cvData';
import { hasPublicAsset } from '../../data/assetPaths';
import { BlueprintPortraitFallback, RealPortraitFallback } from './PhotoFallbackVisuals';

interface PhotoRevealLensProps {
  readonly config: PhotoRevealConfig;
}

interface LensCSSProperties extends CSSProperties {
  '--lens-x'?: string;
  '--lens-y'?: string;
  '--lens-r'?: string;
}

type RevealMode = 'blueprint' | 'real';

const LENS_RADIUS_PX = 96;

const INITIAL_LENS_STYLE: LensCSSProperties = {
  '--lens-x': '50%',
  '--lens-y': '50%',
  '--lens-r': '0px',
};

export function PhotoRevealLens({ config }: PhotoRevealLensProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);

  const [mode, setMode] = useState<RevealMode>('blueprint');
  const [isScanning, setIsScanning] = useState(false);
  const [blueprintMissing, setBlueprintMissing] = useState<boolean>(
    () => !hasPublicAsset(config.blueprintImageUrl)
  );
  const [realMissing, setRealMissing] = useState<boolean>(
    () => !hasPublicAsset(config.realImageUrl)
  );

  useEffect(() => {
    setBlueprintMissing(!hasPublicAsset(config.blueprintImageUrl));
    setRealMissing(!hasPublicAsset(config.realImageUrl));
  }, [config.blueprintImageUrl, config.realImageUrl]);

  const flushLensCoords = useCallback(() => {
    rafIdRef.current = null;
    const stage = stageRef.current;
    const coords = pendingCoordsRef.current;
    if (!stage || !coords) return;

    stage.style.setProperty('--lens-x', `${coords.x}px`);
    stage.style.setProperty('--lens-y', `${coords.y}px`);
  }, []);

  const scheduleCoords = useCallback(
    (clientX: number, clientY: number) => {
      const stage = stageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      const clampedX = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const clampedY = Math.max(0, Math.min(rect.height, clientY - rect.top));

      pendingCoordsRef.current = { x: clampedX, y: clampedY };
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(flushLensCoords);
      }
    },
    [flushLensCoords]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (mode === 'real') {
      stage.style.setProperty('--lens-r', '150%');
    } else if (isScanning) {
      stage.style.setProperty('--lens-r', `${LENS_RADIUS_PX}px`);
    } else {
      stage.style.setProperty('--lens-r', '0px');
    }
  }, [mode, isScanning]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    if (mode !== 'blueprint') return;
    scheduleCoords(event.clientX, event.clientY);
    setIsScanning(true);
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (mode !== 'blueprint') return;
    scheduleCoords(event.clientX, event.clientY);
    if (!isScanning) {
      setIsScanning(true);
    }
  };

  const handleMouseLeave = () => {
    setIsScanning(false);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (mode !== 'blueprint') return;
    const touch = event.touches[0];
    if (!touch) return;
    scheduleCoords(touch.clientX, touch.clientY);
    setIsScanning(true);
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (mode !== 'blueprint') return;
    const touch = event.touches[0];
    if (!touch) return;
    scheduleCoords(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = () => {
    setIsScanning(false);
  };

  const showReticle = mode === 'blueprint' && isScanning;

  return (
    <div className="blueprint-card relative overflow-hidden rounded-lg p-3">
      {/* Corner brackets */}
      <span className="pointer-events-none absolute top-0 left-0 z-10 h-4 w-4 border-t-2 border-l-2 border-accent-primary" />
      <span className="pointer-events-none absolute top-0 right-0 z-10 h-4 w-4 border-t-2 border-r-2 border-accent-primary" />
      <span className="pointer-events-none absolute bottom-0 left-0 z-10 h-4 w-4 border-b-2 border-l-2 border-accent-primary" />
      <span className="pointer-events-none absolute right-0 bottom-0 z-10 h-4 w-4 border-r-2 border-b-2 border-accent-primary" />

      {/* 4:5 Interactive Stage */}
      <div
        ref={stageRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={INITIAL_LENS_STYLE}
        className={`relative aspect-[4/5] w-full select-none overflow-hidden rounded border border-blueprint-border bg-surface ${
          mode === 'blueprint' ? 'touch-pan-y cursor-crosshair' : 'touch-auto'
        }`}
      >
        {/* Base Layer: Blueprint / Alter-Ego */}
        <div className="absolute inset-0">
          {!blueprintMissing ? (
            <img
              src={config.blueprintImageUrl}
              alt={config.alt}
              draggable={false}
              onError={() => setBlueprintMissing(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <BlueprintPortraitFallback />
          )}
        </div>

        {/* Reveal Layer: Real Photo clipped via circular lens */}
        <div className="photo-reveal-clip pointer-events-none absolute inset-0">
          {!realMissing ? (
            <img
              src={config.realImageUrl}
              alt=""
              aria-hidden="true"
              draggable={false}
              onError={() => setRealMissing(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <RealPortraitFallback />
          )}
        </div>

        {/* Optical Scan Reticle Ring */}
        <div
          aria-hidden="true"
          style={{
            left: 'var(--lens-x, 50%)',
            top: 'var(--lens-y, 50%)',
            width: `${LENS_RADIUS_PX * 2}px`,
            height: `${LENS_RADIUS_PX * 2}px`,
          }}
          className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-blueprint-active transition-opacity duration-200 ease-mechanical ${
            showReticle ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-primary" />
          <span className="absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-primary" />
          <span className="absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-accent-primary" />
          <span className="absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-accent-primary" />

          <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-blueprint-active bg-canvas/90 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] text-accent-primary">
            {config.scanLabel}
          </span>
        </div>

        {/* Bottom HUD Strip + Explicit Toggle */}
        <div
          onMouseEnter={() => setIsScanning(false)}
          onMouseMove={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
          onTouchMove={(event) => event.stopPropagation()}
          className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-center gap-2 rounded border border-blueprint-border bg-canvas/90 px-2.5 py-1.5 backdrop-blur-sm xl:justify-between"
        >
          <span className="hidden truncate font-mono text-[10px] font-medium tracking-[0.14em] text-accent-primary xl:inline">
            {config.scanLabel}
          </span>

          <div
            role="group"
            aria-label="Portrait display mode"
            className="inline-flex shrink-0 items-center rounded border border-blueprint-border bg-surface p-0.5 font-mono text-[11px] tracking-[0.12em] lg:text-[10px]"
          >
            <button
              type="button"
              aria-pressed={mode === 'blueprint'}
              onClick={() => setMode('blueprint')}
              className={`inline-flex min-h-[44px] items-center rounded-sm px-3 py-2 transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary lg:min-h-0 lg:px-2.5 lg:py-1 ${
                mode === 'blueprint'
                  ? 'bg-accent-primary font-semibold text-canvas'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {config.toggleLabels.blueprint}
            </button>
            <button
              type="button"
              aria-pressed={mode === 'real'}
              onClick={() => {
                setMode('real');
                setIsScanning(false);
              }}
              className={`inline-flex min-h-[44px] items-center rounded-sm px-3 py-2 transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary lg:min-h-0 lg:px-2.5 lg:py-1 ${
                mode === 'real'
                  ? 'bg-accent-primary font-semibold text-canvas'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {config.toggleLabels.real}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
