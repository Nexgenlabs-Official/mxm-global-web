export default function Leadership() {
  return (
    <section
      id="leadership"
      className="flex w-full shrink-0 flex-col items-start gap-6 rounded-[28px] bg-[var(--surface-page)] px-6 py-12 tablet:px-10 tablet:py-16 desktop:rounded-[36px] desktop:px-[72px] desktop:py-24"
    >
      <p className="text-sm font-semibold text-[var(--text-eyebrow)]">Leadership</p>

      <div className="flex w-full flex-col items-start gap-6 tablet:flex-row tablet:items-center tablet:gap-12 desktop:gap-[72px]">
        <div className="flex flex-col items-start gap-[14px] tablet:flex-1">
          <p className="text-[28px] leading-[1.1] font-semibold tracking-tight text-[var(--text-primary)] tablet:text-[34px] desktop:text-[40px]">
            Chamikara Senarathna
          </p>
          <p className="text-[15px] font-semibold text-[var(--action-primary)]">
            Founder &amp; Chief Executive Officer
          </p>
        </div>
        <p className="text-base leading-[1.6] text-[var(--text-secondary)] desktop:text-[19px] tablet:flex-1">
          Chamikara founded MXM Global to bring technology, fintech, and
          cross-border market work under one company. More about his work at
          chamikara.live.
        </p>
      </div>
    </section>
  );
}
