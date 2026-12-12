<script setup lang="ts">
const { track, isEnabled } = useAnalytics()
const runtimeConfig = useRuntimeConfig()

const nested = computed(() => {
  const pub = runtimeConfig.public as {
    lepsiosAnalytics?: {
      umamiUrl?: string
      umamiWebsiteId?: string
      glitchtipDsn?: string
      environment?: string
      release?: string
      enabled?: boolean | string
    }
    umamiUrl?: string
    umamiWebsiteId?: string
    glitchtipDsn?: string
    environment?: string
    release?: string
    enabled?: boolean | string
  }
  return pub.lepsiosAnalytics ?? pub
})

const umamiConfigured = computed(() => Boolean(nested.value.umamiUrl && nested.value.umamiWebsiteId))
const glitchtipConfigured = computed(() => Boolean(nested.value.glitchtipDsn))
const trackObject = { name: 'playground-data', data: { source: 'directive' } }

const log = ref<string[]>([])
const pushLog = (line: string) => {
  log.value = [`${new Date().toISOString()} ${line}`, ...log.value].slice(0, 20)
}

const wrapUmami = () => {
  const tracker = (window as Window & { umami?: { track?: (...args: unknown[]) => unknown } }).umami
  if (!tracker || typeof tracker.track !== 'function' || (tracker as { __lepsiosWrapped?: boolean }).__lepsiosWrapped)
    return
  const original = tracker.track.bind(tracker)
  const wrapped = ((...args: unknown[]) => {
    pushLog(`umami.track ${JSON.stringify(args)}`)
    return original(...args)
  }) as typeof tracker.track & { __lepsiosWrapped?: boolean }
  wrapped.__lepsiosWrapped = true
  tracker.track = wrapped
  ;(tracker as { __lepsiosWrapped?: boolean }).__lepsiosWrapped = true
}

onMounted(() => {
  wrapUmami()
  const timer = window.setInterval(wrapUmami, 250)
  onBeforeUnmount(() => window.clearInterval(timer))
  pushLog(isEnabled() ? 'umami ready (or waiting for script)' : 'umami no-op (empty config, DNT, or disabled)')
})

const trackFromComposable = () => {
  track('playground-composable', { source: 'button' })
  pushLog('called useAnalytics().track("playground-composable")')
}

const boom = () => {
  pushLog('throwing playground GlitchTip test error')
  throw new Error('playground: glitchtip test error')
}
</script>

<template>
    <main class="playground">
        <h1>lepsios analytics playground</h1>
        <p>
            Empty config is a silent no-op. Set
            <code>NUXT_PUBLIC_UMAMI_URL</code>,
            <code>NUXT_PUBLIC_UMAMI_WEBSITE_ID</code>
            and
            <code>NUXT_PUBLIC_GLITCHTIP_DSN</code>
            to send real events.
        </p>

        <section>
            <h2>Status</h2>
            <ul>
                <li>enabled: {{ nested.enabled }}</li>
                <li>umami configured: {{ umamiConfigured }}</li>
                <li>glitchtip configured: {{ glitchtipConfigured }}</li>
                <li>environment: {{ nested.environment || '—' }}</li>
                <li>release: {{ nested.release || '—' }}</li>
            </ul>
        </section>

        <section>
            <h2>Events</h2>
            <p>
                <button
                    v-track="'playground-click'"
                    type="button"
                >
                    v-track="'playground-click'"
                </button>
                <button
                    v-track="trackObject"
                    type="button"
                >
                    v-track object
                </button>
                <button
                    type="button"
                    @click="trackFromComposable"
                >
                    useAnalytics().track
                </button>
            </p>
            <p>
                <NuxtLink to="/other">
                    SPA navigate to /other
                </NuxtLink>
            </p>
        </section>

        <section>
            <h2>Error</h2>
            <button
                type="button"
                @click="boom"
            >
                throw error (GlitchTip)
            </button>
        </section>

        <section>
            <h2>Local event log</h2>
            <pre>{{ log.join('\n') || 'no wrapped umami.track calls yet' }}</pre>
        </section>
    </main>
</template>

<style scoped>
.playground {
    font-family: ui-sans-serif, system-ui, sans-serif;
    max-width: 48rem;
    margin: 2rem auto;
    padding: 0 1rem;
    line-height: 1.5;
}
button,
a {
    margin-right: 0.5rem;
    margin-bottom: 0.5rem;
}
pre {
    background: #111;
    color: #eee;
    padding: 1rem;
    overflow: auto;
    min-height: 6rem;
}
</style>
