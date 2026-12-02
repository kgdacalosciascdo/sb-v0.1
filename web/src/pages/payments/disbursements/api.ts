import type { Account, Proof } from '../../purchases/purchase-entry/api'

export const purposes = {
  supplier: 'Pay Supplier',
  expense: 'Pay Expense',
  owner_withdrawal: 'Owner Withdrawal',
  supplier_advance: 'Supplier Advance',
  employee_advance: 'Employee Cash Advance',
  employee_loan: 'Employee Loan',
  employee_benefit: 'Employee Benefit',
  deposit: 'Refundable Deposit',
  loan_repayment: 'Loan Repayment',
  card_payment: 'Credit Card Bill Payment',
  customer_refund: 'Customer Refund',
  tax: 'Tax Remittance',
  contribution: 'Statutory Contributions',
  general: 'General Disbursement',
}
export type Purpose = keyof typeof purposes
export const isPurpose = (value: string): value is Purpose => Object.hasOwn(purposes, value)
export const payeeKinds: Record<Purpose, string[]> = {
  supplier: ['supplier'], expense: ['supplier', 'external'],
  owner_withdrawal: ['owner'], supplier_advance: ['supplier'],
  employee_advance: ['employee'], employee_loan: ['employee'],
  employee_benefit: ['employee'],
  deposit: ['supplier', 'external'], loan_repayment: ['lender'], card_payment: ['lender'],
  customer_refund: ['customer'], tax: ['agency'], contribution: ['agency'],
  general: ['supplier', 'external', 'employee', 'owner', 'agency', 'lender', 'customer'],
}
export const refundTypes = {
  overpayment: 'Customer Overpayment', advance: 'Customer Advance',
  credit_note: 'Sales Return / Credit Note', deposit: 'Refundable Deposit Received',
}
export const taxTypes = {
  income: 'Income Tax', vat: 'Value-Added Tax (VAT)', percentage: 'Percentage Tax',
  ewt: 'Expanded Withholding Tax (EWT)', compensation: 'Withholding Tax on Compensation', fwt: 'Final Withholding Tax (FWT)',
}
export const contributionTypes = {
  sss: 'SSS Contributions', philhealth: 'PhilHealth Contributions', pagibig: 'Pag-IBIG Contributions',
}
export const loanParts = { principal: 'Principal Amount', interest: 'Interest Amount', fees: 'Fees & Charges', penalties: 'Penalties' }
export const accountTitles = { other_receivables: 'Other Receivables', other_expense: 'Other Expense' }
export const repaymentMethods = { payroll: 'Payroll Deduction', direct: 'Direct Payment' }
export const methods = ['Cash', 'Bank Transfer', 'Check', 'E-Wallet', 'Credit Card']

export interface Payee { key: string; name: string; code: string; kind: string }
export interface Bootstrap { payees: Payee[]; accounts: Account[]; today: string }
export interface Source {
  id: string; number: string; description: string; document_date: string; due_date?: string
  original_cents: number; balance_cents: number; subtype?: string; period?: string
  details?: { employee_cents?: number; employer_cents?: number; statement_cents?: number; account_reference?: string }
}
export interface Context {
  documents: Source[]
  orders: { id: string; number: string }[]
  balance_cents: number
}
export interface Allocation { id: string; amount: string }
export interface Form {
  draft_id?: string
  purpose: Purpose
  payee_key: string
  cash_account_id: string
  payment_date: string
  method: string
  amount: string
  reference: string
  notes: string
  details: Record<string, string>
  allocations: Allocation[]
  attachment?: Proof
}
export interface SavedDisbursement {
  id: string
  number: string | null
  status: 'draft' | 'posted'
  purpose: Purpose
  cash_account_id: string
  payee_key: string
  payment_date: string
  amount_cents: number
  open_cents: number
  snapshot: {
    payee: Payee
    method: string
    reference: string
    account_name: string
    details: Record<string, string | number>
    notes: string
    attachment?: Omit<Proof, 'content'>
    source_number?: string
    allocations: Allocation[]
    applied_documents: (Source & { applied_cents: number; remaining_cents: number })[]
  }
}

export interface PaymentsOverview {
  monthly: Record<'total' | 'supplier' | 'expense' | 'other', number>
  attention: Record<'suppliers_due' | 'expenses_due' | 'unallocated', { count: number; amount_cents: number }>
  recent: SavedDisbursement[]
}

export const endpoint = `${(import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')}/api/v1/demo/disbursements`
export class DisbursementError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}
const pending = new Map<string, Promise<unknown>>()

export function request<T>(path = '', payload?: object, key?: string, writeMethod: 'POST' | 'PATCH' = 'POST'): Promise<T> {
  const url = endpoint + path
  if (payload === undefined) {
    const existing = pending.get(url)
    if (existing) return existing as Promise<T>
  }
  const response = fetch(url, {
    method: payload === undefined ? 'GET' : writeMethod,
    headers: {
      Accept: 'application/json',
      ...(payload === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...(key ? { 'Idempotency-Key': key } : {}),
    },
    body: payload === undefined ? undefined : JSON.stringify(payload),
  }).catch(() => {
    throw new DisbursementError('Unable to reach the disbursements service. Please retry shortly.', 0)
  }).then(async (result) => {
    const body = await result.json().catch(() => ({}))
    if (!result.ok) {
      throw new DisbursementError(result.status >= 500 ? 'Disbursements are temporarily unavailable. Please retry.' :
        Object.values(body.errors || {}).flat().join(' ') || body.message || `Request failed (${result.status}).`, result.status)
    }
    return body as T
  }).finally(() => {
    if (payload === undefined) pending.delete(url)
  })
  if (payload === undefined) pending.set(url, response)
  return response
}
