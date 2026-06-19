# Aced TMUA Prep Platform

Single-page React + Vite + Tailwind TMUA test-prep app with:

- Modular architecture (`/src/components`, `/src/context`, `/src/data`)
- Public landing page with instant 5-question demo flow
- Sidebar navigation for Dashboard, Practice Bank, and Analytics
- Auth-gated freemium behavior and 24-hour easy-question topic lockout
- Hidden ingestion portal at `/secret-admin`
- Practice workspace with timer, finalize flow, and incorrect-answer explanation reveal
- Local status tracking (`Unsolved`, `Attempted`, `Solved`, `In Progress`) with manual overrides
- SVG analytics dashboards for status distribution and topic performance

## Run

```bash
npm install
npm run dev
```

## Validate

```bash
npm run lint
npm run build
```
