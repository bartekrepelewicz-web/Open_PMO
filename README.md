# OpenPMO 1.0 Public Beta
MIT-licensed infrastructure portfolio management prototype. Open index.html or deploy via GitHub Pages. No build or server required.

Features: 56 synthetic projects, portfolio filters, dashboard, project creation/deletion, progress editing, 24-month illustrative Gantt, risk scoring, dependency view, stage gates, readiness, budget tracking, CSV export and browser print-to-PDF. Polish/English interface. Data stays in browser localStorage; v0.1 data is not migrated. Reset replaces v0.2 local data. No authentication, cloud sync, AI integration, Excel import or dependency scheduling engine. Readiness and risk scores are manual indicators, not certified assessments. Use fictional data only in the demo.

Deploy by replacing index.html, app.js and README.md in the main branch; retain LICENSE. Verify each tab and export in your browser. PDF uses browser print dialog and depends on device support.

## v0.3 — decision support
Adds exception scoring, overspend and dependency checks, a local rule-based decision assistant and TXT executive brief. Retains the v0.2 storage key. No external AI or API key is used; Claude integration is not implemented. Upload analytics.js alongside app.js and index.html. The score is a transparent heuristic, not a validated risk model. Existing v0.2 limitations remain.

## v0.4 Team workspace (experimental)

Existing local mode remains available. Cloud features require your own Supabase project. In its SQL Editor run `schema.sql` once on a fresh project. Enable email authentication and configure the GitHub Pages URL in Authentication URL Configuration. In the app enter the project URL and publishable/anon key (never a service-role or secret key). Create an account, confirm email, sign in, create a workspace, then load it. New workspaces are empty; add projects or use Reset demo to populate them. Save to cloud explicitly. Other users must register first and share their user UUID shown after sign-in. Owners can add/remove members as editor or viewer. Viewers can change a temporary local view but cannot save to the shared database. Reload to retrieve changes. Revision checks reject stale saves. No realtime sync, password recovery UI, audit log, or production security certification. Do not use confidential data until security and integration testing is complete. Cloud setup and end-to-end testing have not been performed. Use synthetic data only. SQL is for a fresh database, not an existing schema migration.

## v0.5 Monetization preview
The static application adds a bilingual pricing preview (Community PLN 0, Pro PLN 49/month, Business PLN 299/month). No real payments, entitlements or paid features are activated. Existing MIT functionality remains free. Prices are proposed, not tax-inclusive offers.

Experimental Stripe test-mode backend: deploy `billing-server` separately on Node 20+, run `npm install` and `npm start`. Run `billing.sql` once after the v0.4 schema. Set STRIPE_SECRET_KEY (test only), STRIPE_WEBHOOK_SECRET, STRIPE_PRO_PRICE, STRIPE_BUSINESS_PRICE, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and APP_URL in server environment. Create recurring test prices in Stripe and configure a signed webhook for customer.subscription.created/updated/deleted. POST /checkout with a Supabase access token in Authorization: Bearer and JSON {"plan":"pro"} or business. Returns a hosted test checkout URL. Never upload secrets to GitHub. Browser pricing preview is deliberately not connected to this endpoint. Production requires duplicate-subscription prevention, rate limiting, billing portal, entitlement enforcement, webhook concurrency tests, tax/legal review and full integration testing. No live payments supported. No backend deployment or dependency installation performed.

## v0.6 — AI integration (experimental)

The local assistant remains available. The AI panel sends only selected project IDs, portfolio, numeric metrics, dependency IDs and the optional question after explicit consent. Names are excluded, but other fields can still be confidential. Use synthetic data only until privacy and security reviews are complete.

Run the separate AI server using Node.js 20+ (`cd ai-server; node --env-file=.env server.mjs`). Copy `.env.example` to `.env` locally, generate a random private access token, configure provider keys and model IDs available in your API accounts. Never commit `.env`. Deploy behind HTTPS and set APP_ORIGIN to your frontend origin (without path). Enter the server URL and private access token in the AI panel. The token is not persisted by the application. This is a private pilot with a shared token, not per-user authentication or subscription enforcement. Do not distribute the token publicly. API billing is separate from consumer subscriptions. Configure provider spending limits; the server has only an in-memory request/concurrency limit. Provider data handling is subject to their terms. No live API calls or browser integration tests were performed. Run `node ai-server/test.mjs` from the repository root for validation tests. Billing remains preview-only.

## v0.7 Data import
Import CSV or XLSX (first worksheet, English headers matching CSV template), or Microsoft Project XML exported from MS Project. Native MPP is not supported. Excel parsing uses a third-party CDN library; CSV works without it. XML imports non-summary tasks, first predecessor only, approximate month offsets, no costs or calendars. Timeline limited to 24 months. Preview and validate before replacing local data; previous local data is saved in localStorage key `openpmo07-backup`. Cloud import is disabled. Use demo data only; browser and integration testing is still required.

## v0.8 — Reporting Automation
Open the Management reports panel, filter the portfolio/search, select audience and date, then Generate. Project manager reports require exactly one matching project. Download standalone HTML or use PDF/Print and the browser's Save as PDF option. Reports are current snapshots, not historical data or scheduled email deliveries. The selected date is a label, not a historical query. Regenerate after editing data. No external service is needed for reporting. Existing cloud, billing and AI setup requirements remain unchanged.

## v0.9 — Security & testing
Run `node --test tests/*.test.cjs` and `node ai-server/test.mjs`. GitHub Actions runs checks on pushes and pull requests. See SECURITY.md for release blockers. This is not a production security certification. Upload hidden `.github` and `.gitignore` files as well (Git CLI recommended).

## 1.0 Public Beta
Open index.html for the product page and app.html for the application. See START-HERE-PL.md. Previous sections describe incremental releases; cloud, AI and billing remain experimental. No production readiness claim.

## Local security regression tests

From the repository root, run `node --test tests/security.test.cjs` with Node.js 20 or newer. These tests require no npm dependencies, API keys, cloud services or paid accounts. They cover portfolio validation and CSV escaping, not browser behavior or cloud authorization. A passing result is not a production security certification.
