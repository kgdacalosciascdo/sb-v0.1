import { useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { contributionTypes, payeeKinds, purposes, refundTypes, request, taxTypes, type Bootstrap, type Purpose } from './api'
import { Field, Options } from './DisbursementDetails'
import './disbursements.css'

const sourceTypes = {
  expense: purposes.expense, loan_repayment: purposes.loan_repayment, card_payment: purposes.card_payment,
  customer_refund: purposes.customer_refund, tax: purposes.tax, contribution: purposes.contribution,
}
const externalRefundTypes = Object.fromEntries(Object.entries(refundTypes).filter(([key]) => key !== 'overpayment'))
const subtypeChoices = { customer_refund: externalRefundTypes, tax: taxTypes, contribution: contributionTypes }

export function DisbursementSourcesPage() {
  const [params] = useSearchParams()
  const [purpose, setPurpose] = useState<Purpose>('expense')
  const [data, setData] = useState<Bootstrap>()
  const [reload, setReload] = useState(0)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    request<{ data: Bootstrap }>('/bootstrap')
      .then(({ data }) => { if (active) setData(data) })
      .catch((reason: Error) => { if (active) setError(reason.message) })
    return () => { active = false }
  }, [reload])

  async function create(event: FormEvent<HTMLFormElement>, path: string) {
    event.preventDefault()
    if (saving) return
    const form = event.currentTarget
    setSaving(true)
    setNotice('')
    setError('')
    try {
      await request(path, Object.fromEntries(new FormData(form)))
      form.reset()
      setNotice(path === '/payees' ? 'Payee added.' : 'Opening obligation recorded.')
      setReload((value) => value + 1)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Record could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  const subtypes = subtypeChoices[purpose as keyof typeof subtypeChoices]
  if (params.get('kind') === 'employee') return <Navigate replace to="/master-registries/employees?add=1" />
  return <div className="dis-page">
    <nav aria-label="Breadcrumb"><Link to="/payments">Payments &amp; Disbursements</Link> › Source Records</nav>
    <header className="dis-heading"><div><h1 className="sb-page-title">Payment Source Records</h1><p className="sb-page-description">Register additional payees and enter balances from existing source documents.</p></div></header>
    {notice && <p role="status">{notice}</p>}
    {error && <div className="dis-error" role="alert">{error} {!data && <button onClick={() => setReload(reload + 1)}>Retry</button>}</div>}
    {!data && !error && <p role="status">Fetching payment options…</p>}
    {data && <div className="dis-layout">
      <form className="dis-panel" onSubmit={(event) => void create(event, '/obligations')}>
        <h2>Record Existing Obligation</h2>
        <fieldset className="dis-fields" disabled={saving}>
          <Field label="Payment Purpose"><select name="purpose" value={purpose} onChange={(event) => setPurpose(event.target.value as Purpose)}><Options values={sourceTypes} /></select></Field>
          <Field label="Payee"><select key={purpose} name="payee_key" required><option value="">Select payee</option>
            {data.payees.filter((payee) => payeeKinds[purpose].includes(payee.kind)).map((person) => <option key={person.key} value={person.key}>{person.name} · {person.code}</option>)}
          </select></Field>
          <Field label="Document or Account No."><input name="number" required maxLength={80} /></Field>
          <Field label="Description"><input name="description" required maxLength={250} /></Field>
          <Field label="Document Date"><input name="document_date" type="date" defaultValue={data.today} required /></Field>
          <Field label="Due Date"><input name="due_date" type="date" /></Field>
          {subtypes && <Field label="Type"><select key={purpose} name="subtype" required>
            <option value="">Select type</option><Options values={subtypes} /></select></Field>}
          {['card_payment', 'tax', 'contribution'].includes(purpose) && <Field label="Period"><input name="period" type="month" required /></Field>}
          <Field label="Opening Outstanding Balance"><input name="amount" type="number" min="0.01" step="0.01" required /></Field>
          {purpose === 'card_payment' && <>
            <Field label="Card Account Label"><input name="account_reference" required maxLength={80} placeholder="Card name and last four digits" /></Field>
            <Field label="Statement Balance"><input name="statement_amount" type="number" min="0" step="0.01" /></Field>
          </>}
          {purpose === 'contribution' && <Field label="Employee Share"><input name="employee_amount" type="number" min="0" step="0.01" required /></Field>}
        </fieldset>
        <div className="dis-actions"><button type="submit" className="dis-primary" disabled={saving}>Save Source Record</button></div>
      </form>
      <form id="register-payee" className="dis-panel dis-payment" onSubmit={(event) => void create(event, '/payees')}>
        <h2>Register Payee</h2>
        <Field label="Payee Name"><input name="name" required maxLength={160} /></Field>
        <Field label="Payee Code"><input name="code" required maxLength={40} /></Field>
        <Field label="Payee Type"><select name="kind" required><Options values={{
          owner: 'Owner', agency: 'Government Agency', lender: 'Bank or Lender', external: 'Other Payee',
        }} /></select></Field>
        <button type="submit" className="dis-primary" disabled={saving}>Save Payee</button>
        <Link to="/master-registries/employees">Manage Employees</Link>
        <p>Use the existing supplier and customer registries for those payee types.</p>
      </form>
    </div>}
  </div>
}
