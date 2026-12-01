## 2026-11-25 — Purchase entry and receiving

- Implemented the updated purchase entry with line-item dialogs, per-item intended use, receiving modes and print preview. Purchase History includes an Awaiting Delivery filter and follow-up deliveries.
- Added the purchase receiving migration and API. Received quantities feed Inventory or the Expenses from Purchases panel. The purchase and payment totals remain independent of delivery.
- See [Purchases & Suppliers](kyle-md/purchases.md) for receiving rules and rollout.

## 2026-10-08 — Purchases frontend, API, and Supabase integration

- Follow-up: fixed premature empty payables/history states; added independent read loading, Refresh / Retry, GET request deduplication and bounded rate-limit/network read retries (no automatic write retries). Skipped unused history reads on Payables. Added delayed/error/429 browser coverage; live bootstrap currently returns 200 with correct Vercel CORS. See the purchase handoff follow-up; no DB/backend changes or Jhonel edits. Vercel redeployment is required.
- Current handoff: [Purchases & Suppliers](kyle-md/purchases.md). Deployment/API contract: [Purchases API](../backend/docs/PURCHASES_API.md).
- Implemented reference-style purchase entry, full/partial/pay-later payments, same-day checks/pending PDC, notes/proof, server drafts, printable preview/details, history, supplier directory and later settlement.
- Posting connects supplier payables, tracked stock receipts, supplier payment/cash outflow and audit atomically. Landing purchase KPIs, Dashboard summary, Payments, Inventory, Cash Accounts and Master Registries supplier links consume the new records.
- API controller stays in `app/Http/API`, models in `app/Models`, services in `app/Services`, routes in `routes/api.php`. No new Modules architecture or login work.
- Supabase purchase migration and reference seed applied successfully; no live test purchases/payments/stock/opening balances added. Updated Docker PHP request-size limits without adding paid Render services.
- Read `docs/jhonel.md` and `docs/jhonel-md/purchases.md`; neither was modified. Current task entry is in this file and the linked page handoff.
- Frontend build, targeted lint, 30 backend tests / 192 assertions, Pint, purchase browser regression and Receive Payment regression pass. Full lint retains 10 existing DatePicker/Sales errors; build retains a large-chunk warning. Live bootstrap/overview/stock/cash endpoints returned HTTP 200; RLS is enabled on all nine new tables.
- Merge hotspots: shared routes/navigation, landing/action maps, ProductService, Dockerfile, frontend package script and this log. Existing sidebar design and Home were not changed.
- Render/Vercel redeployment remains required. Retains public demo API scope for test data only. Purchase orders, returns/reversals, complete stock/GL/bank balances, supplier editing and authentication remain deferred; no next phase started.

---

## 2026-09-29 — Receive Payment frontend, API, and Supabase storage

- Current handoff: [Receive Payment](kyle-md/receive-payment.md). API/deployment notes: [Receive Payments API](../backend/docs/RECEIVE_PAYMENTS_API.md).
- Implemented the reference-style page at `/collections/receive-payment`, preserving the sidebar/navbar; receipt history is at `/collections/receipts`.
- Added customer selection/creation, live open balances, split tenders, auto/manual allocation, database drafts, proof attachments, preview/print, posting, and receipt reopening.
- Laravel controller is in `app/Http/API`; models in `app/Models`; orchestration in `app/Services`; all API routes remain in `routes/api.php`. No new Modules architecture.
- Added and applied the Supabase migration for receipt/draft/application/cash-account/movement tables, including RLS. Seeded three receiving-account options without opening balances or live test transactions.
- Posting is transactional, company/customer-scoped, integer-cent validated, and idempotent. Integrates existing demo sales; original sale receipt snapshots are not rewritten.
- Validation: 17 PHP tests / 90 assertions, Pint, frontend build, targeted ESLint, and isolated desktop/mobile browser regression passed. Live bootstrap returned HTTP 200. Full frontend lint still has 10 pre-existing errors outside this feature.
- Read `docs/jhonel.md` and `docs/jhonel-md/collections.md` for coordination; neither was modified. Preserved existing changes in this handoff file.
- Merge overlap is limited to API routes, frontend router, two Collections action-card destinations, package manifests, and this handoff; Home/Dashboard/sidebar files were untouched.
- Render/Vercel deployment is still required. Retains the requested no-login demo setup: do not use public demo endpoints for real financial data. Auth rollout, authenticated receivable integration, later credit application, reversals, and live landing KPIs remain deferred.

