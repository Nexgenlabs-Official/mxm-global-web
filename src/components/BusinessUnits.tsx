"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { attachCardSpotlight } from "@/lib/cardSpotlight";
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
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".unit-card", sectionRef.current);
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        const cleanups: Array<() => void> = [];
        cards.forEach((card) => {
          const arrow = card.querySelector<HTMLElement>(".unit-arrow-icon");
          if (!arrow) return;
          const onEnter = () => gsap.to(arrow, { x: 4, duration: 0.3, ease: "power2.out" });
          const onLeave = () => gsap.to(arrow, { x: 0, duration: 0.3, ease: "power2.out" });
          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("mouseenter", onEnter);
            card.removeEventListener("mouseleave", onLeave);
          });
        });

        cards.forEach((card) => cleanups.push(attachCardSpotlight(card)));

        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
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
            className="unit-card relative overflow-hidden rounded-[28px] border border-transparent bg-[var(--surface-page)] px-8 py-12 transition-[border-color,transform] duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1 hover:border-[var(--border-brand)] motion-reduce:hover:translate-y-0"
          >
            <div
              className="card-spotlight pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(300px_circle_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),color-mix(in_oklab,var(--action-primary)_15%,transparent),transparent_70%)] opacity-0 transition-opacity duration-300"
            />
            <div className="flex flex-col items-start gap-3">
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
                <span className="unit-arrow-icon inline-flex">
                  <IconArrowRight />
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
