---
paths:
  - 'test/**'
---

# Testing rules

- Unit tests (Vitest): `test/driver/vitest/<area>/`, named `*.test.ts` (e.g. `models/portfolio-config.test.ts`).
- Component tests (Cypress): `test/driver/cypress/component/<area>/<name>.cy.tsx`.
- App e2e: `test/driver/cypress/e2e/app/`; the third-party link check stays isolated in `e2e/third-party/`.
- Assert behaviour and structure, not copy text that changes with content edits.
- Run the narrowest suite that covers the change; never the network link check for routine edits.
