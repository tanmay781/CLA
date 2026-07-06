import Image from "next/image";
import { team } from "@/lib/site-config";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Team() {
  return (
    <section
      id="team"
      className="scroll-mt-24 bg-cream-100 px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading eyebrow="Our People" title="The Team" />
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={(i % 4) * 0.08}>
              <div className="group text-center">
                <div className="relative mx-auto aspect-[3/4] w-full overflow-hidden bg-navy-950">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold-400/0 transition-all duration-300 group-hover:ring-gold-400/60" />
                </div>
                <h3 className="mt-5 font-display text-lg text-navy-900">
                  {member.name}
                </h3>
                <p className="mt-1 font-sans text-xs uppercase tracking-[0.18em] text-gold-600">
                  {member.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
