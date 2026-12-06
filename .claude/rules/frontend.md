---
paths:
  - 'src/**'
  - 'index.html'
---

# Frontend rules

- Function components with an explicit `ReactElement` return type; default-export section/layout components as existing files do.
- Render content from `portfolioConfig`; add new content fields to its types first, then consume them.
- Tailwind utilities only; every new color needs a `dark:` counterpart. Dark mode is toggled via the `dark` class on `<html>` (bootstrap in `index.html`, toggle in `site-header.tsx`).
- Accessibility: semantic elements, visible focus states, `aria-*` only where semantics fall short. External links open in a new tab with `rel="noreferrer"`; use `components/ui/external-link.tsx` for simple inline links.
- No new runtime dependencies; the bundle is React plus a font.
