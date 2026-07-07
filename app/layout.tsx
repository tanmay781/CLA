import type { Metadata } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import ChromeShell from "@/components/ChromeShell";
import { siteConfig } from "@/lib/site-config";
import { getPageMeta } from "@/lib/db";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getPageMeta("global");

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: meta.title,
      template: `%s | ${siteConfig.firmName}`,
    },
    description: meta.description,
    keywords: meta.keywords.split(",").map((k) => k.trim()).filter(Boolean),
    authors: [{ name: siteConfig.partnerName }],
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: siteConfig.url,
      siteName: siteConfig.firmName,
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [{ url: meta.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [meta.ogImage],
    },
    icons: {
      icon: "/images/Logo.png",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jost.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-cream-50 text-ink-900 antialiased">
        <ChromeShell>{children}</ChromeShell>
      </body>
    </html>
  );
}
