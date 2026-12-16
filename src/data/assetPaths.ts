import { publicAssets } from 'virtual:public-assets';

function getNormalizedBase(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

/**
 * Prefixes any `public/` asset path with `import.meta.env.BASE_URL` so both
 * root domains ('/') and sub-path GitHub Pages deployments resolve cleanly.
 */
export function withBase(assetPath: string): string {
  const normalizedBase = getNormalizedBase();
  const normalizedPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Checks whether a static asset exists in `public/` at build/dev time.
 * Accepts either a relative `public/` path (e.g. 'models/modular-core.glb')
 * or a base-prefixed URL returned by `withBase(...)`.
 */
export function hasPublicAsset(urlOrPath: string): boolean {
  const normalizedBase = getNormalizedBase();
  let relative = urlOrPath;

  if (relative.startsWith(normalizedBase)) {
    relative = relative.slice(normalizedBase.length);
  }
  relative = relative.replace(/^\/+/, '');

  return publicAssets.has(relative);
}
