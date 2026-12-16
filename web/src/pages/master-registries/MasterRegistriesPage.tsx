import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  CloudDownload,
  CloudUpload,
  CreditCard,
  FileBadge,
  FileInput,
  FilePlus,
  FileText,
  FileUser,
  List,
  Landmark,
  Package,
  Ruler,
  Tags,
  Users,
} from "lucide-react";
import customerIcon from "../../assets/new-svg/customers.svg";
import supplierIcon from "../../assets/new-svg/truck.svg";
import receiveStockIcon from "../../assets/new-svg/receive-stock.svg";
import itemCategoryIcon from "../../assets/new-svg/item-category.svg";
import measureIcon from "../../assets/new-svg/measure.svg";
import cashAccountsIcon from "../../assets/new-svg/cash-accounts.svg";
import walletIcon from "../../assets/new-svg/wallet.svg";
import paymentMethodIcon from "../../assets/svg/disburse.svg";
import masterIcon from "../../assets/svg/master-svg.svg";
import { useCountUp } from "../../hooks/useCountUp";
import { useMediaQuery } from "../../hooks/useMediaQuery";

type RegistryCard = {
  title: string;
  description: string;
  action: string;
  icon: LucideIcon;
  imageIcon?: string;
  imageScale?: number;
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
    imageIcon: supplierIcon,
  },
  {
    title: "Items & Services",
    route: "/inventory/items",
    description: "Items and services you sell, purchase, or keep in stock.",
    action: "Manage Items & Services",
    icon: Package,
    imageIcon: receiveStockIcon,
    imageScale: 1.5,
  },
  {
    title: "Item Categories",
    description:
      "Organize items and services for easier setup, search, and reporting.",
    action: "Manage Categories",
    icon: Tags,
    imageIcon: itemCategoryIcon,
  },
  {
    title: "Units of Measure",
    description: "Define how items are counted, measured, purchased, or sold.",
    action: "Manage Units",
    icon: Ruler,
    imageIcon: measureIcon,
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
    imageScale: 1.5,
  },
  {
    title: "Payment Methods",
    description:
      "Define how customers pay and how your business makes payments.",
    action: "Manage Payment Methods",
    icon: CreditCard,
    imageIcon: paymentMethodIcon,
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
  "Add Item or Service",
  "Add Cash Account",
  "Add Expense Category",
  "Add Unit of Measure",
  "Add Item Category",
  "Add Payment Method",
];

const registryQuickIcons: Record<string, LucideIcon> = {
  "Add Customer": FileUser,
  "Add Supplier": FileBadge,
  "Add Employee": FileUser,
  "Add Item or Service": FilePlus,
  "Add Cash Account": FileInput,
  "Add Expense Category": FileText,
  "Add Unit of Measure": FileText,
  "Add Item Category": FileBadge,
  "Add Payment Method": FileInput,
};

const viewAllActions = ["Add Employee"];

const dataToolButtonClassName =
  "flex h-8 w-full items-center gap-3 rounded-[6px] border border-[#7286bd] bg-[#fbfcff] px-2.5 text-left text-[12.5px] font-normal text-slate-700 disabled:cursor-not-allowed disabled:opacity-100";

type RegistrySummaryIconKind = "database" | "active" | "inactive" | "updated";

const registrySummary: Array<{
  label: string;
  value: number;
  icon: RegistrySummaryIconKind;
  tone: string;
  iconTone: string;
}> = [
  {
    label: "Total Records",
    value: 5101,
    icon: "database",
    tone: "bg-sky-50",
    iconTone: "text-blue-600",
  },
  {
    label: "Active Records",
    value: 4836,
    icon: "active",
    tone: "bg-emerald-50",
    iconTone: "text-green-600",
  },
  {
    label: "Inactive Records",
    value: 265,
    icon: "inactive",
    tone: "bg-orange-50",
    iconTone: "text-orange-500",
  },
  {
    label: "Records Updated Today",
    value: 12,
    icon: "updated",
    tone: "bg-violet-50",
    iconTone: "text-violet-600",
  },
];

