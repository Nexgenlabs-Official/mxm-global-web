"use client";

import { useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { attachCardSpotlight } from "@/lib/cardSpotlight";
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
  const sectionRef = useRef<HTMLElement>(null);
  const ledeRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".feature-card", sectionRef.current);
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

        const tiles = gsap.utils.toArray<HTMLElement>(".feature-icon-tile", sectionRef.current);
        const cleanups: Array<() => void> = [];
        tiles.forEach((tile) => {
          const onEnter = () => gsap.to(tile, { scale: 1.1, duration: 0.3, ease: "back.out(1.7)" });
          const onLeave = () => gsap.to(tile, { scale: 1, duration: 0.3, ease: "back.out(1.7)" });
          tile.addEventListener("mouseenter", onEnter);
          tile.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            tile.removeEventListener("mouseenter", onEnter);
            tile.removeEventListener("mouseleave", onLeave);
          });
        });

        cards.forEach((card) => cleanups.push(attachCardSpotlight(card)));

        let split: InstanceType<typeof SplitText> | null = null;
        if (ledeRef.current) {
          split = SplitText.create(ledeRef.current, { type: "words" });
          gsap.set(split.words, { color: "var(--text-muted)" });
          gsap.to(split.words, {
            color: "var(--text-primary)",
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: ledeRef.current,
              start: "top 80%",
              end: "bottom 60%",
              scrub: true,
            },
          });
        }

        return () => {
          cleanups.forEach((fn) => fn());
          split?.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="what-we-do"
      className="flex w-full shrink-0 flex-col items-start gap-6 rounded-[28px] bg-[var(--surface-page)] px-6 py-12 tablet:px-10 tablet:py-16 desktop:rounded-[36px] desktop:px-[72px] desktop:py-24"
    >
      <p className="text-sm font-semibold text-[var(--text-eyebrow)]">What we do</p>

      <h2 className="max-w-[26ch] text-[28px] leading-[1.1] font-semibold tracking-tight text-[var(--text-primary)] tablet:text-[36px] desktop:text-[44px]">
        Three lines of work, run as one company.
      </h2>

      <p
        ref={ledeRef}
        className="max-w-[60ch] text-base leading-[1.6] text-[var(--text-secondary)] desktop:text-[18px]"
      >
        Each line stands on its own commercially, but they share one team, one
        balance sheet, and one set of standards.
      </p>

      <div className="grid w-full grid-cols-1 gap-3 tablet:grid-cols-3">
        {features.map(({ eyebrow, title, body, Icon }) => (
          <div
            key={eyebrow}
            className="feature-card relative overflow-hidden rounded-[28px] border border-transparent bg-[var(--surface-sunken)] px-6 py-8 transition-[border-color,transform] duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1 hover:border-[var(--border-brand)] motion-reduce:hover:translate-y-0"
          >
            <div
              className="card-spotlight pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(300px_circle_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),color-mix(in_oklab,var(--action-primary)_15%,transparent),transparent_70%)] opacity-0 transition-opacity duration-300"
            />
            <div className="flex flex-col items-start gap-[10px]">
              <div className="feature-icon-tile flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-brand)]">
                <Icon />
              </div>
              <p className="text-[13px] font-semibold text-[var(--text-eyebrow)]">{eyebrow}</p>
              <p className="text-xl leading-[1.25] font-semibold tracking-tight text-[var(--text-primary)]">
                {title}
              </p>
              <p className="text-base leading-[1.45] text-[var(--text-secondary-tinted)]">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
