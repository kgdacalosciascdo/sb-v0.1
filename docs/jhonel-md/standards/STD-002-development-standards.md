# STD-002 — SimpleBiz Frontend Development Standards

| Field | Value |
|---|---|
| Document ID | STD-002 |
| Title | SimpleBiz Frontend Development Standards |
| Version | 1.0 |
| Status | For Review |
| Owner | Frontend Development |
| Scope | SimpleBiz Web Application |
| Related Standard | [STD-001 — Frontend Architecture Standard](STD-001-frontend-architecture.md) |
| Date | 2026-12-15 |

> This document proposes implementation and maintenance practices for the existing SimpleBiz web frontend. Its status is **For Review**; its recommendations are not presented as formally approved policy. Apply it with STD-001, the applicable business requirements, and agreed backend contracts. It does not authorize source changes, new dependencies, API behavior, or business rules.

## 1. Purpose and Scope

STD-002 defines how frontend work should be documented, implemented, reviewed, and reported. It applies to new features, fixes, and maintenance in the SimpleBiz web application under [web/](../../../web/).

It complements STD-001: STD-001 governs architecture and responsibility boundaries; this standard governs day-to-day frontend development practices. It does not replace module requirements in the MDS documents, define API contracts, or prescribe detailed design tokens and component specifications reserved for STD-003.

Existing code may not yet follow every proposed convention. Adoption should be incremental and scoped to authorized work. This standard does not require immediate renaming, restructuring, rewrites, compiler changes, dependency changes, or behavior changes.

## 2. Documentation Governance

### 2.1 Required reading and authority

Before implementation, review:

1. STD-001 and this standard, noting that both are currently **For Review**.
2. MDS-000 and the MDS for the feature’s owning module. The current repository contains these 12 MDS documents; each is marked **For Review**, so none is treated here as formally approved:
   - [MDS-000 — Core v1.3](../../../modules/MDS-000%20SimpleBIZ%20One%20Core%20Module%20Design%20Specification%20v1.3.docx)
   - [MDS-100 — Dashboard v1.1](../../../modules/MDS-100%20Dashboard%20Module%20Design%20Specification%20v1.1.docx)
   - [MDS-200 — Sales & Receivables v1.2](../../../modules/MDS-200%20Sales%20%26%20Receivables%20Module%20Design%20Specification%20v1.2.docx)
   - [MDS-300 — Collections & Receipts v1.0](../../../modules/MDS-300%20Collections%20%26%20Receipts%20Module%20Design%20Specification%20v1.0.docx)
   - [MDS-400 — Purchases & Payables v1.1](../../../modules/MDS-400%20Purchases%20%26%20Payables%20Module%20Design%20Specification%20v1.1.docx)
   - [MDS-500 — Payments & Disbursements v1.1](../../../modules/MDS-500%20Payments%20%26%20Disbursements%20Module%20Design%20Specification%20v1.1.docx)
   - [MDS-600 — Inventory v1.0](../../../modules/MDS-600%20Inventory%20Module%20Design%20Specification%20v1.0.docx)
   - [MDS-700 — Cash Accounts v1.0](../../../modules/MDS-700%20Cash%20Accounts%20Module%20Design%20Specification%20v1.0.docx)
   - [MDS-800 — Expenses v1.0](../../../modules/MDS-800%20Expenses%20Module%20Design%20Specification%20v1.0.docx)
   - [MDS-900 — Reports & Analytics v1.0](../../../modules/MDS-900%20Reports%20%26%20Analytics%20Module%20Design%20Specification%20v1.0.docx)
   - [MDS-1000 — Master Registries v1.0](../../../modules/MDS-1000%20Master%20Registries%20Module%20Design%20Specification%20v1.0.docx)
   - [MDS-1100 — Settings & Administration v1.1](../../../modules/MDS-1100%20Settings%20%26%20Administration%20Module%20Design%20Specification%20v1.1.docx)
