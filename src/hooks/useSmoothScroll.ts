import { useEffect, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { ChapterMeta } from '../data/cvData';
import {
  registerScrollLockHandler,
  registerScrollToHandler,
  scrollState,
  setActiveChapter,
  setMaxChapterIndex,
  type ScrollNavigationOptions,
} from '../state/scrollStore';

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

const mechanicalEaseOut = (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t));

interface ChapterAnchor {
  readonly index: number;
  readonly targetProgress: number;
  readonly element: HTMLElement;
  scrollY: number;
}

interface ProgressStop {
  readonly scrollY: number;
  readonly progress: number;
}

function resolveFlowElement(element: HTMLElement): HTMLElement {
  const parent = element.parentElement;
  if (parent && parent.classList.contains('pin-spacer')) {
    return parent;
  }
  return element;
}

function getDocumentTop(element: HTMLElement): number {
  const flowEl = resolveFlowElement(element);
  return flowEl.getBoundingClientRect().top + window.scrollY;
}

function computeNormalizedProgress(
  currentScrollY: number,
  maxScrollY: number,
  stops: readonly ProgressStop[]
): number {
  if (maxScrollY <= 0) return 0;
  if (stops.length < 2) return clamp01(currentScrollY / maxScrollY);

  const first = stops[0];
  const last = stops[stops.length - 1];
  if (!first || !last) return clamp01(currentScrollY / maxScrollY);

  if (currentScrollY <= first.scrollY) return first.progress;
  if (currentScrollY >= last.scrollY) return last.progress;

  for (let i = 0; i < stops.length - 1; i++) {
    const start = stops[i];
    const end = stops[i + 1];
    if (!start || !end) continue;

    if (currentScrollY >= start.scrollY && currentScrollY <= end.scrollY) {
      const span = end.scrollY - start.scrollY;
      if (span <= 0.5) return end.progress;
      const localT = (currentScrollY - start.scrollY) / span;
      return clamp01(start.progress + (end.progress - start.progress) * localT);
    }
  }

  return clamp01(currentScrollY / maxScrollY);
}

function resolveActiveChapter(
  currentScrollY: number,
  maxScrollY: number,
  viewportHeight: number,
  anchors: readonly ChapterAnchor[]
): number {
  if (maxScrollY > 0 && currentScrollY >= maxScrollY - 12 && anchors.length > 0) {
    return anchors[anchors.length - 1]?.index ?? 0;
  }

  const probeY = viewportHeight * 0.42;
  let active = 0;

  for (const anchor of anchors) {
    const top = resolveFlowElement(anchor.element).getBoundingClientRect().top;
    if (top <= probeY) {
      active = anchor.index;
    }
  }

  return active;
}

/**
 * Synchronizes Lenis smooth scroll with GSAP ScrollTrigger and writes
 * 60fps scroll progress + normalized pointer coordinates into scrollStore
 * without triggering React re-renders.
 *
 * When `reducedMotion` is true, Lenis smooth scroll and pointer parallax
 * are disabled while native scroll still updates active chapter HUD state.
 */