---

## 2026-09-11 — Credit Sale Backend Foundation

### Objective

Prepare a backend-only Laravel API and PostgreSQL migration set for the Credit Sale UI, ready for deployment to Render with Supabase Postgres and Supabase Auth.

### Completed

- Added a Credit Sale controller at `backend/app/Http/API/CreditSaleController.php` and declared all API routes directly in `backend/routes/api.php`.
- Kept all newly added implementation code out of `backend/app/Modules/`.
- Added standard Laravel models under `app/Models`, middleware under `app/Http/Middleware`, request validation under `app/Http/Requests`, transaction orchestration under `app/Services`, and fixed-point money helpers under `app/Support`.
- Explicitly mapped `App\Models\Salesperson` to the migrated `salespersons` table; Laravel's default pluralizer otherwise queried the nonexistent `salespeople` table.
- Corrected the local Supabase connection selector to `DB_CONNECTION=pgsql` and scrubbed a real database URL/password that had been copied into the tracked `.env.example` file.
- Added migrations for company access, document sequences, audit logs, the required sales reference data, sales, sale lines, and receivable open items.
- Implemented tenant-scoped Supabase token verification, company membership checks, role checks, idempotent posting, credit-limit validation, server-side totals, due-date calculation, receivable creation, and audit evidence.
- Added Render Docker/Blueprint configuration, Supabase environment templates, deployment instructions, API contract documentation, sample data bootstrap command, and feature tests.
- Restricted the Render Blueprint to one explicit `plan: free` web service and moved migration instructions to the local-to-Supabase workflow so no paid Render shell or pre-deploy feature is required.

### Validation

- `php artisan migrate --pretend --no-interaction` — passed.
- `php artisan test` — passed: 5 tests, 23 assertions.
- `composer validate --no-check-publish` — passed.
- `php artisan route:list --path=api --json` — passed; controller resolves to `App\\Http\\API\\CreditSaleController`.
- `vendor/bin/pint --dirty` — formatted the backend changes.

### Boundaries / Deferred

- No frontend file was edited.
- Credit Sale currently requires `amount_received` to be zero. Partial payment, payment receipt, Cash Account movement, inventory movement, attachment storage, and actual frontend API integration remain future work because they belong to their respective governed modules/services.

### Security / Deployment Notes

- The Supabase secret key shared in chat must be rotated before deployment and must be stored only in Render environment variables.
- The original Laravel guidance package could not be installed because local PHP lacks ZIP/unzip support; its incomplete Composer change was removed, leaving Composer valid and clean.

## 2026-09-04 — Initial Application Foundation

### Objective

Establish the SimpleBIZ One bootstrap foundation: React frontend structure, Tailwind CSS, login preview, application shell, routing, responsive navigation, and Laravel module boundaries without implementing business modules.

### Completed

- Read the two developer coordination logs and all 12 authoritative MDS `.docx` files under the repository's existing `modules/` directory, plus the supplied `ui/pages/` and `ui/forms/` references.
- Replaced the Vite starter screen with a typed React application structure.
- Implemented a responsive AppShell with collapsible desktop Sidebar, mobile drawer, top Navbar, active navigation states, focus states, company context, and visual-only header controls.
- Implemented a polished Login page with accessible validation, password visibility toggle, remember-me behavior, loading state, and an explicitly temporary preview-only auth flag.
- Implemented protected/public route guards, `/login`, `/`, `/dashboard`, and coming-soon destinations for all other navigation items.
- Added a neutral Dashboard placeholder with no business KPIs or production data.
- Added backend module boundary directories for Core, Dashboard, Sales, Collections, Purchases, Payments, Inventory, CashAccounts, Expenses, Reports, MasterRegistries, and Settings.
- Added `docs/IMPLEMENTATION_CONTEXT.md` and project/frontend README guidance.

### Files / Areas Changed

