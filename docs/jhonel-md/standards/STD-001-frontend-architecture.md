# STD-001 — SimpleBiz Frontend Architecture Standard

| Field | Value |
|---|---|
| Document ID | STD-001 |
| Title | SimpleBiz Frontend Architecture Standard |
| Version | 1.0 |
| Status | For Review |
| Owner | Frontend Development |
| Scope | SimpleBiz Web Application (`web/`) |
| Date | 2026-12-15 |

> This standard records the architecture visible in the current repository and proposes an incremental target. It does not implement the target, approve the MDS documents, or define new backend contracts. “Current” describes source/configuration reviewed for this document; it is not a statement of runtime or deployment verification.

## 1. Purpose and Scope

STD-001 establishes how the React web application is organized, how it should evolve, and where frontend responsibilities stop. Its goals are to keep SimpleBiz understandable as module workflows grow, reuse stable interface infrastructure, preserve existing screens and transaction flows, and make cross-module and API dependencies explicit.

The frontend owns presentation, interaction, input collection, client-side feedback, route composition, and integration with agreed backend contracts. It may perform early validation to help users, but it does not own authoritative business rules, access decisions, transaction state, monetary calculations, tenant isolation, or audit evidence.

This standard covers the application architecture, routing, state, API layering, authentication boundaries, design-system placement, security, performance, and migration practices for `web/`.

It does not:

- replace or restate detailed business requirements in the MDS documents;
- define HTTP endpoints, payloads, server behavior, or database schemas;
- select an authentication-token storage mechanism;
- require a new dependency or a migration of existing files;
- replace the detailed design/component rules planned for STD-003 or API integration rules planned for STD-004.

## 2. Reference Documents and Governance

### 2.1 Sources and authority

| Source | Architectural use | Limits |
|---|---|---|
| MDS documents in [`modules/`](../../../modules/) | Business ownership, cross-module dependencies, platform controls, and the intended user workflows. MDS-000 governs shared behavior; each module MDS owns its domain meaning. | All 12 documents currently show **For Review** in document control. Treat them as the current design baseline, as directed for this phase, while formal approval remains pending. This standard does not silently resolve an MDS conflict. |
| Agreed backend API contracts in [`backend/docs/`](../../../backend/docs/) | Existing API request/response behavior and integration boundaries for documented flows. | A frontend standard is not an API contract. Where a contract is absent or conflicts with source, coordinate with Kyle before relying on it. |
| UI references in [`ui/pages/`](../../../ui/pages/) and [`ui/forms/`](../../../ui/forms/) | Visual direction, page composition, and supplied form examples. | Images are visual references; they do not define authorization, live metric semantics, transaction ownership, or API behavior. |
| [`docs/IMPLEMENTATION_CONTEXT.md`](../../IMPLEMENTATION_CONTEXT.md) | Project orientation and module mapping. | It currently describes a foundation-only app, which is stale relative to current source. Treat it as orientation, not a substitute for current code review. |
| [`docs/jhonel.md`](../../jhonel.md), [`docs/kyle.md`](../../kyle.md), `docs/jhonel-md/`, `docs/kyle-md/` | Dated collaboration history, feature implementation notes, and handoffs. | These are snapshots. Confirm current behavior against source and the applicable API contract; do not treat old validation claims as current verification. |
| `web/src/` and frontend configuration | Evidence of what is implemented and how the application is currently composed. | Source proves implementation structure only. It does not approve business requirements or prove runtime, database, or deployment behavior. |
| STD documents | Frontend engineering conventions within their stated scope. | They are subordinate to approved business requirements and agreed backend contracts. They must not redefine either. |

### 2.2 Escalating conflicts and missing requirements

When an MDS, API contract, UI reference, implementation note, or current source disagree:

1. Record the specific artifact, section or route, and observed difference.
2. Preserve the existing working flow while the discrepancy is unresolved; do not add a new business effect or infer an API.
3. Ask the relevant owner to decide the business requirement. Coordinate with Kyle for API behavior, authentication, authorization, and tenant context; coordinate with the business owner for MDS changes.
4. Update the owning MDS/API document and the implementation traceability record after agreement. Keep this architecture standard limited to architectural consequences.

“For Review” does not mean a requirement is approved. Until its status changes, implementation that depends on a disputed requirement remains a coordination item.

## 3. Architectural Principles

1. **Preserve domain ownership.** UI entry points may be contextual, but they do not transfer the owning record or business effect to another MDS module.
2. **Keep module code cohesive.** Pages, feature-only components, API services, hooks, and types belong with the module workflow that owns them.
3. **Share stable interface behavior.** Put reusable layout and low-level UI primitives in shared directories only when their behavior is genuinely shared. Keep domain-specific controls with their feature.
4. **Keep transport separate from business presentation.** Pages compose screens; feature services communicate with agreed endpoints; shared API infrastructure handles cross-cutting transport concerns.
5. **Use types at boundaries.** Type route metadata, feature state, and API payload/response shapes from their authoritative contracts. Static typing does not replace runtime validation or backend enforcement.
6. **Keep server data authoritative.** Avoid copying server records into unrelated global stores or deriving authoritative balances, permissions, totals, or status transitions in the browser.
7. **Treat tenant context as a security boundary.** Keep account/company-scoped data isolated and clear scoped caches when identity or company context changes. The backend remains the enforcement point.
8. **Make success evidence-based.** A client preview or a failed/unknown network response is not a posted transaction. Show success only after the server confirms it.
9. **Preserve functional work.** Refactor in small, behavior-preserving steps with the existing flow and contract as the baseline.
10. **Improve incrementally.** Introduce abstractions when repeated, real needs justify them. Avoid a full rewrite, premature frameworks, or dependency changes solely to make the directory tree look uniform.
11. **Keep visual consistency without erasing module identity.** Shared tokens and components should support, not eliminate, the module-specific variations represented by the UI references.
12. **Make uncertainty visible.** Label demo data and unresolved requirements; do not silently present them as authenticated or production-ready behavior.

