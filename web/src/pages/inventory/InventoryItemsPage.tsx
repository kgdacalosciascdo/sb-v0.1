import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { purchaseRequest, type PurchaseBootstrap } from '../purchases/purchase-entry/api'

const fields = [
  { name: 'code', label: 'Item code', maxLength: 64 },
  { name: 'name', label: 'Item name', maxLength: 255 },
  { name: 'unit_name', label: 'Unit', maxLength: 40 },
  { name: 'default_purchase_cost', label: 'Purchase cost' },
  { name: 'default_unit_price', label: 'Selling price' },
] as const

export function InventoryItemsPage() {
  const [params, setParams] = useSearchParams()
  const adding = params.get('add') === '1'
  const [catalog, setCatalog] = useState<PurchaseBootstrap>()
  const [received, setReceived] = useState<Record<string, string>>()
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    let active = true
    purchaseRequest<{ data: PurchaseBootstrap }>('bootstrap')
      .then(({ data }) => { if (active) setCatalog(data) })
      .catch((reason: Error) => { if (active) setError(reason.message) })
    purchaseRequest<{ data: { items: { id: string; received_quantity: string }[] } }>('stock')
      .then(({ data }) => {
        if (active) setReceived(Object.fromEntries(data.items.map((item) => [item.id, item.received_quantity])))
      })
      .catch(() => { if (active) setReceived(undefined) })
    return () => { active = false }
  }, [revision])

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await purchaseRequest('products', {
        method: 'POST',
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      setNotice('Inventory item added.')
      setParams({})
      setRevision((value) => value + 1)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to save item.')
    } finally {
      setBusy(false)
    }
  }

  return <div className="workspace-landing">
    <Link to="/inventory" className="underline">Back to Inventory</Link>
    <h1 className="sb-page-title">Items &amp; Services</h1>
    <div className="flex flex-wrap gap-3 text-sm">
      <Link className="underline" to="/inventory/items?add=1">Add Inventory Item</Link>
      <Link className="underline" to="/purchases/entry">New Purchase</Link>
      <Link className="underline" to="/sales/entry">New Sale</Link>
    </div>
    {notice && <p role="status">{notice}</p>}
    {error && <p role="alert">{error}</p>}
    {adding && <form onSubmit={save} className="rounded-xl border border-sky-300 bg-white p-4">
      <h2 className="font-semibold">Add Inventory Item</h2>
      <fieldset disabled={busy} className="mt-3 grid gap-3 sm:grid-cols-2">
        {fields.map((field) => <label key={field.name} className="grid gap-1 text-sm">
          {field.label}
          <input name={field.name} required className="rounded-md border border-slate-300 px-3 py-2"
            {...('maxLength' in field ? { maxLength: field.maxLength } : { type: 'number', min: 0, step: '0.01' })}
            defaultValue={field.name === 'unit_name' ? 'piece' : undefined} />
        </label>)}
        <button className="self-end rounded-md bg-sky-700 px-4 py-2 text-white" type="submit">{busy ? 'Saving…' : 'Save Item'}</button>
      </fieldset>
    </form>}
    {catalog && <ul className="divide-y divide-slate-200 rounded-xl border border-sky-300 bg-white px-4">
      {catalog.products.map((item) => <li className="flex flex-wrap justify-between gap-2 py-3 text-sm" key={item.id}>
        <span><strong>{item.name}</strong> · {item.code}</span>
        <span>{item.unit} · Cost {item.cost} · Price {item.price}
          {item.track_inventory && received && <> · Received {Number(received[item.id] ?? 0)}</>}
        </span>
      </li>)}
      {!catalog.products.length && <li className="py-3">No items yet.</li>}
    </ul>}
    {!catalog && !error && <p role="status">Loading items…</p>}
  </div>
}
