import { useRef, useState } from 'react'
import {
  decimal,
  peso,
  PurchaseApiError,
  purchaseRequest,
  today,
  type PurchaseRecord,
} from './api'

export function PurchaseAdjustmentForm({
  record,
  onSaved,
  onCancel,
}: {
  record: PurchaseRecord
  onSaved: (record: PurchaseRecord) => void
  onCancel: () => void
}) {
  const [kind, setKind] = useState<'credit' | 'debit'>(
    record.due_cents > 0 ? 'credit' : 'debit',
  )
  const [date, setDate] = useState(today)
  const [amount, setAmount] = useState('')
  const [reference, setReference] = useState('')
  const [reason, setReason] = useState('')
  const [busy, setBusy] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const [error, setError] = useState('')
  const pending = useRef<{ key: string; body: string } | null>(null)

  async function save() {
    if (busy) return
    setBusy(true)
    setError('')
    pending.current ??= {
      key: crypto.randomUUID(),
      body: JSON.stringify({
        kind,
        amount,
        reference,
        reason,
        adjusted_on: date,
      }),
    }
    try {
      const { data } = await purchaseRequest<{ data: PurchaseRecord }>(
        `${record.id}/adjustments`,
        {
          method: 'POST',
          body: pending.current.body,
          headers: { 'Idempotency-Key': pending.current.key },
        },
      )
      onSaved(data)
    } catch (e) {
      if (e instanceof PurchaseApiError && e.status >= 400 && e.status < 500)
        pending.current = null
      setRetrying(!!pending.current)
      setError(e instanceof Error ? e.message : 'Unable to save adjustment.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form
      className="rp-customer-form"
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      <h3>Credit/Debit Adjustment</h3>
      <p>
        Current amount due <strong>{peso(record.due_cents)}</strong>
      </p>
      {error && <p role="alert">{error}</p>}
      <fieldset className="pe-line-form" disabled={busy || retrying}>
        <label>
          Adjustment type
          <select
            value={kind}
            onChange={(event) =>
              setKind(event.target.value as 'credit' | 'debit')
            }
          >
            <option value="credit" disabled={record.due_cents === 0}>
              Credit — decrease amount due
            </option>
            <option value="debit">Debit — increase amount due</option>
          </select>
        </label>
        <div className="pe-line-fields">
          <label>
            Adjustment date
            <input
              required
              type="date"
              min={record.purchase_date}
              max={today()}
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>
          <label>
            Adjustment amount
            <input
              required
              type="number"
              min="0.01"
              max={
                kind === 'credit' ? decimal(record.due_cents) : '99999999.99'
              }
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </label>
        </div>
        <label>
          Reference
          <input
            required
            maxLength={120}
            value={reference}
            onChange={(event) => setReference(event.target.value)}
          />
        </label>
        <label>
          Reason
          <textarea
            required
            rows={2}
            maxLength={250}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          />
        </label>
      </fieldset>
      <div className="collection-dialog-actions">
        <button type="button" disabled={busy || retrying} onClick={onCancel}>
          Cancel
        </button>
        <button className="primary" disabled={busy}>
          {busy ? 'Saving…' : retrying ? 'Retry Adjustment' : 'Save Adjustment'}
        </button>
      </div>
    </form>
  )
}