3. The applicable agreed API contract and backend handoff, when the feature integrates with the backend. Current examples include [Credit Sales API](../../../backend/docs/CREDIT_SALES_API.md), [Receive Payments API](../../../backend/docs/RECEIVE_PAYMENTS_API.md), and [Purchases API](../../../backend/docs/PURCHASES_API.md).
4. Relevant visual references and frontend implementation notes. A visual reference informs appearance; it does not establish data meaning, permissions, or backend behavior.
5. The current route, components, service, types, configuration, and working-tree changes that the task may affect. Useful project orientation includes [IMPLEMENTATION_CONTEXT.md](../../IMPLEMENTATION_CONTEXT.md), [Jhonel’s log](../../jhonel.md), and [Kyle’s log](../../kyle.md).

### 2.2 Requirements traceability and conflicts

For each change, identify the requirement or defect, owning MDS and relevant section, route or screen, API contract dependency, and verification evidence. Record unresolved items in the implementation report or the agreed feature handoff; do not imply that a pending requirement is settled.

When sources conflict:

- Record the specific documents, sections, route, and observed difference.
- Do not silently choose the source that is easiest to implement or turn a visual mockup into a business requirement.
- Preserve existing behavior while a material requirement is unresolved, unless an explicitly authorized correction is in scope.
- Ask the relevant owner to resolve business meaning. Coordinate with Kyle on endpoint behavior, payloads, authentication, authorization, tenant context, validation, transaction outcomes, and cross-module effects.
- Update the document that owns the decision after the owners agree. Do not use this standard to amend an MDS or API contract.

An undocumented requirement is not permission to invent one. Pause the dependent behavior, record the decision needed, and continue only with independent authorized work. “For Review” means review is pending; it does not mean approval.

## 3. General Development Principles

Proposed frontend work should:

- Be readable to another SimpleBiz contributor, with clear names and focused functions.
- Keep presentation, user interaction, transport, and domain ownership at their established boundaries.
- Reuse existing patterns when they fit; add shared abstractions only for a demonstrated cross-feature need.
- Prefer the simplest implementation that satisfies the agreed requirement.
- Use TypeScript to make component, state, and API boundaries understandable.
- Make changes incrementally and keep each change traceable to its authorized scope.
- Preserve working routes, permissions feedback, transaction behavior, and visual identity unless a correction is explicitly authorized.
- Separate live server data from sample, preview, and static demonstration data.
- Treat lint, type, build, and runtime results as distinct evidence; report only checks actually performed.

A local preview, client-side calculation, placeholder, or cached value must not be represented as authoritative server state.

## 4. File and Directory Conventions

Follow the existing module-first layout and the target placement in STD-001. New files should ordinarily stay beside the feature that owns them; shared files belong in shared locations only when multiple features genuinely use them.

Proposed naming conventions:

| Kind | Convention |
|---|---|
| React components and pages | PascalCase filenames and component names, such as PurchaseEntryPage.tsx |
| Hooks | use prefix and camelCase, such as usePurchaseOverview.ts |
| Utilities and API functions | camelCase names; keep feature-only helpers with that feature |
| Feature directories | Existing lower-case, hyphenated module names, such as cash-accounts and sales-entry |
| Constants | Descriptive names; use uppercase names for fixed configuration values where that improves readability |
| Types | Feature-local types.ts or a clearly named type file; keep API contract types close to their client |
| API services | Descriptive feature-local files such as api.ts or salesApi.ts |
| Zustand stores | use<Feature>Store.ts, consistent with the existing Sales store |
| Stylesheets | Feature-scoped CSS beside the feature; use existing Tailwind utilities and shared styles where suitable |
| Assets | Preserve descriptive filenames and use the existing asset categories under web/src/assets/ |
| Barrel exports | Optional. Prefer direct imports unless an index has a clear benefit; avoid broad re-exports that obscure ownership or create cycles |

These are conventions for new or deliberately touched code, not a renaming campaign. Do not move existing files solely to make the tree look uniform. Update imports and tests only when a scoped change requires it.

## 5. TypeScript Standards

- Add explicit types at public boundaries: component props, API requests and responses, store interfaces, and non-obvious utility inputs and outputs.
- Let TypeScript infer straightforward local values; avoid redundant annotations that make code harder to read.
- Use interfaces or type aliases consistently for object shapes. Use literal unions or discriminated unions when a value has a finite set of states.
- Preserve the API’s distinction among absent, nullable, and empty values. Do not convert a missing response field into a fabricated default.
- Narrow values received as unknown; in catch blocks, do not assume a thrown value is an Error.
- Avoid any, non-null assertions, and type casts that merely silence a mismatch. If a cast is necessary at a boundary, document why the runtime shape is trustworthy.
- Keep API types aligned with the agreed contract; TypeScript declarations do not validate server responses at runtime.
- Add strictness incrementally after measuring existing diagnostics and agreeing scope. The current [application TypeScript configuration](../../../web/tsconfig.app.json) does not enable strict: true; this document does not enable compiler options or authorize broad cleanup.

