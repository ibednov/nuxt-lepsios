import type { LepsiosAnalyticsConfig } from '../app/lib/analytics/types'
import { defineNuxtModule } from '@nuxt/kit'
import { asNumber, asString } from '../app/lib/analytics/config'

export type ModuleOptions = LepsiosAnalyticsConfig

const assignPublicString = (
  publicRuntime: Record<string, unknown>,
  key: string,
  fallback: string,
): void => {
  const current = asString(publicRuntime[key])
  publicRuntime[key] = current || fallback
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'lepsios-analytics',
    configKey: 'lepsiosAnalytics',
  },
  defaults: {
    umamiUrl: '',
    umamiWebsiteId: '',
    glitchtipDsn: '',
    environment: '',
    release: '',
    tracesSampleRate: 0,
    enabled: undefined,
  },
  setup(options, nuxt) {
    const publicRuntime = nuxt.options.runtimeConfig.public as Record<string, unknown>
    const existing = (publicRuntime.lepsiosAnalytics ?? {}) as LepsiosAnalyticsConfig

    const resolved: LepsiosAnalyticsConfig = {
      umamiUrl: asString(existing.umamiUrl) || asString(options.umamiUrl),
      umamiWebsiteId: asString(existing.umamiWebsiteId) || asString(options.umamiWebsiteId),
      glitchtipDsn: asString(existing.glitchtipDsn) || asString(options.glitchtipDsn),
      environment: asString(existing.environment) || asString(options.environment),
      release: asString(existing.release) || asString(options.release),
      tracesSampleRate: asNumber(
        existing.tracesSampleRate ?? options.tracesSampleRate,
        0,
      ),
      enabled: existing.enabled ?? options.enabled,
    }

    publicRuntime.lepsiosAnalytics = resolved

    assignPublicString(publicRuntime, 'umamiUrl', asString(resolved.umamiUrl))
    assignPublicString(publicRuntime, 'umamiWebsiteId', asString(resolved.umamiWebsiteId))
    assignPublicString(publicRuntime, 'glitchtipDsn', asString(resolved.glitchtipDsn))
    assignPublicString(publicRuntime, 'environment', asString(resolved.environment))
    assignPublicString(publicRuntime, 'release', asString(resolved.release))

    publicRuntime.tracesSampleRate ??= resolved.tracesSampleRate ?? 0

    if (publicRuntime.enabled == null && resolved.enabled != null)
      publicRuntime.enabled = resolved.enabled
  },
})

declare module '@nuxt/schema' {
  interface PublicRuntimeConfig {
    lepsiosAnalytics: LepsiosAnalyticsConfig
    umamiUrl: string
    umamiWebsiteId: string
    glitchtipDsn: string
    environment: string
    release: string
    tracesSampleRate: number | string
    enabled?: boolean | string
  }
}

declare module 'nuxt/schema' {
  interface PublicRuntimeConfig {
    lepsiosAnalytics: LepsiosAnalyticsConfig
    umamiUrl: string
    umamiWebsiteId: string
    glitchtipDsn: string
    environment: string
    release: string
    tracesSampleRate: number | string
    enabled?: boolean | string
  }
}