function RegistrySummaryIcon({
  kind,
  className,
}: {
  kind: RegistrySummaryIconKind;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 32 32"
    >
      {kind === "database" && (
        <>
          <path
            d="M3 8c0-2.76 5.82-5 13-5s13 2.24 13 5v16c0 2.76-5.82 5-13 5S3 26.76 3 24V8Z"
            fill="currentColor"
          />
          <path
            d="M3 8c0 2.76 5.82 5 13 5s13-2.24 13-5M3 15.8c0 2.76 5.82 5 13 5s13-2.24 13-5"
            stroke="white"
            strokeWidth="2.2"
          />
        </>
      )}
      {kind === "active" && (
        <>
          <circle cx="16" cy="16" r="13" fill="currentColor" />
          <path
            d="m9.5 16.2 4.2 4.1 8.8-9"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        </>
      )}
      {kind === "inactive" && (
        <>
          <circle cx="16" cy="16" r="13" fill="currentColor" />
          <rect x="10.5" y="9.5" width="4" height="13" rx="1.5" fill="white" />
          <rect x="17.5" y="9.5" width="4" height="13" rx="1.5" fill="white" />
        </>
      )}
      {kind === "updated" && (
        <>
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2.8" />
          <path
            d="M16 8.5v8l5.2 3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.8"
          />
        </>
      )}
    </svg>
  );
}

function AnimatedSummaryNumber({
  target,
  delay,
}: {
  target: number;
  delay: number;
}) {
  const value = useCountUp(target, { delay, duration: 900, isCurrency: true });

  return (
    <p className="text-[26px] font-semibold leading-none text-slate-900">
      {value}
    </p>
  );
}

