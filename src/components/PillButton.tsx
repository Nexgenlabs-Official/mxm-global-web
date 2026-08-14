type PillButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "inverse" | "outline";
  className?: string;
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
}: PillButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-7 py-4 text-[15px] font-semibold transition-colors motion-reduce:transition-none ${variantClasses[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
