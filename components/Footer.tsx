import Link from "next/link";
import { navLinks, practiceAreas, siteConfig } from "@/lib/site-config";
import MonogramSeal from "./MonogramSeal";

export default function Footer() {
  return (
    <footer className="grain bg-navy-950 text-cream-100">
      <div className="rule-gold opacity-60" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <MonogramSeal className="h-11 w-11 text-gold-400" />
            <span className="font-display text-xl text-cream-50">
              Bhardwaj Legal <span className="text-gold-400">Associates</span> (BLA)
            </span>
          </div>
          <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-cream-100/70">
            Strategic legal advisory and documentation services for
            individuals, startups, businesses, and organizations — grounded in
            precision, confidentiality, and practical results.
          </p>
          <div className="mt-6 rule-gold-center" />
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-sm border border-gold-400 px-6 py-2.5 font-sans text-[12px] uppercase tracking-[0.16em] text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-navy-950"
          >
            Reach Us
          </Link>
        </div>

        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.2em] text-gold-300">
            Navigate
          </h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline font-sans text-sm text-cream-100/75 hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.2em] text-gold-300">
            Practice Areas
          </h3>
          <ul className="mt-5 space-y-3">
            {practiceAreas.slice(0, 5).map((area) => (
              <li
                key={area.title}
                className="font-sans text-sm text-cream-100/75"
              >
                {area.title}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rule-gold opacity-30" />
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-xs text-cream-100/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-sans">
          &copy; {new Date().getFullYear()} {siteConfig.firmName}. All rights
          reserved.
        </p>
        <p className="font-sans">
          {siteConfig.address}
        </p>
      </div>
    </footer>
  );
}
