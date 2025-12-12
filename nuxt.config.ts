export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      failOnError: false,
    },
  },

  app: {
    // baseURL: '/webtest/practice_shuri/Nuxt-microCMS/check/',
    // baseURL: '/webtest/practice_shuri/Nuxt-microCMS/kakuninn/',
    // buildAssetsDir: '_nuxt/',
    head: {
      link: [
        {rel: 'icon', href: './favicon.ico'},
      ],
      htmlAttrs: {
        lang: 'ja',
      },
    },
  },

  modules: ['nuxt-microcms-module'],

  microCMS: {
    serviceDomain: process.env.NUXT_MICROCMS_SERVICE_DOMAIN,
    apiKey: process.env.NUXT_MICROCMS_API_KEY
  },


  css: [
    '@/assets/style.css',
    '@/assets/ress.css',
  ],
})
