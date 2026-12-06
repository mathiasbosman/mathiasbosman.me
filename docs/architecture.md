# Architecture

Consult on demand; the always-loaded summary is in `AGENTS.md`.

## Runtime

```
index.html ── inline script: reads localStorage 'theme' / prefers-color-scheme → toggles <html class="dark">
   └─ #app-root ← src/index.tsx (React.StrictMode) ← src/app.tsx
        SiteHeader (nav from config, theme toggle writes localStorage 'theme')
        main#main-content: Hero → Focus → Experience → Projects → Toolbox → About → Contact
        SiteFooter
```

- No routing library and no state management. Navigation uses in-page anchors (`#work`, `#experience`, `#contact`) defined in `portfolioConfig.navigation`.
- `vercel.json` rewrites `/home|about|experiences|projects` to `/`.
- Fonts come from `@fontsource/geist`; there are no other runtime dependencies besides React.

## Content model

`src/models/config/portfolio.config.ts` exports the content types (`NavigationItem`, `ExperienceEntry`, `ProjectEntry`, `ToolboxGroup`, ...) and a single `portfolioConfig` object. Section components import it directly and render from it. Derived values (for example years in software, computed from `CAREER_START_YEAR`) are calculated in the config.

`test/driver/vitest/models/portfolio-config.test.ts` asserts the config's structural invariants: unique navigation targets and non-empty sections.

## Build and deploy

1. `tsc --noEmit` type-checks `src/**` and `test/**`.
2. `vite build` writes to `dist/`.
3. `postbuild` (`scripts/postBuild.cjs`) stamps `<lastmod>` in `dist/sitemap.xml` and copies `index.html` to `404.html`.
4. Vercel builds and deploys: `main` goes to production, each PR gets a preview.

The social preview `public/og-image.jpg` (1200×630) is not part of the build. Its source is `scripts/og-image/template.html`, which mirrors the hero; after changing the hero copy or colours, regenerate it locally with `scripts/og-image/render.sh` (needs Chrome or Chromium and Python 3 with Pillow) and commit the result.

## Testing layers

| Layer      | Location                                                          | Runs in CI        |
| ---------- | ----------------------------------------------------------------- | ----------------- |
| Unit       | `test/driver/vitest/`                                             | PR                |
| Component  | `test/driver/cypress/component/`                                  | PR                |
| App e2e    | `test/driver/cypress/e2e/app/` (happy path, a11y via cypress-axe) | PR                |
| Link check | `test/driver/cypress/e2e/third-party/`                            | PR + monthly cron |

The Cypress project root is `test/driver/cypress` and has its own `tsconfig.json` and Tailwind config for component mounting. E2E expects the site on `http://localhost:9000`.
