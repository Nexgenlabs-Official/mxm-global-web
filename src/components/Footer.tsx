import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="flex w-full shrink-0 flex-wrap items-center gap-6 px-2 py-8 tablet:gap-8 tablet:py-12">
      <Logo width={100} height={59} className="h-[47px] w-[80px] tablet:h-[59px] tablet:w-[100px]" />
      <div className="flex flex-wrap items-start gap-x-7 gap-y-2 text-[13.5px] text-[var(--text-secondary-tinted)]">
        <p>© 2026 MXM Global (Pvt) Ltd</p>
        <p>CIN U70200KA2025PTC205196</p>
        <p>Bengaluru, Karnataka, India</p>
      </div>
    </footer>
  );
}
