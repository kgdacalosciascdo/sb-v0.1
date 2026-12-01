import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Calculator, CreditCard, Paperclip } from 'lucide-react'
import paymentIcon from '../../../assets/icons/pen.png'
import { PaymentDialog } from '../../collections/receive-payment/PaymentDialog'
import { cents, decimal, peso } from '../../purchases/purchase-entry/api'
import { DisbursementError, endpoint, isPurpose, methods, payeeKinds, purposes, request,
  type Bootstrap, type Context, type Form, type Purpose, type SavedDisbursement } from './api'
import { Field, Options, PaymentDetails } from './DisbursementDetails'
import { eligibleSources, isAllocation, paymentAmount, summary } from './paymentCalculations'
import './disbursements.css'

const otherPurposes = Object.fromEntries(Object.entries(purposes).filter(([key]) => key !== 'supplier' && key !== 'expense'))

export function DisbursementEntryPage() {
  const { key } = useLocation()
  return <Entry key={key} />
}

function Entry() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const initialPurpose = params.get('purpose') ?? ''
  const purpose = isPurpose(initialPurpose) ? initialPurpose : 'employee_advance'
  const draftId = params.get('draft')
  const [form, setForm] = useState<Form>({
    purpose, payee_key: params.get('payee') ?? '', payment_date: '',
    method: 'Cash', cash_account_id: '', amount: '', notes: '', reference: '',
    details: purpose === 'customer_refund' ? { subtype: 'overpayment', source_id: params.get('source') ?? '' } : {},
    allocations: [],
  })
  const [bootstrap, setBootstrap] = useState<Bootstrap>()
  const [contextResult, setContextResult] = useState<{ key: string; data?: Context; error?: string }>()
  const [storedAttachment, setStoredAttachment] = useState('')
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)
  const [contextReload, setContextReload] = useState(0)
  const [busy, setBusy] = useState(false)
  const [readingAttachment, setReadingAttachment] = useState(false)
  const [preview, setPreview] = useState(false)
  const [ledger, setLedger] = useState(false)
  const [sort, setSort] = useState('due')
  const [saved, setSaved] = useState<SavedDisbursement>()
  const [supplierLedger, setSupplierLedger] = useState(false)
  const pending = useRef<{ body: string; key: string } | null>(null)

  useEffect(() => {
    let active = true
    Promise.all([
      request<{ data: Bootstrap }>('/bootstrap'),
      draftId ? request<{ data: SavedDisbursement }>(`/${draftId}`) : Promise.resolve(null),
    ]).then(([options, draft]) => {
      if (!active) return
      if (draft && draft.data.status !== 'draft') {
        navigate(`/payments/history?record=${draft.data.id}`, { replace: true })
        return
      }
      setBootstrap(options.data)
      if (draft) {
        const item = draft.data
        const details = Object.fromEntries(Object.entries(item.snapshot.details)
          .map(([name, value]) => [name, typeof value === 'number' ? decimal(value) : value]))
        setForm({
          draft_id: item.id, purpose: item.purpose, payee_key: item.payee_key,
          payment_date: item.payment_date, method: item.snapshot.method, cash_account_id: item.cash_account_id,
          notes: item.snapshot.notes, amount: decimal(item.amount_cents), reference: item.snapshot.reference,
          allocations: item.snapshot.allocations, details,
        })
        setStoredAttachment(item.snapshot.attachment?.name ?? '')
      } else {
        const method = initialPurpose === 'supplier' || initialPurpose === 'expense' ? 'Bank Transfer' : 'Cash'
        setForm((current) => ({ ...current, payment_date: options.data.today, method,
          cash_account_id: options.data.accounts.find((account) => account.payment_methods.includes(method))?.id ?? '',
        }))
      }
    }).catch((reason: Error) => { if (active) setError(reason.message) })
    return () => { active = false }
  }, [draftId, initialPurpose, navigate, reload])

  const eligiblePayees = bootstrap?.payees.filter((payee) => payeeKinds[form.purpose].includes(payee.kind)) ?? []
  const payee = eligiblePayees.find((candidate) => candidate.key === form.payee_key)
  const lookupPayee = form.purpose === 'general' && form.details.recoverable_from || payee?.key
  const contextPath = lookupPayee && form.payment_date
    ? '/context?' + new URLSearchParams({ purpose: form.purpose, payee: lookupPayee, date: form.payment_date }) : ''
  const contextKey = `${contextPath}#${contextReload}`
  useEffect(() => {
    if (!contextPath) return
    let active = true
    request<{ data: Context }>(contextPath)
      .then(({ data }) => { if (active) setContextResult({ key: contextKey, data }) })
      .catch((reason: Error) => { if (active) setContextResult({ key: contextKey, error: reason.message }) })
    return () => { active = false }
  }, [contextKey, contextPath])
  const result = contextResult?.key === contextKey ? contextResult : undefined
  const context = result?.data ?? null
  const loadingBalances = Boolean(contextPath && !result)
  const accounts = bootstrap?.accounts.filter((account) =>
    account.payment_methods.includes(form.method === 'Check' ? 'Cheque' : form.method)) ?? []
  const account = accounts.find((candidate) => candidate.id === form.cash_account_id)
  const set = (patch: Partial<Form>) => setForm((current) => ({ ...current, ...patch }))
  const setDetails = (patch: Record<string, string>) => setForm((current) => ({ ...current, details: { ...current.details, ...patch } }))
  const amount = payee ? paymentAmount(form) : 0
  const actionsAvailable = Boolean(payee && account && form.payment_date && !busy && !saved && !readingAttachment)
  const applied = form.allocations.reduce((sum, item) => sum + cents(item.amount), 0)

  function changePurpose(value: Purpose) {
    set({ purpose: value, payee_key: '', amount: '', allocations: [], details: {} })
  }

  async function attach(file: File | undefined) {
    if (!file) return
    if (file.size > 10 * 1024 * 1024 || !['image/png', 'image/jpeg', 'application/pdf'].includes(file.type)) {
      setError('Attach a PDF, PNG, or JPEG up to 10 MB.')
      return
    }
    setReadingAttachment(true)
    try {
      const content = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result).split(',')[1])
        reader.onerror = reject
        reader.readAsDataURL(file)
      })
      set({ attachment: { name: file.name, mime: file.type, content } })
      setError('')
    } catch {
      setError('The attachment could not be read. Select it again.')
    } finally {
      setReadingAttachment(false)
    }
  }

  async function save(status: 'draft' | 'posted') {
    if (!actionsAvailable) return
    const details = Object.fromEntries(Object.entries(form.details).filter(([, value]) => value !== ''))
    const payload = { ...form, status, details, allocations: form.allocations.filter((item) => cents(item.amount) !== 0) }
    const body = JSON.stringify(payload)
    if (pending.current && pending.current.body !== body) {
      setError('A submission may still be processing. Check payment history or retry the original submission.')
      return
    }
    pending.current ??= { body, key: crypto.randomUUID() }
    setBusy(true)
    setError('')
    try {
      const result = await request<{ data: SavedDisbursement }>('', payload, pending.current.key)
      pending.current = null
      if (status === 'draft') navigate(`/payments/history?record=${result.data.id}`)
      else setSaved(result.data)
    } catch (reason) {
      if (reason instanceof DisbursementError && reason.status >= 400 && reason.status < 500 && reason.status !== 409) pending.current = null
      setError(reason instanceof Error ? reason.message : 'Could not save payment.')
    } finally {
      setBusy(false)
    }
  }

  const selectedSource = eligibleSources(form, context?.documents ?? []).find((item) => item.id === form.details.source_id)
  const summaryRows = summary(form, context)
  const displayError = error || result?.error
  return <div className="dis-page">
    <nav aria-label="Breadcrumb"><Link to="/payments">Payments &amp; Disbursements</Link><span> › </span>New Transaction</nav>
    <header className="dis-heading"><img src={paymentIcon} alt="" /><div>
      <h1>Disbursements Entry</h1><p>Record outgoing payments and settle outstanding obligations.</p>
    </div></header>
    {displayError && <div className="dis-error" role="alert">{displayError} {(!bootstrap || result?.error) &&
      <button type="button" onClick={() => {
        setError('')
        if (bootstrap) setContextReload((value) => value + 1)
        else setReload((value) => value + 1)
      }}>Retry</button>}</div>}
    {!bootstrap ? <p role="status">{error ? 'Payment options could not be loaded.' : 'Loading payment options…'}</p> :
      <form onSubmit={(event) => { event.preventDefault(); void save('posted') }}>
        <fieldset disabled={busy || Boolean(saved)} className="dis-layout">
          <div className="dis-column">
            <section className="dis-panel dis-entry">
              <div className="dis-fields dis-identity">
                <Field label="Payment Type"><select value={isAllocation(form.purpose) ? form.purpose : 'other'}
                  onChange={(event) => changePurpose(event.target.value === 'other' ? 'employee_advance' : event.target.value as Purpose)}>
                  <option value="supplier">Pay Supplier</option><option value="expense">Pay Expense</option><option value="other">Other Payments</option>
                </select></Field>
                <Field label="Payment / Release Date"><input type="date" required value={form.payment_date} onChange={(event) =>
                  set({ payment_date: event.target.value, allocations: [] })} /></Field>
                <Field label="Disbursement No."><input readOnly value={saved?.number ?? 'Auto-generated on posting'} /></Field>
                {!isAllocation(form.purpose) && <div className="dis-field-wide">
                  <Field label="Payment Purpose"><select value={form.purpose} onChange={(event) => changePurpose(event.target.value as Purpose)}>
                    <Options values={otherPurposes} /></select></Field>
                </div>}
                <div className="dis-field-wide dis-payee">
                  <Field label="Payee"><select value={form.payee_key} onChange={(event) => {
                    set({ payee_key: event.target.value, allocations: [],
                      details: { ...form.details, source_id: '', purchase_order_id: '', period: '' } })
                  }}>
                    <option value="">Select payee</option>
                    {eligiblePayees.map((person) => <option value={person.key} key={person.key}>{person.name} · {person.code}</option>)}
                  </select></Field>
                  {isAllocation(form.purpose) && payee && <button type="button" className="dis-link" onClick={() => {
                    setSupplierLedger(form.purpose === 'supplier')
                    setLedger(true)
                  }}>View Payee Ledger</button>}
                </div>
                <Field label="Payee Code"><input readOnly value={payee?.code ?? ''} /></Field>
              </div>
              <PaymentDetails form={payee ? form : { ...form, payee_key: '' }} payees={bootstrap.payees} context={context} loading={loadingBalances}
                unavailable={Boolean(result?.error)} update={set} detail={setDetails} sort={sort} setSort={setSort} />
            </section>
            <section className="dis-panel">
              <h2>💬 Notes &amp; Attachment</h2>
              <div className="dis-notes"><div><Field label="Notes"><textarea maxLength={500} rows={3} value={form.notes}
                onChange={(event) => set({ notes: event.target.value })} /></Field><small>{form.notes.length}/500</small></div>
                <div className="dis-proof"><Paperclip size={18} aria-hidden="true" />
                  <Field label={form.attachment?.name || storedAttachment || 'Attach File'}><input type="file" accept="application/pdf,image/png,image/jpeg"
                    onChange={(event) => void attach(event.target.files?.[0])} /></Field><small>Max 10 MB</small>
                  {form.attachment && <button type="button" className="dis-link" onClick={() => set({ attachment: undefined })}>Remove new attachment</button>}
                </div></div>
            </section>
          </div>
          <aside className="dis-column">
            <section className="dis-panel dis-payment">
              <h2><CreditCard size={20} /> Payment</h2>
              <Field label="Payment Method *"><select required value={form.method} onChange={(event) => {
                const method = event.target.value
                set({ method, cash_account_id: bootstrap.accounts.find((item) =>
                  item.payment_methods.includes(method === 'Check' ? 'Cheque' : method))?.id ?? '' })
              }}>{methods.map((method) => <option key={method}>{method}</option>)}</select></Field>
              <Field label="Paid From"><select required value={form.cash_account_id} onChange={(event) => set({ cash_account_id: event.target.value })}>
                <option value="">Select account</option>{accounts.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select></Field>
              <Field label="Payment Amount"><input className="dis-number" readOnly value={peso(amount)} /></Field>
              <Field label="Payment Reference No."><input maxLength={120} value={form.reference} placeholder="Enter reference no."
                onChange={(event) => set({ reference: event.target.value })} /></Field>
            </section>
            <section className="dis-panel dis-summary">
              <h2><Calculator size={20} /> Summary</h2>
              {!payee || loadingBalances || result?.error
                ? <p className="dis-empty" role="status">{!payee ? 'No payee selected' : result?.error ? 'Summary unavailable' : 'Fetching payment summary…'}</p>
                : <dl>{form.purpose === 'owner_withdrawal' && <div className="dis-year">Financial Year {form.payment_date.slice(0, 4)}</div>}
                  {summaryRows.map(([label, amount]) => <div key={label}><dt>{label}</dt><dd>{peso(amount)}</dd></div>)}</dl>}
            </section>
            <section className="dis-panel dis-total"><h2>Total Payment</h2><strong>{peso(amount)}</strong></section>
          </aside>
        </fieldset>
        <footer className="dis-actions">
          <Link className="dis-button" to="/payments">Cancel</Link>
          <button type="button" disabled={!actionsAvailable} onClick={() => void save('draft')}>Save as Draft</button>
          <button type="button" disabled={!actionsAvailable || loadingBalances} onClick={() => setPreview(true)}>Preview</button>
          <button className="dis-primary" disabled={!actionsAvailable || loadingBalances || !!result?.error || amount <= 0} type="submit">
            {busy ? 'Saving…' : 'Save Transaction'}
          </button>
        </footer>
      </form>}
    {preview && <PaymentDialog className="dis-dialog" title="Disbursement Preview" onClose={() => setPreview(false)}>
      <div className="dis-dialog-body">
        <dl className="dis-preview">
          <div><dt>Payment type</dt><dd>{purposes[form.purpose]}</dd></div>
          <div><dt>Payee</dt><dd>{payee?.name}</dd></div>
          <div><dt>Payment date</dt><dd>{form.payment_date}</dd></div>
          <div><dt>Payment method</dt><dd>{form.method} · {account?.name}</dd></div>
          {form.reference && <div><dt>Reference</dt><dd>{form.reference}</dd></div>}
          {form.details.description && <div><dt>Description</dt><dd>{form.details.description}</dd></div>}
          {selectedSource && <div><dt>Source transaction</dt><dd>{selectedSource.number}</dd></div>}
          {isAllocation(form.purpose) && <>
            <div><dt>Applied</dt><dd>{peso(applied)}</dd></div>
            {form.allocations.filter(({ amount }) => cents(amount) > 0).map((allocation) =>
              <div key={allocation.id}><dt>{context?.documents.find((document) => document.id === allocation.id)?.number ?? 'Open balance'}</dt>
                <dd>{peso(cents(allocation.amount))}</dd></div>)}
          </>}
          {form.details.expected_date && <div><dt>Expected date</dt><dd>{form.details.expected_date}</dd></div>}
          {form.notes && <div><dt>Notes</dt><dd>{form.notes}</dd></div>}
          {(form.attachment || storedAttachment) && <div><dt>Attachment</dt><dd>{form.attachment?.name || storedAttachment}</dd></div>}
          <div><dt>Total payment</dt><dd>{peso(amount)}</dd></div>
        </dl>
      </div>
    </PaymentDialog>}
    {ledger && <PaymentDialog className="dis-dialog" title={`${payee?.name} Ledger`} onClose={() => setLedger(false)}>
      <div className="dis-dialog-body">
        <p>Open balance {peso((context?.documents ?? []).reduce((total, row) => total + Number(row.balance_cents), 0))}</p>
        <ul>{context?.documents.map((row) => <li key={row.id}>{row.number} · {row.description} · {peso(row.balance_cents)}</li>)}</ul>
        <Link to={`/payments/history?payee=${encodeURIComponent(form.payee_key)}`}>Disbursement History</Link>
        {supplierLedger && <p><Link to={`/purchases/history?supplier=${form.payee_key.slice('supplier:'.length)}`}>Purchase History</Link></p>}
      </div>
    </PaymentDialog>}
    {saved && <PaymentDialog className="dis-dialog" title="Disbursement Posted" onClose={() => navigate('/payments/history')}>
      <div className="dis-dialog-body">
        <p><strong>{saved.number}</strong> · {saved.snapshot.payee.name}</p>
        <p>Total Payment {peso(saved.amount_cents)}</p>
        {saved.snapshot.attachment && <a href={`${endpoint}/${saved.id}/attachment`}>Download proof</a>}
        <p><Link to={`/payments/history?record=${saved.id}`}>View Disbursement</Link></p>
      </div>
    </PaymentDialog>}
  </div>
}
