import { IconArrowRight } from "@/components/icons";

const units = [
  {
    eyebrow: "Technology",
    name: "NexGen Labs",
    body: "Technology solutions and product engineering — software, platforms, and the build work behind them.",
    linkLabel: "nexgenlab.global",
    href: "https://nexgenlab.global",
  },
  {
    eyebrow: "Digital",
    name: "Revoloit",
    body: "Digital products and services built for businesses operating across more than one market.",
    linkLabel: "revoloit.com",
    href: "https://revoloit.com",
  },
];

export default function BusinessUnits() {
  return (
    <section
      id="business-units"
      className="flex w-full shrink-0 flex-col items-start gap-6 rounded-[28px] bg-[var(--surface-brand)] px-6 py-12 tablet:px-10 tablet:py-16 desktop:rounded-[36px] desktop:px-[72px] desktop:py-24"
    >
      <p className="text-sm font-semibold text-[var(--text-eyebrow)]">Business units</p>

      <h2 className="max-w-[26ch] text-[28px] leading-[1.1] font-semibold tracking-tight text-[var(--text-primary)] tablet:text-[36px] desktop:text-[44px]">
        Each unit runs its own work under the group.
      </h2>

      <div className="grid w-full grid-cols-1 gap-3 tablet:grid-cols-2">
        {units.map(({ eyebrow, name, body, linkLabel, href }) => (
          <div
            key={name}
            className="flex flex-col items-start gap-3 rounded-[28px] bg-[var(--surface-page)] px-8 py-12"
          >
            <p className="text-sm font-semibold text-[var(--text-eyebrow)]">{eyebrow}</p>
            <p className="text-3xl leading-[1.12] font-semibold tracking-tight text-[var(--text-primary)]">
              {name}
            </p>
            <p className="text-base leading-[1.5] text-[var(--text-secondary)]">{body}</p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-[6px] text-[14.5px] font-semibold text-[var(--text-link)] transition-colors hover:text-[var(--action-primary)] motion-reduce:transition-none"
            >
              {linkLabel}
              <IconArrowRight />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
