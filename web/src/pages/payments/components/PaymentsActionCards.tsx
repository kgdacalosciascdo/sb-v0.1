import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import paySupplierIcon from '../../../assets/new-svg/pay-suppliers.svg'
import walletImg from '../../../assets/icons/wallet.png'
import disbursementIcon from '../../../assets/svg/disburse.svg'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'pay-supplier',
    title: 'Pay Supplier',
    description: 'Settle an outstanding supplier payable.',
    buttonText: 'Pay Supplier',
    icon: paySupplierIcon,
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
    icon: disbursementIcon,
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
