import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section
      id="about"
      className="grain relative scroll-mt-24 overflow-hidden bg-navy-950"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative flex flex-col justify-center px-6 py-20 sm:px-10 lg:py-28 lg:px-16">
          <Reveal>
            <span className="font-sans text-xs uppercase tracking-[0.35em] text-gold-400">
              About Advocate
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-cream-50 sm:text-6xl">
              Tanmay
              <br />
              Bhardwaj
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-6 h-px w-20 bg-gold-400" />
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-6 font-sans text-sm uppercase tracking-[0.2em] text-gold-300">
              Founder &mdash; Bhardwaj Legal Associates
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-6 max-w-xl space-y-4 font-sans text-[15px] leading-relaxed text-cream-100/80">
              <p>
                Advocate Tanmay Bhardwaj provides strategic legal advisory and
                documentation services to individuals, startups, businesses,
                and organizations across a wide range of commercial and legal
                matters. His practice is focused on contract drafting, deed
                preparation, corporate advisory, compliance management,
                dispute resolution, and legal documentation.
              </p>
              <p>
                With a detail-oriented and solution-driven approach, he
                assists clients in structuring legally sound transactions,
                mitigating risks, protecting business interests, and ensuring
                regulatory compliance. His objective is to deliver practical,
                commercially viable, and result-oriented legal solutions
                tailored to the unique requirements of each client.
              </p>
              <p>
                The practice emphasizes precision in drafting, proactive
                legal risk management, and efficient resolution of disputes
                while maintaining the highest standards of professionalism,
                confidentiality, and client service.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-sm bg-gold-400 px-7 py-3 font-sans text-[13px] uppercase tracking-[0.16em] text-navy-950 shadow-[0_8px_24px_-6px_rgba(199,160,92,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-[0_12px_28px_-6px_rgba(199,160,92,0.65)]"
              >
                Schedule a Consultation
              </Link>
              <a
                href={`tel:+${siteConfig.phoneRaw}`}
                className="rounded-sm border border-cream-100/30 px-7 py-3 font-sans text-[13px] uppercase tracking-[0.16em] text-cream-100 transition-colors duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="relative min-h-[380px] lg:min-h-full">
          <Image
            src="/images/tanmay-portrait.png"
            alt={siteConfig.partnerName}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-navy-950/25" />
        </div>
      </div>
    </section>
  );
}
