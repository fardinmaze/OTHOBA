export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', 'pinia-plugin-persistedstate/nuxt', '@nuxtjs/i18n', '@nuxt/image', '@nuxt/fonts'],
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css', '~/assets/css/motion.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  // Cookies (the module default) are too small for designs.
  piniaPluginPersistedstate: { storage: 'localStorage' },
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'bn',
    locales: [
      { code: 'en', language: 'en', name: 'EN', file: 'en.json' },
      { code: 'bn', language: 'bn', name: 'বাংলা', file: 'bn.json' },
    ],
    detectBrowserLanguage: false,
  },
  fonts: {
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [300, 500, 600], styles: ['normal', 'italic'], global: true },
      { name: 'Jost', provider: 'google', weights: [400, 500], global: true },
      // Stand in for Li Alinur Bihongo wherever its files are not deployed.
      { name: 'Noto Serif Bengali', provider: 'google', weights: [400, 500], subsets: ['bengali'], global: true },
      { name: 'Hind Siliguri', provider: 'google', weights: [400, 500], subsets: ['bengali'], global: true },
    ],
  },
  routeRules: {
    '/gallery/design/**': { ssr: false },
    '/bag': { ssr: false },
    '/checkout/**': { ssr: false },
    '/account/**': { ssr: false },
    '/en/gallery/design/**': { ssr: false },
    '/en/bag': { ssr: false },
    '/en/checkout/**': { ssr: false },
    '/en/account/**': { ssr: false },
    // Bangla used to live under /bn; keep shared links working.
    '/bn': { redirect: '/' },
    '/bn/**': { redirect: '/**' },
  },
  app: { head: { title: 'OTHOBA', link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
    { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/brand/icon-192.png' },
    { rel: 'apple-touch-icon', href: '/brand/icon-180.png' },
  ] } },
})
