# Rahul Pal — Interactive Portfolio

An interactive portfolio built with React, TypeScript, Vite, and Tailwind CSS showcasing projects, experience, achievements, certifications, and technical skills across **AI & LLM Systems**, **Backend & Cloud**, and **Product & Founder** tracks.

## Features

- **Career Lens Switcher**: Toggle between `All Tracks`, `AI & LLM Systems`, `Backend & Cloud`, and `Product & Founder` to dynamically update the hero narrative, KPI metrics, and filtered projects/experiences.
- **Interactive Project Simulators**: Click any project card to inspect its 4-stage architecture pipeline and run built-in interactive demos:
  - **Margin**: `$1.47` budget-aware agentic payments & SQLite WAL reconciliation stepper
  - **OpsPilot**: AWS serverless incident investigation & Human-in-the-Loop (HITL) approval simulator
  - **ExportSaathi**: Textract + Bedrock RAG passage citation inspector
  - **Apex**: Multi-store retail CCTV-to-POS telemetry correlator
- **Portfolio Studio (`Add Entry`)**: Add new projects, experiences, or achievements directly in the browser (persisted in `localStorage`), delete custom entries, or export everything as JSON.
- **Interactive Skills Matrix & Command Palette**: Filter projects by clicking skill pills, toggle dark/light themes, or press `Ctrl + K` (`Cmd + K`) for keyboard-first navigation.

## Tech Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- Lucide React + Custom SVG Brand Icons
- Oxlint for fast static analysis

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

## Customizing Content

- Edit permanent portfolio entries in `src/data/portfolio.ts` and types in `src/types/portfolio.ts`.
- Or use the **Add Entry** button in the running app to test additions in `localStorage` and export a JSON snapshot.

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml` and uses `base: './'` in `vite.config.ts`:

1. Push the `main` branch to GitHub.
2. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` automatically runs `npm run lint`, `npm run build`, and deploys `dist/` to GitHub Pages.
