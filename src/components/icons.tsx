/* eslint-disable @next/next/no-img-element */

function Stroke({ viewBox, d }: { viewBox: string; d: string }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      preserveAspectRatio="none"
      className="block size-full"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export function IconOverview() {
  return (
    <div className="relative size-[16px] shrink-0 overflow-hidden text-current">
      <div className="absolute inset-[29.17%_12.5%_16.67%_12.5%]">
        <div className="absolute inset-[-10.38%_-7.5%]">
          <Stroke
            viewBox="0 0 13.8 10.4667"
            d="M11.5667 0.9H2.23333C1.49695 0.9 0.9 1.49695 0.9 2.23333V8.23333C0.9 8.96971 1.49695 9.56667 2.23333 9.56667H11.5667C12.303 9.56667 12.9 8.96971 12.9 8.23333V2.23333C12.9 1.49695 12.303 0.9 11.5667 0.9Z"
          />
        </div>
      </div>
      <div className="absolute inset-[12.5%_33.33%_70.83%_33.33%]">
        <div className="absolute inset-[-33.75%_-16.88%_-33.75%_-16.87%]">
          <Stroke
            viewBox="0 0 7.13333 4.46667"
            d="M0.9 3.56667V2.23333C0.9 1.87971 1.04048 1.54057 1.29052 1.29052C1.54057 1.04048 1.87971 0.9 2.23333 0.9H4.9C5.25362 0.9 5.59276 1.04048 5.84281 1.29052C6.09286 1.54057 6.23333 1.87971 6.23333 2.23333V3.56667"
          />
        </div>
      </div>
    </div>
  );
}

export function IconLeadershipChip() {
  return (
    <div className="relative size-[16px] shrink-0 overflow-hidden text-current">
      <svg viewBox="0 0 16 16" fill="none" className="block size-full" stroke="currentColor" strokeWidth="1.6">
        <circle cx="8" cy="5.6" r="2.4" />
        <path
          d="M3.1 13.3C3.1 10.4 5.2 8.7 8 8.7C10.8 8.7 12.9 10.4 12.9 13.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function IconTechnologyChip() {
  return (
    <div className="relative size-[16px] shrink-0 overflow-hidden text-current">
      <div className="absolute inset-x-[12.5%] top-1/4 bottom-1/4">
        <div className="absolute inset-[-11.25%_-7.5%]">
          <Stroke
            viewBox="0 0 13.8 9.80005"
            d="M4.23333 8.90002L0.9 4.90002L4.23333 0.900023M9.56667 0.900023L12.9 4.90002L9.56667 8.90002"
          />
        </div>
      </div>
    </div>
  );
}

export function IconFintechChip() {
  return (
    <div className="relative size-[16px] shrink-0 overflow-hidden text-current">
      <div className="absolute inset-x-[8.33%] top-1/4 bottom-1/4">
        <div className="absolute inset-[-11.25%_-6.75%]">
          <Stroke
            viewBox="0 0 15.1333 9.8"
            d="M12.9 0.9H2.23333C1.49695 0.9 0.9 1.49695 0.9 2.23333V7.56667C0.9 8.30305 1.49695 8.9 2.23333 8.9H12.9C13.6364 8.9 14.2333 8.30305 14.2333 7.56667V2.23333C14.2333 1.49695 13.6364 0.9 12.9 0.9Z"
          />
        </div>
      </div>
      <div className="absolute inset-[41.67%_8.33%_58.33%_8.33%]">
        <div className="absolute inset-[-0.9px_-6.75%]">
          <Stroke viewBox="0 0 15.1333 1.8" d="M0.9 0.9H14.2333" />
        </div>
      </div>
    </div>
  );
}

export function IconMarketAccessChip() {
  return (
    <div className="relative size-[16px] shrink-0 overflow-hidden text-current">
      <div className="absolute inset-[12.5%]">
        <div className="absolute inset-[-7.5%]">
          <Stroke
            viewBox="0 0 13.8 13.8"
            d="M6.9 12.9C10.2137 12.9 12.9 10.2137 12.9 6.9C12.9 3.58629 10.2137 0.9 6.9 0.9C3.58629 0.9 0.9 3.58629 0.9 6.9C0.9 10.2137 3.58629 12.9 6.9 12.9Z"
          />
        </div>
      </div>
      <div className="absolute inset-[12.5%]">
        <div className="absolute inset-[-7.5%]">
          <Stroke
            viewBox="0 0 13.8 13.8"
            d="M0.9 6.9H12.9M6.9 0.9C8.19822 2.63096 8.9 4.7363 8.9 6.9C8.9 9.0637 8.19822 11.169 6.9 12.9C5.60178 11.169 4.9 9.0637 4.9 6.9C4.9 4.7363 5.60178 2.63096 6.9 0.9Z"
          />
        </div>
      </div>
    </div>
  );
}

export function IconBusinessUnitsChip() {
  const corner = (
    <Stroke
      viewBox="0 0 6.46667 6.46667"
      d="M4.56667 0.9H1.9C1.34772 0.9 0.9 1.34772 0.9 1.9V4.56667C0.9 5.11895 1.34772 5.56667 1.9 5.56667H4.56667C5.11895 5.56667 5.56667 5.11895 5.56667 4.56667V1.9C5.56667 1.34772 5.11895 0.9 4.56667 0.9Z"
    />
  );
  return (
    <div className="relative size-[16px] shrink-0 overflow-hidden text-current">
      <div className="absolute inset-[12.5%_58.33%_58.33%_12.5%]">
        <div className="absolute inset-[-19.29%]">{corner}</div>
      </div>
      <div className="absolute inset-[12.5%_12.5%_58.33%_58.33%]">
        <div className="absolute inset-[-19.29%]">{corner}</div>
      </div>
      <div className="absolute inset-[58.33%_58.33%_12.5%_12.5%]">
        <div className="absolute inset-[-19.29%]">{corner}</div>
      </div>
      <div className="absolute inset-[58.33%_12.5%_12.5%_58.33%]">
        <div className="absolute inset-[-19.29%]">{corner}</div>
      </div>
    </div>
  );
}

export function IconContactChip() {
  return (
    <div className="relative size-[16px] shrink-0 overflow-hidden text-current">
      <div className="absolute inset-x-[16.67%] top-1/4 bottom-1/4">
        <div className="absolute inset-[-11.25%_-8.44%]">
          <Stroke viewBox="0 0 12.4667 9.8" d="M0.9 0.9H11.5667V8.9H0.9V0.9Z" />
        </div>
      </div>
      <div className="absolute inset-[29.17%_16.67%_45.83%_16.67%]">
        <div className="absolute inset-[-22.5%_-8.44%]">
          <Stroke viewBox="0 0 12.4668 5.80005" d="M0.900053 0.900053L6.23339 4.90005L11.5667 0.900053" />
        </div>
      </div>
    </div>
  );
}

export function IconTileTechnology() {
  return (
    <div className="relative size-[22px] shrink-0 overflow-hidden">
      <div className="absolute inset-x-[12.5%] top-1/4 bottom-1/4">
        <div className="absolute inset-[-8.18%_-5.45%]">
          <img alt="" className="block size-full max-w-none" src="/icons/tile-technology.svg" />
        </div>
      </div>
    </div>
  );
}

export function IconTileFintech() {
  return (
    <div className="relative size-[22px] shrink-0 overflow-hidden">
      <div className="absolute inset-x-[8.33%] top-1/4 bottom-1/4">
        <div className="absolute inset-[-8.18%_-4.91%]">
          <img alt="" className="block size-full max-w-none" src="/icons/tile-fintech-1.svg" />
        </div>
      </div>
      <div className="absolute inset-[41.67%_8.33%_58.33%_8.33%]">
        <div className="absolute inset-[-0.9px_-4.91%]">
          <img alt="" className="block size-full max-w-none" src="/icons/tile-fintech-2.svg" />
        </div>
      </div>
    </div>
  );
}

export function IconTileMarketAccess() {
  return (
    <div className="relative size-[22px] shrink-0 overflow-hidden">
      <div className="absolute inset-[12.5%]">
        <div className="absolute inset-[-5.45%]">
          <img alt="" className="block size-full max-w-none" src="/icons/tile-market-access-1.svg" />
        </div>
      </div>
      <div className="absolute inset-[12.5%]">
        <div className="absolute inset-[-5.45%]">
          <img alt="" className="block size-full max-w-none" src="/icons/tile-market-access-2.svg" />
        </div>
      </div>
    </div>
  );
}

export function IconArrowRight() {
  return (
    <div className="relative size-[14px] shrink-0 overflow-hidden">
      <div className="absolute inset-[20.83%]">
        <div className="absolute inset-[-11.02%]">
          <img alt="" className="block size-full max-w-none" src="/icons/arrow-right.svg" />
        </div>
      </div>
    </div>
  );
}

export function IconPin() {
  return (
    <div className="relative size-[14px] shrink-0 overflow-hidden">
      <div className="absolute inset-[12.5%_20.83%]">
        <div className="absolute inset-[-8.57%_-11.02%]">
          <img alt="" className="block size-full max-w-none" src="/icons/pin-1.svg" />
        </div>
      </div>
      <div className="absolute inset-[31.25%_39.58%_47.92%_39.58%]">
        <div className="absolute inset-[-30.86%]">
          <img alt="" className="block size-full max-w-none" src="/icons/pin-2.svg" />
        </div>
      </div>
    </div>
  );
}

export function IconPhone() {
  return (
    <div className="relative size-[14px] shrink-0 overflow-hidden">
      <div className="absolute inset-[8.33%_8.33%_8.63%_8.8%]">
        <div className="absolute inset-[-7.74%_-7.76%]">
          <img alt="" className="block size-full max-w-none" src="/icons/phone.svg" />
        </div>
      </div>
    </div>
  );
}
