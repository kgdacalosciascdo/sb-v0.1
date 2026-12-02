import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import paySupplierImg from '../../../assets/icons/pay-supplier.png'
import walletImg from '../../../assets/icons/wallet.png'
import penImg from '../../../assets/icons/pen.png'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'pay-supplier',
    title: 'Pay Supplier',
    description: 'Settle an outstanding supplier payable.',
    buttonText: 'Pay Supplier',
    icon: paySupplierImg,
    route: '/payments/entry?purpose=supplier',
  },
  {
    id: 'pay-expense',
    title: 'Pay Expense',
    description: 'Settle an outstanding expense payable.',
    buttonText: 'Pay Expense',
    icon: walletImg,
    route: '/payments/entry?purpose=expense',
  },
  {
    id: 'other-payments',
    title: 'Other Payments',
    description: 'Record a payment that is neither a supplier nor an expense payment.',
    buttonText: 'Make Payment',
    icon: penImg,
    route: '/payments/entry',
  },
]

export function PaymentsActionCards() {
  return (
    <LandingActionCards
      cards={ACTION_CARDS}
      gridClassName="[@container(min-width:39rem)]:!grid-cols-5 [@container(min-width:39rem)]:!gap-x-[clamp(1rem,1.6vw,1.25rem)]"
      cardClassName="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
      iconClassName="[@container(min-width:39rem)]:![transform:scale(1.6)]"
    />
  )
}
