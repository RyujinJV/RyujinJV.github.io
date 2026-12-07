// @ts-check
import { defineConfig } from 'astro/config';
import AstroPWA from '@vite-pwa/astro';
import sitemap from '@astrojs/sitemap';

// Endereço público previsto (GitHub Pages). Nada é publicado sem autorização.
export default defineConfig({
  site: 'https://ryujinjv.github.io',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en', es: 'es' } },
    }),
    AstroPWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'],
      manifest: {
        name: 'ryujin.dev · João Victor Pires',
        short_name: 'ryujin.dev',
        description: 'Portfólio de João Victor Pires, estudante de Desenvolvimento de Sistemas em formação em DevOps e Cloud.',
        lang: 'pt-BR',
        start_url: '/',
        display: 'standalone',
        background_color: '#0B1430',
        theme_color: '#0B1430',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Sem "fallback" para a 404: páginas que não estão guardadas vêm da internet normalmente.
        navigateFallback: null,
        globPatterns: ['**/*.{html,css,js,svg,png,jpg,webp,woff2}'],
        globIgnores: ['**/*opendyslexic*', '**/*atkinson*', '**/*latin-ext*', '**/_astro/joao*', '**/images/og.jpg', '**/images/og/**', '**/*.pdf', '**/*.vcf'],
        // Fotos e fontes extras são guardadas no aparelho só depois de usadas uma vez.
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: { cacheName: 'paginas', networkTimeoutSeconds: 4, expiration: { maxEntries: 40 } },
          },
          {
            urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/_astro\/.+\.(avif|webp|jpg|png|woff2)$/.test(url.pathname),
            handler: 'CacheFirst',
            options: { cacheName: 'assets', expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
  ],
});
