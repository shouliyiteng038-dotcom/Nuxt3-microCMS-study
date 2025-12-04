// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['nuxt-microcms-module'],

  microCMS: {
    serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN,
    apiKey: process.env.MICROCMS_API_KEY
  },

  app: {
    head: {
      link: [
        {rel: 'icon', href: '/favicon.ico'},
      ],
      htmlAttrs: {
        lang: 'ja',
      },
    },
  },
  css: [
    '@/assets/style.css',
    '@/assets/ress.css',
  ],
})
