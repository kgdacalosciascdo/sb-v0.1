import { cloneElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from 'react'
import { Users } from 'lucide-react'
import { cents, decimal, peso } from '../../purchases/purchase-entry/api'
import {
  accountTitles, loanParts, repaymentMethods,
  type Context, type Form, type Payee, type Purpose,
} from './api'
import { eligibleSources, isAllocation, sortDocuments, subtypeFields } from './paymentCalculations'
import { DisbursementSkeletonBlock, NetworkFieldPlaceholder } from './DisbursementSkeleton'

export function Field({ label, children, action }: { label: string; children: ReactElement<{ id?: string }>; action?: ReactNode }) {
  const id = useId()
  return <div className="dis-field">
    {action ? <div className="dis-field-label-row"><label htmlFor={id}>{label}</label>{action}</div> : <label htmlFor={id}>{label}</label>}
    {cloneElement(children, { id })}
  </div>
}

export function Options({ values }: { values: Record<string, string> }) {
  return <>{Object.entries(values).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</>
}

const descriptions: Partial<Record<Purpose, string>> = {
  owner_withdrawal: 'Record a withdrawal of business funds by the owner.',
  supplier_advance: 'Record an advance payment to a supplier.',
  employee_advance: 'Record money advanced to an employee for future liquidation.',
  employee_loan: 'Record a loan granted to an employee for future repayment.',
  employee_benefit: 'Record a benefit paid directly to an employee, such as a wellness allowance.',
  deposit: 'Record a deposit that is recoverable from the payee.',
  loan_repayment: 'Record repayment of a loan, including interest and other charges.',
  card_payment: 'Record payment of an outstanding credit card balance.',
  customer_refund: 'Record a refund of an amount due to a customer.',
  tax: 'Record payment of an outstanding tax obligation.',
  contribution: 'Record remittance of outstanding statutory contributions.',
  general: 'Record other payments using an applicable account title.',
}

export function PaymentDetails({ form, payees, context, loading, unavailable, update, detail, sort, setSort }: {
  form: Form; payees: Payee[]; context: Context | null; loading: boolean; unavailable: boolean
  update: (patch: Partial<Form>) => void
  detail: (patch: Record<string, string>) => void; sort: string; setSort: (value: string) => void
}) {
  const { purpose, details } = form
  const allocating = isAllocation(purpose)
  const sources = context?.documents ?? []
  const eligible = eligibleSources(form, sources)
  const selected = eligible.find((source) => source.id === details.source_id)
  const [cardSelection, setCardSelection] = useState<{ payee: string; account: string }>()
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(() => new Set())
  const amountFollowsAllocations = useRef(false)
  const cardReference = (item: typeof eligible[number]) => item.details?.account_reference ?? item.description
  const cardAccount = selected ? cardReference(selected) : cardSelection?.payee === form.payee_key ? cardSelection?.account ?? '' : ''
  const cardAccounts = [...new Set(eligible.map(cardReference))]
  const cardStatements = eligible.filter((item) => cardReference(item) === cardAccount).sort((a, b) =>
    (b.period ?? '').localeCompare(a.period ?? ''),
  )
  const allocations = Object.fromEntries(form.allocations.map(({ id, amount }) => [id, amount]))
  useEffect(() => {
    setSelectedDocuments(new Set())
    amountFollowsAllocations.current = false
  }, [form.payee_key, form.payment_date])
  const outstanding = sources.reduce((sum, source) => sum + source.balance_cents, 0)
  const applied = form.allocations.reduce((sum, item) => sum + cents(item.amount), 0)
  const amount = <Field label="Payment Amount"><input type="number" min="0" step="0.01" value={form.amount}
    onChange={(event) => {
      amountFollowsAllocations.current = false
      update({ amount: event.target.value })
    }} /></Field>
  const option = (key: string, label: string, values: Record<string, string>, reset = {}) =>
    <Field label={label}><select value={details[key] ?? ''} onChange={(event) => detail({ [key]: event.target.value, ...reset })}>
      <option value="">Select {label.toLowerCase()}</option><Options values={values} />
    </select></Field>
  const input = (key: string, label: string, type = 'text') =>
    <Field label={label}><input type={type} maxLength={key === 'description' ? 250 : 120}
      value={details[key] ?? ''} onChange={(event) => detail({ [key]: event.target.value })} /></Field>
  const sourceMessage = (label: string) => {
    if (label === 'Tax Obligation') return 'Please wait while we fetch open tax obligations...'
    if (label === 'Contribution Obligation') return 'Please wait while we fetch outstanding contribution records...'
    if (label === 'Source Transaction') return 'Please wait while we fetch refundable source transactions...'
    if (label === 'Loan Account') return 'Please wait while we fetch available loan accounts...'
    return `Please wait while we fetch available ${label.toLowerCase()}...`
  }
  const source = (label: string) => loading ? <NetworkFieldPlaceholder label={label} error={false} message={sourceMessage(label)} /> : <Field label={label}><select value={details.source_id ?? ''}
    onChange={(event) => detail({ source_id: event.target.value })}>
    <option value="">{eligible.length ? 'Select a source' : 'No eligible open records'}</option>
    {eligible.map((item) => <option key={item.id} value={item.id}>{item.number} — {item.description}{item.period ? ` (${item.period})` : ''}</option>)}
  </select></Field>

  function applyAutomatically() {
    let remaining = cents(form.amount)
    const next = []
    for (const document of sortDocuments(sources, sort)) {
      const value = Math.min(document.balance_cents, remaining)
      if (value <= 0) break
      next.push({ id: document.id, amount: decimal(value) })
      remaining -= value
    }
    updateAllocations(next)
  }

  function updateAllocations(next: Form['allocations']) {
    if (amountFollowsAllocations.current) {
      const total = next.reduce((sum, item) => sum + cents(item.amount), 0)
      update({ allocations: next, amount: total ? decimal(total) : '' })
    } else update({ allocations: next })
  }

  function applyOne(id: string, amount: string) {
    const next = form.allocations.filter((item) => item.id !== id)
    if (amount) next.push({ id, amount })
    updateAllocations(next)
  }

  const subtype = subtypeFields[purpose as keyof typeof subtypeFields]
  const dates: Partial<Record<Purpose, string>> = {
    employee_advance: 'Expected Liquidation Date', employee_loan: 'Repayment Start Date', deposit: 'Expected Refund Date',
  }

  return <div className="dis-details">
    <div className="dis-section-heading">
      <h2>🪪 {purpose === 'supplier' ? 'Outstanding Supplier Invoices' : purpose === 'expense' ? 'Outstanding Expense Payables' : 'Payment Details'}</h2>
      {form.payee_key && <p>{allocating ? 'Apply payment to open balances' : descriptions[purpose]}</p>}
    </div>
    {!form.payee_key ? <div className="dis-empty"><Users size={36} />Select a payee to continue.</div> :
      unavailable ? <p className="dis-empty">Payment details are temporarily unavailable.</p> :
      allocating ? <>
        <div className="dis-allocation-tools">
          {amount}
          <select aria-label="Allocation order" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="due">Oldest due first</option><option value="document">Oldest document first</option>
          </select>
          <button type="button" disabled={loading || !sources.length || cents(form.amount) <= 0} onClick={applyAutomatically}>Auto Apply</button>
          <button type="button" onClick={() => {
            updateAllocations([])
            setSelectedDocuments(new Set())
          }}>Clear</button>
        </div>
        <div className="dis-table-wrap">
          <table>
            <thead><tr><th><input type="checkbox" aria-label="Select all invoices" disabled={!sources.length}
              checked={sources.length > 0 && sources.every((item) => selectedDocuments.has(item.id) || cents(allocations[item.id] ?? '') > 0)}
              onChange={(event) => {
                if (event.target.checked) {
                  setSelectedDocuments(new Set(sources.map((item) => item.id)))
                  if (cents(form.amount) > 0 && !amountFollowsAllocations.current) applyAutomatically()
                  else {
                    amountFollowsAllocations.current = true
                    updateAllocations(sources.filter((item) => item.balance_cents > 0)
                      .map((item) => ({ id: item.id, amount: decimal(item.balance_cents) })))
                  }
                } else {
                  setSelectedDocuments(new Set())
                  updateAllocations([])
                }
              }} /></th>
              <th>Document No.</th><th>Date</th><th>Due Date</th>
              <th title={purpose === 'expense' ? 'Expense Description' : 'Total Amount'}>{purpose === 'expense' ? 'Expense Desc' : 'Total Amount'}</th>
              <th>Balance Due</th><th>Apply Amount</th><th>Remaining</th></tr></thead>
            <tbody>{sortDocuments(sources, sort).map((item) => {
              const value = allocations[item.id] ?? ''
              return <tr key={item.id}>
                <td><input type="checkbox" aria-label={`Select ${item.number}`}
                  checked={selectedDocuments.has(item.id) || cents(value) > 0}
                  onChange={(event) => {
                    if (event.target.checked) {
                      setSelectedDocuments((current) => new Set(current).add(item.id))
                      if (amountFollowsAllocations.current || cents(form.amount) <= 0) {
                        amountFollowsAllocations.current = true
                        applyOne(item.id, decimal(item.balance_cents))
                      } else {
                        const available = Math.max(0, cents(form.amount) - applied)
                        if (available > 0) applyOne(item.id, decimal(Math.min(item.balance_cents, available)))
                      }
                    } else {
                      setSelectedDocuments((current) => {
                        const next = new Set(current)
                        next.delete(item.id)
                        return next
                      })
                      applyOne(item.id, '')
                    }
                  }} /></td>
                <td>{item.number}</td><td>{item.document_date}</td><td>{item.due_date || '—'}</td>
                <td>{purpose === 'expense' ? item.description : peso(item.original_cents)}</td><td>{peso(item.balance_cents)}</td>
                <td><input aria-label={`Amount for ${item.number}`} type="number" min="0" max={decimal(item.balance_cents)} step="0.01"
                  value={value} onChange={(event) => {
                    amountFollowsAllocations.current = false
                    applyOne(item.id, event.target.value)
                    setSelectedDocuments((current) => {
                      const next = new Set(current)
                      if (event.target.value) next.add(item.id)
                      else next.delete(item.id)
                      return next
                    })
                  }} /></td>
                <td>{peso(item.balance_cents - cents(value))}</td>
              </tr>
            })}{!sources.length && <tr><td colSpan={8}>{loading ? <div className="dis-network-table-skeleton" role="status" aria-label="Loading open balances">{[0, 1, 2].map((row) => <div className="dis-network-table-skeleton-row" key={row}>{Array.from({ length: 8 }, (_, cell) => <DisbursementSkeletonBlock className="h-3 w-full" key={cell} />)}</div>)}</div> : 'No open balances for this payee on the selected date.'}</td></tr>}</tbody>
            {sources.length > 0 && <tfoot><tr><th colSpan={5} scope="row">Total</th><td>{peso(outstanding)}</td><td>{peso(applied)}</td><td>{peso(outstanding - applied)}</td></tr></tfoot>}
          </table>
        </div>
      </> : <div className="dis-fields">
        {purpose === 'general' && option('account_title', 'Account Title', accountTitles, { recoverable_from: '', expected_date: '' })}
        {input('description', 'Description')}
        {dates[purpose] && input('expected_date', dates[purpose], 'date')}
        {purpose === 'employee_loan' && option('repayment_method', 'Repayment Method', repaymentMethods)}
        {purpose === 'supplier_advance' && <>
          {loading ? <NetworkFieldPlaceholder label="Purchase Order No." error={false} message="Please wait while we fetch purchase orders..." />
            : <Field label="Purchase Order No."><select value={details.purchase_order_id ?? ''} onChange={(event) => detail({ purchase_order_id: event.target.value })}>
              <option value="">None</option>{context?.orders.map((order) => <option key={order.id} value={order.id}>{order.number}</option>)}
            </select></Field>}
          {input('external_reference', 'External Reference No.')}
        </>}
        {purpose === 'deposit' && input('agreement_reference', 'Agreement Reference No.')}
        {subtype && option('subtype', subtype.label, subtype.options, { source_id: '', period: '' })}
        {['tax', 'contribution'].includes(purpose) && (loading
          ? <NetworkFieldPlaceholder label={purpose === 'tax' ? 'Tax Period' : 'Contribution Period'} error={false}
            message={purpose === 'tax' ? 'Please wait while we fetch available tax periods...' : 'Please wait while we fetch available contribution periods...'} />
          : option('period', purpose === 'tax' ? 'Tax Period' : 'Contribution Period',
            Object.fromEntries([...new Set(sources.filter((item) => item.subtype === details.subtype).map((item) => item.period ?? ''))]
              .filter(Boolean).sort().reverse().map((period) => [period, monthLabel(period)])), { source_id: '' }))}
        {purpose === 'tax' && source('Tax Obligation')}
        {purpose === 'contribution' && source('Contribution Obligation')}
        {purpose === 'customer_refund' && source('Source Transaction')}
        {purpose === 'card_payment' && <>
          {loading ? <NetworkFieldPlaceholder label="Credit Card Account" error={false} message="Please wait while we fetch card accounts..." />
            : <Field label="Credit Card Account"><select value={cardAccount} onChange={(event) => {
              setCardSelection({ payee: form.payee_key, account: event.target.value })
              detail({ source_id: '' })
            }}><option value="">Select card account</option>
              {cardAccounts.map((account) => <option key={account}>{account}</option>)}</select></Field>}
          <Field label="Card Statement"><select disabled={!cardAccount} value={details.source_id ?? ''} onChange={(event) =>
            detail({ source_id: event.target.value })}>
            <option value="">Select statement</option>
            {cardStatements.map((item) => <option key={item.id} value={item.id}>{item.period ? monthLabel(item.period) + ' · ' : ''}{item.number}</option>)}
          </select></Field>
          <Field label="Payment Due Date"><input readOnly type="date" value={selected?.due_date ?? ''} /></Field></>}
        {purpose === 'general' && details.account_title === 'other_receivables' && <>
          {option('recoverable_from', 'Recoverable From', Object.fromEntries(payees.map((item) => [item.key, item.name])))}
          {input('external_reference', 'External Reference No.')}
          {input('expected_date', 'Expected Collection Date', 'date')}
        </>}
        {purpose === 'loan_repayment' ? <>
          {source('Loan Account')}
          {Object.entries(loanParts).map(([part, label]) => <Field key={part} label={label}>
            <input type="number" min="0" step="0.01" value={details[part] ?? ''} onChange={(event) => detail({ [part]: event.target.value })} />
          </Field>)}
        </> : amount}
      </div>}
  </div>
}

function monthLabel(period: string) {
  return new Intl.DateTimeFormat('en-PH', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${period}-01T00:00:00Z`))
}

