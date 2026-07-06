import {
  contractsWeDraft,
  deedsAndDocumentation,
} from "@/lib/site-config";
import { DocumentIcon, QuillIcon } from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

function DocCard({
  icon,
  title,
  items,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  items: readonly string[];
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="card-shadow card-lift flex h-full flex-col overflow-hidden rounded-sm border border-navy-900/10 bg-cream-50">
        <div className="flex items-center gap-4 bg-navy-950 px-7 py-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-navy-800 text-gold-400">
            {icon}
          </span>
          <h3 className="font-display text-lg text-cream-50">{title}</h3>
        </div>
        <ul className="grid flex-1 grid-cols-1 gap-x-6 gap-y-3.5 p-7 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 font-sans text-[13.5px] leading-snug text-ink-700"
            >
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold-500" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function Documentation() {
  return (
    <section
      id="documentation"
      className="scroll-mt-24 bg-cream-50 px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Drafting & Documentation"
            title="Contracts, Deeds & Legal Documentation"
          />
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <DocCard
            icon={<QuillIcon className="h-6 w-6" />}
            title="Contract Drafting & Review"
            items={contractsWeDraft}
            delay={0}
          />
          <DocCard
            icon={<DocumentIcon className="h-6 w-6" />}
            title="Deeds & Legal Documentation"
            items={deedsAndDocumentation}
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}
