import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import receiveStockIcon from '../../../assets/new-svg/receive-stock.svg'
import issueStockIcon from '../../../assets/new-svg/issue-stock.svg'
import physicalCountIcon from '../../../assets/new-svg/physical-count.svg'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'receive-stock',
    title: 'Receive Stock',
    description: 'Record items received into inventory.',
    buttonText: 'Receive Stock',
    icon: receiveStockIcon,
    route: '/purchases/history?awaiting_delivery=1',
  },
  {
    id: 'issue-stock',
    title: 'Issue Stock',
    description: 'Record items released from inventory.',
    buttonText: 'Issue Stock',
    icon: issueStockIcon,
  },
  {
    id: 'physical-count',
    title: 'Physical Count',
    description: 'Count actual stock and identify variances.',
    buttonText: 'Start Count',
    icon: physicalCountIcon,
  },
]

export function InventoryActionCards() {
  return (
    <LandingActionCards
      cards={ACTION_CARDS}
      gridClassName="[@container(min-width:39rem)]:!gap-x-[clamp(1rem,1.6vw,1.25rem)]"
      cardClassName="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
      iconClassName="[@container(min-width:39rem)]:![transform:scale(1.6)]"
    />
  )
}