## 6. React Development Standards

- Use function components and compose pages from components with clear responsibilities.
- Call hooks unconditionally at the top level of a component or custom hook. Keep hook dependencies complete and do not suppress hook rules without a documented, reviewed reason.
- Use effects to synchronize with external systems, subscriptions, or asynchronous work. Prefer deriving a value during render over mirroring props or other state through an effect.
- Clean up subscriptions, timers, and stale asynchronous work. Keep effects safe under remounting and React Strict Mode.
- Keep event handlers focused on user actions. Do not create transaction identifiers, timestamps, random values, or other impure results during render.
- Compute derived display values from their source state. Use memoization when measurement or stable identity justifies it; do not add it reflexively or preserve incorrect dependencies to satisfy a lint rule.
- Use stable record identifiers for list keys. Avoid array indexes when rows can be inserted, removed, sorted, or reordered.
- Distinguish controlled and uncontrolled inputs and keep a single source of truth for each value.
- Keep component modules compatible with Fast Refresh: place reusable non-component constants, functions, and types in separate modules when the lint rule requires it.

The current lint configuration enables React Hooks and Fast Refresh rules through [eslint.config.js](../../../web/eslint.config.js). A read-only lint run for this phase found existing findings in DatePicker, Select2, PurchaseDialog, SalesEntryPage, ItemsServicesCard, and SalesReceiptModal. The exact baseline and intended treatment are recorded in Section 19 and Section 21. This standard records the issue; it does not authorize source edits.

## 7. Component Development Standards

- Pages own route-level composition and coordinate feature sections. Components should have a focused purpose and explicit props.
- Keep feature-only components in the owning feature directory. Promote a component to shared UI only after a second real use case and a stable interface are established.
- Extract repeated behavior as well as repeated markup; avoid premature abstractions that couple unrelated modules.
- Keep API calls and response interpretation out of generic presentation components. Keep transport details out of UI-only shared components.
- Split oversized transaction pages incrementally by responsibility: form sections, dialogs, display panels, hooks, and feature services. Existing examples include [SalesEntryPage](../../../web/src/pages/sales/sales-entry/SalesEntryPage.tsx), [PurchaseEntryPage](../../../web/src/pages/purchases/purchase-entry/PurchaseEntryPage.tsx), and [DisbursementEntryPage](../../../web/src/pages/payments/disbursements/DisbursementEntryPage.tsx).
- When extracting a component, preserve route behavior, form state semantics, validation, pending submission behavior, accessibility, and transaction result handling. Avoid changing workflow and structure in the same unapproved refactor.
- Keep public component props minimal and typed. Do not expose internal state setters when a small callback communicates the intended action.

Large components are existing technical debt, not a requirement for a rewrite or a fixed file-length target.

## 8. State Management Standards

- Use component state for state owned by one screen or small component subtree.
- Use Zustand only for client state that genuinely needs to be shared across distant components or routes. The existing [useSalesStore](../../../web/src/stores/useSalesStore.ts) is a client-side store, not a general cache for server records.
- Treat API data as server-owned. Do not copy it into a global store unless an agreed server-state design defines freshness, invalidation, and account/company scope.
- Derive values from their source rather than storing synchronized duplicates.
- Keep form state with its form unless a documented workflow requires draft recovery or cross-route ownership.
- Use URL state for navigable, shareable filters or view state where appropriate. Never place credentials or sensitive business data in URLs.
- Browser storage is not a default persistence layer. Review existing demo flags, draft data, card ordering, and bootstrap caches before extending storage. Do not add credentials, private attachments, or sensitive tenant data to generic browser storage.
- Scope any future authenticated cache by the agreed user/company context and clear it on logout or context change. The real identity and company context are not established by the current preview-auth flag.
- Do not add a state-management or server-cache dependency without the evaluation and approval described in Section 17.

