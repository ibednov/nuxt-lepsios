import type { App, Plugin } from 'vue'
import type { LepsiosAnalyticsConfig } from './types'
import { resolveAnalyticsConfig, setAnalyticsClientConfig } from './config'
import { createTrackDirective } from './directive'
import { injectUmamiScript } from './umami'

export interface LepsiosAnalyticsVueOptions extends LepsiosAnalyticsConfig {
  autoTrack?: boolean
}

/**
 * Plain Vue plugin for Vite apps. Nuxt uses the layer client plugin instead.
 */
export const createLepsiosAnalyticsPlugin = (
  options: LepsiosAnalyticsVueOptions = {},
): Plugin => ({
  install(app: App) {
    const config = resolveAnalyticsConfig({}, options)
    setAnalyticsClientConfig(config)
    app.directive('track', createTrackDirective())
    injectUmamiScript(config, { autoTrack: options.autoTrack !== false })
  },
})
