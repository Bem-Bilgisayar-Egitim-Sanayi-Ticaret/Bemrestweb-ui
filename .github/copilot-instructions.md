<!--
Guidance for AI coding agents working on the Adisyon web UI (Vue 2, Vue CLI)
Keep this short, concrete and specific to this repository.
-->
# Copilot / AI Agent Instructions — adisyonweb-ui

Overview
- This is a Vue 2 SPA scaffolded with Vue CLI (v4.x). It uses Vuex for state, Vue Router for navigation, Bootstrap-Vue and a Composition API plugin.
- Key feature areas live under `src/views/*` (grouped by domain: `adisyon`, `cari`, `siparis`, `sepet`, `urungezgini`).
- API clients are in `src/api/*.js` and network wiring uses the Axios wrapper in `src/libs/axios.js` (also aliased as `@axios`).

Architecture & important files
- Entry: `src/main.js` — global components, plugins, router guard checks `store.getters['auth/GET_AUTHSTATE']` and redirects to `/login` if unauthenticated.
- Router: `src/router/index.js` — lazy-loads views (dynamic imports), uses `meta` fields (`layout`, `pageTitle`, `breadcrumb`) and `history` mode.
- Store: `src/store/index.js` — Vuex modules mounted: `app`, `app-config`, `vertical-menu`, `auth`. Inspect `src/store/auth/auth.js` for auth actions/getters used across app.
- Layouts: `src/layouts/*` and `src/layouts/components` — layouts are selected by route `meta.layout`.
- Global components: `src/global-components.js` — where frequently-used components are registered.
- Styles: core styles in `src/@core/scss/core.scss` and app styles in `src/assets/scss/style.scss` (see `vue.config.js` sass loader includePaths).
- Aliases (webpack): defined in `vue.config.js` — `@themeConfig`, `@core`, `@validations`, `@axios`.

Build / Run / Lint
- Install dependencies: `npm ci` (preferred) or `npm install`.
- Development server: `npm run serve` (runs `vue-cli-service serve`).
- Production build: `npm run build` (runs `vue-cli-service build`).
- Linting: `npm run lint` (uses the repository's ESLint config, Airbnb + plugin-vue).
- Note: `transpileDependencies` includes `vue-echarts` and `resize-detector` in `vue.config.js`.

Conventions & patterns to follow
- Lazy-loading views: the router uses dynamic imports (e.g. `component: () => import('@/views/Home.vue')`) — maintain this for code-splitting.
- Route meta usage: use `meta.layout`, `meta.pageTitle`, and `meta.breadcrumb` for pages. Keep these consistent with existing pages.
- Vuex module namespace access: code often references namespaced getters and actions, e.g. `store.getters['auth/GET_AUTHSTATE']`. Use the same namespaced strings rather than importing module files directly.
- API usage: prefer the existing `src/libs/axios.js` and `src/api/*.js` clients rather than creating ad-hoc axios instances.
- Styling: follow SCSS variable and partial structure under `src/assets/scss/variables` and `src/@core/scss`.
- Language / naming: filenames, routes, and many identifiers use Turkish terms (e.g. `cari`, `siparis`, `adisyon`). Preserve these names when adding routes or views.

Integration points & external deps
- Authentication: JWT helpers live under `auth/jwt` and `src/auth/jwt`. The `auth` Vuex module coordinates authentication state used by `router.beforeEach`.
- Authorization: CASL is included (`@casl/ability`, `@casl/vue`) and an `acl` folder exists under `src/libs` — review before changing permission logic.
- 3rd-party plugins: Bootstrap-Vue, Vuex, Vue Router, Composition API plugin, Toastification and Portal-Vue are initialized in `src/main.js` or `src/libs/*`.

Developer workflows & debugging tips
- If the build fails locally, run `npm run build` to reproduce and inspect the full stacktrace. On Windows PowerShell use:
```
npm ci; npm run build
```
- For hot-reload dev work, use `npm run serve` and open browser to the dev URL shown by the CLI.
- To debug route/auth issues, look at the `router.beforeEach` hook in `src/main.js` and the `auth` store module (`src/store/auth/auth.js`).
- To inspect network calls, open devtools and check code in `src/api/*.js` and `src/libs/axios.js` for interceptors or base URL logic.

What to change (when applicable)
- Prefer small, targeted edits: add route + view pair, update a Vuex module, or add API client wrapper in `src/api`.
- When adding a new view, follow existing directory grouping and lazy-load it in `src/router/index.js` with matching `meta` fields.
- When changing global styles, update the SCSS partials under `src/assets/scss` or `src/@core/scss` and verify both dev and prod builds.

Quick references (examples)
- Router guard: `src/main.js` (auth redirect logic)
- API wrapper: `src/libs/axios.js` and `src/api/*.js`
- Vuex auth module: `src/store/auth/auth.js` (getters: `GET_AUTHSTATE` used in many places)
- Aliases & webpack config: `vue.config.js`

If unclear or blocked
- If a required file is binary or unreadable (e.g., `README.md`), ask the human for the authoritative README content.
- If you need environment-specific secrets or API endpoints, stop and request them instead of hardcoding.

Please review any non-trivial code changes with a human reviewer, especially changes affecting auth, routes, or build config.

---
If you want, I can add more examples from specific files (e.g., `src/store/auth/auth.js`) or include common TODOs for new contributors.
