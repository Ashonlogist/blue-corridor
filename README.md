# Blue Corridor

A static, evidence-first research and strategy site for the Ankobra Blue Corridor student project. It presents curated public evidence, an illustrative site-selection model, Phase 0 research gates, learning material, moderated community voices, and private Netlify Forms intake.

This is a proposed strategy, not an implemented programme. The site never presents its illustrative model values as real measurements.

## Quick start

```bash
npm ci
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

`npm run format:check` checks formatting; `npm run format` applies it.

## What is where

- `src/data` — curated JSON only. No database, no backend, no runtime content API.
- `src/types/index.ts` — Zod schemas and inferred types for all curated data.
- `src/lib/data.ts` — the single validated loader. Invalid data fails the build.
- `src/lib/scoring.ts` — pure scoring, hard filters, Dijkstra routing and seeded sensitivity functions.
- `src/lib/formSchemas.ts` — browser-side Zod validation for all Netlify forms.
- `src/lib/netlify.ts` — URL-encoded POST submission to Netlify Forms.
- `src/pages` — route-level pages, all lazy-loaded.
- `src/components/charts/DashboardCharts.tsx` — Recharts bundle, lazy-loaded only on the Dashboard.

## Editing evidence

1. Edit the relevant JSON file in `src/data`.
2. Keep every figure linked to a source id that exists in `sources.json`.
3. Use `verification_status` honestly: `verified` only when the original source was checked, otherwise `needs_verification`.
4. Keep conflicts side by side. Do not average or silently choose between incompatible figures.
5. Run all four quality checks. Any schema or source-id error stops the build.

Illustrative Explorer data lives only in `segments.json`. Those records must stay labelled `ILLUSTRATIVE – not real measurements` and must never be copied into the sourced Dashboard.

Excavator counts are deliberately stored as a conflicting range. The seed material did not include original report URLs, so those source entries are marked `needs_verification` and link to an internal source-gap note instead of a guessed article.

## Forms and privacy

`index.html` contains hidden static copies of three Netlify forms:

- `voices`
- `mistake-report`
- `contribution`

Do not rename a form or its fields without updating both the hidden HTML copy and the React submission payload. Each React form includes a honeypot `bot-field`.

Voices submissions have no email, phone or URL fields, and browser-side Zod validation rejects those patterns. Mistake reports are private and can be opened from every sourced claim with the source prefilled. Contributions do not collect email or phone numbers. `voices.json` and `contributions.json` ship empty; approved content is added manually after review. Nothing from a form is published automatically.

See `src/pages/Privacy.tsx` for the published privacy explanation.

## Deployment

`netlify.toml` sets the build command, publish directory, SPA redirect and asset cache headers. Form handling is provided by Netlify Forms; no server code, environment variables or API keys are required for the front end.

## Accessibility and performance

- Skip link, landmarks, labelled navigation and visible keyboard focus.
- Modal methods drawer traps focus, closes on Escape and restores focus.
- Charts and route diagrams have text alternatives; charts use figure data, not invented data.
- Reduced-motion preference is respected.
- Route-level code splitting keeps the Recharts bundle out of the initial load.
- CSS-variable light and dark themes avoid duplicate stylesheet loading.

## Commit history

Milestone commits are used: scaffold, data, public evidence, Explorer, research and learning pages, forms, and final quality pass.