## 9. Form Development Standards

- Build forms from labeled, semantically grouped controls with explicit, typed values.
- Derive required fields, defaults, and allowed values from the applicable requirement or contract. Do not infer business defaults from a screenshot.
- Validate early for usability, but treat backend validation as authoritative. Reconcile a successful server response with the persisted result rather than assuming client validation guarantees acceptance.
- Associate returned field errors with their fields when the contract provides field-level errors; show a clear form-level message for errors that cannot be tied to one field.
- Represent loading, saving, failed, and completed submission states distinctly. Disable or guard repeat activation while the same operation is pending.
- Use read-only state when a value should remain visible and selectable; use disabled state when an action is unavailable, and explain meaningful restrictions accessibly.
- Define cancel, reset, and draft behavior from the requirement. Do not discard a saved draft or unsaved work without clear user feedback.
- Warn about unsaved changes only when the workflow and navigation behavior are defined; do not add a new confirmation that blocks established navigation without review.
- For a write with an uncertain result, state that the result is unknown. Follow the backend contract for lookup or retry; never turn a timeout into success or blindly submit a second transaction.

## 10. Business Transaction Development Standards

These safeguards apply to Sales, Collections, Purchases, Payments, Inventory, Cash Accounts, and Expenses. They preserve the ownership boundaries in the applicable MDS and STD-001.

- Show a transaction as completed or posted only after the backend confirms that outcome and returns the authoritative record or status.
- Keep drafts visibly distinct from submitted, posted, settled, voided, or reversed records. Use only states the owning contract defines; do not invent transitions.
- Display backend-calculated totals, balances, identifiers, and statuses as authoritative. Client calculations may support entry or preview, but cannot authorize, post, or adjust a financial balance.
- Preserve stable transaction and source identifiers returned by the server. Do not substitute a display name, generated local ID, or receipt preview for the persisted identifier.
- Retry writes only according to the agreed idempotency and recovery contract. Preserve the request identity when required by that contract, and make an uncertain outcome explicit.
- Treat cross-module effects as owned by the relevant modules and backend services. Do not simulate stock movement, receipt application, payment, expense, or cash balance changes in the browser.
- Use the company currency, precision, rounding, and representation supplied by approved configuration or the API. Do not introduce a currency, tax, discount, or rounding rule in frontend code.
- Do not fabricate a receipt, voucher, invoice number, success message, or posted record while a request is pending or failed.

This section is an implementation safeguard, not a definition of transaction rules or state transitions. Those remain in approved requirements and agreed contracts.

## 11. Styling and UI Development Standards

- Preserve the SimpleBiz visual identity and the current Tailwind, shared stylesheet, and page-scoped CSS patterns unless a design phase authorizes a change.
- Reuse existing spacing, typography, color, and layout patterns where they fit the page and its visual reference. Do not create a new palette or token for a one-off screen.
- Put shared design tokens and reusable component variants in the locations agreed by STD-001 and the future STD-003. Keep page-specific styling scoped to its feature.
- Use responsive layouts that preserve access to content and actions on narrow screens. Avoid relying on horizontal page overflow for dense tables.
- Keep icon choice, sizing, and accessible names consistent with the existing UI. Decorative icons should not create duplicate screen-reader text.
- Prefer existing reusable controls for common interactions. Extend a shared component only when the behavior is broadly useful and backward compatibility is understood.
- Keep dynamic styling tied to explicit state and avoid fragile overrides that unintentionally change sibling pages.

STD-003 owns detailed design tokens, visual rules, component variants, and showcase specifications. This section does not replace those decisions.

## 12. Data Presentation Standards

- Render records with semantic tables or lists appropriate to the content. Use stable keys and clear column headings.
- Keep pagination, search, filtering, and sorting consistent with the data source. Do not present a page-local sort as a complete-dataset sort when only one server page is loaded.
- Format currency and numbers using the company configuration or API-provided currency and locale. Do not hardcode a financial metric definition or currency.
- Parse and display dates according to the contract and agreed company/time-zone behavior; avoid assuming that a date-only value is a UTC timestamp.
- Distinguish a confirmed zero from missing, unavailable, or not-yet-loaded data. Do not replace a failed read with zero.
- Provide separate loading, confirmed-empty, filtered-empty, and error states when those conditions have different meanings.
- Label static, sample, and demo values clearly. Do not style them in a way that implies they are live business records or authenticated tenant data.
- Use consistent, understandable labels for unavailable values and statuses. Explain unusual statuses in context without changing their business meaning.

