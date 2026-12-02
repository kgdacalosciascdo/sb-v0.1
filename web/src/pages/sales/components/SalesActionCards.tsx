import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import cashierImg from '../../../assets/icons/cashier.png'
import customerLedgerImg from '../../../assets/icons/Cusutomer-ledger.png'
import cashHandImg from '../../../assets/icons/cash-hand.png'
import cashShortImg from '../../../assets/icons/cash-short.png'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'cash-sales',
    title: 'Cash Sales',
    description: 'Create a sales transaction paid in cash.',
    buttonText: 'New Sale',
    icon: cashierImg,
    route: '/sales/entry?mode=cash',
  },
  {
    id: 'credit-sales',
    title: 'Credit Sales',
    description: 'Create a credit sale.',
    buttonText: 'New Sale',
    icon: cashierImg,
    route: '/sales/entry?mode=credit',
  },
  {
    id: 'customer',
    title: 'Customer',
    description: 'Create a new customer record',
    buttonText: 'New Customer',
    icon: customerLedgerImg,
    route: '/collections/receive-payment?view=customer',
  },
  {
    id: 'collections',
    title: 'Collections',
    description: 'Receive money from payment of customer receivables.',
    buttonText: 'Receive Payment',
    icon: cashHandImg,
    route: '/collections/receive-payment',
  },
  {
    id: 'cash-remittance',
    title: 'Cash Remittance',
    description: 'Record the remittance of collected cash.',
    buttonText: 'Record Remittance',
    icon: cashShortImg,
  },
]

export function SalesActionCards() {
  return (
    <LandingActionCards
      cards={ACTION_CARDS}
      gridClassName="[@container(min-width:39rem)]:!gap-x-[clamp(1rem,1.6vw,1.25rem)]"
      cardClassName="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
      iconClassName="[@container(min-width:39rem)]:![transform:scale(1.6)]"
    />
  )
}
