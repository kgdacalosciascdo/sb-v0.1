import type { LucideIcon } from 'lucide-react'
import {
  ChevronDown,
  Bell,
  CircleUserRound,
  FileText,
  KeyRound,
  Landmark,
  List,
  PlugZap,
  ShieldCheck,
  SlidersHorizontal,
  Workflow,
} from 'lucide-react'
import settingsIcon from '../../assets/svg/settings-svg.svg'
import { useMediaQuery } from '../../hooks/useMediaQuery'

type SettingsCard = {
  title: string
  description: string
  action: string
  icon: LucideIcon
}

const settingsCards: SettingsCard[] = [
  {
    title: 'Account & Subscription',
    description: 'Manage your profile, plan, usage, billing, and connected SimpleBIZ products.',
    action: 'Account & Billing',
    icon: CircleUserRound,
  },
  {
    title: 'Business Setup',
    description: 'Configure your company profile, currency, locale, fiscal year, and business defaults.',
    action: 'Configure Business',
    icon: Landmark,
  },
  {
    title: 'Users & Access',
    description: 'Add users and control their roles, permissions, and access.',
    action: 'Manage Users & Access',
    icon: KeyRound,
  },
  {
    title: 'Finance & Documents',
    description: 'Configure accounting, taxes, document numbering, and financial defaults.',
    action: 'Configure Finance & Documents',
    icon: FileText,
  },
  {
    title: 'Workflow & Approvals',
    description: 'Set approval requirements and supported transaction workflows.',
    action: 'Manage Workflows',
    icon: Workflow,
  },
  {
    title: 'Modules & Preferences',
    description: 'Enable modules and manage general operating preferences.',
    action: 'Manage Preferences',
    icon: SlidersHorizontal,
  },
  {
    title: 'Notifications',
    description: 'Control in-app and email alerts for each user.',
    action: 'Manage Notifications',
    icon: Bell,
  },
  {
    title: 'Data & Integrations',
    description: 'Import, export, and connect SimpleBIZ with supported services.',
    action: 'Manage Data & Integrations',
    icon: PlugZap,
  },
  {
    title: 'Security & Audit',
    description: 'Manage MFA, sessions, login history, and administrative audit records.',
    action: 'Review Security & Audit',
    icon: ShieldCheck,
  },
]

const recentChanges = [
  ['Maria invited a new user', 'by Juan dela Cruz · 12 minutes ago'],
  ['MFA enabled for Juan dela Cruz', 'by Juan dela Cruz · 12 minutes ago'],
  ['Fiscal year changed', 'by Juan dela Cruz · 12 minutes ago'],
  ['Invoice numbering updated', 'by Juan dela Cruz · 12 minutes ago'],
  ['Email notifications disabled', 'by Juan dela Cruz · 12 minutes ago'],
  ['Integration connected', 'by Juan dela Cruz · 12 minutes ago'],
]

export function SettingsPage() {
  const showRecentChanges = useMediaQuery('(min-width: 48rem) and (min-height: 46.5rem)')

  return (
    <div className="workspace-landing workspace-settings">
      <header className="workspace-heading animate-settings-header motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none flex items-center gap-3 px-[clamp(1rem,1.75vw,2rem)] pt-0.5">
        <div className="flex size-11 shrink-0 items-center justify-center sm:size-12">
          <img alt="" aria-hidden="true" className="size-10 object-contain ![transform:scale(1.3)]" src={settingsIcon} />
        </div>
        <div>
          <h1 className="sb-page-title text-slate-900">Settings & Administration</h1>
          <p className="text-xs text-slate-600 sm:text-[13px]">Manage your business, users, security, and system settings.</p>
        </div>
      </header>

      <section className="animate-settings-grid motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none grid min-w-0 grid-cols-1 gap-3 px-[clamp(1rem,1.75vw,2rem)] pt-[0.5rem] pb-[clamp(1rem,1.75vw,2rem)] sm:grid-cols-2 xl:grid-cols-5" aria-label="Settings and administration workspaces">
        {settingsCards.map((card) => {
          const Icon = card.icon

          return (
            <article className="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]" key={card.title}>
              <Icon aria-hidden="true" className="mx-auto size-14 text-[#3973c6] sm:size-16" strokeWidth={1.9} />
              <h2 className="mt-3 text-[16px] font-bold tracking-tight text-slate-800 sm:text-[17px]">{card.title}</h2>
              <p className="text-slate-600">{card.description}</p>
              <button className="workspace-action-button !text-white" type="button" disabled>
                {card.action}
              </button>
            </article>
          )
        })}

        <details className="settings-changes flex flex-col !rounded-[12px] !p-3" open={showRecentChanges}>
          <summary className="flex min-h-9 cursor-pointer items-center gap-3 border-b border-slate-200/80 pb-2">
            <List aria-hidden="true" className="size-[22px] shrink-0 text-slate-800" strokeWidth={2.2} />
            <h2 className="!m-0 !text-[19px] !font-medium leading-tight text-slate-900">Recent Changes</h2>
            <ChevronDown aria-hidden="true" className="workspace-summary-chevron ml-auto size-5 shrink-0 text-slate-500" />
          </summary>
          <div className="flex flex-1 flex-col">
            <ul className="mt-2.5 space-y-[10px]">
              {recentChanges.map(([title, detail]) => (
                <li key={title}>
                  <p className="text-[13px] font-medium leading-tight text-slate-800">{title}</p>
                  <p className="mt-0.5 text-xs leading-tight text-slate-500">{detail}</p>
                </li>
              ))}
            </ul>
            <button className="mt-auto self-end pt-3 text-[12px] font-normal text-slate-500 hover:text-slate-700" type="button" disabled>View all</button>
          </div>
        </details>
      </section>
    </div>
  )
}
