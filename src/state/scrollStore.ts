import type { SandboxHighlightLayer, SkillHighlightLayer } from '../data/cvData';

export interface SandboxState {
  active: boolean; // True when visitor is inside Chapter 06 diagnostic sandbox
  fullscreen: boolean; // True when Chapter 06 diagnostic sandbox is expanded fullscreen
  explodeFactor: number; // 0.0 -> 1.0 manual plate separation
  wireframe: boolean; // true = WIREFRAME, false = SOLID
  highlightedLayer: SandboxHighlightLayer; // 'all' | 'frontend' | 'logic' | 'infra' | 'core'
  touchControlEnabled: boolean; // Explicit mobile touch-orbit opt-in (prevents scroll trap)
  wheelZoomEnabled: boolean; // Optional desktop wheel-zoom lock inside inspection viewport
  resetToken: number; // Incremented on RESET ORIENTATION
  zoomDeltaPending: number; // Bounded discrete zoom delta consumed by CameraRig
  viewportElement: HTMLElement | null; // Inspection stage DOM node connected to OrbitControls
}

export interface ScrollState {
  progress: number; // 0.0 -> 1.0 updated continuously by GSAP ScrollTrigger
  activeChapter: number; // 0 -> 6 (discrete HUD sync)
  pointer: { x: number; y: number }; // Normalized -1..1 for subtle 3D tilt
  highlightedLayer: SkillHighlightLayer;
  activeProjectAccent: string; // Hex accent color for Chapter 04 lighting
  heroStageElement: HTMLElement | null; // Chapter 00 reticle DOM node for dynamic desktop centering
  sandbox: SandboxState;
}

export interface ScrollNavigationOptions {
  readonly immediate?: boolean;
  readonly offset?: number;
}

export type ScrollToTargetHandler = (
  target: string | number,
  options?: ScrollNavigationOptions
) => void;

export type ScrollLockHandler = (locked: boolean) => void;
export type ChapterChangeListener = (chapterIndex: number) => void;
export type StoreSignalListener = () => void;

export const DEFAULT_PROJECT_ACCENT = '#F59E0B';
export const DEFAULT_SANDBOX_EXPLODE = 0.35;
export const DEFAULT_SANDBOX_WHEEL_ZOOM = false;

export const scrollState: ScrollState = {
  progress: 0,
  activeChapter: 0,
  pointer: { x: 0, y: 0 },
  highlightedLayer: 'none',
  activeProjectAccent: DEFAULT_PROJECT_ACCENT,
  heroStageElement: null,
  sandbox: {
    active: false,
    fullscreen: false,
    explodeFactor: DEFAULT_SANDBOX_EXPLODE,
    wireframe: false,
    highlightedLayer: 'all',
    touchControlEnabled: false,
    wheelZoomEnabled: DEFAULT_SANDBOX_WHEEL_ZOOM,
    resetToken: 0,
    zoomDeltaPending: 0,
    viewportElement: null,
  },
};

const chapterListeners = new Set<ChapterChangeListener>();
const sandboxConfigListeners = new Set<StoreSignalListener>();
const sandboxInvalidateListeners = new Set<StoreSignalListener>();
const scrollLockListeners = new Set<ScrollLockHandler>();
let activeScrollToHandler: ScrollToTargetHandler | null = null;
let activeScrollLockHandler: ScrollLockHandler | null = null;
let scrollLockedState = false;
let maxChapterIndex = 6;

function emitSandboxConfig(): void {
  for (const listener of sandboxConfigListeners) {
    listener();
  }
}

function emitSandboxInvalidate(): void {
  for (const listener of sandboxInvalidateListeners) {
    listener();
  }
}

export function setMaxChapterIndex(maxIndex: number): void {
  maxChapterIndex = Math.max(0, Math.round(maxIndex));
}

export function setActiveChapter(chapterIndex: number): void {
  const clamped = Math.max(0, Math.min(maxChapterIndex, Math.round(chapterIndex)));
  if (scrollState.activeChapter === clamped) return;

  scrollState.activeChapter = clamped;
  for (const listener of chapterListeners) {
    listener(clamped);
  }
}

export function subscribeActiveChapter(listener: ChapterChangeListener): () => void {
  chapterListeners.add(listener);
  return () => {
    chapterListeners.delete(listener);
  };
}

export function subscribeSandboxConfig(listener: StoreSignalListener): () => void {
  sandboxConfigListeners.add(listener);
  return () => {
    sandboxConfigListeners.delete(listener);
  };
}

export function subscribeSandboxInvalidate(listener: StoreSignalListener): () => void {
  sandboxInvalidateListeners.add(listener);
  return () => {
    sandboxInvalidateListeners.delete(listener);
  };
}

export function setSandboxActive(active: boolean): void {
  if (scrollState.sandbox.active === active) return;
  scrollState.sandbox.active = active;
  if (!active) {
    if (scrollState.sandbox.touchControlEnabled) {
      scrollState.sandbox.touchControlEnabled = false;
    }
    if (scrollState.sandbox.fullscreen) {
      scrollState.sandbox.fullscreen = false;
    }
  }
  emitSandboxConfig();
  emitSandboxInvalidate();
}

