import type { Metadata } from "next";
import type { PageMetaEntry } from "./db";
import { siteConfig } from "./site-config";

/**
 * The root layout defines title.template ("%s | Firm Name") and Next applies
 * it on top of every page's plain-string title — except the root "/" route,
 * which is resolved at the same segment level as the layout and never gets
 * the template applied. That one case needs the suffix appended manually.
 */
function resolveTitle(title: string, canonicalPath: string) {
  return canonicalPath === "/" ? `${title} | ${siteConfig.firmName}` : title;
}

export function buildMetadata(entry: PageMetaEntry, canonicalPath: string): Metadata {
  return {
    title: resolveTitle(entry.title, canonicalPath),
    description: entry.description,
    keywords: entry.keywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: entry.ogTitle || entry.title,
      description: entry.ogDescription || entry.description,
      url: canonicalPath,
      images: entry.ogImage ? [{ url: entry.ogImage, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: entry.ogTitle || entry.title,
      description: entry.ogDescription || entry.description,
      images: entry.ogImage ? [entry.ogImage] : undefined,
    },
  };
}
