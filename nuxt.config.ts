// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    server: {
      allowedHosts: [
        'clothing-negate-fantastic.ngrok-free.dev',
        '.ngrok-free.dev',
        '.ngrok-free.app',
        '.ngrok.io',
      ],
    },
  },
  hooks: {
    'pages:extend'(pages) {
      // Temporarily disable non-homepage routes; remove a path below to re-enable it
      const disabledRoutes = new Set([
        '/services',
        '/about',
        '/contact-us',
        '/privacy-policy',
      ])
      for (let i = pages.length - 1; i >= 0; i--) {
        if (pages[i]?.path && disabledRoutes.has(pages[i]!.path)) {
          pages.splice(i, 1)
        }
      }
    },
  },
  hooks: {
    'pages:extend'(pages) {
      // Temporarily disable non-homepage routes; remove a path below to re-enable it
      const disabledRoutes = new Set([
        '/services',
        '/about',
        '/contact-us',
        '/privacy-policy',
      ])
      for (let i = pages.length - 1; i >= 0; i--) {
        if (pages[i]?.path && disabledRoutes.has(pages[i]!.path)) {
          pages.splice(i, 1)
        }
      }
    },
  },
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cal+Sans&family=Inter:ital,opsz,wght@0,14..32,400..700;1,14..32,400..700&display=swap',
        },
      ],
    },
  },
})
