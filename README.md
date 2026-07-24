# FS Student Hedge Fund website

Source of https://fs-student-hedgefund.com, the website of the FS Student Hedge Fund, a student initiative of Frankfurt School of Finance & Management.

## Stack

Vite, React, TypeScript and Tailwind CSS. `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`; `.github/workflows/update-performance.yml` records the daily portfolio performance figures.

## Local development

```
npm install
npm run dev
npm run build
```

## Content

Published research papers are in `public/papers/`; site data is in `src/data/` and `src/lib/`.