export function MasterRegistriesPage() {
  const showQuickActions = useMediaQuery(
    "(min-width: 48rem) and (min-height: 46.5rem)",
  );
  const [quickActionsOpen, setQuickActionsOpen] = useState(showQuickActions);
  const [viewAllOpen, setViewAllOpen] = useState(false);
  const [dataToolsOpen, setDataToolsOpen] = useState(true);

  const renderQuickAction = (action: string) => {
    const route = registryQuickRoutes[action];
    const ActionIcon = registryQuickIcons[action] ?? FilePlus;
    const buttonClassName =
      "registry-quick-button !min-h-[44px] !h-[44px] !gap-3 !rounded-[6px] !bg-[#2e9ff4] !px-3 !text-[13px] !text-[#d6f4ff] hover:!bg-[#168ce1] disabled:!bg-[#2e9ff4] disabled:!text-[#d6f4ff]";
    const content = (
      <>
        <ActionIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-white"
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
  };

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
                className="workspace-action [@container(min-width:39rem)]:![width:100%] [@container(min-width:39rem)]:![aspect-ratio:5/5.5]"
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
                        style={card.imageScale ? { transform: `scale(${card.imageScale})` } : undefined}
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
          className="registry-panel registry-quick-actions relative flex flex-col !rounded-[12px] !p-4"
          data-open={quickActionsOpen}
          aria-labelledby="registry-quick-actions-title"
        >
          <h2 className="!m-0 border-b border-slate-200/80 pb-2 !text-[19px] !font-medium leading-tight text-slate-900">
            <button
              aria-controls="registry-quick-actions-content"
              aria-expanded={quickActionsOpen}
              className="flex h-9 w-full cursor-pointer items-center gap-3 text-left"
              id="registry-quick-actions-title"
              onClick={() => setQuickActionsOpen((open) => !open)}
              type="button"
            >
              <List
                aria-hidden="true"
                className="size-[22px] shrink-0 text-slate-800"
              />
              <span>Quick Actions</span>
              <ChevronDown
                aria-hidden="true"
                className={`workspace-summary-chevron ml-auto size-5 shrink-0 text-slate-500 transition-transform duration-300 motion-reduce:transition-none ${quickActionsOpen ? "rotate-180" : ""}`}
              />
            </button>
          </h2>
          <div
            aria-hidden={!quickActionsOpen}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${quickActionsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            id="registry-quick-actions-content"
            inert={!quickActionsOpen}
          >
            <div className="min-h-0 overflow-hidden pb-6">
              <div
                className={`mt-[29px] space-y-2 transition-transform duration-300 ease-out motion-reduce:transition-none ${quickActionsOpen ? "translate-y-0" : "-translate-y-2"}`}
              >
                {quickActions.map(renderQuickAction)}
                <div
                  className="mt-2 space-y-2 border-t border-slate-200/80 pt-2"
                  hidden={!viewAllOpen}
                  id="registry-quick-actions-extra"
                >
                  {viewAllActions.map(renderQuickAction)}
                </div>
              </div>
            </div>
          </div>
          <button
            aria-controls="registry-quick-actions-extra"
            aria-expanded={viewAllOpen}
            aria-label={viewAllOpen ? "Show fewer quick actions" : "View all quick actions"}
            className={`absolute bottom-4 right-4 text-[12px] text-sky-700 transition-colors hover:text-sky-900 motion-reduce:transition-none ${quickActionsOpen ? "" : "pointer-events-none opacity-0"}`}
            disabled={!quickActionsOpen}
            onClick={() => setViewAllOpen((open) => !open)}
            type="button"
          >
            {viewAllOpen ? "Show less" : "View all"}
          </button>
        </section>

        <section
          className="registry-panel registry-summary animate-master-registries-summary motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none !flex !min-h-[146px] !flex-col !rounded-[12px] !border-[#58ade0] !p-4"
          aria-labelledby="registry-summary-title"
        >
          <div className="flex h-9 shrink-0 items-center gap-3 border-b border-slate-200/80 pb-2">
            <List
              aria-hidden="true"
              className="size-[22px] text-slate-700"
            />
            <h2
              className="!m-0 !text-[19px] !font-medium leading-tight text-slate-900"
              id="registry-summary-title"
            >
              Registry Summary
            </h2>
          </div>
          <div className="mt-3 grid min-h-14 flex-1 grid-cols-2 gap-y-3 sm:grid-cols-4 sm:divide-x sm:divide-slate-200/80">
            {registrySummary.map((summary, index) => {
              return (
                <div
                  className="flex min-h-14 min-w-0 items-center gap-3 px-4 !py-0"
                  key={summary.label}
                >
                  <span
                    className={`grid size-14 shrink-0 place-items-center rounded-xl ${summary.tone}`}
                  >
                    <RegistrySummaryIcon
                      className={`size-[30px] ${summary.iconTone}`}
                      kind={summary.icon}
                    />
                  </span>
                  <div className="flex min-w-0 flex-col gap-1">
                    <AnimatedSummaryNumber
                      delay={280 + index * 80}
                      target={summary.value}
                    />
                    <p className="text-xs leading-tight text-slate-500">
                      {summary.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className={`registry-panel registry-data-tools !rounded-[12px] !p-4 ${dataToolsOpen ? "" : "!self-start"}`} aria-labelledby="registry-data-tools-title">
          <h2 className="!m-0 border-b border-slate-200/80 !text-[19px] !font-medium leading-tight text-slate-900" id="registry-data-tools-title">
            <button
              aria-controls="registry-data-tools-content"
              aria-expanded={dataToolsOpen}
              className="flex h-[30px] w-full cursor-pointer items-center gap-3 pb-1 text-left"
              onClick={() => setDataToolsOpen((open) => !open)}
              type="button"
            >
              <svg aria-hidden="true" className="size-[22px] shrink-0 fill-slate-800" viewBox="0 0 24 24">
                <circle cx="3.5" cy="5" r="1.5" />
                <circle cx="3.5" cy="12" r="1.5" />
                <circle cx="3.5" cy="19" r="1.5" />
                <rect x="8" y="3.5" width="13" height="3" rx="0.6" />
                <rect x="8" y="10.5" width="13" height="3" rx="0.6" />
                <rect x="8" y="17.5" width="13" height="3" rx="0.6" />
              </svg>
              <span>Data Tools</span>
              <ChevronDown
                aria-hidden="true"
                className={`ml-auto size-4 shrink-0 text-slate-500 transition-transform duration-200 motion-reduce:transition-none ${dataToolsOpen ? "rotate-180" : ""}`}
              />
            </button>
          </h2>
          <div className="mt-2" hidden={!dataToolsOpen} id="registry-data-tools-content">
            <div className="space-y-[7px]">
              <button className={dataToolButtonClassName} type="button" disabled>
                <span className="grid size-5 shrink-0 place-items-center rounded-[4px] bg-[#e8f2ff] text-[#2878df]">
                  <CloudUpload aria-hidden="true" className="size-[17px]" strokeWidth={1.9} />
                </span>
                Import Records
              </button>
              <button className={dataToolButtonClassName} type="button" disabled>
                <span className="grid size-5 shrink-0 place-items-center rounded-[4px] bg-[#e8f2ff] text-[#2878df]">
                  <CloudDownload aria-hidden="true" className="size-[17px]" strokeWidth={1.9} />
                </span>
                Export Records
              </button>
            </div>
            <div aria-hidden="true" className="mt-0.5 text-right text-[12px] font-normal leading-[14px] text-[#4b70aa]">
              View all
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