## 13. Error Handling and User Feedback

- Give users a concise action-oriented message for validation, network, and unexpected failures. Do not display stack traces, raw SQL, secrets, or internal infrastructure details.
- Distinguish validation, authentication, authorization, not-found, conflict, and service failures when the agreed contract supplies that distinction.
- Keep recoverable field errors near the relevant control and broader failures visible at form or page level.
- Use loading indicators that identify the operation when waiting could otherwise be ambiguous. Keep skeletons and progress indicators from masking stale or failed data as current.
- Use toast notifications for brief confirmations; keep important transaction outcomes in the page or returned record so they remain available.
- Use confirmation dialogs only for defined consequential actions. Ensure cancel and confirm actions are explicit and keyboard accessible.
- Make recovery steps match the operation. Retry a read only when safe and appropriate; retry writes only under the agreed idempotency/recovery contract.
- Reserve detailed status-code mapping, response schemas, headers, retry policy, and shared transport behavior for STD-004.

## 14. Accessibility Standards

Use WCAG 2.2 AA as a proposed frontend target for new and materially changed flows. This is a target for future verification, not a claim that the existing application complies.

- Use semantic landmarks, headings, buttons, links, and table structures.
- Give every form field an accessible name and associate instructions, required state, and validation errors programmatically.
- Support keyboard operation, visible focus, logical focus order, and focus restoration after dialogs and drawers close.
- Implement dialogs with appropriate accessible semantics, focus containment, Escape behavior where suitable, and a clear close action.
- Do not communicate status, selection, error, or required state through color alone. Maintain adequate text and control contrast.
- Announce dynamic errors, submission status, and important updates to assistive technology without excessive announcements.
- Respect reduced-motion preferences for non-essential animation.
- Verify changed interactions with keyboard and assistive-technology checks appropriate to the scope; report checks not performed.

## 15. Security and Data Handling Standards

- Never place credentials, private keys, service-role secrets, or server-only configuration in source, frontend environment variables, or browser bundles. Values prefixed with VITE are public to the browser.
- Do not select or implement a token storage mechanism in frontend standards. Coordinate session, refresh, and storage choices with backend ownership and the approved authentication design.
- Treat route guards, hidden controls, and client-side permission checks as user experience only. Backend authentication, authorization, tenant isolation, and validation remain authoritative.
- Keep demo endpoints and data visibly separate from authenticated workflows. Never fall back from a failed authenticated request to a public demo endpoint.
- Treat URL parameters, browser storage, form values, and API responses as untrusted. Render text through safe React rendering; avoid raw HTML insertion unless a reviewed sanitization requirement exists.
- Do not log access tokens, credentials, private attachments, or unnecessary customer, supplier, employee, and financial data.
- Minimize sensitive data held in memory and do not expand local/session storage for authenticated records without an agreed policy.
- Do not use frontend filtering as tenant isolation. The server must scope every tenant-sensitive operation.

## 16. Performance Standards

- Start from observed behavior or a measured bundle/runtime issue; avoid speculative optimization.
- Keep render logic pure and avoid unnecessary state updates, effects, and expensive work in render.
- Use memoization only when measurement or referential stability justifies it. Correctness and understandable dependencies take priority.
- Use route-level lazy loading or code splitting when it improves the measured initial load and preserves navigation behavior.
- Optimize image dimensions and formats when asset cost is material. Avoid adding large libraries for functionality already provided by the platform or project.
- For large collections, use server pagination or a reviewed rendering strategy consistent with the API. Do not fetch unbounded data solely to simplify the UI.
- Debounce or otherwise control search requests only where the interaction and API contract support it; keep results and loading state understandable.
- Decompose large transaction components to improve maintainability, not as an unsupported performance guarantee.
- Recheck current build output before making bundle-size claims. An implementation handoff has recorded a large-bundle warning; this document does not claim that warning is current or quantify a performance target.

## 17. Dependency Management

