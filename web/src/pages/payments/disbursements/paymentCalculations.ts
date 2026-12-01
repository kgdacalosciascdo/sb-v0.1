import { cents } from '../../purchases/purchase-entry/api'
import { contributionTypes, loanParts, purposes, refundTypes, taxTypes, type Context, type Form, type Purpose, type Source } from './api'

export const isAllocation = (purpose: Purpose) => purpose === 'supplier' || purpose === 'expense'

export const subtypeFields = {
  customer_refund: { label: 'Refund Type', options: refundTypes },
  tax: { label: 'Tax Type', options: taxTypes },
  contribution: { label: 'Contribution Type', options: contributionTypes },
}

export function sortDocuments(documents: Source[], sort: string) {
  return [...documents].sort((a, b) =>
    (sort === 'document' ? a.document_date.localeCompare(b.document_date) :
      (a.due_date || '9999').localeCompare(b.due_date || '9999'))
    || a.document_date.localeCompare(b.document_date) || a.number.localeCompare(b.number),
  )
}

export function eligibleSources(form: Form, documents: Source[]) {
  return documents.filter((source) =>
    (!Object.hasOwn(subtypeFields, form.purpose) || source.subtype === form.details.subtype) &&
    (!['tax', 'contribution'].includes(form.purpose) || source.period === form.details.period),
  )
}

export function paymentAmount(form: Form) {
  return form.purpose === 'loan_repayment' ? Object.keys(loanParts).reduce((sum, key) => sum + cents(form.details[key] ?? ''), 0) : cents(form.amount)
}

export function summary(form: Form, context: Context | null): [string, number][] {
  const amount = paymentAmount(form)
  const prior = context?.balance_cents ?? 0
  const documents = context?.documents ?? []
  const source = documents.find((item) => item.id === form.details.source_id)
  const balance = source?.balance_cents ?? 0
  if (isAllocation(form.purpose)) {
    const outstanding = documents.reduce((sum, item) => sum + item.balance_cents, 0)
    const applied = form.allocations.reduce((sum, item) => sum + cents(item.amount), 0)
    return [['Outstanding Balance', outstanding], ['Amount Applied', applied], ['Unallocated Amount', amount - applied], ['Remaining Balance', outstanding - applied]]
  }
  switch (form.purpose) {
    case 'owner_withdrawal': return [['Previous Withdrawals', prior], ['Current Withdrawal', amount], ['Total Withdrawals', prior + amount]]
    case 'supplier_advance':
    case 'employee_advance': return [['Outstanding Advances', prior], ['New Advance', amount], ['Total Outstanding Advances', prior + amount]]
    case 'employee_loan': return [['Outstanding Loans', prior], ['New Loan', amount], ['Total Outstanding Loans', prior + amount]]
    case 'deposit': return [['Outstanding Deposits', prior], ['New Deposit', amount], ['Total Outstanding Deposits', prior + amount]]
    case 'general':
      return form.details.account_title === 'other_receivables'
        ? [['Outstanding Receivables', prior], ['New Receivable', amount], ['Total Outstanding Receivables', prior + amount]]
        : [[purposes.general, amount]]
    case 'loan_repayment': {
      const principal = cents(form.details.principal ?? '')
      return [['Outstanding Principal', balance], ['Principal Payment', principal], ['Interest Payment', cents(form.details.interest ?? '')],
        ['Fees & Charges', cents(form.details.fees ?? '')], ['Penalties', cents(form.details.penalties ?? '')], ['Remaining Principal', balance - principal]]
    }
    case 'customer_refund': return [['Refundable Balance', balance], ['Refund Amount', amount], ['Remaining Refundable Balance', balance - amount]]
    default: {
      const breakdown: [string, number][] = form.purpose === 'contribution'
        ? [['Employee Contributions', source?.details?.employee_cents ?? 0], ['Employer Contributions', source?.details?.employer_cents ?? 0]]
        : form.purpose === 'card_payment' ? [['Statement Balance', source?.details?.statement_cents ?? 0]] : []
      return [...breakdown, [form.purpose === 'tax' ? 'Outstanding Tax' : form.purpose === 'contribution' ? 'Outstanding Contributions' : 'Outstanding Balance', balance],
        ['Payment Amount', amount], ['Remaining Balance', balance - amount]]
    }
  }
}
