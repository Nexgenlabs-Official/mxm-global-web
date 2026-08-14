"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { IconPin, IconPhone } from "@/components/icons";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>(".record-row", sectionRef.current);
        gsap.from(rows, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="flex w-full shrink-0 flex-col items-start gap-6 rounded-[28px] bg-[var(--surface-inverse)] px-6 py-12 tablet:px-10 tablet:py-16 desktop:rounded-[36px] desktop:px-[72px] desktop:py-24"
    >
      <p className="text-sm font-semibold text-[var(--text-link-inverse)]">Contact</p>

      <h2 className="max-w-[26ch] text-[28px] leading-[1.1] font-semibold tracking-tight text-[var(--text-on-brand)] tablet:text-[36px] desktop:text-[44px]">
        Get in touch with the registered office.
      </h2>

      <div className="flex w-full flex-col items-start gap-8 tablet:flex-row tablet:gap-12 desktop:gap-[72px]">
        <div className="flex w-full flex-col items-start tablet:flex-1">
          <div className="record-row flex w-full items-start gap-5 border-t border-[var(--border-on-inverse)] pt-6 pb-[22px]">
            <div className="flex w-[130px] shrink-0 items-center gap-[6px]">
              <IconPin />
              <p className="text-[13px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">Registered office</p>
            </div>
            <p className="flex-1 text-[16.5px] leading-[1.55] text-[var(--text-on-brand)]">
              Tejas Arcade, #527/B, 3rd Floor,
              <br />
              1st Main Road, Dr. Rajkumar Road,
              <br />
              Rajajinagar, Bangalore — 560010,
              <br />
              Karnataka, India
            </p>
          </div>
          <div className="record-row flex w-full items-start gap-5 border-t border-[var(--border-on-inverse)] pt-6 pb-[22px]">
            <div className="flex w-[130px] shrink-0 items-center gap-[6px]">
              <IconPhone />
              <p className="text-[13px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">Phone</p>
            </div>
            <p className="flex-1 font-mono text-[15px] leading-[1.5] font-medium text-[var(--text-on-brand)]">
              <a
                href="tel:+917338114443"
                className="underline underline-offset-2 transition-colors hover:text-[var(--text-link-inverse)] motion-reduce:transition-none"
              >
                +91 73381 14443
              </a>
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start tablet:flex-1">
          <div className="record-row flex w-full items-start gap-5 border-t border-[var(--border-on-inverse)] pt-6 pb-[22px]">
            <p className="flex-1 text-[13px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">Entity</p>
            <p className="flex-1 text-[16.5px] leading-[1.55] text-[var(--text-on-brand)]">
              MXM Global (Pvt) Ltd
            </p>
          </div>
          <div className="record-row flex w-full items-start gap-5 border-t border-[var(--border-on-inverse)] pt-6 pb-[22px]">
            <p className="flex-1 text-[13px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">CIN</p>
            <p className="flex-1 font-mono text-[15px] leading-[1.5] font-medium text-[var(--text-on-brand)]">
              U70200KA2025PTC205196
            </p>
          </div>
          <div className="record-row flex w-full items-start gap-5 border-t border-[var(--border-on-inverse)] pt-6 pb-[22px]">
            <p className="flex-1 text-[13px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">Business units</p>
            <p className="flex-1 text-[16.5px] leading-[1.55] text-[var(--text-on-brand)]">
              <a
                href="https://nexgenlab.global"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-[var(--text-link-inverse)] motion-reduce:transition-none"
              >
                NexGen Labs
              </a>
              {" · "}
              <a
                href="https://revoloit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-[var(--text-link-inverse)] motion-reduce:transition-none"
              >
                Revoloit
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
