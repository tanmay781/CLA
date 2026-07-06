import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import Reveal from "@/components/Reveal";
import MonogramSeal from "@/components/MonogramSeal";

export default function ContactCTA() {
  return (
    <section className="bg-cream-100 px-6 py-20 sm:px-10 lg:px-16">
      <Reveal>
        <div className="card-shadow-lg relative mx-auto flex max-w-6xl flex-col items-center gap-8 overflow-hidden rounded-sm border border-navy-900/10 bg-navy-950 px-8 py-14 text-center sm:px-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
          <MonogramSeal className="h-14 w-14 text-gold-400" />
          <h2 className="max-w-2xl font-display text-3xl leading-snug text-cream-50 sm:text-4xl">
            Discuss your legal matter with Advocate {siteConfig.partnerName.replace("Adv. ", "")}
          </h2>
          <p className="max-w-xl font-sans text-sm leading-relaxed text-cream-100/75">
            Every consultation begins with understanding your objectives. Reach
            out for practical, solution-driven legal guidance tailored to
            your requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-sm bg-gold-400 px-8 py-3 font-sans text-[13px] uppercase tracking-[0.16em] text-navy-950 shadow-[0_8px_24px_-6px_rgba(199,160,92,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-[0_12px_28px_-6px_rgba(199,160,92,0.65)]"
            >
              Reach Us
            </Link>
            <a
              href={`tel:+${siteConfig.phoneRaw}`}
              className="rounded-sm border border-cream-100/30 px-8 py-3 font-sans text-[13px] uppercase tracking-[0.16em] text-cream-100 transition-colors duration-300 hover:border-gold-400 hover:text-gold-300"
            >
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
