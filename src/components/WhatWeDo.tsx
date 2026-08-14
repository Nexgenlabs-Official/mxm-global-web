import { IconTileTechnology, IconTileFintech, IconTileMarketAccess } from "@/components/icons";

const features = [
  {
    eyebrow: "Technology",
    title: "Digital & technology solutions",
    body: "We develop, implement, and promote digital and technology solutions — the products themselves and the systems that keep them running.",
    Icon: IconTileTechnology,
  },
  {
    eyebrow: "Fintech",
    title: "Financial technology",
    body: "We build fintech products and the infrastructure behind digital financial services, designed for how money actually moves between people and businesses.",
    Icon: IconTileFintech,
  },
  {
    eyebrow: "Market access",
    title: "Connecting global market opportunities",
    body: "We connect global market opportunities — matching businesses with the partners, channels, and demand that sit on the other side of a border.",
    Icon: IconTileMarketAccess,
  },
];

export default function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="flex w-full shrink-0 flex-col items-start gap-6 rounded-[28px] bg-[var(--surface-page)] px-6 py-12 tablet:px-10 tablet:py-16 desktop:rounded-[36px] desktop:px-[72px] desktop:py-24"
    >
      <p className="text-sm font-semibold text-[var(--text-eyebrow)]">What we do</p>

      <h2 className="max-w-[26ch] text-[28px] leading-[1.1] font-semibold tracking-tight text-[var(--text-primary)] tablet:text-[36px] desktop:text-[44px]">
        Three lines of work, run as one company.
      </h2>

      <p className="max-w-[60ch] text-base leading-[1.6] text-[var(--text-secondary)] desktop:text-[18px]">
        Each line stands on its own commercially, but they share one team, one
        balance sheet, and one set of standards.
      </p>

      <div className="grid w-full grid-cols-1 gap-3 tablet:grid-cols-3">
        {features.map(({ eyebrow, title, body, Icon }) => (
          <div
            key={eyebrow}
            className="flex flex-col items-start gap-[10px] rounded-[28px] bg-[var(--surface-sunken)] px-6 py-8"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-brand)]">
              <Icon />
            </div>
            <p className="text-[13px] font-semibold text-[var(--text-eyebrow)]">{eyebrow}</p>
            <p className="text-xl leading-[1.25] font-semibold tracking-tight text-[var(--text-primary)]">
              {title}
            </p>
            <p className="text-base leading-[1.45] text-[var(--text-secondary-tinted)]">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
