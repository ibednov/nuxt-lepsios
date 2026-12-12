export default defineNuxtConfig({
  extends: ['..'],

  lepsiosAnalytics: {
    umamiUrl: process.env.NUXT_PUBLIC_UMAMI_URL || '',
    umamiWebsiteId: process.env.NUXT_PUBLIC_UMAMI_WEBSITE_ID || '',
    glitchtipDsn: process.env.NUXT_PUBLIC_GLITCHTIP_DSN || '',
    environment: process.env.NUXT_PUBLIC_ENVIRONMENT || 'playground',
    release: process.env.NUXT_PUBLIC_RELEASE || 'playground',
    tracesSampleRate: Number(process.env.NUXT_PUBLIC_TRACES_SAMPLE_RATE || '0') || 0,
    enabled: process.env.NUXT_PUBLIC_ENABLED,
  },
})
