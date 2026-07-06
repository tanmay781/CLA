import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import MonogramSeal from "@/components/MonogramSeal";
import { siteConfig } from "@/lib/site-config";
import { getPageMeta } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await getPageMeta("/contact"), "/contact");
}

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  siteConfig.address
)}`;

export default function ContactPage() {
  return (
    <div>
      <section className="grain relative overflow-hidden bg-navy-950 px-6 py-20 text-center sm:px-10 lg:py-24">
        <div className="pointer-events-none absolute -right-24 top-0 h-[380px] w-[380px] rounded-full bg-gold-500/10 blur-3xl" />
        <Reveal>
          <MonogramSeal className="mx-auto h-14 w-14 text-gold-400" />
          <span className="mt-6 block font-sans text-xs uppercase tracking-[0.32em] text-gold-400">
            Get In Touch
          </span>
          <h1 className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl">
            Reach Us
          </h1>
          <p className="mx-auto mt-5 max-w-xl font-sans text-sm leading-relaxed text-cream-100/75">
            Share a few details about your matter and Advocate Tanmay
            Bhardwaj&rsquo;s office will get back to you promptly.
          </p>
        </Reveal>
      </section>

      <section className="bg-cream-50 px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-10">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.28em] text-gold-600">
                  Managing Partner
                </span>
                <h2 className="mt-2 font-display text-2xl text-navy-900">
                  {siteConfig.partnerName}
                </h2>
                <p className="mt-1 font-sans text-sm text-ink-700">
                  {siteConfig.firmName}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="card-shadow flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400 bg-cream-50 text-gold-600">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6.6 10.8c1.5 3 4 5.4 7 7l2.3-2.3c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1v3.4c0 .6-.4 1-1 1C10.6 21.2 2.8 13.4 2.8 3.2c0-.6.4-1 1-1H7.2c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8Z"/></svg>
                  </span>
                  <div>
                    <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold-600">
                      Phone
                    </p>
                    <a
                      href={`tel:+${siteConfig.phoneRaw}`}
                      className="link-underline font-sans text-[15px] text-navy-900"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="card-shadow flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400 bg-cream-50 text-gold-600">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 6.5 12 13l9-6.5"/><rect x="3" y="4.5" width="18" height="15" rx="1.5"/></svg>
                  </span>
                  <div>
                    <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold-600">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="link-underline break-all font-sans text-[15px] text-navy-900"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="card-shadow flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400 bg-cream-50 text-gold-600">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/></svg>
                  </span>
                  <div>
                    <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold-600">
                      Office
                    </p>
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline font-sans text-[15px] leading-relaxed text-navy-900"
                    >
                      {siteConfig.address}
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-navy-900/10 pt-6">
                <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold-600">
                  Office Hours
                </p>
                <p className="mt-2 font-sans text-sm text-ink-700">
                  Monday &ndash; Saturday, 10:00 AM &ndash; 7:00 PM
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="card-shadow-lg rounded-sm border border-navy-900/10 bg-cream-100 p-8 sm:p-10">
              <h3 className="font-display text-2xl text-navy-900">
                Submit an Enquiry
              </h3>
              <p className="mt-2 font-sans text-sm text-ink-700">
                Fields marked are required. We respect client confidentiality.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
