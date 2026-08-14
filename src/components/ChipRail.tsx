"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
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
  { label: "What we do", href: "#what-we-do", icon: IconOverview },
  { label: "Technology", href: "#what-we-do", icon: IconTechnologyChip },
  { label: "Fintech", href: "#what-we-do", icon: IconFintechChip },
  { label: "Market access", href: "#what-we-do", icon: IconMarketAccessChip },
  { label: "Business units", href: "#business-units", icon: IconBusinessUnitsChip },
  { label: "Leadership", href: "#leadership", icon: IconLeadershipChip },
  { label: "Contact", href: "#contact", icon: IconContactChip },
];

// Only the first chip pointing at a given section counts as that section's
// "primary" nav chip — e.g. Technology/Fintech/Market access all link to
// #what-we-do, but only the "What we do" chip itself lights up.
const primaryIndexForHref = new Map<string, number>();
chips.forEach((chip, i) => {
  if (!primaryIndexForHref.has(chip.href)) primaryIndexForHref.set(chip.href, i);
});

const sectionIds = ["what-we-do", "business-units", "leadership", "contact"];

export default function ChipRail() {
  const [activeHref, setActiveHref] = useState("#what-we-do");
  const railRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const hasPositionedPill = useRef(false);

  const activeIndex = primaryIndexForHref.get(activeHref) ?? 0;

  // Scroll-spy: which section is currently in view. Runs unconditionally —
  // this drives which chip is *functionally* active, not just decorative motion.
  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Decorative sliding pill — motion-preference gated.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chipEl = chipRefs.current[activeIndex];
        const pillEl = pillRef.current;
        if (!chipEl || !pillEl) return;

        const target = {
          x: chipEl.offsetLeft,
          y: chipEl.offsetTop,
          width: chipEl.offsetWidth,
          height: chipEl.offsetHeight,
        };

        if (!hasPositionedPill.current) {
          gsap.set(pillEl, target);
          hasPositionedPill.current = true;
        } else {
          gsap.to(pillEl, { ...target, duration: 0.4, ease: "power2.out" });
        }
      });

      return () => mm.revert();
    },
    { dependencies: [activeIndex], scope: railRef }
  );

  return (
    <div
      ref={railRef}
      className="relative flex w-full shrink-0 gap-2 overflow-x-auto pt-3.5 pb-1.5 pl-2"
    >
      <div
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-0 hidden rounded-full bg-[var(--surface-brand)] motion-safe:block"
      />
      {chips.map(({ label, href, icon: Icon }, i) => {
        const active = i === activeIndex;
        return (
          <a
            key={label}
            ref={(el) => {
              chipRefs.current[i] = el;
            }}
            href={href}
            className={`relative z-10 flex shrink-0 items-center gap-[9px] rounded-full border px-5 py-3 text-sm font-medium whitespace-nowrap transition-all duration-150 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--action-primary)] focus-visible:ring-offset-2 active:scale-[0.96] ${
              active
                ? "border-[var(--border-brand)] bg-[var(--surface-brand)] text-[var(--text-link)] motion-safe:bg-transparent"
                : "border-[var(--border-default)] bg-[var(--surface-page)] text-[var(--text-eyebrow)] hover:border-[var(--border-brand)] hover:bg-[var(--surface-brand)] hover:text-[var(--text-link)] active:bg-[var(--surface-brand)]"
            }`}
          >
            <Icon />
            {label}
          </a>
        );
      })}
    </div>
  );
}
