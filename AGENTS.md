# Agent instructions

Shared, tool-independent instructions for AI coding agents. Keep this file short; detail lives in `docs/`.

## Project

Personal portfolio site: a static single-page app (React 18, TypeScript strict, Vite 6, Tailwind 3). No backend, no database, no API. Deployed by Vercel (`main` → production, PRs → preview).

## Repository map

| Path                                           | Purpose                                                                      |
| ---------------------------------------------- | ---------------------------------------------------------------------------- |
| `src/models/config/portfolio.config.ts`        | Structured content (lists, links, stats) and its types                       |
| `src/components/sections/`                     | One component per page section, rendered in order by `app.tsx`               |
| `src/components/layout/`, `src/components/ui/` | Header/footer/container and small shared UI                                  |
| `index.html`                                   | Shell, meta tags, inline theme bootstrap (dark mode)                         |
| `scripts/postBuild.cjs`                        | Updates sitemap `<lastmod>` and copies `index.html` to `404.html` in `dist/` |
| `test/driver/vitest/`                          | Unit tests (Vitest)                                                          |
| `test/driver/cypress/`                         | Component tests (`component/`) and e2e (`e2e/app`, `e2e/third-party`)        |
| `.github/workflows/`                           | CI: lint on push; unit, component, e2e and link check on PRs                 |

Architecture details: `docs/architecture.md`.

## Commands

- `npm run dev`: dev server on port 9000 (the script flag overrides `SERVER_PORT` in `vite.config.ts`)
- `npm run build`: `tsc --noEmit` + `vite build` + post-build script
- `npm run lint`: ESLint (legacy `.eslintrc.json`, ESLint 8) + Prettier check
- `npm run test:unit`: Vitest
- `npm run test:component`: Cypress component tests
- `npm run test:e2e:app`: app e2e; needs a running server on port 9000
- `npm run test:e2e`: also runs the third-party link check, which hits the network

## Conventions

- Use the path aliases `@/`, `@assets/`, `@components/`, `@models/`; imports include the `.tsx`/`.ts` extension.
- Type-only imports use `import type` (enforced). No `console` (enforced).
- Structured or repeated content (lists, links, stats) belongs in `portfolio.config.ts`; one-off prose (headings, paragraphs) lives inline in its section component.
- Styling is Tailwind utility classes; dark mode is class-based (`dark:` variants).
- Follow existing patterns; prefer the smallest complete change. No unrelated refactors, speculative abstractions or new dependencies without a clear need.
- `tsconfig.json` includes `test/**`, so tests are type-checked by `npm run build`.

## Verification

Run only the checks relevant to the change and report which ran:

| Change                           | Checks                                   |
| -------------------------------- | ---------------------------------------- |
| Content in `portfolio.config.ts` | `npm run test:unit`, `npm run lint`      |
| Component or styling             | `npm run lint`, `npm run test:component` |
| Types, build or config           | `npm run build`, `npm run lint`          |
| Page flow or accessibility       | `npm run test:e2e:app` (with dev server) |

Do not run `npm run test:e2e` (network link check) unless the change concerns outgoing links.

## Exploration

Skip `node_modules/`, `dist/`, `coverage/`, `.vite/`, `.idea/`, `package-lock.json` and binary assets in `public/` and `src/assets/images/` unless the task concerns them.
Start from the files named in the task; read nearby components and tests only when they affect the change. Do not map the whole repository for a localized task.

## Security

- Never read or print secrets (`.env*`, keys, tokens). The repo has none; keep it that way.
- Ask before installing dependencies, mutating git state, or sending data to external services.
