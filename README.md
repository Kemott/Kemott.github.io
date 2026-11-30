# Futuristic Labs

Technology & Innovation

Public website for Futuristic Labs, built with Vue 3, Vue Router, Pinia, Vue I18n, Vite and Bootstrap.

## Local development

Requirements: Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Create a production build:

```sh
npm run build
npm run preview
```

## Project structure

- `src/components/` – reusable interface components and homepage sections.
- `src/locales/` – Polish and English translations.
- `src/router/` – client-side routes.
- `src/stores/` – profile and project data.
- `src/assets/` – styles and project assets.

## Languages

The site currently supports Polish (`pl`) and English (`en`). The visitor's saved preference is stored in local storage; otherwise the browser language is detected.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the site to GitHub Pages after pushes to `main`.

The Vite base path is derived from `GITHUB_REPOSITORY`. For the user site repository `Kemott.github.io`, the site is built at the root path.

## Planned architecture

The frontend remains a static Vue application on GitHub Pages. A Django backend will be introduced separately under `backend/` and deployed as an API service, with PostgreSQL as the database.

The frontend and backend are intentionally kept separate. The future API will provide content such as published projects and, later, articles and other managed resources.
