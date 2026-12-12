import {
  injectUmamiScript,
  isDoNotTrackEnabled,
  resolveAnalyticsConfig,
  setAnalyticsClientConfig,
  trackUmamiPageview,
  vTrack,
} from '../lib/analytics'
import { initGlitchtip } from '../lib/analytics/glitchtip'

export default defineNuxtPlugin({
  name: 'lepsios-analytics',
  async setup(nuxtApp) {
    const runtimeConfig = useRuntimeConfig()
    const config = resolveAnalyticsConfig(runtimeConfig.public)
    setAnalyticsClientConfig(config)

    nuxtApp.vueApp.directive('track', vTrack)

    if (import.meta.server || !config.enabled)
      return

    const router = useRouter()

    if (!isDoNotTrackEnabled()) {
      injectUmamiScript(config, { autoTrack: true })

      let lastTrackedPath = router.currentRoute.value.fullPath
      router.afterEach((to) => {
        const path = to.fullPath
        if (!path || path === lastTrackedPath)
          return
        lastTrackedPath = path
        trackUmamiPageview(config, path)
      })
    }

    await initGlitchtip(config, {
      app: nuxtApp.vueApp,
      router,
    })
  },
})