## 4. Technology Stack

The following is read from the frontend manifest and configuration. Versions are declared package ranges; installed runtime behavior was not verified in this documentation phase.

| Technology | Current declaration/use | Standard position |
|---|---|---|
| React | `^19.2.8` | Existing UI framework. |
| TypeScript | `~6.0.2` | Existing application language. `tsconfig.app.json` has no `strict: true`; it does enable checks including `noUnusedLocals` and `noUnusedParameters`. |
| Vite | `^8.2.2` | Existing dev server and build tool. The Vite config proxies `/api` to local Laravel at `127.0.0.1:8001`. |
| React Router | `^7.18.3` | Existing centralized `BrowserRouter` and route composition. |
| Zustand | `^5.0.15` | Existing client-state store, currently used by Sales. Do not expand it into a copy of all server data. |
| Tailwind CSS | `^3.4.19` | Existing utility styling and brand/ink tokens in `tailwind.config.cjs`. Feature/page CSS also exists. |
| Lucide React | `^1.40.0` | Existing icon library. Use the established icon and asset conventions; detailed visual rules belong in STD-003. |
| Native `fetch` | Browser platform API | Existing API transport. No Axios dependency is declared. A small shared `fetch` wrapper can address consistency without changing transport libraries. |
| ESLint / TypeScript ESLint | ESLint `^10.9.0`, `typescript-eslint ^8.67.0` | Existing lint configuration in `eslint.config.js`. |
| Playwright | `^1.63.0` | Existing dev dependency. `web/scripts/` contains Receive Payment, Purchases, and Disbursements smoke files; `package.json` exposes only `test:receive-payment` and `test:purchases`. These scripts do not establish whole-app coverage. |
| Node/npm scripts | `web/package.json` | Existing commands: `dev`, `build`, `lint`, `preview`, and the two feature smoke scripts above. |

### 4.1 Candidate improvements, not current requirements

| Candidate | Evaluation for SimpleBiz | Decision in STD-001 |
|---|---|---|
| TanStack Query | Could standardize server-state loading, deduplication, retries, and invalidation as more pages consume API data. It is not in the manifest; several feature clients already have tailored loading/retry behavior. Tenant-aware keys and logout/company-change invalidation would be mandatory if adopted. | Evaluate after API conventions and cache scope are agreed. No install or migration is required by this standard. |
| Axios | Could provide interceptors, but native `fetch` is already used and can be wrapped centrally for shared headers and error parsing. | No demonstrated need to replace `fetch`. Adoption or migration requires separate approval and a concrete gap. |
| MSW | Could support isolated service/component tests with a shared mock API. The current package has Playwright smoke scripts, but no MSW dependency. | Consider if frontend contract tests expand. Do not introduce it before agreeing test scope and dependency approval. |
| Incremental TypeScript strictness | The application config does not currently set `strict: true`. Enabling all strict checks at once may surface existing debt across mature pages. | First establish a diagnostics baseline, then propose scoped fixes or incremental flags. No compiler-config change is part of this document. |

No dependency is installed, removed, upgraded, or migrated by STD-001.

## 5. Current Frontend Architecture

### 5.1 Application composition

[`web/src/main.tsx`](../../../web/src/main.tsx) loads global CSS and mounts [`web/src/App.tsx`](../../../web/src/App.tsx). `App` renders [`web/src/app/router/index.tsx`](../../../web/src/app/router/index.tsx), which owns the `BrowserRouter`, route declarations, and route guards. Page modules are statically imported; route-level lazy loading is not currently used.

```mermaid
flowchart TD
  A[main.tsx] --> B[App.tsx]
  B --> C[AppRouter: app/router/index.tsx]
  C --> D{Route guard}
  D -->|Public login| E[AuthLayout]
  D -->|Demo-protected route| F[AppLayout]
  F --> G[AppShell]
  G --> H[Sidebar and Navbar]
  G --> I[Outlet: page route]
  I --> J[Feature page and feature components]
  J --> K[Feature API service using fetch, where integrated]
  K --> L[Laravel API]
```

The API path is not uniform across every feature, and this diagram does not imply that every page is API-backed.

### 5.2 Current directories and responsibilities