- `web/src/app/`, `web/src/components/`, `web/src/features/auth/`, `web/src/layouts/`, `web/src/pages/`, `web/src/routes/`, `web/src/types/`, `web/src/lib/`, and `web/src/styles/`.
- `web/package.json`, `web/package-lock.json`, `web/tailwind.config.cjs`, and `web/postcss.config.cjs`.
- `backend/app/Modules/` boundary READMEs only.
- Root `README.md`, `web/README.md`, and `docs/IMPLEMENTATION_CONTEXT.md`.

### Architecture / Decisions

- MDS-000 remains the governing common architecture; module-specific MDS documents retain ownership of future business meaning and transaction behavior.
- The repository's authoritative specifications remain in `modules/` because `docs/modules/` does not currently exist; no documents or visual references were moved.
- Navigation is defined once in `web/src/routes/navigation.ts` and reused by the Sidebar, route placeholders, and coming-soon page.
- The frontend auth flow stores only a development flag in local/session storage and never stores credentials; it is isolated under `features/auth` for replacement by Laravel authentication.
- Header search, notifications, help, and profile controls are intentionally visual-only.

### Dependencies / Configuration

- Added `react-router-dom` and `lucide-react` to frontend dependencies.
- Added Tailwind CSS 3, PostCSS, and Autoprefixer as frontend dev dependencies.
- Added Tailwind brand/ink color tokens and panel shadows in `tailwind.config.cjs`; global CSS is limited to Tailwind directives and base rules.

### Validation

- `cd web && npm run build` — passed; TypeScript build and Vite production build completed successfully.
- `cd web && npm run lint` — passed after removing an unnecessary state-setting effect from AppShell.
- `cd backend && composer validate --no-check-publish` — passed.
- `cd backend && php artisan test` — could not start because the environment has PHP 8.2.12 while the existing Composer dependencies require PHP >=8.3.0; no backend source failure was observed.
- `cd web && npm run dev -- --host 127.0.0.1` plus HTTP smoke checks — `/`, `/login`, `/dashboard`, and `/sales` each returned 200 from the SPA fallback.
- Backend Laravel source was not changed outside the requested module boundary README scaffolding.

### Deferred / Not Implemented

- No real Laravel authentication, Sanctum, users/company/roles/permissions, APIs, migrations, PostgreSQL schema, transaction processing, accounting logic, master CRUD, settings behavior, reports, inventory, cash, expenses, or final Dashboard analytics.
- No business module functionality was implemented; non-dashboard navigation destinations are placeholders only.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and was not modified; it was empty at the start of this task.
- Jhonel should review this entry before changing shared frontend foundation files, especially `web/package.json`, `web/package-lock.json`, `web/src/main.tsx`, `web/src/App.tsx`, `web/src/styles/index.css`, `web/src/app/router/`, `web/src/components/layout/`, `web/src/routes/navigation.ts`, and the README/context files.
- The next safe work should be planned as a separate controlled module phase. Before implementing one, read MDS-000, the corresponding module MDS, and its available UI/form reference.

## 2026-09-04 — Sidebar and Navbar Alignment

### Objective

Adjust the application shell Sidebar to match the supplied navigation reference and move desktop sidebar collapse control into the top Navbar.

### Completed

- Added Home and Dashboard links at the top of the Sidebar.
- Reworked primary module navigation into a titled white “Main modules” panel with rounded rows, arrow affordances, active state, hover state, and keyboard focus state.
- Preserved secondary Master Registries, Settings, Help, and Logout navigation below the module panel.
- Moved desktop collapse/expand control from the Sidebar footer into the Navbar beside the company context.
- Preserved mobile drawer and mobile menu behavior.

### Files / Areas Changed

- `web/src/components/layout/Sidebar/Sidebar.tsx`
- `web/src/components/layout/Navbar/Navbar.tsx`
- `web/src/components/layout/AppShell/AppShell.tsx`
- `web/src/routes/navigation.ts`

### Architecture / Decisions

- Navigation remains centrally defined; Home is a new typed navigation item and existing module routes remain unchanged.
- The Sidebar continues to render coming-soon module destinations only; no business module behavior was added.
- Desktop collapse state remains owned by AppShell, but the Navbar now owns the user action that toggles it.

### Dependencies / Configuration

- No dependency or Tailwind configuration changes.

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Deferred / Not Implemented

- No business module functionality, backend work, or real header-menu behavior was added.

### Coordination Notes

