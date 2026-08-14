import {
  IconOverview,
  IconTechnologyChip,
  IconFintechChip,
  IconMarketAccessChip,
  IconBusinessUnitsChip,
  IconLeadershipChip,
  IconContactChip,
} from "@/components/icons";

const chips = [
  { label: "What we do", href: "#what-we-do", icon: IconOverview, active: true },
  { label: "Technology", href: "#what-we-do", icon: IconTechnologyChip, active: false },
  { label: "Fintech", href: "#what-we-do", icon: IconFintechChip, active: false },
  { label: "Market access", href: "#what-we-do", icon: IconMarketAccessChip, active: false },
  { label: "Business units", href: "#business-units", icon: IconBusinessUnitsChip, active: false },
  { label: "Leadership", href: "#leadership", icon: IconLeadershipChip, active: false },
  { label: "Contact", href: "#contact", icon: IconContactChip, active: false },
];

export default function ChipRail() {
  return (
    <div className="flex w-full shrink-0 gap-2 overflow-x-auto pt-3.5 pb-1.5 pl-2">
      {chips.map(({ label, href, icon: Icon, active }) => (
        <a
          key={label}
          href={href}
          className={`flex shrink-0 items-center gap-[9px] rounded-full border px-5 py-3 text-sm font-medium whitespace-nowrap transition-all duration-150 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--action-primary)] focus-visible:ring-offset-2 active:scale-[0.96] ${
            active
              ? "border-[var(--border-brand)] bg-[var(--surface-brand)] text-[var(--text-link)]"
              : "border-[var(--border-default)] bg-[var(--surface-page)] text-[var(--text-eyebrow)] hover:border-[var(--border-brand)] hover:bg-[var(--surface-brand)] hover:text-[var(--text-link)] active:bg-[var(--surface-brand)]"
          }`}
        >
          <Icon />
          {label}
        </a>
      ))}
    </div>
  );
}
