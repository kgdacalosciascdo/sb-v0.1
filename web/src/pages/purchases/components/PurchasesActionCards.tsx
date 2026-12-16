import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import purchaseEntryIcon from '../../../assets/new-svg/cart-plus.svg'
import purchaseOrderIcon from '../../../assets/new-svg/purcahse order.svg'
import suppliersIcon from '../../../assets/new-svg/supplier.svg'
import paySupplierIcon from '../../../assets/new-svg/pay-suppliers.svg'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'cash-purchase',
    title: 'Purchase Entry',
    description: 'Record a new purchase.',
    buttonText: 'New Purchase',
    icon: purchaseEntryIcon,
    route: '/purchases/entry?payment=full',
  },
  {
    id: 'purchase-order',
    title: 'Purchase Order',
    description: 'Order goods from suppliers.',
    buttonText: 'New Order',
    icon: purchaseOrderIcon,
    route: '/purchases/orders?new=1',
  },
  {
    id: 'suppliers',
    title: 'Suppliers',
    description: 'Manage supplier records.',
    buttonText: 'Manage Supplier',
    icon: suppliersIcon,
    route: '/purchases/suppliers',
  },
  {
    id: 'pay-supplier',
    title: 'Pay Supplier',
    description: 'Settle an outstanding supplier payable.',
    buttonText: 'Pay Supplier',
    icon: paySupplierIcon,
    route: '/payments/entry?purpose=supplier',
  },
]

export function PurchasesActionCards() {
  return (
    <LandingActionCards
      cards={ACTION_CARDS}
      gridClassName="[@container(min-width:39rem)]:!grid-cols-5 [@container(min-width:39rem)]:!gap-x-[clamp(1rem,1.6vw,1.25rem)]"
      cardClassName="[@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
      iconClassName="[@container(min-width:39rem)]:![transform:scale(1.6)]"
    />
  )
}