| Path | Current responsibility |
|---|---|
| `web/src/main.tsx`, `web/src/App.tsx` | React root mount and application composition. |
| `web/src/app/router/` | `BrowserRouter`, routes, and public/protected guard components. |
| `web/src/layouts/` | `AppLayout` and `AuthLayout`, which wrap route groups. |
| `web/src/components/layout/` | Shared `AppShell`, `Sidebar`, and `Navbar`. `AppShell` owns shell-level drawer/collapse state and the route `Outlet`. |
| `web/src/components/common/` | Cross-page components such as brand, workspace metric, action cards, and reports icon. |
| `web/src/components/ui/` | Low-level UI primitives such as date picker and select controls, plus date utilities. |
| `web/src/features/auth/` | Preview authentication components, types, and browser-storage flag utilities. This is not production authentication. |
| `web/src/pages/<module>/` | Current module pages and their feature-only components, CSS, API files, and local types. Sales, Collections, Purchases, and Payments contain the most transaction-specific code. |
| `web/src/hooks/` | Reusable hooks and module page-order hooks. Some hooks are module-specific despite living at this shared top level. |
| `web/src/routes/`, `web/src/types/` | Navigation metadata and shared navigation types. Route declarations also exist separately in `app/router/index.tsx`. |
| `web/src/stores/` | Zustand store for in-memory Sales records. It is not the general server-state layer. |
| `web/src/lib/` | Shared utilities; currently includes `cn.ts`. No shared HTTP client was found. |
| `web/src/styles/` | Global Tailwind entry and workspace-wide shell/layout CSS. Page-specific CSS also appears under pages. |
| `web/src/assets/` | Imported icons, SVGs, images, video, and other static assets. |
| `web/scripts/` | Existing Receive Payment, Purchases, and Disbursements smoke files. `package.json` exposes only the Receive Payment and Purchases scripts. |
| `web/vite.config.ts`, `web/tsconfig*.json`, `web/tailwind.config.cjs`, `web/postcss.config.cjs`, `web/eslint.config.js` | Frontend development, compiler, styles, and lint configuration. |

### 5.3 Routing and authentication facts

- Routes are grouped under a public-only login route and a protected application-shell route. `AppLayout` renders `AppShell`; `AuthLayout` renders the login `Outlet`.
- [`web/src/app/router/guards.tsx`](../../../web/src/app/router/guards.tsx) and [`web/src/features/auth/utils/demoAuth.ts`](../../../web/src/features/auth/utils/demoAuth.ts) use a boolean in local/session storage. The flow is a preview flag, not a verified identity, company, or permission context.
- The navigation definition in `web/src/routes/navigation.ts` and route declarations in `web/src/app/router/index.tsx` are separate. Current nav items are not backed by a role/permission model.
- The wildcard route redirects to `/dashboard`; there is no dedicated not-found screen in this router. There is no explicit route-level forbidden state.
- The Sales, Collections, Purchases, and Disbursement screens coexist with static/sample module pages. Route existence alone must not be interpreted as a completed MDS workflow.

### 5.4 State, API, styles, and configuration facts

- Most interaction and form state is held in component state. `useSalesStore` is a Zustand client store. `useSearchParams` is used for some route state.
- Browser storage is used for the preview-auth flag, Sales draft data, module card ordering, and a Receive Payment bootstrap cache. These are current prototype behaviors; authenticated data persistence requires review of scope and sensitivity.
- Feature-local clients use native `fetch`; examples include `sales-entry/api/demoSalesApi.ts`, `collections/receive-payment/api.ts`, `purchases/purchase-entry/api.ts`, and `payments/disbursements/api.ts`. A central `lib/api` layer and unified server cache are not present.
- Several clients read `VITE_API_BASE_URL`; the Vite config also has a local `/api` proxy. `VITE_*` values are exposed in browser builds and must not contain secrets. No secret values were read for this assessment.
- Styling combines Tailwind utilities, `tailwind.config.cjs` brand/ink tokens, global `styles/index.css`, shared `styles/workspace.css`, and page-scoped CSS. MDS screenshots and feature notes include module-specific colors.
- The legacy `sales-entry/api/salesApi.ts` helper targets `/api/sales/transactions` and returns a locally synthesized success after request failure. No active caller was found in the Sales entry path reviewed; do not reconnect it without checking its route and success semantics. The active entry imports `demoSalesApi.ts`.

## 6. Target Frontend Architecture

The target keeps the existing React application, page URLs, module implementations, and page-based feature boundaries. It adds shared infrastructure only where repeated needs are established. It does not require moving the current tree into a new `features/` hierarchy.

```mermaid
flowchart LR
  A[Central route metadata and guards] --> B[Application shell and page layout]
  B --> C[Module page composition]
  C --> D[Feature components and form state]
  C --> E[Feature hooks or page orchestration]
  E --> F[Feature API service and contract types]
  F --> G[Shared transport: lib/api, proposed]
  G --> H[Agreed Laravel API]
  C --> I[Shared common and UI components]
  I --> J[Design tokens and shared styles]
  H --> G --> F --> E --> C
```

### 6.1 Target responsibilities

- **Application infrastructure:** Root composition, providers when genuinely needed, route metadata, route boundaries, and environment configuration. No module-specific business logic.
- **Shared components:** App shell, navigation, low-level controls, feedback, responsive layout primitives, and truly reusable common components.
- **Module page composition:** Existing `pages/<module>/` remains the current feature boundary. Pages assemble feature components and coordinate the screen; large workflows can be decomposed into hooks/services without replacing their behavior.
- **Feature API services:** Keep endpoint paths, request/response types, serialization, and feature-specific error interpretation with the module that consumes the contract.
- **Shared API infrastructure:** A small `lib/api` layer may centralize base URL resolution, common request/response parsing, and transport-level errors. It must not become a single domain service or invent endpoint behavior.
- **State:** Local component state by default; shared client state only for cross-page client concerns; server state remains a distinct category with tenant-aware cache invalidation.
- **Utilities and types:** Put feature-only helpers/types with the feature; place genuinely cross-feature types/helpers in shared directories. Do not create generic “utils” or “types” as a dumping ground.
- **Design system:** Shared tokens and primitives support the existing brand and module variation. Detailed component and visual rules remain in STD-003.
- **Testing:** Preserve current smoke scripts. A shared test directory or mocking layer can be added after coverage and dependency choices are agreed.

