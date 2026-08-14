import Image from "next/image";

type LogoProps = {
  width: number;
  height: number;
  className?: string;
};

export default function Logo({ width, height, className = "" }: LogoProps) {
  return (
    <Image
      src="/logo-ink.png"
      alt="MXM Global (Pvt) Ltd"
      width={width}
      height={height}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
