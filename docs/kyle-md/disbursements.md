# Module 5 Payments & Disbursements

## Entry points

- `/payments` opens the module. It shows live monthly totals, attention items, and recent posted activity.
- `/payments/entry` opens the disbursement form. The landing actions open Pay Supplier, Pay Expense, or Other Payments. Supplier Payables and receipt history also link into the form.
- `/payments/history` lists vouchers and drafts. The Check Register shows posted transactions recorded by check.
- `/payments/sources` registers employees, owners, agencies, lenders, and other payees. It also records existing expense bills, business loan balances, card statements, refund sources, taxes, and statutory contributions that have no upstream record in the current demo.

## Posting

- Supplier invoice allocations reuse the existing purchase payment service. Unallocated supplier amounts are tracked as open advances.
- Expense payments apply to registered expense bills. The sum of allocations must match the payment.
- Supplier advances can reference an existing purchase order for the selected supplier.
- Employee advances, employee loans, refundable deposits, and Other Receivables keep an open balance. Owner withdrawal summaries group prior withdrawals by calendar year.
- Business loan principal reduces the selected obligation. Interest, fees, and penalties contribute to the cash payment.
- Customer overpayment refunds use the unapplied credit on a real receipt. Receipt history shows the remaining refundable credit. Other refund types use a recorded source obligation.
- A posted transaction updates its source balances, records the outflow and audit entry, and gets a DIS number in one database transaction. Submitting the same posting key again returns the previous outcome. Drafts have no cash or source-balance effects.
- Attachments accept PDF, PNG, or JPEG up to 10 MB. The API stores the bytes in PostgreSQL and returns the filename and MIME type in transaction details.

## Deployment and scope

Run `php artisan migrate --force` with the production database configuration before deploying the new application code. The existing demo-company setting controls the endpoints. Keep the demo company limited to synthetic data. Production authentication, bank execution, approvals, reversals, check clearing, recovery of posted advances and deposits, and a full general ledger are outside this entry-screen implementation.

The API follows the existing Laravel structure under `app/Http/API`, `app/Http/Requests`, `app/Services`, and `app/Models`. Routes are in `backend/routes/api.php`. Check the shared route and Purchases files when merging with simultaneous work.
