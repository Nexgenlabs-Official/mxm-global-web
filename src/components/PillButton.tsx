"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

type PillButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "inverse" | "outline";
  className?: string;
  magnetic?: boolean;
};

const variantClasses: Record<NonNullable<PillButtonProps["variant"]>, string> = {
  primary:
    "bg-[var(--action-primary)] text-[var(--text-on-brand)] hover:bg-[var(--action-primary)]/90",
  inverse: "bg-[var(--surface-page)] text-[var(--text-primary)] hover:bg-white/90",
  outline:
    "border border-[var(--text-link-inverse)] text-[var(--text-on-brand)] hover:bg-white/10",
};

export default function PillButton({
  href,
  children,
  variant = "primary",
  className = "",
  magnetic = false,
}: PillButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      if (!magnetic) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current;
        if (!el) return;

        const xTo = gsap.quickTo(el, "x", { duration: 0.3, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.3, ease: "power3" });
        const clamp = gsap.utils.clamp(-8, 8);

        const handleMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - rect.left - rect.width / 2;
          const relY = e.clientY - rect.top - rect.height / 2;
          xTo(clamp(relX * 0.3));
          yTo(clamp(relY * 0.3));
        };
        const handleLeave = () => {
          xTo(0);
          yTo(0);
        };

        el.addEventListener("mousemove", handleMove);
        el.addEventListener("mouseleave", handleLeave);

        return () => {
          el.removeEventListener("mousemove", handleMove);
          el.removeEventListener("mouseleave", handleLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [magnetic] }
  );

  return (
    <a
      ref={ref}
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-7 py-4 text-[15px] font-semibold transition-colors motion-reduce:transition-none ${variantClasses[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
