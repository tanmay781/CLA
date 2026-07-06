import { approachPillars } from "@/lib/site-config";
import { LockIcon, TargetIcon, UserIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

const icons = [UserIcon, LockIcon, TargetIcon];

export default function Approach() {
  return (
    <section className="bg-cream-50 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal>
          <span className="font-sans text-xs uppercase tracking-[0.32em] text-gold-600">
            Our Approach
          </span>
          <h2 className="mt-4 font-display text-4xl text-navy-900 sm:text-[42px]">
            Precision, integrity, and results
          </h2>
          <div className="mt-5 h-px w-16 bg-gold-400" />
          <p className="mt-6 max-w-md font-sans text-[15px] leading-relaxed text-ink-700">
            At Bhardwaj Legal Associates, we believe that effective legal
            solutions are built on understanding, clarity, and precision. We
            strive to protect our clients&rsquo; interests by offering timely
            advice, well-drafted documents, and strong representation. Our
            objective is to simplify complex legal matters and create lasting
            value for our clients.
          </p>
        </Reveal>

        <div className="space-y-8">
          {approachPillars.map((pillar, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={pillar.title} delay={i * 0.1}>
                <div className="flex gap-5 border-b border-navy-900/10 pb-8 last:border-none last:pb-0">
                  <div className="card-shadow flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-950 text-gold-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-sm leading-relaxed text-ink-700">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
