// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  app: {
    head: {
      titleTemplate: '%s - Lambert Home',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          hid: 'description',
          name: 'description',
          content: 'Lambert Home - Providing care, education, and hope for orphaned children in Vietnam',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  modules: ['@nuxt/ui', '@nuxtjs/i18n', '@nuxt/image', 'nuxt-viewport'],

  i18n: {
    locales: [
      { code: 'en', language: 'en-US', file: 'en-US.ts', name: 'English' },
      { code: 'vi', language: 'vi-VN', file: 'vi-VN.ts', name: 'Tiếng Việt' },
    ],
    defaultLocale: 'en',
  },

  image: {
    provider: 'cloudinary',
    cloudinary: {
      baseURL: 'https://res.cloudinary.com/asianna/image/upload',
    },
  },

  css: ['~/assets/css/main.css'],

  future: {
    compatibilityVersion: 4,
  },

  compatibilityDate: '2024-11-27',
});
