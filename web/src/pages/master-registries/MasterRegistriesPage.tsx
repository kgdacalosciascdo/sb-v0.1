import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  ChevronDown,
  CirclePause,
  ClipboardList,
  Clock3,
  CreditCard,
  Database,
  Download,
  Landmark,
  LayoutGrid,
  Package,
  Plus,
  Ruler,
  Tags,
  Upload,
  Users,
} from 'lucide-react'
import customerIcon from '../../assets/icons/Cusutomer-ledger.png'
import cashAccountsIcon from '../../assets/icons/cash-accounts.png'
import receiveItemsIcon from '../../assets/icons/receive-items.png'
import penIcon from '../../assets/icons/pen.png'
import truckIcon from '../../assets/icons/truck.png'
import walletIcon from '../../assets/icons/wallet.png'
import { useCountUp } from '../../hooks/useCountUp'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import './masterRegistries.css'

type RegistryCard = {
  title: string
  description: string
  action: string
  icon: LucideIcon
  imageIcon?: string
  route?: string
}

const registryCards: RegistryCard[] = [
  {
    title: 'Customers',
    route: '/collections/receive-payment?view=ledger',
    description: 'People and businesses that buy from you.',
    action: 'Manage Customers',
    icon: Users,
    imageIcon: customerIcon,
  },
  {
    title: 'Suppliers',
    route: '/purchases/suppliers',
    description: 'People and businesses you buy goods or services from.',
    action: 'Manage Suppliers',
    icon: Package,
    imageIcon: truckIcon,
  },
  {
    title: 'Items & Services',
    description: 'Items and services you sell, purchase, or keep in stock.',
    action: 'Manage Items & Services',
    icon: Package,
    imageIcon: receiveItemsIcon,
  },
  {
    title: 'Item Categories',
    description: 'Organize items and services for easier setup, search, and reporting.',
    action: 'Manage Categories',
    icon: Tags,
  },
  {
    title: 'Units of Measure',
    description: 'Define how items are counted, measured, purchased, or sold.',
    action: 'Manage Units',
    icon: Ruler,
  },
  {
    title: 'Cash Accounts',
    description: 'Set up cash boxes, bank accounts, digital wallets, and other accounts.',
    action: 'Manage Cash Accounts',
    icon: Landmark,
    imageIcon: cashAccountsIcon,
  },
  {
    title: 'Expense Categories',
    description: 'Organize expenses such as rent, utilities, transport, and supplies.',
    action: 'Manage Expense Categories',
    icon: Tags,
    imageIcon: walletIcon,
  },
  {
    title: 'Payment Methods',
    description: 'Define how customers pay and how your business makes payments.',
    action: 'Manage Payment Methods',
    icon: CreditCard,
    imageIcon: penIcon,
  },
]

const registryQuickRoutes: Partial<Record<string, string>> = {
  'Add Customer': '/collections/receive-payment?view=customer',
  'Add Supplier': '/purchases/suppliers?add=1',
}

const quickActions = [
  'Add Customer',
  'Add Supplier',
  'Add Item or Service',
  'Add Cash Account',
  'Add Expense Category',
  'Add Units of Measure',
  'Add Item Category',
  'Add Payment Method',
]

const registrySummary = [
  { label: 'Total Records', value: 5101, icon: Database, tone: 'text-sky-600 bg-sky-50' },
  { label: 'Active Records', value: 4836, icon: CheckCircle2, tone: 'text-emerald-600 bg-emerald-50' },
  { label: 'Inactive Records', value: 265, icon: CirclePause, tone: 'text-amber-500 bg-amber-50' },
  { label: 'Records Updated Today', value: 12, icon: Clock3, tone: 'text-violet-600 bg-violet-50' },
]

function AnimatedSummaryNumber({ target, delay }: { target: number; delay: number }) {
  const value = useCountUp(target, { delay, duration: 900, isCurrency: true })

  return <p className="text-base font-bold leading-none text-slate-900">{value}</p>
}

