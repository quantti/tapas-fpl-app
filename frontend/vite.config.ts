import { readFileSync } from 'fs';
import path from 'path';

import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import svgr from 'vite-plugin-svgr';

import { getBranding } from './src/config/branding';

const packageJson = JSON.parse(readFileSync('./package.json', 'utf-8'));

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const branding = getBranding(loadEnv(mode, process.cwd(), 'VITE_'));
  const manifest = JSON.stringify({
    ...JSON.parse(readFileSync('./public/site.webmanifest', 'utf-8')),
    name: branding.leagueName,
    short_name: branding.leagueName,
  });
  const title = branding.leagueName
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

  return {
    plugins: [
      react(),
      svgr(),
      {
        name: 'display-names',
        transformIndexHtml: (html) =>
          html.replace('<title>FPL League</title>', () => `<title>${title}</title>`),
        configureServer(server) {
          server.middlewares.use('/site.webmanifest', (_request, response) => {
            response.setHeader('Content-Type', 'application/manifest+json');
            response.end(manifest);
          });
        },
        generateBundle() {
          this.emitFile({ type: 'asset', fileName: 'site.webmanifest', source: manifest });
        },
      },
    ],
    server: {
      proxy: {
        '/api/fpl': {
          target: 'https://tapas-and-tackles.live',
          changeOrigin: true,
        },
      },
    },
    resolve: {
      alias: {
        // Direct folder aliases for clean imports
        components: path.resolve(__dirname, 'src/components'),
        features: path.resolve(__dirname, 'src/features'),
        hooks: path.resolve(__dirname, 'src/hooks'),
        services: path.resolve(__dirname, 'src/services'),
        utils: path.resolve(__dirname, 'src/utils'),
        types: path.resolve(__dirname, 'src/types'),
        constants: path.resolve(__dirname, 'src/constants'),
        assets: path.resolve(__dirname, 'src/assets'),
        // src alias for root-level files like config
        src: path.resolve(__dirname, 'src'),
      },
    },
    css: {
      modules: {
        // Generate scoped class names
        localsConvention: 'camelCase',
        // Pattern for class name generation
        generateScopedName: '[name]__[local]--[hash:base64:5]',
      },
    },
    define: {
      __APP_VERSION__: JSON.stringify(packageJson.version),
    },
  };
});
