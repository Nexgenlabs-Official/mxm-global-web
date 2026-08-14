import Logo from "@/components/Logo";
import PillButton from "@/components/PillButton";

const navLinks = [
  { label: "What we do", href: "#what-we-do" },
  { label: "Business units", href: "#business-units" },
  { label: "Leadership", href: "#leadership" },
];

export default function Header() {
  return (
    <header className="flex w-full shrink-0 items-center justify-between gap-5 px-2 py-4">
      <Logo width={112} height={66} className="h-[52px] w-[88px] tablet:h-[66px] tablet:w-[112px]" />

      <nav className="hidden items-center gap-1 tablet:flex">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full px-[18px] py-[10px] text-[14.5px] font-medium text-[var(--text-eyebrow)] transition-colors hover:bg-black/5 hover:text-[var(--text-primary)] motion-reduce:transition-none"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <PillButton href="#contact" variant="primary" className="shrink-0">
        Talk to us
      </PillButton>
    </header>
  );
}
