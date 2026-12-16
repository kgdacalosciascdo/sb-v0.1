import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import cashierIcon from '../../../assets/new-svg/cashier.svg'
import customerIcon from '../../../assets/new-svg/customers.svg'
import cashCollectionIcon from '../../../assets/new-svg/cash-hand.svg'
import cashRemittanceIcon from '../../../assets/new-svg/cash-remitance.svg'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'cash-sales',
    title: 'Cash Sales',
    description: 'Create a sales transaction paid in cash.',
    buttonText: 'New Sale',
    icon: cashierIcon,
    route: '/sales/entry?mode=cash',
  },
  {
    id: 'credit-sales',
    title: 'Credit Sales',
    description: 'Create a credit sale.',
    buttonText: 'New Sale',
    icon: cashierIcon,
    route: '/sales/entry?mode=credit',
  },
  {
    id: 'customer',
    title: 'Customer',
    description: 'Create a new customer record',
    buttonText: 'New Customer',
    icon: customerIcon,
    route: '/collections/receive-payment?view=customer',
  },
  {
    id: 'collections',
    title: 'Collections',
    description: 'Receive money from payment of customer receivables.',
    buttonText: 'Receive Payment',
    icon: cashCollectionIcon,
    route: '/collections/receive-payment',
  },
  {
    id: 'cash-remittance',
    title: 'Cash Remittance',
    description: 'Record the remittance of collected cash.',
    buttonText: 'Record Remittance',
    icon: cashRemittanceIcon,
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
