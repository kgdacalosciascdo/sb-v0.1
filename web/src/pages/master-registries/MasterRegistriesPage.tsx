import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ChevronDown,
  CirclePause,
  ClipboardList,
  Clock3,
  CreditCard,
  Database,
  Download,
  Landmark,
  Package,
  Plus,
  Ruler,
  Tags,
  Truck,
  Upload,
  Users,
  UserPlus,
} from "lucide-react";
import customerIcon from "../../assets/icons/Cusutomer-ledger.png";
import cashAccountsIcon from "../../assets/icons/cash-accounts.png";
import receiveItemsIcon from "../../assets/icons/receive-items.png";
import penIcon from "../../assets/icons/pen.png";
import truckIcon from "../../assets/icons/truck.png";
import walletIcon from "../../assets/icons/wallet.png";
import masterIcon from "../../assets/svg/master-svg.svg";
import { useCountUp } from "../../hooks/useCountUp";
import { useMediaQuery } from "../../hooks/useMediaQuery";

type RegistryCard = {
  title: string;
  description: string;
  action: string;
  icon: LucideIcon;
  imageIcon?: string;
  route?: string;
};

const registryCards: RegistryCard[] = [
  {
    title: "Customers",
    route: "/collections/receive-payment?view=ledger",
    description: "People and businesses that buy from you.",
    action: "Manage Customers",
    icon: Users,
    imageIcon: customerIcon,
  },
  {
    title: "Suppliers",
    route: "/purchases/suppliers",
    description: "People and businesses you buy goods or services from.",
    action: "Manage Suppliers",
    icon: Package,
    imageIcon: truckIcon,
  },
  {
    title: "Items & Services",
    route: "/inventory/items",
    description: "Items and services you sell, purchase, or keep in stock.",
    action: "Manage Items & Services",
    icon: Package,
    imageIcon: receiveItemsIcon,
  },
  {
    title: "Item Categories",
    description:
      "Organize items and services for easier setup, search, and reporting.",
    action: "Manage Categories",
    icon: Tags,
  },
  {
    title: "Units of Measure",
    description: "Define how items are counted, measured, purchased, or sold.",
    action: "Manage Units",
    icon: Ruler,
  },
  {
    title: "Cash Accounts",
    description:
      "Set up cash boxes, bank accounts, digital wallets, and other accounts.",
    action: "Manage Cash Accounts",
    icon: Landmark,
    imageIcon: cashAccountsIcon,
  },
  {
    title: "Expense Categories",
    description:
      "Organize expenses such as rent, utilities, transport, and supplies.",
    action: "Manage Expense Categories",
    icon: Tags,
    imageIcon: walletIcon,
  },
  {
    title: "Payment Methods",
    description:
      "Define how customers pay and how your business makes payments.",
    action: "Manage Payment Methods",
    icon: CreditCard,
    imageIcon: penIcon,
  },
];

const registryQuickRoutes: Partial<Record<string, string>> = {
  "Add Customer": "/collections/receive-payment?view=customer",
  "Add Supplier": "/purchases/suppliers?add=1",
  "Add Item or Service": "/inventory/items?add=1",
  "Add Employee": "/master-registries/employees?add=1",
};

const quickActions = [
  "Add Customer",
  "Add Supplier",
  "Add Employee",
  "Add Item or Service",
  "Add Cash Account",
  "Add Expense Category",
  "Add Units of Measure",
  "Add Item Category",
  "Add Payment Method",
];

const registryQuickIcons: Record<string, LucideIcon> = {
  "Add Customer": Users,
  "Add Supplier": Truck,
  "Add Employee": UserPlus,
  "Add Item or Service": Package,
  "Add Cash Account": Landmark,
  "Add Expense Category": Tags,
  "Add Units of Measure": Ruler,
  "Add Item Category": Tags,
  "Add Payment Method": CreditCard,
};

