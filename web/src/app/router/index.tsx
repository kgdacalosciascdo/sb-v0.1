import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../../layouts/AppLayout'
import { AuthLayout } from '../../layouts/AuthLayout'
import { ComingSoonPage } from '../../pages/ComingSoonPage'
import { HomePage } from '../../pages/home/HomePage'
import { LearningSb1Page } from '../../pages/home/LearningSb1Page'
import { ProductEditionsPage } from '../../pages/home/ProductEditionsPage'
import { HelpPage } from '../../pages/help/HelpPage'
import { AboutSimpleBizPage } from '../../pages/help/AboutSimpleBizPage'
import { LoginPage } from '../../pages/auth/LoginPage'
import { DashboardPage } from '../../pages/dashboard/DashboardPage'
import { MasterRegistriesPage } from '../../pages/master-registries/MasterRegistriesPage'
import { EmployeesPage } from '../../pages/master-registries/EmployeesPage'
import { SettingsPage } from '../../pages/settings/SettingsPage'
import { SalesPage } from '../../pages/sales/SalesPage'
import { SalesHistoryPage } from '../../pages/sales/SalesHistoryPage'
import { SalesEntryPage } from '../../pages/sales/sales-entry/SalesEntryPage'
import { CollectionsPage } from '../../pages/collections/CollectionsPage'
import { ReceivePaymentPage } from '../../pages/collections/receive-payment/ReceivePaymentPage'
import { CollectionReceiptHistoryPage } from '../../pages/collections/receive-payment/CollectionReceiptHistoryPage'
import { PurchasesPage } from '../../pages/purchases/PurchasesPage'
import { PurchaseEntryPage } from '../../pages/purchases/purchase-entry/PurchaseEntryPage'
import { PurchaseHistoryPage } from '../../pages/purchases/purchase-entry/PurchaseHistoryPage'
import { SuppliersPage } from '../../pages/purchases/purchase-entry/SuppliersPage'
import { PurchaseOrdersPage } from '../../pages/purchases/purchase-entry/PurchaseOrdersPage'
import { PaymentsPage } from '../../pages/payments/PaymentsPage'
import { DisbursementEntryPage } from '../../pages/payments/disbursements/DisbursementEntryPage'
import { DisbursementRecordsPage } from '../../pages/payments/disbursements/DisbursementRecordsPage'
import { DisbursementSourcesPage } from '../../pages/payments/disbursements/DisbursementSourcesPage'
import { InventoryPage } from '../../pages/inventory/InventoryPage'
import { InventoryItemsPage } from '../../pages/inventory/InventoryItemsPage'
import { CashAccountsPage } from '../../pages/cash-accounts/CashAccountsPage'
import { ExpensesPage } from '../../pages/expenses/ExpensesPage'
import { allNavigationItems } from '../../routes/navigation'
import { ProtectedRoute, PublicOnlyRoute } from './guards'

const comingSoonItems = allNavigationItems.filter((item) => item.isComingSoon && item.path !== '/help')

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/home" element={<Navigate replace to="/" />} />
            <Route path="/learning" element={<LearningSb1Page />} />
            <Route path="/product-editions" element={<ProductEditionsPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/master-registries" element={<MasterRegistriesPage />} />
            <Route path="/master-registries/employees" element={<EmployeesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/about-simplebiz" element={<AboutSimpleBizPage />} />
            <Route path="/sales" element={<SalesPage />} />
            <Route path="/sales/history" element={<SalesHistoryPage />} />
            <Route path="/sales/entry" element={<SalesEntryPage />} />
            <Route path="/sales/cash-sales" element={<SalesEntryPage />} />
            <Route path="/sales/credit-sales" element={<SalesEntryPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/collections/receive-payment" element={<ReceivePaymentPage />} />
            <Route path="/collections/receipts" element={<CollectionReceiptHistoryPage />} />
            <Route path="/purchases" element={<PurchasesPage />} />
            <Route path="/purchases/entry" element={<PurchaseEntryPage />} />
            <Route path="/purchases/history" element={<PurchaseHistoryPage />} />
            <Route path="/purchases/payables" element={<PurchaseHistoryPage />} />
            <Route path="/purchases/suppliers" element={<SuppliersPage />} />
            <Route path="/purchases/orders" element={<PurchaseOrdersPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/payments/entry" element={<DisbursementEntryPage />} />
            <Route path="/payments/history" element={<DisbursementRecordsPage />} />
            <Route path="/payments/sources" element={<DisbursementSourcesPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/inventory/items" element={<InventoryItemsPage />} />
            <Route path="/cash-accounts" element={<CashAccountsPage />} />
            <Route path="/expenses" element={<ExpensesPage />} />
            {comingSoonItems
              .filter((item) => item.path !== '/')
              .map((item) => (
                <Route element={<ComingSoonPage />} key={item.path} path={item.path} />
              ))}
          </Route>
        </Route>

        <Route path="*" element={<Navigate replace to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  )
}
