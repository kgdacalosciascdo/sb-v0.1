import freeEditionIcon from '../../assets/new-svg/leave-free.svg'
import startupEditionIcon from '../../assets/new-svg/store.svg'
import proEditionIcon from '../../assets/new-svg/bargraph.svg'
import advancedEditionIcon from '../../assets/new-svg/bldg.svg'
import freeGuideIcon from '../../assets/new-svg/laptop.svg'
import startupGuideIcon from '../../assets/new-svg/graph.svg'
import proGuideIcon from '../../assets/new-svg/settings.svg'
import {
  BarChart3,
  Building2,
  Laptop,
  Settings,
  Sprout,
  Store,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

export type ProductEditionDefinition = {
  id: string
  name: string
  tagline: string
  description: string
  icon: LucideIcon
  illustration: string
  price: string
  priceDetail: string
  features: readonly string[]
  colors: {
    surface: string
    border: string
    icon: string
  }
  guide: {
    id: string
    title: string
    description: string
    icon: LucideIcon
    illustration: string
    iconColor: string
  }
}

// Reference-based presentation content only; never use it to enforce billing or access.
export const productEditions = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Start your business',
    description: 'For aspiring entrepreneurs and microbusinesses.',
    icon: Sprout,
    illustration: freeEditionIcon,
    price: '₱0.00',
    priceDetail: 'Free forever',
    features: [
      'All 7 business workspaces',
      'Basic sales and purchases',
      'Cash and collections',
      'Expenses and disbursements',
      'Basic inventory management',
      'Essential business reports',
      'Single-user access',
    ],
    colors: { surface: '#D4EEFD', border: '#0071BD', icon: '#269747' },
    guide: {
      id: 'edition-guide-free',
      title: 'Start with Free',
      description: 'Just starting out or managing your business on your own? Get the essential tools for free.',
      icon: Laptop,
      illustration: freeGuideIcon,
      iconColor: '#1688C8',
    },
  },
  {
    id: 'startup',
    name: 'StartUp',
    tagline: 'Build your business',
    description: 'For growing startups and small businesses.',
    icon: Store,
    illustration: startupEditionIcon,
    price: '₱399',
    priceDetail: '/month',
    features: [
      'Everything in Free',
      'Expanded sales & purchase tools',
      'Enhanced inventory management',
      'Additional business reports',
      'Basic workflow controls',
      'Basic user permissions',
      'Multiple-user access',
    ],
    colors: { surface: '#E3F9E4', border: '#A6DDB1', icon: '#1688C8' },
    guide: {
      id: 'edition-guide-startup',
      title: 'When to move to StartUp',
      description: 'Your transactions are growing, your team is expanding, and you need more organized operations.',
      icon: TrendingUp,
      illustration: startupGuideIcon,
      iconColor: '#24AA56',
    },
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Manage your business',
    description: 'For established small businesses.',
    icon: BarChart3,
    illustration: proEditionIcon,
    price: '₱799',
    priceDetail: '/month',
    features: [
      'Everything in StartUp',
      'Advanced financial reporting',
      'Business analytics and insights',
      'Recurring transactions & automation',
      'Budget monitoring',
      'Enhanced user permissions',
      'Basic multi-branch operations',
    ],
    colors: { surface: '#FEF3D3', border: '#EFCE83', icon: '#1688C8' },
    guide: {
      id: 'edition-guide-pro',
      title: 'Why upgrade to Pro',
      description: 'You need better financial insights, stronger controls, and more automation.',
      icon: Settings,
      illustration: proGuideIcon,
      iconColor: '#1688C8',
    },
  },
  {
    id: 'advanced',
    name: 'Advanced',
    tagline: 'Scale your business',
    description: 'For growing SMEs.',
    icon: Building2,
    illustration: advancedEditionIcon,
    price: '₱1,499',
    priceDetail: '/month',
    features: [
      'Everything in Pro',
      'Advanced multi-branch management',
      'Multi-warehouse management',
      'Consolidated business reports',
      'Advanced approval workflows',
      'Advanced management controls',
      'Business system integrations',
    ],
    colors: { surface: '#DFDBFE', border: '#C9B9E9', icon: '#1688C8' },
    guide: {
      id: 'edition-guide-advanced',
      title: 'Scale with Advanced',
      description: 'Your business is expanding across locations, teams, and increasingly complex operations.',
      icon: Building2,
      illustration: advancedEditionIcon,
      iconColor: '#1688C8',
    },
  },
] satisfies readonly ProductEditionDefinition[]

export type ProductEditionId = (typeof productEditions)[number]['id']
