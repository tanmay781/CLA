import type { Metadata } from "next";
import Link from "next/link";
import { listBlogs } from "@/lib/db";
import { getPageMeta } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import MonogramSeal from "@/components/MonogramSeal";
import { ArrowUpRightIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await getPageMeta("/blog"), "/blog");
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogIndexPage() {
  const posts = await listBlogs();
  const [featured, ...rest] = posts;

  return (
    <div>
      <section className="grain relative overflow-hidden bg-navy-950 px-6 py-20 text-center sm:px-10 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-0 h-[380px] w-[380px] rounded-full bg-gold-500/10 blur-3xl" />
        <Reveal>
          <MonogramSeal className="mx-auto h-14 w-14 text-gold-400" />
          <span className="mt-6 block font-sans text-xs uppercase tracking-[0.32em] text-gold-400">
            Legal Insights
          </span>
          <h1 className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl">
            From the Desk of Advocate Bhardwaj
          </h1>
          <p className="mx-auto mt-5 max-w-xl font-sans text-sm leading-relaxed text-cream-100/75">
            Practical notes on contracts, property, employment, and dispute
            resolution — written for individuals and businesses navigating
            legal matters.
          </p>
        </Reveal>
      </section>

      <section className="bg-cream-50 px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          {!featured ? (
            <div className="border border-dashed border-navy-900/20 px-6 py-24 text-center">
              <p className="font-sans text-sm text-ink-700">
                New articles are on the way. Please check back soon.
              </p>
            </div>
          ) : (
            <>
              <Reveal>
                <Link
                  href={`/blog/${featured.slug}`}
                  className="card-shadow-lg card-lift group grid overflow-hidden rounded-sm border border-navy-900/10 bg-cream-100 lg:grid-cols-[0.9fr_1.1fr]"
                >
                  <div className="relative flex items-center justify-center bg-navy-950 p-10 lg:p-14">
                    {featured.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={featured.coverImage}
                        alt={featured.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <MonogramSeal className="h-24 w-24 text-gold-400/70 transition-transform duration-700 group-hover:rotate-[15deg]" />
                    )}
                  </div>
                  <div className="flex flex-col justify-center p-8 sm:p-12">
                    <span className="font-sans text-xs uppercase tracking-[0.24em] text-gold-600">
                      {featured.category} &middot; {formatDate(featured.date)}
                    </span>
                    <h2 className="mt-3 font-display text-2xl leading-snug text-navy-900 sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-ink-700">
                      {featured.excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-gold-600">
                      Read Article
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>

              {rest.length > 0 && (
                <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post, i) => (
                    <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="card-shadow card-lift group flex h-full flex-col overflow-hidden rounded-sm border border-navy-900/10 bg-cream-50 transition-colors duration-300 hover:border-gold-400"
                      >
                        {post.coverImage && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="h-36 w-full object-cover"
                          />
                        )}
                        <div className="flex flex-1 flex-col p-7">
                          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold-600">
                            {post.category}
                          </span>
                          <h3 className="mt-3 font-display text-lg leading-snug text-navy-900">
                            {post.title}
                          </h3>
                          <p className="mt-2.5 flex-1 font-sans text-[13.5px] leading-relaxed text-ink-700">
                            {post.excerpt}
                          </p>
                          <div className="mt-6 flex items-center justify-between border-t border-navy-900/10 pt-4">
                            <span className="font-sans text-xs text-ink-700/70">
                              {formatDate(post.date)} &middot; {post.readTime}
                            </span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5 text-gold-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