export function MasterRegistriesPage() {
  const showQuickActions = useMediaQuery('(min-width: 48rem) and (min-height: 46.5rem)')

  return (
<<<<<<< HEAD
    <div className="workspace-landing workspace-master-registries">
      <header className="workspace-heading animate-master-registries-header flex items-center gap-3 pt-0.5">
=======
    <div className="w-full space-y-5 pb-6">
      <header className="animate-master-registries-header flex items-center gap-3 pt-0.5">
>>>>>>> fa417e03290383a8f7904934acbb1779e9c6c568
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-600 sm:size-12">
          <LayoutGrid aria-hidden="true" className="size-6 sm:size-7" />
        </span>
        <div>
          <h1 className="sb-page-title text-slate-900">Master Registries</h1>
          <p className="text-xs text-slate-600 sm:text-[13px]">Manage the shared business records used throughout SimpleBIZ.</p>
        </div>
      </header>

      <div className="animate-master-registries-grid">
        <section className="registry-workspaces" aria-label="Master registry workspaces">
          {registryCards.map((card) => {
            const Icon = card.icon

            return (
              <article className="workspace-action" key={card.title}>
                <div className="workspace-action-art" aria-hidden="true">
                  {card.imageIcon ? (
                    <span className="grid size-20 place-items-center rounded-full bg-white/90 shadow-sm sm:size-24">
                      <img alt="" aria-hidden="true" className="size-16 object-contain sm:size-20" src={card.imageIcon} />
                    </span>
                  ) : (
                    <span className="grid size-20 place-items-center rounded-full bg-white/90 shadow-sm sm:size-24">
                      <Icon aria-hidden="true" className="size-11 text-slate-700 sm:size-12" strokeWidth={1.8} />
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-sm font-bold tracking-tight sm:text-[15px]">{card.title}</h2>
                <p>{card.description}</p>
                {card.route ? (
                  <Link className="workspace-action-button" to={card.route}>{card.action}</Link>
                ) : (
                  <button className="workspace-action-button" type="button" disabled>{card.action}</button>
                )}
              </article>
            )
          })}
        </section>

        <details className="registry-panel registry-quick-actions" open={showQuickActions}>
          <summary className="flex cursor-pointer items-center gap-2">
            <CreditCard aria-hidden="true" className="size-4 text-slate-800" />
            <h2 className="text-sm font-semibold text-slate-900">Quick Actions</h2>
            <ChevronDown aria-hidden="true" className="workspace-summary-chevron ml-auto size-4 shrink-0 text-slate-500" />
          </summary>
          <div className="mt-2 space-y-1.5 border-t border-slate-200 pt-2">
            {quickActions.map((action) => {
              const route = registryQuickRoutes[action]
              const content = <><Plus aria-hidden="true" className="size-4 shrink-0" /><span>{action}</span></>
              return route ? (
                <Link className="registry-quick-button" key={action} to={route}>{content}</Link>
              ) : (
                <button className="registry-quick-button" key={action} type="button" disabled>{content}</button>
              )
            })}
          </div>
        </details>

        <section className="registry-panel registry-summary animate-master-registries-summary" aria-labelledby="registry-summary-title">
          <div className="flex items-center gap-2 border-b border-slate-200/80 pb-1.5">
            <ClipboardList aria-hidden="true" className="size-4 text-slate-700" />
            <h2 className="text-sm font-semibold text-slate-900" id="registry-summary-title">Registry Summary</h2>
          </div>
          <div className="grid grid-cols-2 divide-x divide-slate-200/80 sm:grid-cols-4">
            {registrySummary.map((summary, index) => {
              const Icon = summary.icon

              return (
                <div className="flex items-center gap-2 px-3 py-3 first:pl-0 sm:first:pl-0" key={summary.label}>
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${summary.tone}`}>
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <AnimatedSummaryNumber delay={280 + index * 80} target={summary.value} />
                    <p className="mt-1 text-[9px] leading-tight text-slate-500">{summary.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="registry-panel registry-data-tools">
          <div className="mb-2 flex items-center gap-2 border-b border-slate-200 pb-2">
            <ClipboardList aria-hidden="true" className="size-4 text-slate-800" />
            <h2 className="text-sm font-semibold text-slate-900">Data Tools</h2>
          </div>
          <div className="space-y-1.5">
            <button className="flex w-full items-center gap-2 rounded-md border border-sky-400 bg-white px-2.5 py-1.5 text-left text-[10px] font-medium text-slate-500" type="button" disabled>
              <Upload aria-hidden="true" className="size-3.5" /> Import Records
            </button>
            <button className="flex w-full items-center gap-2 rounded-md border border-sky-400 bg-white px-2.5 py-1.5 text-left text-[10px] font-medium text-slate-500" type="button" disabled>
              <Download aria-hidden="true" className="size-3.5" /> Export Records
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
