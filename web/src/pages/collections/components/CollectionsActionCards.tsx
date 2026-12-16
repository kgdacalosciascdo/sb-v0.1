import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import cashHandIcon from '../../../assets/new-svg/cash-hand.svg'
import receiptHistoryIcon from '../../../assets/new-svg/receipt-history.svg'
import cashRemittanceIcon from '../../../assets/new-svg/cash-remitance.svg'
import customerLedgerIcon from '../../../assets/new-svg/customers.svg'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'collections',
    title: 'Collections',
    description: 'Receive money from payment of customer receivables.',
    buttonText: 'Receive Payment',
    icon: cashHandIcon,
    route: '/collections/receive-payment',
  },
  {
    id: 'receipt-history',
    title: 'Receipt History',
    description: 'Review customer payments and issued receipts.',
    buttonText: 'View Receipts',
    icon: receiptHistoryIcon,
    route: '/collections/receipts',
  },
  {
    id: 'cash-remittance',
    title: 'Cash Remittance',
    description: 'Record the remittance of collected cash.',
    buttonText: 'Record Remittance',
    icon: cashRemittanceIcon,
  },
  {
    id: 'customer-ledger',
    title: 'Customer Ledger',
    description: 'View customer balances, receivables, and payment history.',
    buttonText: 'View Customer Ledger',
    icon: customerLedgerIcon,
    route: '/collections/receive-payment?view=ledger',
  },
]

export function CollectionsActionCards() {
  return (
    <LandingActionCards
      cards={ACTION_CARDS}
      gridClassName="[@container(min-width:39rem)]:!grid-cols-5 [@container(min-width:39rem)]:!gap-x-[clamp(1rem,1.6vw,1.25rem)]"
      cardClassName="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
      iconClassName="[@container(min-width:39rem)]:![transform:scale(1.6)]"
    />
  )
}
