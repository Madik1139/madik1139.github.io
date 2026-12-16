import type { SkillHighlightLayer } from '../data/cvData';

export interface ScrollState {
  progress: number; // 0.0 -> 1.0 updated continuously by GSAP ScrollTrigger
  activeChapter: number; // 0 -> 5 (discrete HUD sync)
  pointer: { x: number; y: number }; // Normalized -1..1 for subtle 3D tilt
  highlightedLayer: SkillHighlightLayer;
  activeProjectAccent: string; // Hex accent color for Chapter 04 lighting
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

export const DEFAULT_PROJECT_ACCENT = '#F59E0B';

export const scrollState: ScrollState = {
  progress: 0,
  activeChapter: 0,
  pointer: { x: 0, y: 0 },
  highlightedLayer: 'none',
  activeProjectAccent: DEFAULT_PROJECT_ACCENT,
};

const chapterListeners = new Set<ChapterChangeListener>();
let activeScrollToHandler: ScrollToTargetHandler | null = null;
let activeScrollLockHandler: ScrollLockHandler | null = null;

export function setActiveChapter(chapterIndex: number): void {
  const clamped = Math.max(0, Math.min(5, Math.round(chapterIndex)));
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

export function setScrollLocked(locked: boolean): void {
  activeScrollLockHandler?.(locked);
}

export function scrollToTarget(
  target: string | number,
  options?: ScrollNavigationOptions
): void {
  if (activeScrollToHandler) {
    activeScrollToHandler(target, options);
    return;
  }

  // Fallback when Lenis is inactive (e.g. reduced motion or before mount)
  const behavior: ScrollBehavior = options?.immediate ? 'auto' : 'smooth';
  if (typeof target === 'number') {
    window.scrollTo({ top: target + (options?.offset ?? 0), behavior });
    return;
  }

  const element = document.querySelector<HTMLElement>(target);
  if (!element) return;

  const flowTarget =
    element.parentElement?.classList.contains('pin-spacer') ? element.parentElement : element;
  const top = flowTarget.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
  window.scrollTo({ top: Math.max(0, top), behavior });
}