export function setSandboxFullscreen(fullscreen: boolean): void {
  if (scrollState.sandbox.fullscreen === fullscreen) return;
  scrollState.sandbox.fullscreen = fullscreen;
  if (fullscreen && !scrollState.sandbox.active) {
    scrollState.sandbox.active = true;
  }
  emitSandboxConfig();
  emitSandboxInvalidate();
}

export function setSandboxExplodeFactor(factor: number): void {
  const clamped = Math.max(0, Math.min(1, factor));
  if (scrollState.sandbox.explodeFactor === clamped) return;
  scrollState.sandbox.explodeFactor = clamped;
  emitSandboxInvalidate();
}

export function setSandboxWireframe(wireframe: boolean): void {
  if (scrollState.sandbox.wireframe === wireframe) return;
  scrollState.sandbox.wireframe = wireframe;
  emitSandboxInvalidate();
}

export function setSandboxHighlightedLayer(layer: SandboxHighlightLayer): void {
  if (scrollState.sandbox.highlightedLayer === layer) return;
  scrollState.sandbox.highlightedLayer = layer;
  emitSandboxInvalidate();
}

export function setSandboxTouchControlEnabled(enabled: boolean): void {
  if (scrollState.sandbox.touchControlEnabled === enabled) return;
  scrollState.sandbox.touchControlEnabled = enabled;
  emitSandboxConfig();
  emitSandboxInvalidate();
}

export function setSandboxWheelZoomEnabled(enabled: boolean): void {
  if (scrollState.sandbox.wheelZoomEnabled === enabled) return;
  scrollState.sandbox.wheelZoomEnabled = enabled;
  emitSandboxConfig();
}

export function setHeroStageElement(element: HTMLElement | null): void {
  scrollState.heroStageElement = element;
}

export function setSandboxViewportElement(element: HTMLElement | null): void {
  if (scrollState.sandbox.viewportElement === element) return;
  scrollState.sandbox.viewportElement = element;
  emitSandboxConfig();
}

export function requestSandboxZoom(delta: number): void {
  scrollState.sandbox.zoomDeltaPending += delta;
  emitSandboxInvalidate();
}

export function resetSandboxState(): void {
  scrollState.sandbox.explodeFactor = DEFAULT_SANDBOX_EXPLODE;
  scrollState.sandbox.wireframe = false;
  scrollState.sandbox.highlightedLayer = 'all';
  scrollState.sandbox.zoomDeltaPending = 0;
  scrollState.sandbox.resetToken += 1;
  emitSandboxConfig();
  emitSandboxInvalidate();
}

export function setHighlightedLayer(layer: SkillHighlightLayer): void {
  scrollState.highlightedLayer = layer;
}

export function setActiveProjectAccent(hexColor: string): void {
  scrollState.activeProjectAccent = hexColor || DEFAULT_PROJECT_ACCENT;
}

export function registerScrollToHandler(handler: ScrollToTargetHandler | null): void {
  activeScrollToHandler = handler;
}

export function registerScrollLockHandler(handler: ScrollLockHandler | null): void {
  activeScrollLockHandler = handler;
}

export function subscribeScrollLock(listener: ScrollLockHandler): () => void {
  scrollLockListeners.add(listener);
  return () => {
    scrollLockListeners.delete(listener);
  };
}

export function isScrollLocked(): boolean {
  return scrollLockedState;
}

export function setScrollLocked(locked: boolean): void {
  scrollLockedState = locked;
  activeScrollLockHandler?.(locked);
  for (const listener of scrollLockListeners) {
    listener(locked);
  }
}

export function resolveDefaultScrollOffset(target: string | number): number {
  if (typeof target !== 'string' || target === '#hero') return 0;
  if (target === '#projects' && typeof window !== 'undefined' && window.innerWidth >= 1024) {
    return 0;
  }

  const header = typeof document !== 'undefined' ? document.querySelector('header') : null;
  if (!header) return 0;

  const headerHeight = Math.round(header.getBoundingClientRect().height);
  // Sections carry 96px top padding (py-24); offset ensures eyebrow clears the sticky 2-row mobile header cleanly.
  return Math.min(0, -(headerHeight - 48));
}

export function scrollToTarget(
  target: string | number,
  options?: ScrollNavigationOptions
): void {
  if (typeof target === 'string' && target !== '#sandbox') {
    setSandboxActive(false);
  }

  const resolvedOffset = options?.offset ?? resolveDefaultScrollOffset(target);
  const resolvedOptions: ScrollNavigationOptions = {
    ...options,
    offset: resolvedOffset,
  };

  if (activeScrollToHandler) {
    activeScrollToHandler(target, resolvedOptions);
    return;
  }

  // Fallback when Lenis is inactive (e.g. reduced motion or before mount)
  const behavior: ScrollBehavior = resolvedOptions.immediate ? 'auto' : 'smooth';
  if (typeof target === 'number') {
    window.scrollTo({ top: target + resolvedOffset, behavior });
    return;
  }

  const element = document.querySelector<HTMLElement>(target);
  if (!element) return;

  const flowTarget =
    element.parentElement?.classList.contains('pin-spacer') ? element.parentElement : element;
  const top = flowTarget.getBoundingClientRect().top + window.scrollY + resolvedOffset;
  window.scrollTo({ top: Math.max(0, top), behavior });
}
