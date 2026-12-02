import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import walletImg from '../../../assets/icons/wallet.png'

// Custom Record Expense Illustration (Receipt with Calculator & Gold Peso Coin)
function RecordExpenseIllustration() {
  return (
    <svg className="h-24 sm:h-28 w-auto drop-shadow-sm" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Receipt Paper in Background */}
      <path d="M48 24H112V104L104 98L96 104L88 98L80 104L72 98L64 104L56 98L48 104V24Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
      <line x1="58" y1="36" x2="102" y2="36" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="58" y1="46" x2="92" y2="46" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="58" y1="56" x2="84" y2="56" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Calculator (Left Foreground) */}
      <rect x="36" y="52" width="46" height="62" rx="6" fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
      <rect x="42" y="58" width="34" height="14" rx="2" fill="#e0f2fe" />
      {/* Keypad */}
      <rect x="42" y="78" width="7" height="7" rx="1.5" fill="#ffffff" />
      <rect x="52" y="78" width="7" height="7" rx="1.5" fill="#ffffff" />
      <rect x="62" y="78" width="7" height="7" rx="1.5" fill="#ffffff" />
      <rect x="42" y="88" width="7" height="7" rx="1.5" fill="#ffffff" />
      <rect x="52" y="88" width="7" height="7" rx="1.5" fill="#ffffff" />
      <rect x="62" y="88" width="7" height="7" rx="1.5" fill="#ffffff" />
      <rect x="42" y="98" width="17" height="7" rx="1.5" fill="#38bdf8" />
      <rect x="62" y="98" width="7" height="7" rx="1.5" fill="#f59e0b" />

      {/* Gold Coin with Peso Symbol (Right Foreground) */}
      <circle cx="108" cy="88" r="18" fill="#facc15" stroke="#ca8a04" strokeWidth="3" />
      <circle cx="108" cy="88" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="2 2" />
      <text x="108" y="95" textAnchor="middle" fill="#854d0e" fontSize="18" fontWeight="bold" fontFamily="system-ui, sans-serif">₱</text>
    </svg>
  )
}

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'record-expense',
    title: 'Record Expense',
    description: 'Record a business expense, whether paid or payable.',
    buttonText: 'Record Expense',
    customIcon: <RecordExpenseIllustration />,
  },
  {
    id: 'pay-expense',
    title: 'Pay Expense',
    description: 'Pay a recorded expense that remains unpaid.',
    buttonText: 'Pay Expense',
    icon: walletImg,
    route: '/payments/entry?purpose=expense',
  },
]

export function ExpensesActionCards() {
  return (
    <LandingActionCards
      cards={ACTION_CARDS}
      gridClassName="[@container(min-width:39rem)]:!gap-x-[clamp(1rem,1.6vw,1.25rem)]"
      cardClassName="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
      iconClassName="[@container(min-width:39rem)]:![transform:scale(1.6)]"
    />
  )
}
