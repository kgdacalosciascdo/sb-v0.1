import { LandingActionCards, type LandingAction } from '../../../components/common/LandingActionCards'
import cashPurchaseImg from '../../../assets/icons/cash-purchase.png'
import orderImg from '../../../assets/icons/purchase-order.png'
import suppliersImg from '../../../assets/icons/simplebiz-purchases-truck-transparent.webp'
import paySupplierImg from '../../../assets/icons/pay-supplier.png'

const ACTION_CARDS: LandingAction[] = [
  {
    id: 'cash-purchase',
    title: 'Purchase Entry',
    description: 'Record a new purchase.',
    buttonText: 'New Purchase',
    icon: cashPurchaseImg,
    route: '/purchases/entry?payment=full',
  },
  {
    id: 'purchase-order',
    title: 'Purchase Order',
    description: 'Order goods from suppliers.',
    buttonText: 'New Order',
    icon: orderImg,
    route: '/purchases/orders?new=1',
  },
  {
    id: 'suppliers',
    title: 'Suppliers',
    description: 'Manage supplier records.',
    buttonText: 'Manage Supplier',
    icon: suppliersImg,
    route: '/purchases/suppliers',
  },
  {
    id: 'pay-supplier',
    title: 'Pay Supplier',
    description: 'Settle an outstanding supplier payable.',
    buttonText: 'Pay Supplier',
    icon: paySupplierImg,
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
