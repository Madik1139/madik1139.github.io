import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const PUBLIC_ASSETS_VIRTUAL_ID = 'virtual:public-assets';
const RESOLVED_PUBLIC_ASSETS_ID = `\0${PUBLIC_ASSETS_VIRTUAL_ID}`;

function collectPublicAssetPaths(publicDir: string): string[] {
  if (!fs.existsSync(publicDir)) return [];

  const collected: string[] = [];

  const walk = (currentDir: string, prefix: string) => {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const fullPath = path.join(currentDir, entry.name);
      const relativePosix = prefix ? `${prefix}/${entry.name}` : entry.name;

      if (entry.isDirectory()) {
        walk(fullPath, relativePosix);
      } else if (entry.isFile()) {
        collected.push(relativePosix);
      }
    }
  };

  walk(publicDir, '');
  return collected.sort();
}

/**
 * Exposes a lightweight compile/dev-time manifest of files present in `public/`
 * without importing files from `public/` directly (which Vite forbids on build).
 * Allows optional assets (modular-core.glb, .webp photos) to fall back cleanly
 * with zero 404 requests in the Network tab.
 */
function publicAssetManifestPlugin(): Plugin {
  let publicDir = path.resolve(process.cwd(), 'public');

  return {
    name: 'public-asset-manifest',
    configResolved(config) {
      publicDir = config.publicDir;
    },
    resolveId(id) {
      if (id === PUBLIC_ASSETS_VIRTUAL_ID) {
        return RESOLVED_PUBLIC_ASSETS_ID;
      }
      return null;
    },
    load(id) {
      if (id !== RESOLVED_PUBLIC_ASSETS_ID) return null;
      const assets = collectPublicAssetPaths(publicDir);
      return `export const publicAssets = new Set(${JSON.stringify(assets)});\n`;
    },
    configureServer(server) {
      const resolvedPublicDir = path.resolve(publicDir);
      server.watcher.add(resolvedPublicDir);

      const isInsidePublicDir = (filePath: string): boolean => {
        const resolvedFile = path.resolve(filePath);
        const rel =
          process.platform === 'win32'
            ? path.relative(resolvedPublicDir.toLowerCase(), resolvedFile.toLowerCase())
            : path.relative(resolvedPublicDir, resolvedFile);
        return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
      };

      const invalidateManifest = (filePath: string) => {
        if (!isInsidePublicDir(filePath)) return;

        const mod = server.moduleGraph.getModuleById(RESOLVED_PUBLIC_ASSETS_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', invalidateManifest);
      server.watcher.on('unlink', invalidateManifest);
    },
  };
}

// Root domain GitHub Pages repository (https://madik1139.github.io/) uses base '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), publicAssetManifestPlugin()],
  build: {
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('vite/preload-helper') || id.includes('commonjsHelpers')) {
            return 'vendor-react';
          }
          if (!id.includes('node_modules')) return undefined;
          if (
            id.includes('react-dom') ||
            /[/\\]react[/\\]/.test(id) ||
            /[/\\]scheduler[/\\]/.test(id)
          ) {
            return 'vendor-react';
          }
          if (id.includes('gsap') || id.includes('lenis')) {
            return 'vendor-motion';
          }
          if (id.includes('@react-three') || id.includes('three-stdlib')) {
            return 'vendor-r3f';
          }
          if (/[/\\]three[/\\]/.test(id)) {
            return 'vendor-three';
          }
          return undefined;
        },
      },
    },
  },
});
