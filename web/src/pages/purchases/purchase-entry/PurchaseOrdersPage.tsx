import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { PurchaseLineDialog } from './PurchaseLineDialog'
import {
  calculate,
  peso,
  PurchaseApiError,
  purchaseRequest,
  today,
  type PurchaseBootstrap,
  type PurchaseItem,
  type PurchaseOrder,
} from './api'
import './purchase-entry.css'

export function PurchaseOrdersPage() {
  const [params] = useSearchParams()
  const creating = params.get('new') === '1'
  const navigate = useNavigate()
  const [data, setData] = useState<PurchaseBootstrap>()
  const [orders, setOrders] = useState<PurchaseOrder[]>()
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState<PurchaseOrder>()
  const [supplier, setSupplier] = useState('')
  const [ordered, setOrdered] = useState(today)
  const [expected, setExpected] = useState('')
  const [notes, setNotes] = useState('')
  const [items, setItems] = useState<PurchaseItem[]>([])
  const [editor, setEditor] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const pending = useRef<{ body: string; key: string } | null>(null)

  useEffect(() => {
    let active = true
    if (creating) {
      purchaseRequest<{ data: PurchaseBootstrap }>('bootstrap')
        .then((result) => {
          if (active) setData(result.data)
        })
        .catch((e: Error) => {
          if (active) setError(e.message)
        })
    } else {
      purchaseRequest<{ data: PurchaseOrder[]; meta: { last_page: number } }>(
        `orders?page=${page}`,
      )
        .then((result) => {
          if (!active) return
          setOrders(result.data)
          setLastPage(result.meta.last_page)
        })
        .catch((e: Error) => {
          if (active) setError(e.message)
        })
    }
    return () => {
      active = false
    }
  }, [creating, page])

  async function save() {
    if (busy) return
    if (!items.length) {
      setError('Add at least one item to the order.')
      return
    }
    setError('')
    setBusy(true)
    pending.current ??= {
      key: crypto.randomUUID(),
      body: JSON.stringify({
        supplier_id: supplier,
        ordered_on: ordered,
        expected_on: expected || null,
        notes,
        items: items.map(
          ({
            product_id,
            quantity,
            unit_cost,
            discount_percent,
            tax_id,
            intended_use,
          }) => ({
            product_id,
            quantity,
            unit_cost,
            discount_percent,
            tax_id,
            intended_use,
          }),
        ),
      }),
    }
    try {
      const result = await purchaseRequest<{ data: PurchaseOrder }>('orders', {
        method: 'POST',
        body: pending.current.body,
        headers: { 'Idempotency-Key': pending.current.key },
      })
      setSelected(result.data)
      setItems([])
      setNotes('')
      setSupplier('')
      setOrdered(today())
      setExpected('')
      pending.current = null
      setRetrying(false)
      navigate('/purchases/orders')
    } catch (e) {
      if (e instanceof PurchaseApiError && e.status >= 400 && e.status < 500)
        pending.current = null
      setRetrying(!!pending.current)
      setError(e instanceof Error ? e.message : 'Unable to save order.')
    } finally {
      setBusy(false)
    }
  }

  const totals = data && calculate(items, data)
  return (
    <div className="purchase-register">
      <h1 className="sb-page-title">{creating ? 'New Purchase Order' : 'Purchase Orders'}</h1>
      <div className="purchase-register-toolbar">
        <Link to="/purchases">Purchases &amp; Suppliers</Link>
        <Link
          to={creating ? '/purchases/orders' : '/purchases/orders?new=1'}
          onClick={() => setError('')}
        >
          {creating ? 'View Purchase Orders' : '+ New Order'}
        </Link>
      </div>
      {error && (
        <p className="pe-message pe-error" role="alert">
          {error}
        </p>
      )}
      {creating ? (
        data ? (
          <form
            className="pe-panel"
            onSubmit={(event) => {
              event.preventDefault()
              void save()
            }}
          >
            <fieldset disabled={busy || retrying} className="pe-line-form">
              <label>
                Supplier
                <select
                  aria-label="Supplier"
                  required
                  value={supplier}
                  onChange={(event) => setSupplier(event.target.value)}
                >
                  <option value="">Choose supplier</option>
                  {data.suppliers.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="pe-line-fields">
                <label>
                  Order date
                  <input
                    required
                    type="date"
                    value={ordered}
                    onChange={(event) => setOrdered(event.target.value)}
                  />
                </label>
                <label>
                  Expected delivery
                  <input
                    type="date"
                    min={ordered}
                    value={expected}
                    onChange={(event) => setExpected(event.target.value)}
                  />
                </label>
              </div>
              <label>
                Notes
                <textarea
                  rows={3}
                  maxLength={250}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </label>
              <div className="purchase-register-toolbar">
                <h2>Items Ordered</h2>
                <button type="button" onClick={() => setEditor(-1)}>
                  + Add Item
                </button>
              </div>
              {totals?.lines.map((line, index) => (
                <div className="pe-order-line" key={index}>
                  <span>
                    <strong>{line.name}</strong> · {line.quantity} {line.unit}
                  </span>
                  <span>{peso(line.net_cents)}</span>
                  <button type="button" onClick={() => setEditor(index)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setItems(items.filter((_, i) => i !== index))
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}
            </fieldset>
            <div className="purchase-register-toolbar">
              <strong>Order total {peso(totals?.total_cents || 0)}</strong>
              <button disabled={busy}>
                {busy
                  ? 'Saving…'
                  : retrying
                    ? 'Retry Save Order'
                    : 'Save Order'}
              </button>
            </div>
          </form>
        ) : (
          !error && <p role="status">Loading order options…</p>
        )
      ) : (
        <>
          <section className="pe-panel purchase-register-table">
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Supplier</th>
                  <th>Expected Delivery</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders?.map((order) => (
                  <tr key={order.id}>
                    <td>
                      {order.number}
                      <small className="block">{order.ordered_on}</small>
                    </td>
                    <td>{order.snapshot.supplier.name}</td>
                    <td>{order.expected_on || '—'}</td>
                    <td>{peso(order.snapshot.totals.total_cents)}</td>
                    <td>
                      {order.purchase
                        ? `Invoiced · ${order.purchase.purchase_number}`
                        : 'Open'}
                    </td>
                    <td>
                      <button onClick={() => setSelected(order)}>
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
                {!orders?.length && (
                  <tr>
                    <td colSpan={6}>
                      {error
                        ? 'Unable to load orders.'
                        : orders
                          ? 'No purchase orders yet.'
                          : 'Loading purchase orders…'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
          {lastPage > 1 && (
            <div className="purchase-register-toolbar">
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Previous
              </button>
              {page} of {lastPage}
              <button
                disabled={page >= lastPage}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
          {selected && (
            <section className="pe-panel">
              <h2>
                {selected.number} · {selected.snapshot.supplier.name}
              </h2>
              <p className="purchase-live-note">{selected.snapshot.notes}</p>
              <ul>
                {selected.snapshot.totals.lines.map((line, index) => (
                  <li className="pe-order-line" key={index}>
                    {line.name} · {line.quantity} {line.unit} ·{' '}
                    {peso(line.net_cents)}
                  </li>
                ))}
              </ul>
              <div className="purchase-register-toolbar">
                <strong>
                  Order total {peso(selected.snapshot.totals.total_cents)}
                </strong>
                {selected.purchase ? (
                  <Link
                    to={`/purchases/history?supplier=${selected.supplier_id}`}
                  >
                    View Purchase History
                  </Link>
                ) : (
                  <Link to={`/purchases/entry?order=${selected.id}`}>
                    Record Purchase from Order
                  </Link>
                )}
              </div>
            </section>
          )}
        </>
      )}
      {creating && data && editor !== null && (
        <PurchaseLineDialog
          data={data}
          initial={items[editor]}
          editing={editor >= 0}
          useOnly={false}
          partial={false}
          onClose={() => setEditor(null)}
          onSave={(line) => {
            setItems(
              editor < 0
                ? [...items, line]
                : items.map((item, i) => (i === editor ? line : item)),
            )
            setEditor(null)
          }}
        />
      )}
    </div>
  )
}
