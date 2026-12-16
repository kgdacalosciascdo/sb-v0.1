import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import cashHandIcon from '../../../assets/new-svg/cash-hand.svg'
import transferFundsIcon from '../../../assets/new-svg/transfer_funds.svg'
import cashOutIcon from '../../../assets/new-svg/cash-out.svg'
import cashRemittanceIcon from '../../../assets/new-svg/cash-remitance.svg'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'cash-in',
    title: 'Cash In',
    description: 'Record money received into a Cash Account.',
    buttonText: 'Cash In',
    icon: cashHandIcon,
  },
  {
    id: 'cash-out',
    title: 'Cash Out',
    description: 'Record money leaving a Cash Account.',
    buttonText: 'Cash Out',
    icon: cashOutIcon,
    iconClassName: '[@container(min-width:39rem)]:![transform:scale(1.2)]',
  },
  {
    id: 'transfer-funds',
    title: 'Transfer Funds',
    description: 'Move money between Cash Accounts.',
    buttonText: 'Transfer Funds',
    icon: transferFundsIcon,
    iconClassName: '[@container(min-width:39rem)]:![transform:scale(1.2)]',
  },
  {
    id: 'cash-remittance',
    title: 'Cash Remittance',
    description: 'Record the remittance of collected cash.',
    buttonText: 'Record Remittance',
    icon: cashRemittanceIcon,
    iconClassName: '[@container(min-width:39rem)]:![transform:scale(1.2)]',
  },
]

export function CashAccountsActionCards() {
  return (
    <LandingActionCards
      cards={ACTION_CARDS}
      gridClassName="[@container(min-width:39rem)]:!gap-x-[clamp(1rem,1.6vw,1.25rem)]"
      cardClassName="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
      iconClassName="[@container(min-width:39rem)]:![transform:scale(1.6)]"
    />
  )
}
