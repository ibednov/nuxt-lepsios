# Analytics playground

Minimal Nuxt app that extends this layer. Empty config is a silent no-op.

```bash
pnpm play
```

To send real events (optional, never commit secrets):

```bash
NUXT_PUBLIC_UMAMI_URL=https://umami.example.com \
NUXT_PUBLIC_UMAMI_WEBSITE_ID=your-website-id \
NUXT_PUBLIC_GLITCHTIP_DSN=https://publicKey@glitchtip.example.com/1 \
NUXT_PUBLIC_ENVIRONMENT=playground \
NUXT_PUBLIC_RELEASE=local \
NUXT_PUBLIC_TRACES_SAMPLE_RATE=1 \
pnpm play
```

Open `/` to fire `v-track` / `useAnalytics().track` events, navigate to `/other` for a SPA pageview, and use **throw error** to send an exception to GlitchTip.

License: same [PolyForm Noncommercial License 1.0.0](../LICENSE) as the rest of this repository. Not published to npm.
