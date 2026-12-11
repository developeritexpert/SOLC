// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    server: {
      allowedHosts: [
        '.ngrok-free.dev',
        '.ngrok-free.app',
        '.ngrok.io',
        '.solc--webp'
      ],
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'Sons of Liberty Construction | Industrial General Contractor',
      meta: [
        {
          name: 'description',
          content:
            'Sons of Liberty Construction (SOLC) self-performs structural steel, process piping, civil, and fabrication for mission-critical industrial facilities.',
        },
      ],
      link: [
        {
          rel: 'preload',
          href: '/fonts/cal-sans-regular.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
        {
          rel: 'preload',
          href: '/fonts/inter-var.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ],
    },
  },
})
