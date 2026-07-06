import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Approach from "@/components/sections/Approach";
import PracticeAreas from "@/components/sections/PracticeAreas";
import Documentation from "@/components/sections/Documentation";
import Litigation from "@/components/sections/Litigation";
import Team from "@/components/sections/Team";
import ContactCTA from "@/components/sections/ContactCTA";
import { getPageMeta } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await getPageMeta("/"), "/");
}

export default function Home() {
  return (
    <div id="top">
      <Hero />
      <Approach />
      <PracticeAreas />
      <Documentation />
      <Litigation />
      <Team />
      <ContactCTA />
    </div>
  );
}
