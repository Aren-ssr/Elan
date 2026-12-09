<div align="center">
  <img src="assets/icons/elan-192.png" width="96" alt="Élan 20 logo" />
  <h1>Élan 20</h1>
  <p><strong>Your academic progress, in one place.</strong></p>
  <p>Independent student project · French University in Armenia (UFAR)</p>
  <p>Հայերեն · English · Français · Русский</p>
  <p><a href="https://github.com/Aren-ssr/Elan/archive/refs/heads/main.zip"><strong>Download Élan 20 (ZIP)</strong></a> · <a href="https://github.com/Aren-ssr/Elan/blob/main/index.html">View source</a></p>
  <p><a href="https://aren-ssr.github.io/Elan/"><strong>🚀 Open Élan 20 — Live Demo</strong></a></p>
</div>

![Élan 20 dashboard](docs/screenshots/dashboard.png)

## About the project

Élan 20 is a browser-based academic toolkit for UFAR students. It brings together course grades, ECTS-weighted averages, exam target planning and academic resources in a single interface. The local edition needs no installation or build step. A separate cloud beta uses Neon PostgreSQL and managed authentication.

## Features

| Module | What it does |
| --- | --- |
| Dashboard | Overview of grades, credits and course progress |
| Gradebook | Course assessments and credit-weighted averages across available study programs |
| Exam planner | Calculates target exam scores using assessment weights |
| Academic desk | Timetable index, study plans and local Moodle PDF import |
| Personal account | Optional browser-local account and grade storage with recovery code |
| Interface | Four languages, responsive layouts, light/dark theme and PWA installation support |

## Screenshots

| Gradebook | Exam planner |
| --- | --- |
| ![Gradebook](docs/screenshots/gradebook.png) | ![Exam planner](docs/screenshots/exam-planner.png) |

**Academic desk**

![Academic desk](docs/screenshots/academic-desk.png)

Screenshots show the actual project interface rendered from the supplied HTML, CSS and JavaScript with no real student records.

## Getting started

1. Download or clone the repository.
2. Open `index.html` in a modern browser, keeping `assets/` beside it.
3. Choose a language and study program, then enter grades or plan exam targets.

For a local HTTP preview, run `python -m http.server 8000` from the project directory and open `http://localhost:8000`. GitHub Pages can also serve the static files from the root of a published branch where repository visibility and plan permit it. The public Pages option is not link-only access.

## Project structure

```text
index.html                 Main interface
assets/
  icons/                   Application icons
  styles/elan.css          Visual design and responsive layout
  scripts/                 Catalogs, gradebook, planner, accounts and navigation
docs/
  AI_USAGE.md              AI usage and project documentation
  screenshots/             Interface previews
app.webmanifest            PWA metadata
service-worker.js          Offline assets
```

## Data and limitations

- In the local edition, accounts and grades are stored in the current browser. The cloud beta has a separate server-side account and academic-state API; real sign-up and cross-device synchronization remain release gates.
- The academic desk sign-in check is a UI feature, not a secure server-side access boundary.
- Original Moodle PDFs are not bundled; a signed-in user can select their own local extracted folder.
- Known study-plan discrepancies in Finance M1/M2 and Informatics M2 are documented in the project. Refer to official program regulations for official decisions.
- This is an independent student project, not an official UFAR information system.

## Team

**Albert · Vahan · Aren · Sargis · Artem**

See [AI usage and development notes](docs/AI_USAGE.md).

### Export existing academic records

Sign into your existing local account and use **Export grades** in your profile. The JSON contains academic state only, not login credentials or personal identity. Keep it private. Cloud import is available in the beta profile and must be explicitly initiated by the account owner.

### Élan Cloud (beta)

Open https://aren-ssr.github.io/Elan/cloud/ from the local calculator. The cloud preview uses managed Neon Auth and a protected API. Use test accounts and sample data only until real email verification and cross-device synchronization are verified. Local mode remains unchanged. To migrate academic data, export from the local profile and import explicitly from the cloud profile; existing cloud keys are preserved. Never reuse Moodle passwords. Moodle documents are excluded from cloud storage and synchronization.

### Cloud backend and development

The main branch contains the database migrations, API implementation, frontend source and bundle, dependency lockfile, and verification tests. See [Cloud architecture and verification](docs/CLOUD.md) for database tables, deployment, limits and open release gates.

```bash
npm ci --ignore-scripts
npm run check
npm test
npm run build
# Optional browser smoke test:
npm install --no-save --package-lock=false playwright@1.58.2
npx playwright install chromium
npm run test:browser
```

No database passwords, auth tokens, real student records or Moodle files belong in this public repository.