const registrySummary = [
  {
    label: "Total Records",
    value: 5101,
    icon: Database,
    tone: "text-sky-600 bg-sky-50",
  },
  {
    label: "Active Records",
    value: 4836,
    icon: CheckCircle2,
    tone: "text-emerald-600 bg-emerald-50",
  },
  {
    label: "Inactive Records",
    value: 265,
    icon: CirclePause,
    tone: "text-amber-500 bg-amber-50",
  },
  {
    label: "Records Updated Today",
    value: 12,
    icon: Clock3,
    tone: "text-violet-600 bg-violet-50",
  },
];

function AnimatedSummaryNumber({
  target,
  delay,
}: {
  target: number;
  delay: number;
}) {
  const value = useCountUp(target, { delay, duration: 900, isCurrency: true });

  return (
    <p className="text-lg font-bold leading-none text-slate-900">
      {value}
    </p>
  );
}

export function MasterRegistriesPage() {
  const showQuickActions = useMediaQuery(
    "(min-width: 48rem) and (min-height: 46.5rem)",
  );
  const [quickActionsOpen, setQuickActionsOpen] = useState(showQuickActions);

  return (
    <div className="workspace-landing workspace-master-registries">
      <header className="workspace-heading animate-master-registries-header motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none flex items-center gap-3 px-[clamp(1rem,1.75vw,2rem)] pt-0.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-600 sm:size-12">
          <img
            alt=""
            aria-hidden="true"
            className="size-7 object-contain sm:size-8"
            src={masterIcon}
          />
        </span>
        <div>
          <h1 className="sb-page-title text-slate-900">Master Registries</h1>
          <p className="text-xs text-slate-600 sm:text-[13px]">
            Manage the shared business records used throughout SimpleBIZ.
          </p>
        </div>
      </header>

      <div className="animate-master-registries-grid motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none min-w-0 px-[clamp(1rem,1.75vw,2rem)] pt-[0.5rem] pb-[clamp(1rem,1.75vw,2rem)]">
        <section
          className="registry-workspaces"
          aria-label="Master registry workspaces"
        >
          {registryCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                className="workspace-action [@container(min-width:34rem)]:![aspect-ratio:5/6] [@container(min-width:34rem)]:!max-h-[min(30vh,18rem)]"
                key={card.title}
              >
                <div className="workspace-action-art" aria-hidden="true">
                  {card.imageIcon ? (
                    <span className="grid size-20 place-items-center rounded-full bg-white/90 shadow-sm sm:size-24">
                      <img
                        alt=""
                        aria-hidden="true"
                        className="size-16 object-contain sm:size-20"
                        src={card.imageIcon}
                      />
                    </span>
                  ) : (
                    <span className="grid size-20 place-items-center rounded-full bg-white/90 shadow-sm sm:size-24">
                      <Icon
                        aria-hidden="true"
                        className="size-11 text-slate-700 sm:size-12"
                        strokeWidth={1.8}
                      />
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-sm font-bold tracking-tight sm:text-[15px]">
                  {card.title}
                </h2>
                <p className="!text-[11px]">{card.description}</p>
                {card.route ? (
                  <Link className="workspace-action-button" to={card.route}>
                    {card.action}
                  </Link>
                ) : (
                  <button
                    className="workspace-action-button"
                    type="button"
                    disabled
                  >
                    {card.action}
                  </button>
                )}
              </article>
            );
          })}
        </section>

        <section
          className="registry-panel registry-quick-actions relative flex flex-col !p-3"
          data-open={quickActionsOpen}
          aria-labelledby="registry-quick-actions-title"
        >
          <h2 className="!m-0 !text-[15px] !font-medium text-slate-900">
            <button
              aria-controls="registry-quick-actions-content"
              aria-expanded={quickActionsOpen}
              className="flex w-full cursor-pointer items-center gap-2 text-left"
              id="registry-quick-actions-title"
              onClick={() => setQuickActionsOpen((open) => !open)}
              type="button"
            >
              <span
                aria-hidden="true"
                className="grid size-3 shrink-0 place-items-center bg-slate-900"
              >
                <span className="h-px w-2 bg-white" />
              </span>
              <span>Quick Actions</span>
              <ChevronDown
                aria-hidden="true"
                className={`workspace-summary-chevron ml-auto size-3 shrink-0 text-slate-500 transition-transform duration-300 motion-reduce:transition-none ${quickActionsOpen ? "rotate-180" : ""}`}
              />
            </button>
          </h2>
          <div
            aria-hidden={!quickActionsOpen}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${quickActionsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            id="registry-quick-actions-content"
            inert={!quickActionsOpen}
          >
            <div className="min-h-0 overflow-hidden">
              <div
                className={`mt-2 space-y-1.5 border-t border-slate-200 pt-2 transition-transform duration-300 ease-out motion-reduce:transition-none ${quickActionsOpen ? "translate-y-0" : "-translate-y-2"}`}
              >
                {quickActions.map((action) => {
                  const route = registryQuickRoutes[action];
                  const ActionIcon = registryQuickIcons[action] ?? Plus;
                  const buttonClassName =
                    "registry-quick-button !min-h-[2rem] !rounded-[0.3rem] !bg-[#2e9ff4] !px-3 !text-[11px] !text-white hover:!bg-[#168ce1] disabled:!bg-[#2e9ff4] disabled:!text-white";
                  const content = (
                    <>
                      <ActionIcon
                        aria-hidden="true"
                        className="size-4 shrink-0"
                        strokeWidth={1.8}
                      />
                      <span>{action}</span>
                    </>
                  );
                  return route ? (
                    <Link className={buttonClassName} key={action} to={route}>
                      {content}
                    </Link>
                  ) : (
                    <button
                      className={buttonClassName}
                      key={action}
                      type="button"
                      disabled
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <span
            aria-hidden="true"
            className={`absolute bottom-2 right-3 text-[10px] text-sky-800 transition-opacity duration-300 motion-reduce:transition-none ${quickActionsOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            View all
          </span>
        </section>

        <section
          className="registry-panel registry-summary animate-master-registries-summary motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none !p-2.5"
          aria-labelledby="registry-summary-title"
        >
          <div className="flex items-center gap-2 border-b border-slate-200/80 pb-1">
            <ClipboardList
              aria-hidden="true"
              className="size-3.5 text-slate-700"
            />
            <h2
              className="!text-[14px] !font-normal text-slate-900"
              id="registry-summary-title"
            >
              Registry Summary
            </h2>
          </div>
          <div className="grid grid-cols-2 divide-x divide-slate-200/80 sm:grid-cols-4">
            {registrySummary.map((summary, index) => {
              const Icon = summary.icon;

              return (
                <div
                  className="flex items-center gap-2 px-3 py-1.5 first:pl-6 sm:first:pl-6"
                  key={summary.label}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg ${summary.tone}`}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <AnimatedSummaryNumber
                      delay={280 + index * 80}
                      target={summary.value}
                    />
                    <p className="mt-1 text-[9px] leading-tight text-slate-500">
                      {summary.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="registry-panel registry-data-tools !p-2">
          <div className="mb-1 flex items-center gap-2 border-b border-slate-200 pb-1">
            <ClipboardList
              aria-hidden="true"
              className="size-3.5 text-slate-800"
            />
            <h2 className="!text-[14px] !font-normal text-slate-900">
              Data Tools
            </h2>
          </div>
          <div className="space-y-1">
            <button
              className="flex w-full items-center gap-2 rounded-md border border-sky-400 bg-white px-2.5 py-1 text-left text-[10px] font-medium text-slate-500"
              type="button"
              disabled
            >
              <Upload aria-hidden="true" className="size-3.5" /> Import Records
            </button>
            <button
              className="flex w-full items-center gap-2 rounded-md border border-sky-400 bg-white px-2.5 py-1 text-left text-[10px] font-medium text-slate-500"
              type="button"
              disabled
            >
              <Download aria-hidden="true" className="size-3.5" /> Export
              Records
            </button>
            <div
              aria-hidden="true"
              className="pt-0.5 text-right text-[9px] leading-none text-sky-700"
            >
              View all
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