## 7. Directory Structure and Responsibilities

### 7.1 Current structure (simplified)

```text
web/
├── package.json, vite.config.ts, tsconfig*.json, tailwind.config.cjs,
│   postcss.config.cjs, eslint.config.js
├── scripts/                         # Existing feature smoke scripts
└── src/
    ├── main.tsx, App.tsx
    ├── app/router/                  # Router and guards
    ├── assets/                      # Icons, images, SVG, video
    ├── components/
    │   ├── common/
    │   ├── layout/                  # AppShell, Sidebar, Navbar
    │   └── ui/                      # Shared low-level controls
    ├── features/auth/               # Preview auth
    ├── hooks/                       # Shared and module card hooks
    ├── layouts/
    ├── lib/                         # Current shared utilities
    ├── pages/<module>/              # Pages and module/workflow components
    ├── routes/                      # Navigation metadata
    ├── stores/                      # Current Sales Zustand store
    ├── styles/                      # Global and workspace styles
    └── types/                       # Shared navigation types
```

### 7.2 Proposed additive structure

```text
web/src/
├── app/
│   ├── router/                      # Existing router, improved incrementally
│   ├── providers/                   # Add only for shared providers actually adopted
│   └── config/                      # Add only for centralized public app config
├── components/
│   ├── common/                      # Cross-feature compositions
│   ├── layout/                      # Shared application chrome
│   └── ui/                          # Reusable, domain-neutral primitives
├── features/auth/                  # Existing cross-cutting auth area, future integration
├── hooks/                           # Keep truly shared hooks and existing compatibility
├── layouts/
├── lib/
│   ├── api/                         # Proposed shared transport/error handling
│   └── ...                          # Existing small shared utilities
├── pages/<module>/                  # Existing feature boundary; no bulk move
│   ├── components/                  # Module-only UI
│   ├── api/                         # Feature service when a flow needs it
│   ├── hooks/                       # Feature orchestration when useful
│   ├── types/                       # Feature-only contract/state types when useful
│   └── utils/                       # Feature-only pure helpers when useful
├── routes/
├── stores/                          # Shared client state only
├── styles/                          # Global/tokens/workspace styles
├── types/                           # Truly cross-feature types
└── tests/                           # Proposed only if shared test fixtures become useful
```

The target is a placement guide, not a request to create empty directories. Existing `pages/<module>/...` API locations, CSS, and components stay in place. New work can use the adjacent feature subdirectories as the need arises.

### 7.3 File-placement rules

1. Keep a component local to its module until another feature demonstrably needs the same behavior and the shared abstraction has a stable interface.
2. Put transport endpoint functions and contract-shaped types with their owning feature. Put only transport mechanics in `lib/api`.
3. Keep one-off form state and UI toggles local to the page/component. Use a shared store only for client state genuinely consumed across routes.
4. Keep route metadata in the route/navigation area; avoid scattering path literals or creating another registry that drifts from the router.
5. Keep global tokens and reset/base styles in shared style files; keep specialized workflow styling with the current feature until a deliberate standardization is approved.
6. Put assets in `assets/` when shared or broadly reused; feature-only artwork may remain near the owning page if that matches existing conventions and build handling.
7. Do not relocate or rename current files under this standard. Migrate a feature only as a separate, reviewed, behavior-preserving task.

## 8. Module Architecture

The frontend mirrors the MDS ownership boundaries. These rows summarize architectural relationships, not additional business rules.

