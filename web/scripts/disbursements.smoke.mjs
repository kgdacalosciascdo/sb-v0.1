import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const url = 'http://127.0.0.1:5194'
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5194', '--strictPort'], { windowsHide: true, stdio: 'pipe' })
const supplier = { key: 'supplier:demo', name: 'ABC Trading Company', code: 'SUP-1', kind: 'supplier' }
const employee = { key: 'payee:employee', name: 'Pedro Santos', code: 'EMP-1', kind: 'employee' }
const customer = { key: 'master:customer', name: 'Maria Reyes', code: 'CUS-1', kind: 'customer' }
const accounts = [{ id: 'cash', name: 'Cash in Vault', payment_methods: ['Cash'] }, { id: 'bank', name: 'BDO Operating Account', payment_methods: ['Bank Transfer'] }]
const invoices = [
  { id: 'invoice-2', number: 'INV-002', document_date: '2026-11-01', due_date: '2026-12-10', original_cents: 1200000, balance_cents: 1200000 },
  { id: 'invoice-1', number: 'INV-001', document_date: '2026-11-03', due_date: '2026-12-05', original_cents: 1000000, balance_cents: 1000000 },
]
const records = []
let browser

try {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (await fetch(url).then((response) => response.ok).catch(() => false)) break
    if (attempt === 39) throw new Error('Vite did not start')
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({ viewport: { width: 1450, height: 900 } })
  await context.addInitScript(() => localStorage.setItem('simplebiz.one.demo-authenticated', 'true'))
  await context.route('**/api/v1/demo/purchases/overview', (route) => route.fulfill({ json: { data: { payables: [], suppliers: [], recent: [] } } }))
  await context.route('**/api/v1/demo/disbursements**', async (route) => {
    const req = route.request()
    const { pathname, searchParams } = new URL(req.url())
    const path = pathname.split('/disbursements')[1]
    const fulfill = (data, meta) => route.fulfill({ json: { data, meta } })
    if (path === '/bootstrap') return fulfill({ today: '2026-12-01', payees: [supplier, employee, customer], accounts })
    if (path === '/overview') return fulfill({
      monthly: { total: 0, supplier: 0, expense: 0, other: 0 },
      attention: { suppliers_due: { count: 0, amount_cents: 0 }, expenses_due: { count: 0, amount_cents: 0 }, unallocated: { count: 0, amount_cents: 0 } },
      recent: [],
    })
    if (path === '/context') {
      await new Promise((resolve) => setTimeout(resolve, 350))
      const purpose = searchParams.get('purpose')
      return fulfill({
        orders: [], balance_cents: purpose === 'employee_loan' ? 500000 : 0,
        documents: purpose === 'supplier' ? invoices : purpose === 'customer_refund' ? [
          { id: 'receipt-1', number: 'PR-000001', subtype: 'overpayment', description: 'Unapplied customer payment', balance_cents: 1000000 },
        ] : [],
      })
    }
    if (req.method() === 'POST') {
      const form = req.postDataJSON()
      assert.ok(req.headers()['idempotency-key'])
      const id = form.draft_id || `row-${records.length + 1}`
      const saved = { ...form, id, number: form.status === 'posted' ? 'DIS-000001' : null, amount_cents: Number(form.amount) * 100,
        snapshot: { ...form, payee: [supplier, employee, customer].find((payee) => payee.key === form.payee_key),
          account_name: accounts.find((account) => account.id === form.cash_account_id).name, applied_documents: [] },
      }
      const index = records.findIndex((record) => record.id === id)
      if (index >= 0) records[index] = saved
      else records.push(saved)
      return fulfill(saved)
    }
    if (path) return fulfill(records.find((record) => '/' + record.id === path))
    return fulfill(records, { last_page: 1 })
  })

  const page = await context.newPage()
  page.setDefaultTimeout(8000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(url + '/payments')
  await page.getByRole('button', { name: 'Pay Supplier', exact: true }).click()
  await page.getByLabel('Payee', { exact: true }).selectOption(supplier.key)
  await page.getByText('Fetching open balances…').waitFor()
  await page.getByText('INV-001', { exact: true }).waitFor()
  await page.getByLabel('Payment Amount', { exact: true }).filter({ visible: true }).first().fill('15000')
  await page.getByRole('button', { name: 'Auto Apply' }).click()
  assert.equal(await page.getByLabel('Amount for INV-001').inputValue(), '10000.00')
  assert.equal(await page.getByLabel('Amount for INV-002').inputValue(), '5000.00')
  await page.getByLabel('Payment Reference No.').fill('BANK-1')
  await page.getByRole('button', { name: 'Preview', exact: true }).click()
  await page.getByRole('dialog', { name: 'Disbursement Preview' }).waitFor()
  await page.getByRole('button', { name: 'Close dialog' }).click()
  await page.getByRole('button', { name: 'Save as Draft' }).click()
  await page.getByRole('link', { name: 'Continue Draft', exact: true }).last().click()
  await page.getByText('INV-001', { exact: true }).waitFor()
  assert.equal(await page.getByLabel('Amount for INV-002').inputValue(), '5000.00')
  await page.getByRole('button', { name: 'Save Transaction' }).click()
  await page.getByRole('dialog', { name: 'Disbursement Posted' }).waitFor()
  assert.equal(records.length, 1)
  assert.equal(records[0].snapshot.allocations.length, 2)
  await page.getByRole('link', { name: 'View Disbursement' }).click()
  await page.getByRole('dialog', { name: 'DIS-000001' }).waitFor()

  await page.goto(url + '/payments/entry?purpose=employee_loan')
  await page.getByText('Select a payee to continue.').waitFor()
  assert.equal(await page.getByRole('button', { name: 'Save as Draft' }).isDisabled(), true)
  await page.getByLabel('Payee', { exact: true }).selectOption(employee.key)
  await page.getByLabel('Repayment Method').selectOption('direct')
  await page.getByLabel('Payment Amount', { exact: true }).first().fill('10000')
  await page.getByText('Total Outstanding Loans', { exact: true }).waitFor()
  assert.equal(await page.locator('.dis-summary dl div').last().locator('dd').innerText(), '₱15,000.00')

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(url + '/payments/entry?purpose=customer_refund&payee=' + encodeURIComponent(customer.key) + '&source=receipt-1')
  await page.getByRole('option', { name: /PR-000001/ }).waitFor({ state: 'attached' })
  assert.equal(await page.getByLabel('Source Transaction').inputValue(), 'receipt-1')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  assert.deepEqual(errors, [])
  console.log('Disbursement browser smoke passed')
} finally {
  await browser?.close()
  server.kill()
}
