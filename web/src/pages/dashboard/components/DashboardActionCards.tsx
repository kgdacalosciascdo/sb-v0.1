import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import cashierImg from '../../../assets/icons/cashier.png'
import cashHandImg from '../../../assets/icons/cash-hand.png'
import truckImg from '../../../assets/icons/truck.png'
import walletImg from '../../../assets/icons/wallet.png'
import cartonImg from '../../../assets/icons/carton.png'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'sales',
    title: 'Sales',
    description: 'Create a cash or credit sale.',
    buttonText: 'New Sale',
    icon: cashierImg,
    route: '/sales',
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
    id: 'purchases',
    title: 'Purchases',
    description: 'Record a cash or credit purchase.',
    buttonText: 'New Purchase',
    icon: truckImg,
    route: '/purchases/entry',
  },
  {
    id: 'inventory',
    title: 'Inventory',
    description: 'Receive, issue, transfer, or adjust stock.',
    buttonText: 'Record Stock Movement',
    icon: cartonImg,
    route: '/inventory',
  },
  {
    id: 'expenses',
    title: 'Expenses',
    description: 'Record paid or unpaid business expenses.',
    buttonText: 'Record Expense',
    icon: walletImg,
    route: '/expenses',
  },
]

export function DashboardActionCards() {
  return <LandingActionCards cards={ACTION_CARDS} />
}