| MDS | Frontend feature responsibility | Ownership and dependency guidance |
|---|---|---|
| [MDS-000 Core](<../../../modules/MDS-000 SimpleBIZ One Core Module Design Specification v1.3.docx>) | Cross-cutting shell, session/company context, access-aware navigation, common validation feedback, and shared platform UI as those contracts exist. | Core does not become an owner of Sales, payment, inventory, or other transaction meaning. Its status is For Review. |
| [MDS-100 Dashboard](<../../../modules/MDS-100 Dashboard Module Design Specification v1.1.docx>) | Read-oriented dashboard composition, metric display, alert states, and navigation to authorized source workflows. | Consume metric/source contracts from domain owners; do not post or own their records. |
| [MDS-200 Sales & Receivables](<../../../modules/MDS-200 Sales & Receivables Module Design Specification v1.2.docx>) | Sale entry, sales records, receivable views, and sales correction interactions. | Sales owns sale/receivable meaning. Collection applications belong to MDS-300; cash effects to MDS-700; stock effects to MDS-600. |
| [MDS-300 Collections & Receipts](<../../../modules/MDS-300 Collections & Receipts Module Design Specification v1.0.docx>) | Receive payment, receipt history, applications, unapplied amount, and remittance interactions when contracts exist. | Consume receivables from MDS-200. Receipt/application is MDS-300; resulting account movement belongs to MDS-700. |
| [MDS-400 Purchases & Payables](<../../../modules/MDS-400 Purchases & Payables Module Design Specification v1.1.docx>) | Purchase entry/history, suppliers, orders, payables, receiving, and source-specific status. | Supplier obligations and purchase records belong here. Payment execution is MDS-500; stock is MDS-600; cash movement is MDS-700; expense recognition is MDS-800. |
| [MDS-500 Payments & Disbursements](<../../../modules/MDS-500 Payments & Disbursements Module Design Specification v1.1.docx>) | Outgoing payment preparation, approval/release/execution status, records, and source links when the complete contract exists. | Consumes eligible obligations, including MDS-400 and MDS-800 sources. It does not own expense recognition or cash-account balance. |
| [MDS-600 Inventory](<../../../modules/MDS-600 Inventory Module Design Specification v1.0.docx>) | Stock item/movement/availability/count/transfer screens as implemented against an agreed inventory contract. | MDS-1000 supplies item, unit, and place identity. Sales and Purchases supply source events; Inventory owns resulting stock state. |
| [MDS-700 Cash Accounts](<../../../modules/MDS-700 Cash Accounts Module Design Specification v1.0.docx>) | Cash-account records, movements, transfers, counts, reconciliation, and derived balances against approved contracts. | Collections and Payments provide source events. Cash Accounts owns actual account movement and balance, not the original receipt or payment intent. |
| [MDS-800 Expenses](<../../../modules/MDS-800 Expenses Module Design Specification v1.0.docx>) | Expense recognition, category, review/approval, reimbursement, and history screens when those workflows are contracted. | Expense meaning belongs here; settlement belongs to MDS-500 and cash movement to MDS-700. A purchase “intended use” view does not transfer expense ownership. |
| [MDS-900 Reports & Analytics](<../../../modules/MDS-900 Reports & Analytics Module Design Specification v1.0.docx>) | Read-only report definitions, filters, display, export initiation, and output feedback when supported. | Use source-owned facts and permissions; never create a competing ledger or imply unsupported metrics. |
| [MDS-1000 Master Registries](<../../../modules/MDS-1000 Master Registries Module Design Specification v1.0.docx>) | Registry discovery, identity details, lifecycle actions, and delegated quick-create entry points. | Maintain canonical shared identity and stable IDs. A contextual customer/supplier/item action should return to the same owning record, not create a second identity model. |
| [MDS-1100 Settings & Administration](<../../../modules/MDS-1100 Settings & Administration Module Design Specification v1.1.docx>) | Company/user/access/configuration settings and administration screens as contracts are agreed. | Settings govern configuration, access and entitlements across modules; it does not own operational transaction records. |

See MDS-200 §§3, 9–12, 15–16 and 18; MDS-300 §§3, 11 and 15–16; MDS-400 §§5, 11–12 and 16; MDS-500 §§5, 11 and 15–18; and the corresponding scope, workflow, dependency, permission, data, UI, and quality sections in the other MDS documents. MDS-000 remains the common design framework; formal approval remains pending.

## 9. Application Routing and Layout Architecture

| Concern | Current architecture | Target standard |
|---|---|---|
| Route definition | Central `BrowserRouter` and route declarations in `app/router/index.tsx`; navigation metadata separately lives in `routes/navigation.ts`. | Keep route declaration centralized. Reconcile route and nav metadata incrementally so path, label, and access metadata do not drift. |
| Public/protected routes | `/login` is public-only; application routes sit under `ProtectedRoute` and `AppLayout`. | Keep public/authenticated route groups distinct. Add auth/session handling only after the production auth contract is agreed. |
| Route guards | Current guard checks the demo local/session flag only. | Guards may improve UX based on authenticated session and permissions, but backend authorization remains mandatory. Keep unauthenticated and authenticated-but-forbidden states distinct when the contract is available. |
| Layout | `AuthLayout` wraps login. `AppLayout` renders `AppShell`; shell owns `Sidebar`, `Navbar`, responsive drawer/collapse, and route `Outlet`. | Preserve shell ownership of application chrome. Feature pages own only route content; do not rebuild shared navigation inside module pages. |
| Nested routes | Route children are composed under the protected shell; some feature workflows have separate URL paths and search parameters. | Use URL paths for shareable/navigable state and nested route composition for related views. Preserve existing URLs unless a separately reviewed routing change is approved. |
| Access-aware navigation | Current navigation is static; no role/permission contract is applied. | Render navigation/actions from agreed access/entitlement data when available. Hiding a link is not authorization. |
| Not found / access denied | Unknown paths redirect to `/dashboard`; no dedicated not-found or forbidden route is present. | Add explicit not-found and access-denied views when product behavior and auth response mapping are agreed. Do not map every unknown or failed route to a dashboard success state. |
| Route loading | Current page imports are static. | Consider route-level `lazy`/`Suspense` for large module pages. Keep a useful loading fallback and validate deep links/refresh behavior before rollout. |

## 10. State Management Architecture

