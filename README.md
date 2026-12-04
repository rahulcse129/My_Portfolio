# Rahul Pal — Interactive Portfolio

Live at **[https://portfolio.rahulsbuild.tech](https://portfolio.rahulsbuild.tech)**

An interactive Neo-Brutalist Workbench portfolio built with React, TypeScript, Vite, and Tailwind CSS, hosted on **AWS S3 + CloudFront + ACM + Route 53**.

## Features

- **Public Read-Only Experience**: Visitors can explore projects, run interactive system simulators, switch Career Lenses (`All Tracks`, `AI & LLM`, `Backend & Cloud`, `Product & Strategy`), filter by skills, and use the `Ctrl + K` Command Palette—with zero public edit or insertion controls.
- **Owner-Only Live Studio (`?owner=1`)**: Opening `https://portfolio.rahulsbuild.tech/?owner=1` unlocks an authenticated Owner Studio backed by a GitHub Fine-Grained PAT (verified via repository push permissions). Updating entries commits `src/data/portfolio.json` directly to `main`, triggering GitHub Actions to rebuild and redeploy to AWS automatically.
- **Interactive Project Simulators**:
  - **Margin**: `$1.47` budget-aware agentic payments & SQLite WAL reconciliation stepper
  - **OpsPilot**: AWS serverless incident investigation & Human-in-the-Loop (HITL) approval simulator
  - **ExportSaathi**: Textract + Bedrock RAG passage citation inspector
  - **Apex**: Multi-store retail CCTV-to-POS telemetry correlator
  - **Scoopify**: Browser-side PDF Maker, Size Reducer, Word Editor, and Music Editor previews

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

## AWS Architecture & Deployment

- **Infrastructure-as-Code**: [`infra/aws/template.yaml`](infra/aws/template.yaml) provisions:
  - Private S3 bucket (`rahul-portfolio-637423587554-us-east-1`) with CloudFront Origin Access Control (OAC)
  - ACM TLS certificate (`us-east-1`) validated via Route 53
  - CloudFront distribution (`portfolio.rahulsbuild.tech`) with HTTPS redirect and SPA 403/404 fallback
  - Route 53 `A` & `AAAA` Alias records for `portfolio.rahulsbuild.tech`
  - Least-privilege GitHub OIDC IAM role (`rahul-portfolio-github-deploy`)
- **CI/CD**: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs `npm run lint`, `npm run build`, syncs `dist/` to S3, and invalidates CloudFront on every push to `main`.
