"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import PillButton from "@/components/PillButton";
import HeroParticles from "@/components/HeroParticles";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.5 })
          .from(".hero-line-inner", {
            yPercent: 100,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          })
          .from(".hero-subhead", { y: 16, opacity: 0, duration: 0.5 }, "-=0.3")
          .from(".hero-actions", { y: 16, opacity: 0, duration: 0.6, ease: "back.out(1.4)" });

        gsap.fromTo(
          glowRef.current,
          { scale: 1, opacity: 1 },
          { scale: 1.08, opacity: 0.75, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 }
        );

        return () => {
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex w-full shrink-0 flex-col items-center gap-6 overflow-hidden rounded-[28px] bg-[var(--surface-inverse)] px-6 py-16 text-center tablet:gap-7 tablet:rounded-[32px] tablet:px-10 tablet:py-24 desktop:rounded-[36px] desktop:px-8 desktop:py-32"
    >
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_82%,rgba(0,116,236,0.5)_0%,rgba(0,116,236,0.19)_45%,rgba(0,116,236,0)_100%)]"
      />

      <HeroParticles />

      <p className="hero-eyebrow relative z-10 text-sm font-semibold text-[var(--text-link-inverse)]">
        MXM Global (Pvt) Ltd · Bengaluru, India
      </p>

      <h1 className="relative z-10 max-w-[17ch] text-[34px] font-semibold leading-[1.1] tracking-tight text-[var(--text-on-brand)] tablet:max-w-[20ch] tablet:text-[52px] desktop:max-w-[22ch] desktop:text-[72px] desktop:leading-[1.08] desktop:tracking-[-2.52px]">
        <span className="block overflow-hidden">
          <span className="hero-line-inner block">Technology, fintech, and the</span>
        </span>
        <span className="block overflow-hidden">
          <span className="hero-line-inner block">routes between markets.</span>
        </span>
      </h1>

      <p className="hero-subhead relative z-10 max-w-[36ch] text-base leading-[1.6] text-[var(--text-on-inverse)] tablet:max-w-[46ch] tablet:text-lg desktop:max-w-[56ch] desktop:text-[19px]">
        We build digital and financial products — and connect businesses to
        opportunities in markets they can&apos;t reach on their own.
      </p>

      <div className="hero-actions relative z-10 flex w-full flex-col items-center gap-3 tablet:w-auto tablet:flex-row tablet:gap-2">
        <PillButton href="#contact" variant="inverse" className="w-full tablet:w-auto" magnetic>
          Talk to us
        </PillButton>
        <PillButton href="#business-units" variant="outline" className="w-full tablet:w-auto">
          See our business units
        </PillButton>
      </div>
    </section>
  );
}
