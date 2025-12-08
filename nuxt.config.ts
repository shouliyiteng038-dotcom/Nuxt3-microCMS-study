export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['nuxt-microcms-module'],

  microCMS: {
    serviceDomain: process.env.NUXT_MICROCMS_SERVICE_DOMAIN,
    apiKey: process.env.NUXT_MICROCMS_API_KEY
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
