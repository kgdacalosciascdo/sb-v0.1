import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import recordExpenseIcon from '../../../assets/new-svg/record-expense.svg'
import payExpenseIcon from '../../../assets/new-svg/pay-expense.svg'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'record-expense',
    title: 'Record Expense',
    description: 'Record a business expense, whether paid or payable.',
    buttonText: 'Record Expense',
    icon: recordExpenseIcon,
  },
  {
    id: 'pay-expense',
    title: 'Pay Expense',
    description: 'Pay a recorded expense that remains unpaid.',
    buttonText: 'Pay Expense',
    icon: payExpenseIcon,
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
