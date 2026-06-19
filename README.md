# PraxisCheck AI

PraxisCheck AI is an MVP web app slice for medical-practice document digitization and local review checks. It is intentionally frontend-only: all documents, extracted fields, source snippets, and check results are demo stubs stored in the repository.

## Run locally

```bash
npm install
npm run dev
```

The dev server runs with Vite. Open the printed local URL in a browser.

## Hosted preview

The persistent preview is intended to be served from GitHub Pages:

https://jonajmheise.github.io/PraxisCheckAI/

The `.github/workflows/deploy-pages.yml` workflow builds the Vite app, runs the
focused tests, and publishes `dist/` to GitHub Pages whenever `main` is pushed.
The workflow can also be run manually from GitHub Actions.

## Verification

```bash
npm run test
npm run build
```

The focused test covers the deterministic check engine used by the UI.

## Assumptions and constraints

- No real PHI is included. Sample people, identifiers, dates, and source snippets are fictional.
- No external AI calls, model calls, storage, authentication, EHR integration, billing integration, or third-party clinical services are used.
- The AI checks are deterministic local rules for product demonstration only. They do not provide medical advice and are not clinical decision support.
- The app is organized so future backend ingestion, OCR, audit logging, permissions, and provider-backed AI checks can replace the mock data and local rules behind the same workflow surfaces.
