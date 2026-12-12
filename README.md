# nuxt-lepsios

Shared Nuxt 4 integration layer for app shell, Nuxt composables, and Nuxt configuration.
Reusable Vue UI primitives and assets live in [`@lepsios/vue`](https://github.com/ibednov/vue-lepsios).

## Variants

- Default (Wishimi): rounded, brand tokens
- `term` / `term-chip` (site / macOS window): IBM-mono chrome, `--lepsios-term-*`
- **Landing palette** (opt-in): dark ink/paper marketing look, `--gp-*`

Button, Badge, Toggle and other UI primitives are provided by `@lepsios/vue`. Import its optional `term.css` or `cosy.css` assets from the app when using those variants.

## Admin UI kit

Admin presentation primitives live in [`@lepsios/vue`](https://github.com/ibednov/vue-lepsios) as `AdminShell`, `AdminPage`, `AdminPageHeader`, `AdminMetricGrid`, `AdminDataTable` / `AdminDataGrid`, `AdminEmptyState`, `AdminFormDrawer`, `AdminRowActions`.

Nuxt products depend on `@lepsios/vue` themselves (this layer must not import it). Keep Nuxt auto-import names with thin product wrappers if needed, e.g. `SharedUiAdminShell` → `AdminShell`.

## macOS window

Use `MacosWindow` from `@lepsios/vue`, and import `@lepsios/vue/assets/css/term.css` in the consuming app.

## Landing palette (opt-in)

Не подключается автоматически — чтобы Wishimi и другие приложения не перекрашивались.

**Только цвета / утилиты:**

```css
@import "tailwindcss";
@import "@lepsios/vue/assets/css/landing.css";
```

Даёт: `--gp-paper`, `--gp-ink`, `--gp-accent`, glow/type/reveal утилиты, `.landing-wide-container`.

**Палитра + примитивы:**

| Компонент / API | Назначение |
|---|---|
| `useScrollReveal(target)` | IntersectionObserver reveal |
| `SharedUiRotatingText` | смена фраз (`phrases`, `paused`) |
| `SharedUiGlowCard` | карточка со свечением (`glow`, `media`) |
| `SharedUiFaqDetails` | FAQ на native `details` (`items`) |

```vue
<RotatingText :phrases="['platforms', 'cabinets']" />
<GlowCard glow="violet" media="bars">…</GlowCard>
<FaqDetails :items="[{ question: '…', answer: '…' }]" />
```

## Consume

```ts
extends: [process.env.NUXT_LEPSIOS]
alias: { '~/lib': '#layers/lepsios/app/lib' }
```

```bash
# local
NUXT_LEPSIOS=../../_shared/nuxt-lepsios

# remote
NUXT_LEPSIOS=github:ibednov/nuxt-lepsios#master
```

## Landing brutal (light, opt-in)

Master-style light ink/paper palette:

```css
@import "@lepsios/vue/assets/css/landing-brutal.css";
```

Dark marketing palette remains in `landing.css`.

## Landing shared blocks

| Component | Props |
|---|---|
| `SharedUiBrowserWindow` | `os: 'macos'\|'windows'`, `url`, `expanded`; slots `tabs`, `url`, default |
| `SharedUiBrutalChip` | `icon`, `label` |
| `SharedUiBrutalCard` | `color: 'white'\|'dark'`, `active`, `index`, `tag`, `title`, `subtitle`, `description`, `items` |
| `SharedUiTagCloud` | `items[{id,label,description?}]`, `moreLabel` |
| `SharedUiFaqDetails` | `items`, `color`, `numbered` |

## Audio notifications

Shared UI alert WAVs live in the layer (MIT, royalty-free). Do **not** copy them into product apps.

| Path | Content |
|---|---|
| `app/assets/audio/audio-notifications/positive/` | success / milestone / start alerts |
| `app/assets/audio/audio-notifications/negative/` | error / drop / timeout alerts |
| `app/assets/audio/audio-notifications/LICENSE` | MIT |
| `app/assets/audio/audio-notifications/README.MD` | per-file acoustic notes |

**Import from a consuming Nuxt app** (layer name `lepsios`):

```ts
import alertUrl from '#layers/lepsios/app/assets/audio/audio-notifications/positive/cardioPulse_alert.wav'

const audio = new Audio(alertUrl)
await audio.play()
```

Examples:

- positive: `boxingBell_alert.wav`, `cardioPulse_alert.wav`, `zenGong_alert.wav`, …
- negative: `negative_buzzerError_alert.wav`, `negative_flatline_alert.wav`, …

Wishimi chat message alert uses `positive/cardioPulse_alert.wav`.

## Content helpers

| API | Notes |
|---|---|
| `useMarkdown()` | markdown-it + shiki (github light/dark) |
| `utils/date` | dayjs helpers (`formatDate`, `formatDateOnlyBasedOnLocale`, …) |
| `SharedUiToc` + `SharedUiTocItem` | TOC drawer from `body.toc.links` |
| `plugins/ssr-width` | `provideSSRWidth(1024)` for SSR breakpoints |

## Analytics (Umami) and telemetry (GlitchTip)

Opt-in. Empty config is a silent no-op (no script, no SDK, no errors). Do not hardcode URLs or keys.

One line in the consuming app `nuxt.config`:

```ts
export default defineNuxtConfig({
  extends: [process.env.NUXT_LEPSIOS],
  lepsiosAnalytics: {
    umamiUrl: process.env.NUXT_PUBLIC_UMAMI_URL,
    umamiWebsiteId: process.env.NUXT_PUBLIC_UMAMI_WEBSITE_ID,
    glitchtipDsn: process.env.NUXT_PUBLIC_GLITCHTIP_DSN,
    environment: process.env.NUXT_PUBLIC_ENVIRONMENT,
    release: process.env.NUXT_PUBLIC_RELEASE,
    tracesSampleRate: 0.1,
    enabled: true,
  },
})
```

The same keys are copied to `runtimeConfig.public` (`umamiUrl`, `umamiWebsiteId`, `glitchtipDsn`, `environment`, `release`, `tracesSampleRate`, `enabled`) and nested under `runtimeConfig.public.lepsiosAnalytics`, so env overrides such as `NUXT_PUBLIC_UMAMI_URL` work.

| API | Notes |
|---|---|
| `useAnalytics().track(name, data?)` | Custom Umami event. No-op on the server, when DNT/GPC is on, or when Umami is not configured |
| `v-track="'event-name'"` | Click → `track('event-name')` |
| `v-track="{ name, data }"` | Click → `track(name, data)` |
| Umami script | Injected with `data-website-id`, `data-host-url`, `data-auto-track`, `data-do-not-track`. SPA navigations are recorded via `vue-router` `afterEach` |
| GlitchTip | `@sentry/vue` in a client plugin: DSN, environment, release, tracesSampleRate. `beforeSend` strips email, IP and user data |

Core (`app/lib/analytics`) is Vue-only: `createAnalytics()`, `vTrack` / `createTrackDirective()`, `createLepsiosAnalyticsPlugin()` for Vite apps. Nuxt wires it through the layer module and `app/plugins/analytics.client.ts`.

Playground: `pnpm play` — see [playground/README.md](playground/README.md). Tests: `pnpm test`. This package is not published to npm.

## Package boundary (2026-10)

`nuxt-lepsios` must **not** depend on `@lepsios/vue` for UI. Product apps provide Vue primitives through their own `@lepsios/vue` dependency, or keep product-specific UI in the app. This layer does not ship a second copy of Vue UI components or design CSS.

## License

[PolyForm Noncommercial License 1.0.0](LICENSE). Free for noncommercial use; commercial use requires the author's written permission — contact via [alexbednov.dev](https://alexbednov.dev). See [CONTRIBUTING.md](CONTRIBUTING.md).