| State kind | Current use | Target rule |
|---|---|---|
| Local component state | Forms, dialogs, accordions, loading flags, and page interactions use React state. | Default for state used by one component/page. Lift only to the nearest common owner that needs it. |
| Shared client state | `stores/useSalesStore.ts` holds in-memory Sales records in Zustand. | Use Zustand for genuine cross-route client state, not as a mirror for API-owned records. Keep store types and actions focused. |
| Server state | Feature API clients load and submit data. No common server-state cache library is present. | Keep fetched records server-owned. Adopt a cache/query library only after API conventions, invalidation, tenant keying, and dependency approval are settled. |
| Form state | Forms maintain local state and feature-specific draft flows. Sales currently persists a draft in local storage. | Keep form state local unless the workflow requires a durable, server-managed draft. Treat browser drafts as untrusted and potentially sensitive. Do not silently migrate draft semantics. |
| URL state | Some workflows use `useSearchParams` for view/filter/action state. | Use URL state for meaningful shareable filters, selected view, and navigation context; validate and normalize query input. Avoid storing authoritative record state only in a query string. |
| Browser storage | Current code stores demo auth, card ordering, Sales draft data, and a Collections bootstrap cache. | Store only low-risk preferences or explicitly approved draft/cache data. Scope API cache data to identity and company once those contexts exist; invalidate it on logout or company change. Do not place credentials, secrets, or private attachments in generic browser storage. |

Rules:

1. One authoritative source per server record. Do not maintain independent copies in component state, Zustand, and a future query cache without a clear synchronization purpose.
2. Do not globalize temporary UI state merely to make it available everywhere.
3. Treat local storage, session storage, and URL values as client-controlled, stale, and potentially visible to another user of the same browser profile.
4. Before production tenant-aware caching, ensure company/account changes cannot reuse another context’s data and that logout removes scoped cached data. Exact cache keys and auth-session handling depend on the contract with Kyle.
5. Do not persist auth tokens or choose a token-storage mechanism in frontend architecture work without an approved auth design.

## 11. API Integration Architecture

### 11.1 Layering

Target request flow:

```text
Feature page
  -> feature hook/orchestration (when useful)
    -> feature API service and contract types
      -> shared transport/error handling (proposed `src/lib/api/`)
        -> agreed Laravel API contract
```

Existing API services remain where they are. The shared transport layer is a future addition, not a requirement to move every `fetch` call now.

### 11.2 Current behavior

- Native `fetch` is used by the Sales demo, Receive Payment, Purchases, and Disbursements clients. Each feature builds request URLs and response/error handling in its own area.
- Several clients read `VITE_API_BASE_URL`; the Vite development server proxies `/api` to Laravel at `http://127.0.0.1:8001`.
- The active Sales entry uses `sales-entry/api/demoSalesApi.ts`. A separate legacy `salesApi.ts` targets another path and synthesizes a local success on request failure; its call site was not found in the active entry reviewed.
- Public `/api/v1/demo/...` integrations and the authenticated `/api/v1/sales/credit` contract are different security and company-context boundaries.
- MDS documents do not define detailed endpoint contracts. Existing paths and payloads come from backend API documents and source and must not be inferred from UI images.

### 11.3 Target rules

1. A page calls a feature service (directly or through a small feature hook); it should not know base-URL rules, header assembly, or generic response parsing.
2. Feature services own endpoint paths and typed feature request/response shapes. The shared transport owns only reusable HTTP mechanics and typed transport errors.
3. Derive endpoint behavior from an agreed API contract. Do not introduce endpoint paths, status transitions, pagination, filter names, or payload fields based only on UI affordances.
4. Keep client-side validation for usability. The server remains authoritative for business calculations, permissions, tenant scope, and transaction effects.
5. Distinguish loading, empty, validation, authorization, conflict, network, and server failure states where the contract exposes those outcomes. Never convert an unknown write result to success.
6. For a contract that supports idempotency, retain the original request identity and payload when retrying an uncertain write. Do not automatically issue a new key or payload after a timeout.
7. Retry read requests only under an agreed policy. Do not automatically retry transaction writes unless the endpoint contract and idempotency behavior make the retry safe.
8. Keep demo clients visibly and structurally separate from authenticated clients. Never send real financial data to a public demo endpoint.
9. Keep detailed headers, endpoint contracts, retry policy, error schema, and client implementation requirements for STD-004 and Kyle’s API documentation.

## 12. Authentication and Tenant Architecture

### 12.1 Existing preview boundary

`features/auth/` implements a preview sign-in flow. `demoAuth.ts` stores only a boolean demo-authenticated flag in local or session storage; `ProtectedRoute` uses that flag. It does not establish a verified user, Supabase session, company membership, role, or authorization. The app’s demo route guard must not be described as production authentication.

Most existing transaction integrations use the backend’s public demo route group, gated by backend configuration and a configured demo company. The authenticated credit-sale contract is separate: it requires a Supabase access token, `X-Company-Id`, company membership, and role authorization. The frontend is not currently wired to that authenticated credit-sale contract.

### 12.2 Production architecture requirements (pending coordination)

- Agree with Kyle how the frontend obtains and refreshes the authenticated session, how company membership/selection is represented, which role/entitlement data is returned, and how session expiry is reported.
- Put an agreed session/company context behind a small application boundary so feature services do not invent identity headers or read arbitrary browser values.
- Keep user identity and selected company separate from the business records rendered by a page. Backend authorization and tenant scoping remain authoritative.
- Handle unauthenticated and forbidden responses as different states once their contract is defined. Clear user/company-scoped client caches on logout or context change.
- Do not choose or prescribe Supabase token persistence in this standard. Use only the storage/session behavior agreed by the owners and supported by the selected auth integration.
- Keep demo accounts/data clearly separated from authenticated production data and environments. A preview flag must never authorize real data.

The auth provider, token lifetime/refresh behavior, company selector, role model, access-denied UX, and approved storage mechanism remain pending coordination with Kyle and product ownership.

## 13. Design System Architecture

### 13.1 Current state

