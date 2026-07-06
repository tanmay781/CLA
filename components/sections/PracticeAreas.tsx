import { practiceAreas } from "@/lib/site-config";
import {
  GavelIcon,
  DocumentIcon,
  HandshakeIcon,
  PeopleIcon,
  HouseIcon,
  ShieldIcon,
} from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

const icons = [
  GavelIcon,
  DocumentIcon,
  HandshakeIcon,
  PeopleIcon,
  HouseIcon,
  ShieldIcon,
];

export default function PracticeAreas() {
  return (
    <section
      id="practice-areas"
      className="scroll-mt-24 bg-cream-100 px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading eyebrow="What We Handle" title="Areas of Practice" />
        </Reveal>

        <div className="card-shadow-lg mt-16 grid gap-px overflow-hidden rounded-sm border border-navy-900/10 bg-navy-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={area.title} delay={(i % 3) * 0.08}>
                <div className="group relative flex h-full flex-col bg-cream-50 p-8 transition-colors duration-300 hover:bg-navy-950">
                  <span className="absolute right-6 top-6 font-display text-sm text-navy-900/15 transition-colors duration-300 group-hover:text-cream-100/20">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/40 bg-cream-100 transition-all duration-300 group-hover:border-gold-400 group-hover:bg-gold-400">
                    <Icon className="h-7 w-7 text-gold-600 transition-colors duration-300 group-hover:text-navy-950" />
                  </div>
                  <h3 className="mt-6 font-display text-xl text-navy-900 transition-colors duration-300 group-hover:text-cream-50">
                    {area.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-ink-700 transition-colors duration-300 group-hover:text-cream-100/75">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
