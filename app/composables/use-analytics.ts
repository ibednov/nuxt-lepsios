import { getAnalyticsClientConfig, resolveAnalyticsConfig } from '../lib/analytics/config'
import { createAnalytics } from '../lib/analytics/create-analytics'

/**
 * Track custom Umami events. No-op on the server, when config is empty, or when DNT is on.
 *
 * @example
 * const { track } = useAnalytics()
 * track('signup-button', { plan: 'newsletter' })
 */
export const useAnalytics = () => {
  const getConfig = () => {
    const stored = getAnalyticsClientConfig()
    if (stored.enabled || stored.umamiUrl || stored.glitchtipDsn)
      return stored

    try {
      const runtimeConfig = useRuntimeConfig()
      return resolveAnalyticsConfig(runtimeConfig.public)
    }
    catch {
      return stored
    }
  }

  return createAnalytics(getConfig)
}