The current visual foundation includes Tailwind `brand` and `ink` color groups, shared workspace CSS variables and page typography, shared layout/common/UI directories, and multiple module-specific stylesheets. UI references use shared navigation and card patterns while varying module colors and illustrations. These are real existing conventions, not yet a complete governed design system.

### 13.2 Target architecture

- **Tokens:** Store stable global brand, ink, surface, border, spacing, and type tokens in the existing Tailwind/CSS-token layer. Keep module accent colors as named semantic variants rather than unrelated literals scattered across new code.
- **Layout primitives:** Keep app shell, content width, page heading, responsive spacing, and shared workspace composition in layout/common layers.
- **UI primitives:** Keep domain-neutral inputs, selects, date controls, buttons, dialogs, tables, and feedback components in `components/ui/` when their behavior and accessibility are reusable.
- **Feature components:** Keep sales, receipt, payable, disbursement, inventory, and registry-specific components within their existing feature/page folders.
- **Forms and tables:** Share behavior/accessibility primitives where useful; domain-specific fields and columns stay with the feature and MDS owner.
- **Feedback:** Provide consistent loading, empty, error, success, and permission feedback patterns. A success state must represent confirmed server success for a posted transaction.
- **Module variation:** Preserve the SimpleBiz identity and approved UI references. A shared system may parameterize an accent but must not erase module distinctions without design approval.
- **Showcase:** A development-only design-system showcase may be added later to inspect approved tokens/components. It does not currently exist. If created, it must not become a production route or contain real customer/financial data.

STD-003 owns detailed token names, component APIs, visual rules, and showcase scope. This section defines architectural placement only.

## 14. Frontend and Backend Responsibility Boundaries

| Frontend owns | Backend owns | Jointly coordinate |
|---|---|---|
| Screen composition, navigation affordances, form input, client usability checks, loading/empty/error states, formatting, accessible controls, and display of returned results. | Authentication enforcement, company membership and tenant isolation, roles/permissions, authoritative calculations, transaction state transitions, numbering, persistence, idempotency, and audit evidence. | API request/response contracts, auth/company context, error mapping, cross-module effects, retry behavior, integration test boundaries, demo-data policy, and rollout compatibility. |

Frontend validation is advisory and exists for usability. It cannot authorize a request or make a transaction valid. A preview, optimistic UI update, cached record, or generated receipt number is not proof that the server committed a transaction. The frontend displays the server-confirmed result and communicates an uncertain outcome as uncertain.

## 15. Security Architecture

1. **Credentials and secrets:** Never embed Supabase secret keys, database URLs/passwords, server tokens, or other credentials in source, committed files, screenshots, or `VITE_*` variables. `VITE_*` configuration is public to the browser.
2. **Authentication:** The preview flag is not an access control. Do not use frontend guards as a substitute for backend authentication or authorization.
3. **Tenant isolation:** Do not infer company scope from a local storage value or route string and trust it. Use only the agreed session/company context; the backend validates every operation and record scope.
4. **Storage:** Do not persist credentials or private attachments in generic browser storage. Review existing draft/cache persistence before allowing authenticated sensitive data. Use no new token-storage mechanism without approval.
5. **Demo versus production:** Only use demo endpoints for explicitly permitted test/demo data. Keep API base URLs and environment labels clear; never switch real customer/financial data to the demo route as a fallback.
6. **Untrusted values:** Treat query strings, persisted state, form input, and API responses as untrusted. Validate expected shapes at integration boundaries; render text safely; do not rely on display filtering to secure data.
7. **Error handling:** Show a safe, useful message without credentials, raw tokens, internal stack traces, database details, or unrelated tenant data.
8. **Cache and logout:** On an approved identity or company transition, clear or invalidate scoped client data and drafts according to the retention contract so one browser session cannot display another context’s cached records.

This standard does not prescribe whether the production auth library stores tokens in memory, cookies, or another approved mechanism.

## 16. Performance and Maintainability

- Consider route-level code splitting for large feature pages because current route modules are statically imported. Introduce it incrementally and verify direct route loads and navigation fallbacks.
- Measure bundle impact before optimization. Avoid adding charting, UI, query, or icon dependencies when existing code can satisfy the need.
- Keep static asset imports intentional. Prefer appropriately sized image/vector assets and do not duplicate an existing shared asset without a reason.
- Break up large feature pages along stable presentation, form, and service boundaries when doing so improves change safety. Preserve current props, interaction, payload, and transaction behavior during refactoring.
- Use memoization only where profiling or a concrete repeated computation/render cost justifies it; avoid blanket `memo`, `useMemo`, or global state additions.
- Deduplicate safe reads within a feature or shared query layer where beneficial. Keep write retries tied to the endpoint’s idempotency contract.
- Avoid one copy of the same shell, card, form control, or loading/error behavior per module when it is truly shared. Avoid a generic abstraction that forces distinct business flows into the same component.
- Current Tailwind configuration contains multiple feature-specific animation entries, and several pages use their own CSS. Consolidation may be considered with design review; do not remove or alter existing animation behavior as part of an architectural-only change.
- Reduce TypeScript debt by diagnosing and fixing scoped areas before expanding strict compiler flags across all pages.

## 17. Architectural Migration Strategy

Migration is incremental and does not relocate existing files. Each implementation task should preserve the current behavior and integration until the replacement has an agreed contract and verification plan.