export function useSmoothScroll(
  chapters: readonly ChapterMeta[],
  reducedMotion: boolean
): void {
  const chaptersStructureKey = chapters
    .map((chapter) => `${chapter.id}:${chapter.scrollTarget}`)
    .join('|');

  const stableChapters = useMemo(
    () =>
      chaptersStructureKey
        .split('|')
        .filter(Boolean)
        .map((entry) => {
          const [id = '', rawTarget = '0'] = entry.split(':');
          return { id, scrollTarget: Number(rawTarget) };
        }),
    [chaptersStructureKey]
  );

  useEffect(() => {
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    const setupLenis = () => {
      if (reducedMotion || lenis) return;

      const instance = new Lenis({
        duration: 1.15,
        easing: mechanicalEaseOut,
        smoothWheel: true,
        touchMultiplier: 1.15,
      });

      document.documentElement.classList.add('lenis', 'lenis-smooth');

      instance.on('scroll', ScrollTrigger.update);

      const onTick = (time: number) => {
        instance.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      lenis = instance;
      tickerCallback = onTick;

      registerScrollToHandler(
        (target: string | number, options?: ScrollNavigationOptions) => {
          const offset = options?.offset ?? 0;
          const immediate = Boolean(options?.immediate);

          if (typeof target === 'number') {
            instance.scrollTo(target, { offset, immediate, duration: 1.15 });
            return;
          }

          const element = document.querySelector<HTMLElement>(target);
          if (!element) return;

          const flowTarget = resolveFlowElement(element);
          instance.scrollTo(flowTarget, { offset, immediate, duration: 1.15 });
        }
      );

      registerScrollLockHandler((locked: boolean) => {
        if (locked) {
          instance.stop();
        } else {
          instance.start();
        }
      });
    };

    const teardownLenis = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
      registerScrollToHandler(null);
      registerScrollLockHandler(null);
    };

    if (reducedMotion) {
      scrollState.pointer.x = 0;
      scrollState.pointer.y = 0;
    } else {
      setupLenis();
    }

    setMaxChapterIndex(Math.max(0, stableChapters.length - 1));

    const anchors: ChapterAnchor[] = [];
    stableChapters.forEach((chapter, index) => {
      const element = document.getElementById(chapter.id);
      if (element) {
        anchors.push({
          index,
          targetProgress: chapter.scrollTarget,
          element,
          scrollY: 0,
        });
      }
    });

    let progressStops: ProgressStop[] = [];

    const recalculateAnchors = () => {
      const maxScrollY = ScrollTrigger.maxScroll(window);
      const nextStops: ProgressStop[] = [];
      let previousStopY = 0;

      anchors.forEach((anchor, idx) => {
        if (idx === 0) {
          anchor.scrollY = 0;
          nextStops.push({ scrollY: 0, progress: anchor.targetProgress });
          previousStopY = 0;
          return;
        }

        const flowEl = resolveFlowElement(anchor.element);
        const rectTop = getDocumentTop(anchor.element);
        const clampedTop = Math.max(previousStopY + 1, Math.min(rectTop, maxScrollY));
        anchor.scrollY = clampedTop;

        if (idx === anchors.length - 1) {
          const finalY = Math.max(previousStopY + 1, maxScrollY);
          nextStops.push({ scrollY: finalY, progress: anchor.targetProgress });
          previousStopY = finalY;
          return;
        }

        nextStops.push({ scrollY: clampedTop, progress: anchor.targetProgress });
        previousStopY = clampedTop;

        // Hold Chapter 04 progress gently across a pinned section's travel span
        // so 3D camera & project accent stay locked until the section unpins.
        if (flowEl !== anchor.element) {
          const pinTravel = Math.max(0, flowEl.offsetHeight - anchor.element.offsetHeight);
          if (pinTravel > 10) {
            const unpinY = Math.max(
              previousStopY + 1,
              Math.min(clampedTop + pinTravel, maxScrollY - 1)
            );
            const holdProgress = Math.min(0.86, anchor.targetProgress + 0.04);
            nextStops.push({ scrollY: unpinY, progress: holdProgress });
            previousStopY = unpinY;
          }
        }
      });

      progressStops = nextStops;
    };

    const syncScrollState = () => {
      const maxScrollY = ScrollTrigger.maxScroll(window);
      const currentY = window.scrollY;
      scrollState.progress = computeNormalizedProgress(currentY, maxScrollY, progressStops);
      setActiveChapter(resolveActiveChapter(currentY, maxScrollY, window.innerHeight, anchors));
    };

    const handleGlobalRefresh = () => {
      recalculateAnchors();
      syncScrollState();
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onRefresh: handleGlobalRefresh,
        onUpdate: () => {
          syncScrollState();
        },
      });
    });

    ScrollTrigger.addEventListener('refresh', handleGlobalRefresh);

    // Ensure initial measurement after sibling ScrollTriggers (e.g., ProjectsSection pin) mount
    const refreshRaf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    // Re-sync anchors and scroll progress after viewport resizes (e.g. crossing 1024px pin breakpoint)
    let windowResizeTimer: number | null = null;
    const handleWindowResize = () => {
      if (windowResizeTimer !== null) {
        window.clearTimeout(windowResizeTimer);
      }
      windowResizeTimer = window.setTimeout(() => {
        windowResizeTimer = null;
        ScrollTrigger.refresh();
        handleGlobalRefresh();
      }, 120);
    };
    window.addEventListener('resize', handleWindowResize, { passive: true });

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== 'mouse') return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);
      scrollState.pointer.x = Math.max(-1, Math.min(1, nx));
      scrollState.pointer.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      scrollState.pointer.x = 0;
      scrollState.pointer.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    // Refresh anchors when main content height shifts (e.g. Experience accordion expand/collapse)
    const mainElement = document.querySelector('main');
    let resizeRaf: number | null = null;
    let resetRefreshRaf: number | null = null;
    let isRefreshing = false;
    let lastMainHeight = mainElement ? Math.round(mainElement.getBoundingClientRect().height) : 0;

    const triggerSafeRefresh = () => {
      if (isRefreshing) return;
      isRefreshing = true;
      ScrollTrigger.refresh();

      if (resetRefreshRaf !== null) {
        window.cancelAnimationFrame(resetRefreshRaf);
      }
      resetRefreshRaf = window.requestAnimationFrame(() => {
        resetRefreshRaf = null;
        if (mainElement) {
          lastMainHeight = Math.round(mainElement.getBoundingClientRect().height);
        }
        isRefreshing = false;
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainElement
        ? new ResizeObserver(() => {
            if (isRefreshing) return;
            const nextHeight = Math.round(mainElement.getBoundingClientRect().height);
            if (Math.abs(nextHeight - lastMainHeight) < 2) return;
            lastMainHeight = nextHeight;

            if (resizeRaf !== null) {
              window.cancelAnimationFrame(resizeRaf);
            }
            resizeRaf = window.requestAnimationFrame(() => {
              resizeRaf = null;
              triggerSafeRefresh();
            });
          })
        : null;

    if (resizeObserver && mainElement) {
      resizeObserver.observe(mainElement);
    }

    return () => {
      window.cancelAnimationFrame(refreshRaf);
      if (windowResizeTimer !== null) {
        window.clearTimeout(windowResizeTimer);
      }
      if (resizeRaf !== null) {
        window.cancelAnimationFrame(resizeRaf);
      }
      if (resetRefreshRaf !== null) {
        window.cancelAnimationFrame(resetRefreshRaf);
      }
      window.removeEventListener('resize', handleWindowResize);
      ScrollTrigger.removeEventListener('refresh', handleGlobalRefresh);
      resizeObserver?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      ctx.revert();
      teardownLenis();
    };
  }, [stableChapters, reducedMotion]);
}
