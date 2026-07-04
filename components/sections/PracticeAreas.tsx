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

        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-navy-900/10 bg-navy-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={area.title} delay={(i % 3) * 0.08}>
                <div className="group flex h-full flex-col bg-cream-50 p-8 transition-colors duration-300 hover:bg-navy-950">
                  <Icon className="h-9 w-9 text-gold-600 transition-colors duration-300 group-hover:text-gold-400" />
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