1. **Documentation and governance:** Confirm MDS review status, maintain the implementation traceability record, and reconcile stale orientation documentation in a separately authorized docs task.
2. **Frontend stabilization:** Establish current lint/build/smoke baselines; catalog route behavior, API clients, storage, and existing demo/auth boundaries. Do not use old handoff claims as current test results.
3. **Shared design system:** Agree global tokens and reusable component boundaries in STD-003; refine shared primitives while preserving page-specific layout and module identity.
4. **Shared frontend infrastructure:** If justified, add a small public config module and transport/error wrapper in `lib/api`; gradually adapt one feature at a time. Do not move all pages or replace native `fetch` by default.
5. **API integration standards:** Agree request typing, errors, pagination, idempotency, and retry conventions with Kyle in STD-004 and the backend contracts. Migrate feature clients only where the accepted standard requires it.
6. **Authentication and company context:** Integrate only after auth/session, company membership, access roles, token lifecycle, and storage behavior are agreed with Kyle. Keep demo and authenticated flows separate during transition.
7. **Dependency-aware module development:** Respect MDS ownership: Master Registries and Settings/Core context cross-cut features; sales receipts and purchase/disbursement flows depend on Collections, Payments, Inventory, and Cash Accounts effects; Expenses is recognized separately from payment; Dashboard and Reports consume source-owned records. Do not order work by MDS number alone.
8. **Testing and production readiness:** Expand coverage around existing smoke flows and cross-module effects. Test company switching/logout, uncertain writes, server validation, and error states when their contracts exist. Production readiness requires backend, database, deployment, and security verification beyond this frontend standard.

No step authorizes a source, API, schema, dependency, or deployment change by itself.

## 18. Architectural Constraints and Pending Decisions

### 18.1 Current constraints and technical debt

- MDS document-control status is **For Review** even though project notes call the MDS authoritative.
- Root/web README and `IMPLEMENTATION_CONTEXT.md` describe the initial foundation; they do not describe the current feature/API implementation level.
- Router and navigation metadata are separate; routes are statically imported; unknown routes redirect to Dashboard.
- The auth guard remains a local/session demo flag. No frontend authenticated company/permission context was established in the reviewed source.
- API clients are feature-specific and inconsistent; no shared HTTP client or general server-state cache exists.
- Some browser persistence is not yet designed for authenticated multi-company sensitivity. It needs a policy before being used for private business data.
- The authenticated credit-sale API and public demo sales flow have different contracts. Public demo APIs are documented for test data only.
- A legacy Sales API helper has different endpoint and fallback-success behavior from the active demo client; its call site was not found in the entry path reviewed.
- Backend API coverage is incomplete for some frontend routes, and the Purchases route list and API documentation have known differences noted in the Phase 1.1 audit.
- Several module landing pages remain sample/presentation surfaces; route presence is not a claim of a complete MDS implementation.

### 18.2 Decisions requiring coordination

- Whether and when each MDS is approved for implementation.
- Supabase auth integration, session refresh/expiry, approved token storage, company selection/context, and role/entitlement response shape.
- Public demo endpoint policy and the data that may be sent to those endpoints.
- Missing or inconsistent contracts for Disbursements, Purchase Orders/receiving, Inventory, Cash Accounts, Expenses, Reports, and Settings.
- Canonical Master Registries ownership when a feature offers quick-create.
- Cross-module UI actions such as supplier payment, expense payment, cash remittance, receipt application, stock release, and their source/target destinations.
- Whether TanStack Query, Axios, MSW, stricter TypeScript flags, a dev design-system showcase, or any other dependency/tool is justified.

Until resolved, do not create an API, security policy, or business rule to fill the gap.

## 19. Architecture Compliance Checklist

Before merging a frontend feature, reviewers should verify the applicable items:

- [ ] The applicable MDS and any relevant UI reference were reviewed; unresolved “For Review” status or conflicts are called out.
- [ ] The feature uses the MDS-defined owning module; contextual actions do not duplicate another module’s records or effects.
- [ ] The route is registered centrally and follows the existing shell/layout boundary.
- [ ] New feature components, API functions, hooks, and types are placed with their owner; shared code has a real cross-feature use case.
- [ ] The endpoint and payload come from an agreed backend API contract; no route or business rule was inferred from a mockup.
- [ ] Client validation supports the user without replacing server validation or authoritative calculations.
- [ ] Transaction success is shown only after server confirmation; uncertain writes preserve the contract’s idempotency key and payload.
- [ ] Demo and authenticated APIs/data remain clearly separated; no secret is placed in browser-visible configuration.
- [ ] Company/account-scoped state and caches cannot be reused across authenticated contexts; storage does not add sensitive data without approval.
- [ ] Loading, empty, validation, network, conflict, unauthorized, forbidden, and server-error states are appropriate to the available contract.
- [ ] Reusable UI follows the current brand/reference direction and maintains accessible names, focus behavior, and responsive layout.
- [ ] Existing working routes and flows are preserved; any refactor has a scoped behavior comparison and rollback path.
- [ ] Relevant smoke/build/lint checks were run and their results recorded; unavailable runtime/deployment checks are identified honestly.
- [ ] Documentation/traceability records were updated only where authorized and match the implemented source.

## 20. Revision History

| Version | Date | Status | Owner | Change |
|---|---|---|---|---|
| 1.0 | 2026-12-15 | For Review | Frontend Development | Initial architecture standard documenting current frontend structure and proposing an incremental target. |