Before proposing a frontend dependency, document the need, alternatives, compatibility with the current React/Vite/TypeScript/Tailwind stack, maintenance and security posture, bundle impact, and effect on existing patterns. Avoid redundant packages and prefer platform APIs or existing libraries when they are sufficient.

Do not install, upgrade, remove, or automatically migrate to Axios, TanStack Query, MSW, shadcn/ui, a newer Tailwind version, or another library as a consequence of this standard. Any such change needs a separately reviewed proposal and explicit authorization. Preserve the lockfile except when an approved dependency change requires a focused update.

## 18. Collaboration and Git Standards

These are proposed frontend-work practices and do not establish repository-wide collaboration policy.

- Inspect Git status and the relevant diff before editing. Preserve staged, unstaged, and untracked work owned by the user or another contributor.
- Keep changes within the authorized frontend scope. Do not reformat or “clean up” unrelated files.
- Respect Kyle’s backend ownership. Document API dependencies and request coordination before relying on an absent or changing contract.
- Identify shared-file collision points such as routing, navigation, app shell, package scripts, shared styles, and common UI components before parallel work.
- Raise breaking API, route, prop, or shared-component changes for review and document their consumers.
- Do not commit, push, switch branches, merge, rebase, reset, or discard changes unless the user explicitly authorizes that operation for the task.
- Provide a focused review summary identifying changed paths and any remaining backend dependency.

## 19. Refactoring and Technical Debt Standards

Address technical debt in small, authorized steps. Prioritize correctness, security, data integrity, accessibility, and newly introduced regressions before cosmetic consistency. Record significant deferred findings with their affected files, risk, and proposed owner.

For existing large transaction components, separate responsibilities while preserving behavior and verify the affected flow. For repeated API behavior, coordinate shared transport changes under STD-004. For unsafe types, fix the boundary and narrow the change before expanding TypeScript strictness. For unused files or dependencies, verify actual imports and scripts before removal. For hardcoded examples, mark them as sample/demo and replace them with live data only under a governed feature/API phase. Do not reconnect a legacy helper or change its success/fallback semantics without checking its callers and contract.

A read-only run of npm.cmd run lint from web/ on 2026-12-15 found **12 errors and 0 warnings** in the existing source:

| Finding | Existing locations | Proposed treatment when separately authorized |
|---|---|---|
| Fast Refresh export-only-components | DatePicker, Select2, PurchaseDialog, ItemsServicesCard | Move non-component exports or re-exports to suitable helper/type modules; preserve import compatibility and shared control behavior. |
| State update in effect | DatePicker | Revisit whether the value can be derived or synchronized through a design that avoids cascading state updates; preserve controlled date-picker behavior. |
| Render purity (Date.now / Math.random) | SalesEntryPage, ItemsServicesCard, SalesReceiptModal | Move time or ID creation to an appropriate user action or authoritative data source; never use a generated fallback as proof of a persisted transaction. |
| Manual memoization not preserved | SalesEntryPage | Align calculation inputs and dependencies with actual source state, then retain memoization only if useful; preserve preview correctness. |

The exact baseline is linked to [DatePicker](../../../web/src/components/ui/DatePicker.tsx), [Select2](../../../web/src/components/ui/Select2.tsx), [PurchaseDialog](../../../web/src/pages/purchases/purchase-entry/PurchaseDialog.tsx), [SalesEntryPage](../../../web/src/pages/sales/sales-entry/SalesEntryPage.tsx), [ItemsServicesCard](../../../web/src/pages/sales/sales-entry/components/ItemsServicesCard.tsx), and [SalesReceiptModal](../../../web/src/pages/sales/sales-entry/components/SalesReceiptModal.tsx). Findings are not permission to edit these files in this documentation phase. Record the baseline as pre-existing when assessing future scoped changes; do not suppress rules or misreport it as passing.

## 20. Phase-Based Development Workflow

For each authorized frontend phase:

1. Review applicable standards, MDS requirements, API contracts, UI references, and implementation notes.
2. Inspect the current route, source, configuration, Git state, and relevant behavior.
3. Define the authorized files, functional scope, dependencies, and exclusions.
4. List unresolved requirements and backend or design decisions; escalate those that block correctness.
5. Prepare a focused implementation plan and identify regression risks.
6. Implement only the authorized changes while preserving existing behavior outside the requested correction.
7. Run the appropriate source-level verification authorized for the phase.
8. Review the final diff against requirements and the preserved functionality.
9. Produce the implementation report described in Section 22.
10. Record completed work, verification limits, and pending decisions.

