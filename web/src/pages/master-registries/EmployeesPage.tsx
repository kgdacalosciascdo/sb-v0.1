import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Field } from '../payments/disbursements/DisbursementDetails'
import { request } from '../payments/disbursements/api'
import '../payments/disbursements/disbursements.css'

interface Employee {
  id: string
  name: string
  code: string
  is_active: boolean
}

export function EmployeesPage() {
  const [params, setParams] = useSearchParams()
  const [employees, setEmployees] = useState<Employee[]>()
  const [editing, setEditing] = useState<Employee>()
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [reload, setReload] = useState(0)
  const adding = params.get('add') === '1'

  useEffect(() => {
    let active = true
    request<{ data: Employee[] }>('/employees')
      .then(({ data }) => { if (active) setEmployees(data) })
      .catch((reason: Error) => { if (active) setError(reason.message) })
    return () => { active = false }
  }, [reload])

  function closeForm() {
    setEditing(undefined)
    setParams({})
  }

  async function save(payload: object, employee: Employee | undefined, message: string) {
    if (busy) return
    setBusy(true)
    setNotice('')
    setError('')
    try {
      await request(employee ? `/employees/${employee.id}` : '/employees',
        payload, undefined, employee ? 'PATCH' : 'POST')
      closeForm()
      setNotice(message)
      setReload((value) => value + 1)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to save employee.')
    } finally {
      setBusy(false)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void save(Object.fromEntries(new FormData(event.currentTarget)), editing,
      editing ? 'Employee updated.' : 'Employee added.')
  }

  const search = query.trim().toLowerCase()
  const matching = employees?.filter(({ name, code }) =>
    name.toLowerCase().includes(search) || code.toLowerCase().includes(search))

  return <div className="dis-page">
    <nav aria-label="Breadcrumb"><Link to="/master-registries">Master Registries</Link> › Employees</nav>
    <header className="dis-heading">
      <div><h1 className="sb-page-title">Employees</h1><p className="sb-page-description">Manage employees available for benefits, advances, and other payments.</p></div>
      <button type="button" className="dis-primary" disabled={busy} onClick={() => {
        setEditing(undefined)
        setParams({ add: '1' })
      }}>Add Employee</button>
    </header>
    {notice && <p role="status">{notice}</p>}
    {error && <p className="dis-error" role="alert">{error} {!employees && <button type="button" onClick={() => {
      setError('')
      setReload((value) => value + 1)
    }}>Retry</button>}</p>}
    {(adding || editing) && <form className="dis-panel" key={editing?.id ?? 'new'} onSubmit={submit}>
      <h2>{editing ? 'Edit Employee' : 'Add Employee'}</h2>
      <fieldset className="dis-fields" disabled={busy}>
        <Field label="Employee Name"><input name="name" required maxLength={160} defaultValue={editing?.name} /></Field>
        <Field label="Employee Code"><input name="code" required maxLength={40} defaultValue={editing?.code} /></Field>
      </fieldset>
      <div className="dis-actions">
        <button type="button" disabled={busy} onClick={closeForm}>Cancel</button>
        <button type="submit" className="dis-primary" disabled={busy}>{busy ? 'Saving…' : 'Save Employee'}</button>
      </div>
    </form>}
    <section className="dis-panel" aria-label="Employee records">
      <Field label="Search Employees"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or code" /></Field>
      {!employees && !error && <p role="status">Loading employees…</p>}
      {matching && <ul className="divide-y divide-slate-200">
        {matching.map((employee) => <li className="flex flex-wrap items-center justify-between gap-3 py-3" key={employee.id}>
          <div><strong>{employee.name}</strong> · {employee.code} · {employee.is_active ? 'Active' : 'Inactive'}</div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="dis-link" type="button" disabled={busy} onClick={() => {
              setEditing(employee)
              setParams({})
            }}>Edit</button>
            <button className="dis-link" type="button" disabled={busy} onClick={() => {
              if (employee.is_active && !window.confirm(`Deactivate ${employee.name}? They will no longer be selectable for new payments.`)) return
              void save({ is_active: !employee.is_active }, employee,
                employee.is_active ? 'Employee deactivated.' : 'Employee reactivated.')
            }}>{employee.is_active ? 'Deactivate' : 'Reactivate'}</button>
            {employee.is_active && <Link className="dis-link" to={`/payments/entry?purpose=employee_benefit&payee=payee:${employee.id}`}>Record Benefit</Link>}
          </div>
        </li>)}
        {!matching.length && <li className="py-3">{search ? 'No matching employees.' : 'No employees yet.'}</li>}
      </ul>}
    </section>
  </div>
}
