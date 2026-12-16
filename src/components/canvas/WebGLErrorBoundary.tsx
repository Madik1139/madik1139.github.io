import { Component, type ReactNode } from 'react';

interface WebGLErrorBoundaryProps {
  readonly fallback: ReactNode;
  readonly children: ReactNode;
}

interface WebGLErrorBoundaryState {
  readonly hasError: boolean;
}

let cachedWebGLSupport: boolean | null = null;

/**
 * Probes WebGL2/WebGL1 availability once per session, caches the result,
 * and immediately releases the probe context so browser WebGL slots are never leaked.
 */
export function detectWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport;
  }

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ??
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });

    if (!gl) {
      cachedWebGLSupport = false;
      return false;
    }

    const loseContextExt = gl.getExtension('WEBGL_lose_context');
    loseContextExt?.loseContext();
    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

/**
 * Catches WebGL initialization, shader compilation, or lazy chunk failures
 * and renders the static blueprint schematic silently without crash banners.
 */
export class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  public override state: WebGLErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(): void {
    // Intentionally silent: falls back seamlessly to StaticBlueprintFallback.
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
