import Image from "next/image";

export default function MonogramSeal({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/Logo.png"
      alt="CaseCraft Law Associates (CLA)"
      width={256}
      height={256}
      className={`object-contain ${className}`}
    />
  );
}
