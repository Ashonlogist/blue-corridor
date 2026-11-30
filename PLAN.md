# Blue Corridor — build plan

## Purpose

A static, evidence-first React site for the Ankobra Blue Corridor student research and civic project. It publishes curated research, an illustrative site-selection model, Phase 0 decision gates, learning resources, moderated community voices, and private Netlify Forms intake. It must never invent measurements or publish unmoderated personal submissions.

## Architecture

- **Framework:** React 18 + TypeScript strict + Vite, React Router, Tailwind CSS.
- **Data:** Typed JSON in `src/data`, parsed through Zod schemas in `src/types` and exposed by one typed loader in `src/lib/data.ts`. No database or backend. Build fails on invalid data.
- **Forms:** Hidden static HTML form copies in `index.html`; React submits URL-encoded POSTs to `/` for Netlify Forms. Browser-side Zod validation, cooldown, honeypot. Approved JSON is manual only.
- **Charts:** Recharts, lazy-loaded at route level. Charts use seed figures only and show source links plus verification badges.
- **Explorer:** Pure functions in `src/lib/scoring.ts`: hard filters, weighted score, Dijkstra routing, seeded sensitivity simulation. Unit-tested and deterministic. SVG schematic only; no invented geography.
- **Quality:** ESLint (+ jsx-a11y), Prettier, Vitest + React Testing Library, GitHub Actions, Netlify SPA redirect. CSS-variable light/dark theme, reduced-motion support, landmarks, keyboard-visible states.

## Proposed file list

```text
PLAN.md
README.md
package.json
package-lock.json
index.html
netlify.toml
vite.config.ts
tsconfig.json
tsconfig.node.json
tailwind.config.ts
postcss.config.js
.eslintrc.cjs
.prettierrc.json
.gitignore
.github/workflows/ci.yml
src/
  main.tsx
  App.tsx
  index.css
  types/
    index.ts
  data/
    sources.json
    indicators.json
    phase0.json
    segments.json
    learn.json
    voices.json
    contributions.json
  lib/
    data.ts
    scoring.ts
    format.ts
  hooks/
    useFormSubmission.ts
    useTheme.ts
  components/
    Layout.tsx
    Header.tsx
    Footer.tsx
    ThemeToggle.tsx
    Badges.tsx
    SourceLink.tsx
    StudentBanner.tsx
    PageHeader.tsx
    Drawer.tsx
    LazyChart.tsx
    forms/
      VoiceForm.tsx
      MistakeReportForm.tsx
      ContributionForm.tsx
      FormFields.tsx
  pages/
    Home.tsx
    Dashboard.tsx
    Explorer.tsx
    Phase0.tsx
    Voices.tsx
    Learn.tsx
    Sources.tsx
    Contribute.tsx
    Privacy.tsx
    NotFound.tsx
  test/
    setup.ts
    scoring.test.ts
    schemas.test.ts
    data.test.ts
    app.test.tsx
```

## Data decisions

- `verification_status` is always one of `verified` or `needs_verification`; `needs_verification` renders a warning icon with the tooltip “Check the original source.”
- Illustrative content uses a visible amber `ILLUSTRATIVE – not real measurements` badge and dashed borders wherever shown.
- Excavator counts are stored as conflicting range evidence, never one headline number.
- `voices.json` and `contributions.json` ship empty/approval-only. Netlify submissions are private and require manual privacy review before inclusion.
- Region-level locations only. Zod rejects email, phone-like digit sequences, and URLs in voice statements, prompt responses, and group names.

## Milestones

1. **M1 scaffold:** Vite/React/TS/Tailwind, routes, layout, theme, banner, footer, logo.
2. **M2 data:** Zod schemas, all JSON seed files, typed data layer, validation tests.
3. **M3 public evidence:** Sources table + mistake form shell, Dashboard charts/filters/methods drawer, Home.
4. **M4 Explorer:** 12 illustrative segments, schematic SVG, sliders, contribution bars, Dijkstra route, seeded sensitivity, tests.
5. **M5 research/learning:** Nine Phase 0 packages, four gates, DPSIR/problem tree/objective tree/layers/lessons/glossary.
6. **M6 forms:** Netlify hidden forms, voice submission with privacy rules, contribution, mistake report, empty-state voices page, dialogue section.
7. **M7 quality:** A11y and performance pass, privacy page, README, CI, Netlify config, final verification.

## Verification after every milestone

Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`; fix all failures; commit with a milestone-specific message.