- This change touches shared shell files and should be reviewed before parallel edits to Sidebar, Navbar, AppShell, or navigation configuration.
- `docs/jhonel.md` was read for coordination and remains unmodified.

## 2026-09-09 — Master Registries Card Size Refinement

### Objective

Reduce the Master Registries card scale after the previous Dashboard-sized treatment felt too large, while keeping Settings card sizing unchanged.

### Completed

- Reduced Master Registries cards to a moderate `230px` mobile / `250px` small-screen minimum height.
- Reduced registry icon circles, card typography, spacing, and action buttons proportionally.
- Left Settings & Administration card dimensions and color treatment unchanged.

### Files / Areas Changed

- `web/src/pages/master-registries/MasterRegistriesPage.tsx`

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and remains unmodified.

## 2026-09-09 — Master Registries Summary Count-Up

### Objective

Animate the Master Registries summary metrics during the page entrance transition so each value counts from zero to its exact final number, matching the existing Dashboard number treatment.

### Completed

- Reused the existing `web/src/hooks/useCountUp.ts` hook.
- Converted Registry Summary values to numeric targets so they render with exact comma-separated final values.
- Added staggered count-up delays for Total Records, Active Records, Inactive Records, and Records Updated Today.
- Kept the change limited to the Master Registries summary; Settings has no numeric summary metrics requiring this behavior.

### Files / Areas Changed

- `web/src/pages/master-registries/MasterRegistriesPage.tsx`
- `docs/kyle.md`

### Architecture / Decisions

- The count-up uses the same easing, requestAnimationFrame behavior, formatting, and final-value correction already used by Dashboard.
- No new dependency or backend behavior was introduced.

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and was not modified.

## 2026-09-09 — Master Registries and Settings Entrance Transitions and Page Handoffs

### Objective

Match the slight staged entrance transition already used by Home and Dashboard on the Master Registries and Settings & Administration landing pages, and create Kyle-owned page documentation for both pages.

### Completed

- Inspected the existing Home and Dashboard animation classes and reused their fade-up/scale-in timing pattern.
- Added a scoped entrance transition to Master Registries:
  - Header fades upward first.
  - Registry and utility content scales/fades in next.
  - Registry Summary fades in as the final step.
- Added a scoped entrance transition to Settings & Administration:
  - Header fades upward first.
  - Settings workspace grid scales/fades in next.
- Added `prefers-reduced-motion` overrides so users who reduce motion see the content immediately.
- Created `kyle-md/master-registries.md`.
- Created `kyle-md/settings-administration.md`.

### Files / Areas Changed

- `web/src/pages/master-registries/MasterRegistriesPage.tsx`
- `web/src/pages/master-registries/masterRegistries.css`
- `web/src/pages/settings/SettingsPage.tsx`
- `web/src/pages/settings/settings.css`
- `kyle-md/master-registries.md`
- `kyle-md/settings-administration.md`
- `docs/kyle.md`

### Architecture / Decisions

- The transitions are page-scoped CSS, consistent with the existing Home and Dashboard implementation, and do not add a dependency.
- The page documentation records the route, governing MDS document, visual scope, transition behavior, and frontend-only boundary.
- The landing pages remain static presentation surfaces; no business module functionality was implemented.

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and was not modified; it is empty in this repository.
- Existing Home/Dashboard implementation files and `docs/jhonel-md/home.md` / `docs/jhonel-md/dashboard.md` were used as the page documentation and transition reference.

## 2026-09-09 — Master Registries and Settings Workspace Frontends

### Objective

Create frontend-only Master Registries and Settings & Administration workspace screens using the supplied UI references while preserving Jhonel's updated Home and Dashboard work.

### Completed

- Inspected the current Home, Dashboard, AppShell, Sidebar, Navbar, navigation, and available icon assets before implementation.
- Added the `/master-registries` workspace: eight registry cards, static Quick Actions, Registry Summary, and Data Tools panels styled to match the supplied reference.
- Added the `/settings` workspace: administration cards and a static Recent Changes panel styled to match the supplied reference.
- Reused the current application shell and available module PNG icon assets where appropriate.
- Enabled the existing Master Registries and Settings sidebar navigation items to open their new pages.

### Files / Areas Changed

