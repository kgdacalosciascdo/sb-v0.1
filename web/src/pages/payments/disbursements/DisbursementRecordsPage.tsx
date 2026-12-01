import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PaymentDialog } from '../../collections/receive-payment/PaymentDialog'
import { peso } from '../../purchases/purchase-entry/api'
import { endpoint, loanParts, purposes, request, type SavedDisbursement } from './api'
import './disbursements.css'

const detailLabels: Record<string, string> = {
  description: 'Description', expected_date: 'Expected date', repayment_method: 'Repayment method',
  external_reference: 'External reference', agreement_reference: 'Agreement reference',
  subtype: 'Type', period: 'Period', account_title: 'Account title', ...loanParts,
}
const detailValues: Record<string, string> = {
  payroll: 'Payroll Deduction', direct: 'Direct Payment', other_receivables: 'Other Receivables', other_expense: 'Other Expense',
}

export function DisbursementRecordsPage() {
  const [params, setParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [retry, setRetry] = useState(0)
  const criteria = new URLSearchParams(params)
  criteria.delete('record')
  criteria.set('page', String(page))
  const query = '?' + criteria.toString()
  const queryKey = query + '#' + retry
  const id = params.get('record')
  const [list, setList] = useState<{ key: string; rows?: SavedDisbursement[]; lastPage?: number; error?: string }>()
  const [detail, setDetail] = useState<{ id: string; data?: SavedDisbursement; error?: string }>()

  useEffect(() => {
    let active = true
    request<{ data: SavedDisbursement[]; meta: { last_page: number } }>(query)
      .then(({ data, meta }) => { if (active) setList({ key: queryKey, rows: data, lastPage: meta.last_page }) })
      .catch((error: Error) => { if (active) setList({ key: queryKey, error: error.message }) })
    return () => { active = false }
  }, [query, queryKey])

  useEffect(() => {
    if (!id) return
    let active = true
    request<{ data: SavedDisbursement }>(`/${id}`)
      .then(({ data }) => { if (active) setDetail({ id, data }) })
      .catch((error: Error) => { if (active) setDetail({ id, error: error.message }) })
    return () => { active = false }
  }, [id, retry])

  const results = list?.key === queryKey ? list : undefined
  const selected = id && detail?.id === id ? detail : undefined
  function open(id?: string) {
    const next = new URLSearchParams(params)
    if (id) next.set('record', id)
    else next.delete('record')
    setParams(next, { replace: true })
  }

  return <div className="dis-page">
    <nav aria-label="Breadcrumb"><Link to="/payments">Payments &amp; Disbursements</Link> › History</nav>
    <header className="dis-heading"><div>
      <h1 className="sb-page-title">{params.get('method') ? 'Check Register' : 'Disbursement History'}</h1>
      <p>Review posted transactions, vouchers, and drafts.</p>
    </div></header>
    <section className="dis-panel">
      <div className="dis-section-heading"><h2>Transactions</h2><Link to="/payments/entry" className="dis-button dis-primary">New Transaction</Link></div>
      {(params.has('purpose') || params.has('method') || params.has('payee')) && <Link to="/payments/history" onClick={() => setPage(1)}>View all transactions</Link>}
      {results?.error ? <div className="dis-error" role="alert">{results.error} <button onClick={() => setRetry(retry + 1)}>Retry</button></div> :
        <div className="dis-table-wrap"><table>
          <thead><tr><th>Disbursement No.</th><th>Date</th><th>Payee</th><th>Purpose</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{results?.rows?.map((row) => <tr key={row.id}>
            <td>{row.number ?? '—'}</td><td>{row.payment_date}</td><td>{row.snapshot.payee.name}</td><td>{purposes[row.purpose]}</td>
            <td>{peso(row.amount_cents)}</td><td>{row.status === 'draft' ? 'Draft' : 'Posted'}</td>
            <td>{row.status === 'draft' ? <Link to={`/payments/entry?draft=${row.id}`}>Continue draft</Link> :
              <button type="button" onClick={() => open(row.id)}>View Voucher</button>}</td>
          </tr>)}
          {!results?.rows?.length && <tr><td colSpan={7} role="status">{results ? 'No disbursements match this view.' : 'Fetching disbursements…'}</td></tr>}</tbody>
        </table></div>}
      {(results?.lastPage ?? 1) > 1 && <div className="dis-actions">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span>Page {page} of {results?.lastPage}</span>
        <button disabled={page >= (results?.lastPage ?? 0)} onClick={() => setPage(page + 1)}>Next</button>
      </div>}
    </section>
    {id && <PaymentDialog className="dis-dialog" title={selected?.data?.number || 'Disbursement Details'} onClose={() => open()}>
      <div className="dis-dialog-body">{selected?.error ? <p role="alert">{selected.error}</p> :
        selected?.data ? <Voucher record={selected.data} /> : <p role="status">Fetching disbursement…</p>}</div>
    </PaymentDialog>}
  </div>
}

function Voucher({ record }: { record: SavedDisbursement }) {
  const { snapshot } = record
  return <>
    <dl className="dis-preview">
      <div><dt>Status</dt><dd>{record.status === 'posted' ? 'Posted' : 'Draft'}</dd></div>
      <div><dt>Payee</dt><dd>{snapshot.payee.name} · {snapshot.payee.code}</dd></div>
      <div><dt>Purpose</dt><dd>{purposes[record.purpose]}</dd></div>
      <div><dt>Release date</dt><dd>{record.payment_date}</dd></div>
      <div><dt>Paid from</dt><dd>{snapshot.method} · {snapshot.account_name}</dd></div>
      {snapshot.reference && <div><dt>Payment reference</dt><dd>{snapshot.reference}</dd></div>}
      {snapshot.source_number && <div><dt>Source</dt><dd>{snapshot.source_number}</dd></div>}
      {Object.entries(detailLabels).filter(([key]) => snapshot.details[key] !== undefined).map(([key, label]) => {
        const value = snapshot.details[key]
        return <div key={key}><dt>{label}</dt><dd>{typeof value === 'number' ? peso(value) : detailValues[value] || value}</dd></div>
      })}
      {snapshot.notes && <div><dt>Notes</dt><dd>{snapshot.notes}</dd></div>}
      {snapshot.attachment && <div><dt>Proof</dt><dd><a href={`${endpoint}/${record.id}/attachment`}>{snapshot.attachment.name}</a></dd></div>}
      <div><dt>Total payment</dt><dd>{peso(record.amount_cents)}</dd></div>
    </dl>
    {snapshot.applied_documents.length > 0 && <div className="dis-table-wrap"><table><thead><tr>
      <th>Source</th><th>Applied</th><th>Remaining after payment</th>
    </tr></thead><tbody>{snapshot.applied_documents.map((row) => <tr key={row.id}><td>{row.number}</td>
      <td>{peso(row.applied_cents)}</td><td>{peso(row.remaining_cents)}</td></tr>)}</tbody></table></div>}
    {record.status === 'draft' && <p><Link to={`/payments/entry?draft=${record.id}`}>Continue Draft</Link></p>}
  </>
}
