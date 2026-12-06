---
name: update-portfolio
description: Update portfolio content (experience, projects, toolbox, about, hero stats, navigation) in portfolio.config.ts and verify it.
disable-model-invocation: true
argument-hint: <what to add or change>
---

# Update portfolio content

Request: $ARGUMENTS

1. Read only the relevant part of `src/models/config/portfolio.config.ts` (types at the top, then the target key). Do not read section components unless a new field must be rendered.
2. Apply the change in the existing style: same field order, tone, tense and length as neighbouring entries. When adding a new current role, ask whether the previous entry's `current: true` should be removed.
3. If a new field is needed, add it to the interface, render it in the matching `src/components/sections/*-section.tsx`, and add a `dark:` variant for any new color.
4. Changed or added links: confirm the URL with the user if it was not given; never invent URLs.
5. Verify: `npm run test:unit` and `npm run lint`. If a component changed, also `npm run test:component`.
6. Report the changed entries and the checks that ran. Do not commit.