- `web/src/pages/master-registries/MasterRegistriesPage.tsx`
- `web/src/pages/settings/SettingsPage.tsx`
- `web/src/app/router/index.tsx`
- `web/src/routes/navigation.ts`

### Architecture / Decisions

- Both pages are route-level frontend views that use typed static card definitions and existing shell styling conventions.
- Buttons, quick actions, registry counts, recent changes, and data-tool controls are presentation-only; they do not execute CRUD, imports, exports, settings changes, or other module processing.
- Home and Dashboard files were inspected but not modified.

### Dependencies / Configuration

- No packages or configuration files changed.

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Deferred / Not Implemented

- No backend module work, APIs, persistence, CRUD, authentication changes, registry management, settings administration, import/export processing, or audit processing was added.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and remains unmodified; it is currently empty despite the existing Home/Dashboard frontend changes in the worktree.
- Future changes to the two new pages should preserve the static-UI-only boundary until the corresponding governed module phase is authorized.

## 2026-09-09 — Registry and Settings Card Scale Alignment

### Objective

Increase Master Registries card size to match Dashboard action cards and adjust Settings card surfaces to match the supplied UI references.

### Completed

- Enlarged Master Registries cards to Dashboard-like height, icon area, typography, spacing, and button sizing.
- Enlarged Settings cards to the same workspace-card scale.
- Changed Settings cards from translucent `sky-100` styling to a defined pale-blue surface with a subtle blue border and matching hover state.
- Kept the existing Recent Changes panel aligned with the enlarged Settings cards.

### Files / Areas Changed

- `web/src/pages/master-registries/MasterRegistriesPage.tsx`
- `web/src/pages/settings/SettingsPage.tsx`

### Architecture / Decisions

- This is a presentation-only adjustment based on the supplied Master Registries, Settings, and Dashboard UI references.
- Static cards and actions remain frontend-only; no module processing or persistence was introduced.

### Dependencies / Configuration

- No dependency or configuration changes.

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and remains unmodified.

## 2026-09-04 — Sidebar Density Adjustment

### Objective

Reduce Sidebar text and vertical spacing so the full navigation is less likely to require scrolling.

### Completed

- Reduced top and secondary navigation labels to `text-sm`/`text-xs` with smaller icons.
- Reduced Main Modules labels to `text-xs`, tightened row heights, gaps, panel padding, and separators.
- Preserved the reference structure, active states, focus states, arrows, responsive drawer, and Navbar-owned collapse control.

### Files / Areas Changed

- `web/src/components/layout/Sidebar/Sidebar.tsx`

### Architecture / Decisions

- This is a presentation-only density adjustment; navigation behavior and module boundaries are unchanged.
- The Sidebar remains scroll-safe for smaller viewports, while normal desktop heights now show more of the complete navigation.

### Dependencies / Configuration

- No dependency or configuration changes.

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Deferred / Not Implemented

- No business module functionality or backend behavior was added.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and remains unmodified.
- This touches the shared Sidebar styling and should be reviewed alongside other shell changes.

## 2026-12-01 — Module 5 Disbursements

- Added the Disbursements entry, drafts, vouchers, source records, and live landing data. Purchase payables, receipt credit refunds, and Cash Accounts share the posting results.
- See [the Module 5 handoff](kyle-md/disbursements.md) for posting rules and the Supabase migration.
- Reviewed `docs/jhonel.md` and `docs/jhonel-md/payments.md` for coordination. Both files remain unmodified. Coordinate shared route and Purchase file changes before merging.

## 2026-09-04 — Collapsed Sidebar Icon Contrast Fix

### Objective

Restore module icon visibility when the Sidebar is collapsed.

### Completed

- Forced the collapsed Main Modules container to use a transparent background instead of the expanded white panel background.
- Preserved the white Main Modules panel in expanded mode and the existing collapsed icon navigation.

### Files / Areas Changed

- `web/src/components/layout/Sidebar/Sidebar.tsx`

### Architecture / Decisions

- The issue was caused by Tailwind utility ordering: the base `bg-white` panel class won over the conditional transparent class, leaving white icons on white.
- The collapsed override now uses important utility classes for background, padding, and shadow only in collapsed mode.

### Validation

- `cd web && npm run lint` — passed.
- `cd web && npm run build` — passed.

### Coordination Notes

- `docs/jhonel.md` was read for coordination and remains unmodified.
