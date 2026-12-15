import { useState } from 'react'
import { ChevronLeft, Compass, Info, Rocket, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import cashierIcon from '../../assets/icons/cashier.png'
import cashHandIcon from '../../assets/icons/cash-hand.png'
import truckIcon from '../../assets/icons/truck.png'
import disbursementIcon from '../../assets/svg/disburse.svg'
import inventoryIcon from '../../assets/icons/carton.png'
import cashAccountsIcon from '../../assets/icons/cash-accounts.png'
import expensesIcon from '../../assets/icons/wallet.png'
import missionAvatar from '../../assets/webp/our-mission-avatar.webp'
import philosophyImage from '../../assets/webp/philosophy.webp'
import { BrandMark as BrandMarkComponent } from '../../components/common/BrandMark'
import './about-simplebiz-page.css'

type AboutSection = 'vision' | 'mission' | 'philosophy' | 'product-information'

const aboutTabs = [
  { id: 'vision', label: 'Our Vision', Icon: Rocket },
  { id: 'mission', label: 'Our Mission', Icon: Target },
  { id: 'philosophy', label: 'Our Philosophy', Icon: Compass },
  { id: 'product-information', label: 'Product Information', Icon: Info },
] as const

const workspaceCells = [
  { label: 'Sales & Customers', image: cashierIcon, position: 'top-left' },
  { label: 'Collections & Receipts', image: cashHandIcon, position: 'top-right' },
  { label: 'Purchases & Suppliers', image: truckIcon, position: 'middle-left' },
  { label: 'Cash Accounts', image: cashAccountsIcon, position: 'center' },
  { label: 'Inventory', image: inventoryIcon, position: 'middle-right' },
  { label: 'Payments & Disbursements', image: disbursementIcon, position: 'bottom-left' },
  { label: 'Expenses', image: expensesIcon, position: 'bottom-right' },
] as const

function WorkspaceHoneycomb({
  productInformation = false,
  reflection = false,
}: {
  productInformation?: boolean
  reflection?: boolean
}) {
  return (
    <div
      aria-hidden={reflection || undefined}
      aria-label={
        reflection
          ? undefined
          : productInformation
            ? 'SimpleBIZ One surrounded by the seven integrated business workspaces'
            : 'Seven SimpleBIZ business workspaces arranged around Cash Accounts'
      }
      className={`about-honeycomb${reflection ? ' about-honeycomb-reflection' : ''}${productInformation ? ' about-honeycomb-product-info' : ''}`}
      role={reflection ? undefined : 'img'}
    >
      <svg
        aria-hidden="true"
        className="about-honeycomb-center-outline"
        fill="none"
        viewBox="0 0 100 115.47"
      >
        <path
          d="M50 1 99 29.87v55.73L50 114.47 1 85.6V29.87L50 1Z"
          fill="none"
          stroke="#a3e8ff"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {workspaceCells.map((cell) => (
        <span
          className={`about-honeycomb-cell about-honeycomb-cell-${cell.position}${cell.position === 'center' ? ' about-honeycomb-cell-center' : ''}`}
          key={`cell-${cell.label}`}
        />
      ))}
      {productInformation && <span aria-hidden="true" className="about-honeycomb-brand">SB1</span>}
      {workspaceCells.filter((cell) => !productInformation || cell.position !== 'center').map((cell) => (
        <img
          alt=""
          className={`about-honeycomb-icon about-honeycomb-icon-${cell.position}${cell.label === 'Payments & Disbursements' ? ' about-workspace-icon-payments' : ''}`}
          draggable={false}
          key={`icon-${cell.label}`}
          src={cell.image}
        />
      ))}
    </div>
  )
}

function ProductInformationBrand() {
  return (
    <div aria-label="SimpleBIZ One" className="about-product-brand" role="img">
      <span className="about-product-brand-wordmark">
        Simple<span>BIZ</span>
      </span>
      <svg aria-hidden="true" className="about-product-brand-edition" fill="none" viewBox="0 0 40 46">
        <path d="M20 1.5 38 11.75v22.5L20 44.5 2 34.25v-22.5L20 1.5Z" stroke="#a3e8ff" strokeWidth="1.7" />
        <text fill="#a3e8ff" fontSize="23" fontWeight="600" textAnchor="middle" x="20" y="30">1</text>
      </svg>
    </div>
  )
}

type AboutIllustrationVariant = 'mission' | 'philosophy'

const illustrationClasses = {
  mission: {
    container: 'about-mission-illustration',
    image: 'about-mission-avatar',
    reflectionSlot: 'about-mission-reflection-slot',
    reflectionImage: 'about-mission-avatar about-mission-avatar-reflection',
  },
  philosophy: {
    container: 'about-philosophy-illustration',
    image: 'about-philosophy-image',
    reflectionSlot: 'about-philosophy-reflection-slot',
    reflectionImage: 'about-philosophy-image about-philosophy-reflection',
  },
} satisfies Record<AboutIllustrationVariant, {
  container: string
  image: string
  reflectionSlot: string
  reflectionImage: string
}>

function AboutReflectedIllustration({
  alt,
  src,
  variant,
}: {
  alt: string
  src: string
  variant: AboutIllustrationVariant
}) {
  const classes = illustrationClasses[variant]

  return (
    <div className={classes.container}>
      <img alt={alt} className={classes.image} draggable={false} src={src} />
      <div aria-hidden="true" className={classes.reflectionSlot}>
        <img alt="" className={classes.reflectionImage} draggable={false} src={src} />
      </div>
    </div>
  )
}

function AboutSectionContent({ section }: { section: AboutSection }) {
  if (section === 'mission') {
    return (
      <div className="about-vision-content about-mission-content">
        <div className="about-vision-copy about-mission-copy">
          <h2>Empowering entrepreneurs.</h2>
          <p className="about-mission-intro">
            Build simple, affordable, and integrated business software
            <br />
            that enables entrepreneurs to:
          </p>
          <div aria-label="Our mission" className="about-mission-statements">
            <strong>Automate their processes.</strong>
            <strong>Simplify their operations.</strong>
            <strong>Grow their business.</strong>
          </div>
          <p className="about-mission-outro">
            Make powerful business tools accessible to businesses
            <br />
            of every size.
          </p>
        </div>
        <AboutReflectedIllustration
          alt="Entrepreneurs with a storefront, business growth chart, and lightbulb"
          src={missionAvatar}
          variant="mission"
        />
      </div>
    )
  }

  if (section === 'philosophy') {
    return (
      <div className="about-vision-content about-philosophy-content">
        <div className="about-vision-copy about-philosophy-copy">
          <h2>Business should not be complicated.</h2>
          <p>
            Technology should simplify the way entrepreneurs start, manage, and grow their businesses.
          </p>
          <div aria-label="Our philosophy" className="about-philosophy-statements">
            <strong>Simple outside.</strong>
            <strong>Powerful inside.</strong>
          </div>
          <p>
            We believe that powerful software does not have to be complicated, and useful business tools do not have to be expensive.
          </p>
        </div>
        <AboutReflectedIllustration
          alt="SimpleBIZ business software dashboard with integrated tools and analytics"
          src={philosophyImage}
          variant="philosophy"
        />
      </div>
    )
  }

  if (section === 'product-information') {
    return (
      <div className="about-vision-content about-product-information-content">
        <div className="about-product-information-copy">
          <div className="about-product-intro">
            <ProductInformationBrand />
            <p>Simple business software for startups and SMEs.</p>
          </div>
          <dl className="about-product-details">
            <div>
              <dt>Product Name:</dt>
              <dd>SimpleBIZ One (SB1)</dd>
            </div>
            <div>
              <dt>Product Version:</dt>
              <dd>1.0.0</dd>
            </div>
            <div>
              <dt>Build Number:</dt>
              <dd>20261229.001</dd>
            </div>
            <div>
              <dt>Developed by:</dt>
              <dd>SimpleBIZ Systems Corporation</dd>
            </div>
          </dl>
          <p className="about-product-copyright">
            © 2026 SimpleBIZ Systems Corporation. All rights reserved.
          </p>
        </div>
        <div className="about-illustration-composition about-product-illustration">
          <div className="about-illustration-stage">
            <WorkspaceHoneycomb productInformation />
          </div>
          <div className="about-illustration-reflection-slot">
            <WorkspaceHoneycomb productInformation reflection />
          </div>
        </div>
      </div>
    )
  }

  if (section !== 'vision') {
    const sectionLabel = aboutTabs.find((tab) => tab.id === section)?.label ?? 'About SimpleBIZ'

    return (
      <div className="about-placeholder">
        <h2>{sectionLabel}</h2>
        <p>Content for this section will be added.</p>
      </div>
    )
  }

  return (
    <div className="about-vision-content">
      <div className="about-vision-copy">
        <h2>Our long-term aspirations.</h2>
        <p className="about-vision-statement">
          We are building SimpleBIZ to become the
          <strong>simplest and most useful</strong>
          business software platform in the world...
          <strong>for entrepreneurs.</strong>
        </p>
        <p className="about-vision-support">
          Helping millions of entrepreneurs start and grow their businesses.
        </p>
      </div>
      <div className="about-illustration-composition">
        <div className="about-illustration-stage">
          <WorkspaceHoneycomb />
        </div>
        <div className="about-illustration-reflection-slot">
          <WorkspaceHoneycomb reflection />
        </div>
      </div>
    </div>
  )
}

export function AboutSimpleBizPage() {
  const [activeSection, setActiveSection] = useState<AboutSection>('vision')

  return (
    <div className="workspace-landing about-simplebiz-page">
      <nav aria-label="Breadcrumb" className="about-breadcrumb">
        <Link to="/help">Help</Link>
        <ChevronLeft aria-hidden="true" className="about-breadcrumb-chevron" />
        <span aria-current="page">About SimpleBIZ</span>
      </nav>

      <header className="about-page-heading">
        <div className="about-page-title-group">
          <BrandMarkComponent className="about-page-palm" compact />
          <h1>About SimpleBIZ</h1>
        </div>
        <Link className="about-back-link" to="/help">
          <ChevronLeft aria-hidden="true" className="size-5" />
          <span>Back</span>
        </Link>
      </header>

      <section aria-label="About SimpleBIZ" className="about-simplebiz-panel">
        <div aria-label="About SimpleBIZ sections" className="about-tabs" role="tablist">
          {aboutTabs.map(({ id, label, Icon }) => {
            const isActive = activeSection === id

            return (
              <button
                aria-controls="about-section-panel"
                aria-selected={isActive}
                className={`about-tab${isActive ? ' is-active' : ''}`}
                id={`about-tab-${id}`}
                key={id}
                onClick={() => setActiveSection(id)}
                role="tab"
                type="button"
              >
                <Icon aria-hidden="true" className="about-tab-icon" strokeWidth={1.8} />
        <span className={id === 'product-information' ? 'whitespace-nowrap' : undefined}>{label}</span>
              </button>
            )
          })}
        </div>

        <div
          aria-labelledby={`about-tab-${activeSection}`}
          aria-live="polite"
          className="about-section-frame"
          id="about-section-panel"
          role="tabpanel"
          tabIndex={0}
        >
          <AboutSectionContent section={activeSection} />
        </div>

        <footer className="about-brand-footer">
          <BrandMarkComponent className="about-footer-brand" />
          <p>One solution. Business made simple.</p>
        </footer>
      </section>
    </div>
  )
}
