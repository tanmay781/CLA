import Link from "next/link";
import MonogramSeal from "@/components/MonogramSeal";

export default function NotFound() {
  return (
    <div className="grain flex min-h-[70vh] flex-col items-center justify-center bg-navy-950 px-6 text-center">
      <MonogramSeal className="h-16 w-16 text-gold-400" />
      <h1 className="mt-8 font-display text-6xl text-cream-50">404</h1>
      <p className="mt-3 font-sans text-sm uppercase tracking-[0.24em] text-gold-300">
        Page Not Found
      </p>
      <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-cream-100/70">
        The page you are looking for may have been moved or no longer exists.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-sm bg-gold-400 px-7 py-3 font-sans text-[13px] uppercase tracking-[0.16em] text-navy-950 transition-colors duration-300 hover:bg-gold-300"
      >
        Return Home
      </Link>
    </div>
  );
}
