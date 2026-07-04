import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogBySlug, listBlogs } from "@/lib/db";
import { siteConfig } from "@/lib/site-config";
import Reveal from "@/components/Reveal";
import MonogramSeal from "@/components/MonogramSeal";

export const dynamic = "force-dynamic";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;
  const ogImage = post.ogImage || "/og-image.svg";
  const url = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      publishedTime: post.date,
      authors: [siteConfig.partnerName],
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) notFound();

  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);
  const related = (await listBlogs())
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: siteConfig.partnerName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.firmName,
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="grain relative overflow-hidden bg-navy-950 px-6 py-20 sm:px-10 lg:py-24">
        <div className="pointer-events-none absolute -right-24 top-0 h-[380px] w-[380px] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal>
            <Link
              href="/blog"
              className="font-sans text-xs uppercase tracking-[0.2em] text-gold-400 link-underline"
            >
              &larr; Back to Insights
            </Link>
            <span className="mt-6 block font-sans text-xs uppercase tracking-[0.28em] text-gold-300">
              {post.category} &middot; {formatDate(post.date)} &middot; {post.readTime}
            </span>
            <h1 className="mt-4 font-display text-3xl leading-snug text-cream-50 sm:text-4xl">
              {post.title}
            </h1>
          </Reveal>
        </div>
      </section>

      {post.coverImage && (
        <div className="mx-auto max-w-4xl px-6 pt-12 sm:px-10 lg:px-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt={post.title}
            className="max-h-[420px] w-full object-cover"
          />
        </div>
      )}

      <section className="bg-cream-50 px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <div className="space-y-5 font-sans text-[15.5px] leading-[1.85] text-ink-700">
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-14 flex items-center gap-4 border-t border-navy-900/10 pt-8">
              <MonogramSeal className="h-12 w-12 text-gold-600" />
              <div>
                <p className="font-display text-base text-navy-900">
                  {siteConfig.partnerName}
                </p>
                <p className="font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
                  {siteConfig.firmName}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 border border-gold-400/40 bg-cream-100 p-8 text-center">
              <p className="font-display text-lg text-navy-900">
                Have a similar legal matter?
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block rounded-sm bg-navy-950 px-7 py-3 font-sans text-[12px] uppercase tracking-[0.18em] text-cream-50 transition-colors duration-300 hover:bg-gold-400 hover:text-navy-950"
              >
                Schedule a Consultation
              </Link>
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <div className="mx-auto mt-20 max-w-5xl">
            <h2 className="font-display text-xl text-navy-900">
              Related Articles
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {related.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="group border border-navy-900/10 bg-cream-100 p-6 transition-colors duration-300 hover:border-gold-400"
                >
                  <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-gold-600">
                    {rp.category}
                  </span>
                  <h3 className="mt-2 font-display text-base text-navy-900">
                    {rp.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
