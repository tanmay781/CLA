import { litigationServices } from "@/lib/site-config";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Litigation() {
  return (
    <section className="grain relative overflow-hidden bg-navy-950 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Litigation & Advisory"
            title="Civil & Commercial Litigation"
            dark
          />
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {litigationServices.map((service, i) => (
            <Reveal key={service} delay={(i % 3) * 0.06}>
              <div className="group flex items-start gap-3 border-b border-cream-100/10 pb-4 transition-colors duration-300 hover:border-gold-400/50">
                <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold-400 text-[10px] text-gold-400 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-navy-950">
                  &#10003;
                </span>
                <p className="font-sans text-[14px] leading-relaxed text-cream-100/85 transition-colors duration-300 group-hover:text-cream-50">
                  {service}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