A completed phase does not authorize the next implementation phase. Obtain explicit authorization before proceeding to another phase.

## 21. Technical Verification Standards

For source changes, select checks appropriate to the changed code and report their exact result:

- Run targeted ESLint for changed files; use the full project lint when useful for understanding the baseline. Distinguish existing findings from introduced findings.
- Use the project TypeScript/build command when the change affects types, imports, or bundling. The current [web package scripts](../../../web/package.json) define build as TypeScript project build followed by Vite build.
- Run relevant automated tests when they exist, are in scope, and are authorized. Do not execute browser-based tests without explicit authorization.
- Review changed files and the final diff for scope, accidental edits, requirement coverage, and regression risk.
- Record commands, outcomes, skipped checks, and why they were skipped. A command that could not run is not a pass.
- Source lint, type checking, build, unit/integration tests, browser behavior, database behavior, and deployment are separate claims. One does not prove another.

Phase 1.2.2 documentation verification consists of section, link, and worktree checks only. The lint run above was read-only diagnostic evidence; no source fix, build, automated test, browser check, database check, or deployment check is claimed.

## 22. Implementation Report Standard

Use this report structure for future implementation phases, adapting a heading only when it does not apply:

1. Executive Summary
2. Authorized Scope
3. Documentation References
4. Implementation Details
5. Files Created or Modified
6. Existing Functionality Preserved
7. Technical Verification Results
8. API and Backend Dependencies
9. Known Limitations
10. Blockers and Pending Decisions
11. Recommended Next Phase

State what was changed, why, and how it was verified. Identify pre-existing failures and unverified runtime or deployment behavior explicitly.

## 23. Prohibited Development Practices

Frontend work governed by this proposal must not:

- Modify backend code, database schemas, or API contracts without the relevant ownership and authorization.
- Invent endpoints, payloads, permission rules, tenant context, financial calculations, or business transitions.
- Fabricate transaction success or modify authoritative balances in the browser.
- Rewrite the application or refactor unrelated features without explicit scope.
- Install, upgrade, remove, or migrate dependencies without review and authorization.
- Perform unauthorized Git operations or discard collaborator work.
- Expose credentials, private data, or sensitive technical details.
- Silently resolve a conflict in requirements or documentation.
- Use browser or browser automation without explicit authorization.
- Treat demo, sample, cached, or client-calculated values as live authoritative data.
- Claim a check passed when it was skipped, unavailable, or failed.

## 24. Development Compliance Checklist

Before review, confirm:

- [ ] Scope and touched files match explicit authorization.
- [ ] STD-001, this standard, applicable MDS documents, API contracts, references, and current source were reviewed.
- [ ] “For Review” requirements and conflicts are called out rather than treated as approved.
- [ ] The owning module and requirements can be traced to the implementation.
- [ ] Existing routes, behavior, UI identity, and collaborator changes are preserved outside the approved correction.
- [ ] New files follow current naming and feature ownership conventions without unnecessary moves.
- [ ] Props, API boundaries, state, and error values are typed without avoidable unsafe casts.
- [ ] Hooks, effects, render purity, component responsibilities, and stable list keys are handled correctly.
- [ ] Form validation supports usability while the backend remains authoritative.
- [ ] Draft, pending, failed, uncertain, and confirmed transaction outcomes are distinct.
- [ ] Client calculations and demo data are not presented as authoritative live records.
- [ ] Storage, credentials, tenant data, and logs follow the security boundaries.
- [ ] Loading, empty, error, and missing-data states are distinguishable.
- [ ] Keyboard access, labels, focus, dialog behavior, and motion preferences were considered.
- [ ] Dependencies and Git operations stayed within authorization.
- [ ] Relevant lint, type, build, or test checks were run and accurately reported.
- [ ] Existing failures are separated from newly introduced findings.
- [ ] The implementation report lists files, verification limits, dependencies, and pending decisions.

## 25. Revision History

| Version | Date | Status | Change |
|---|---|---|---|
| 1.0 | 2026-12-15 | For Review | Initial SimpleBiz Frontend Development Standards draft for review. |
