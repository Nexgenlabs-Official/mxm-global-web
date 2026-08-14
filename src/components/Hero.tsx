import PillButton from "@/components/PillButton";

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative flex w-full shrink-0 flex-col items-center gap-6 overflow-hidden rounded-[28px] bg-[var(--surface-inverse)] px-6 py-16 text-center tablet:gap-7 tablet:rounded-[32px] tablet:px-10 tablet:py-24 desktop:rounded-[36px] desktop:px-8 desktop:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_82%,rgba(0,116,236,0.5)_0%,rgba(0,116,236,0.19)_45%,rgba(0,116,236,0)_100%)]"
      />

      <p className="relative text-sm font-semibold text-[var(--text-link-inverse)]">
        MXM Global (Pvt) Ltd · Bengaluru, India
      </p>

      <h1 className="relative max-w-[17ch] text-[34px] font-semibold leading-[1.1] tracking-tight text-[var(--text-on-brand)] tablet:max-w-[20ch] tablet:text-[52px] desktop:max-w-[22ch] desktop:text-[72px] desktop:leading-[1.08] desktop:tracking-[-2.52px]">
        Technology, fintech, and the routes between markets.
      </h1>

      <p className="relative max-w-[36ch] text-base leading-[1.6] text-[var(--text-on-inverse)] tablet:max-w-[46ch] tablet:text-lg desktop:max-w-[56ch] desktop:text-[19px]">
        We build digital and financial products — and connect businesses to
        opportunities in markets they can&apos;t reach on their own.
      </p>

      <div className="relative flex w-full flex-col items-center gap-3 tablet:w-auto tablet:flex-row tablet:gap-2">
        <PillButton href="#contact" variant="inverse" className="w-full tablet:w-auto">
          Talk to us
        </PillButton>
        <PillButton href="#business-units" variant="outline" className="w-full tablet:w-auto">
          See our business units
        </PillButton>
      </div>
    </section>
  );
}
