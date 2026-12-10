<div align="center">
  <img src="assets/icons/elan-192.png" width="96" alt="Élan 20 logo" />
  <h1>Élan 20</h1>
  <p><strong>Your academic progress, in one place.</strong></p>
  <p>Independent student project · French University in Armenia (UFAR)</p>
  <p>Հայերեն · English · Français · Русский</p>
  <p><a href="https://aren-ssr.github.io/Elan/"><strong>Open Élan 20</strong></a> · <a href="https://aren-ssr.github.io/Elan/cloud/">Cloud beta</a> · <a href="https://github.com/Aren-ssr/Elan/archive/refs/heads/main.zip">Download ZIP</a></p>
</div>

![Élan 20 dashboard](docs/screenshots/dashboard.png)

[![Elan CI](https://github.com/Aren-ssr/Elan/actions/workflows/ci.yml/badge.svg)](https://github.com/Aren-ssr/Elan/actions/workflows/ci.yml)

## About the project

Élan 20 is a browser-based academic toolkit for UFAR students. It brings together course grades, ECTS-weighted averages, exam target planning and academic resources in a single interface. The local edition needs no installation or build step. A separate cloud beta uses Neon PostgreSQL and managed authentication.

## Features

| Module | What it does |
| --- | --- |
| Dashboard | Overview of grades, credits and course progress |
| Gradebook | Course assessments and credit-weighted averages across available study programs |
| Exam planner | Calculates target exam scores using assessment weights |
| Academic desk | Timetables, study plans, assessment weights, exam rules and practice materials from Moodle |
| Personal account | Optional browser-local account and grade storage with recovery code |
| Interface | Four languages, responsive layouts, light/dark theme and PWA installation support |

## Screenshots

| Gradebook | Exam planner |
| --- | --- |
| ![Gradebook](docs/screenshots/gradebook.png) | ![Exam planner](docs/screenshots/exam-planner.png) |

**Academic desk**

![Exam practice in the Academic Desk](docs/screenshots/academic-desk.png)

Screenshots show the application with sample data.

## Getting started

1. Download or clone the repository.
2. Open `index.html` in a modern browser, keeping `assets/` beside it.
3. Choose a language and study program, then enter grades or plan exam targets.

For a local HTTP preview, run `python -m http.server 8000` from the project directory and open `http://localhost:8000`. GitHub Pages can also serve the static files from the root of a published branch where repository visibility and plan permit it. The public Pages option is not link-only access.

### Open Moodle documents

1. Sign in to Élan and open **Academic desk**. **Open Moodle** goes to the selected section or timetable week. **Exam practice** groups examples and exercises by subject.
2. Download the documents you can access in Moodle, extract any ZIP, then choose the folder with **Open your Moodle folder**.
3. Browse by section or search by filename. Unclassified PDFs appear under **Other PDFs**. Choose the folder again after reloading Élan.

The built-in index covers 121 documents collected on 8 December 2026. Week and practice links were checked on 10 December 2026. Moodle controls access to the originals. Selected PDFs open from the current browser session and stay on your device.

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
- Known study-plan discrepancies in Finance M1/M2 and Informatics M2 are documented in the project. Refer to official program regulations for official decisions.
- This is an independent student project, not an official UFAR information system.

## Contributing

Create a branch from `main`, make and test your own changes, then open a pull request from your own GitHub account. Describe what changed and how it was verified. The Elan CI workflow checks syntax, unit tests, build, browser smoke tests and root PNG organization on every pull request to `main`. Review the results before merging. The separate cloud verification workflow checks the live API on `main`.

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
