# Élan 20 Cloud — architecture and verification

Status: beta, 2026-12-09. Independent student project, not an official UFAR system.

## Architecture

- Local edition: `index.html` + `assets/`, browser-local accounts and grades. Retained unchanged apart from the cloud link and consent-based export.
- Cloud beta: `cloud/`, GitHub Pages static frontend, managed Neon Auth (Better Auth), JWT-authenticated HTTPS API, PostgreSQL 17 on Neon Free (AWS Frankfurt).
- API: `backend/index.mjs`. Public health endpoint; profile and state routes require a verified-email bearer token. Runtime selects a restricted database role and sets the verified user ID within a transaction.
- Database migrations: `backend/migrations/001_elan_schema.sql` then `002_student_sync.sql`. Already applied to the existing development database. Do not rerun them there; apply only to an appropriate fresh development environment after review.
- `student_profiles`: account ID, display name, faculty, year.
- `student_state`: allowlisted academic state keys for gradebook, planner and preferences, with revision numbers and a 128 KiB per-key limit. This is the current cloud grade persistence mechanism.
- `grade_entries` and `study_files`: reserved tables from the initial schema, not used by the current browser API. Moodle storage is deliberately deferred.
- Row-level security is enabled and forced on all four application tables. The runtime role `elan_app` has no login and no BYPASSRLS. Only profile/state grants are provided. The API uses parameterized SQL and optimistic revision checking. Its rate limiter is in-memory, per function instance, not a global abuse-control system.

## Running and deploying

Use `npm ci --ignore-scripts`, `npm run check`, `npm test`, `npm run build` from the repository root. The browser smoke test uses mocked cloud identity and does not send emails or create real accounts. Install Playwright 1.58.2 separately with `npm install --no-save --package-lock=false playwright@1.58.2` and `npx playwright install chromium`; then run `npm run test:browser`.

The published frontend is https://aren-ssr.github.io/Elan/cloud/ .
The API runs on a separately deployed Neon Function (`elanapi`, development branch). The function requires server-injected `DATABASE_URL`, `NEON_AUTH_BASE_URL`, and `NEON_AUTH_JWKS_URL`. Never put a database connection string, password or token in Git, frontend code, or a build log. The public auth and API URLs in client code are endpoint identifiers, not credentials. GitHub Pages does not deploy the backend. Backend changes require a separate reviewed Neon deployment.

## Verification record

- Live PostgreSQL: all four application tables confirmed present with forced RLS.
- Live database two-identity isolation test: cross-user read/write/insert denied; synthetic rows rolled back.
- Synthetic SQL benchmark: 8,000 profiles, 24,000 academic-state records, 11,108,679 bytes of payload; 49.90 ms profile insert, 340.18 ms state insert, 10.89 ms for 1,000 sequential indexed reads. No synthetic profiles remained. These are one-run SQL timings, not end-to-end latency, total disk usage, or proof of concurrent-user capacity.
- API unit tests: six passed in GitHub Actions; live health and anonymous rejection passed. Chromium guest and mocked signed-in UI smoke tests passed in workflow run 48368765410.
- Neon function deployment 3 reports completed. The experimental attempt to serve the frontend directly on the function failed its HTTP smoke check; GitHub Pages is the supported frontend location.
- Release gates still open: actual email OTP, sign-in/reset/sign-out, real authenticated API persistence and cross-device sync, cross-site cookie behavior, production email setup, concurrent load test, and a broader security review. Use sample data only until those pass. Free plan limits constrain throughput and storage; no paid plan was activated in this work.

## Migration and privacy

From the existing local account, use Export grades. In the cloud account, use Import grades; existing cloud keys are not overwritten. Import is opt-in and excludes passwords, recovery codes and sessions. Keep exports private. Do not reuse Moodle credentials.

No Moodle auto-sync, API token integration, shared files, object storage or automatic course-material retrieval has been implemented. Those require a separate design and authorized Moodle access.
