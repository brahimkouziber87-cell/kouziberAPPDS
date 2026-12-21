import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'prof-kouziber-logo.svg',
          'doc2app-academic-logo.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'منصة الهندسة البيداغوجية والتقويم - الرياضيات',
          short_name: 'رياضيات',
          description: 'منصة رقمية متكاملة لإعداد الفروض المحروسة والمنزلية والتقويمات التشخيصية لمادة الرياضيات وفق المنهاج المغربي.',
          theme_color: '#090d16',
          background_color: '#090d16',
          display: 'standalone',
          display_override: ['window-controls-overlay', 'standalone', 'minimal-ui'],
          orientation: 'any',
          start_url: '/',
          scope: '/',
          categories: ['education', 'productivity', 'utilities'],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 16 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-offline-cache',
                expiration: {
                  maxEntries: 60,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'cdn-math-katex-cache',
                expiration: {
                  maxEntries: 40,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname || process.cwd(), '.'),
      },
    },
    build: {
      chunkSizeWarningLimit: 4000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("src/data/curriculum")) {
              return "curriculum-db";
            }
            if (
              id.includes("src/data/dedicatedExercises") ||
              id.includes("src/data/aefeDedicatedExercises")
            ) {
              return "dedicated-exercises-db";
            }
            if (
              id.includes("src/data/kouziberAuthenticCoursSeriesBank") ||
              id.includes("src/data/kouziberLettresWorkbookBank")
            ) {
              return "cours-workbooks-db";
            }
            if (id.includes("src/utils/ficheGenerator")) {
              return "engine-fiche";
            }
            if (
              id.includes("src/utils/docGenerator") ||
              id.includes("src/utils/kouziberAuthenticExamEngine") ||
              id.includes("src/utils/kouziberCoursAndSeriesEngine") ||
              id.includes("src/utils/kouziberLettresWorkbookEngine") ||
              id.includes("src/utils/parametricCorrections") ||
              id.includes("src/utils/correctionGenerator")
            ) {
              return "engine-doc-generators";
            }
            if (id.includes("src/utils/pdfExporter") || id.includes("src/utils/evaluationGridExporter")) {
              return "engine-exporters";
            }
            if (id.includes("src/utils/importedExamSimulator") || id.includes("src/utils/advancedPedagogicalTools")) {
              return "engine-pedagogy";
            }
            if (id.includes("src/components/PrintablePreview")) {
              return "printable-preview-shell";
            }
            if (id.includes("src/components/SpecMatrix2DInspectorCard")) {
              return "spec-matrix-card";
            }
            if (id.includes("src/components/TopNavigationHeader")) {
              return "top-nav-header";
            }
            if (id.includes("node_modules/dompurify")) {
              return "vendor-dompurify";
            }
            if (id.includes("node_modules/mathjs")) {
              return "vendor-mathjs";
            }
            if (id.includes("node_modules/katex")) {
              return "vendor-katex";
            }
            if (id.includes("node_modules/pdfjs-dist")) {
              return "vendor-pdfjs";
            }
            if (id.includes("node_modules/jspdf") || id.includes("node_modules/jszip") || id.includes("node_modules/html-to-image")) {
              return "vendor-pdf-export";
            }
            if (id.includes("node_modules/motion") || id.includes("node_modules/framer-motion")) {
              return "vendor-motion";
            }
            if (id.includes("node_modules/lucide-react")) {
              return "vendor-icons";
            }
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
