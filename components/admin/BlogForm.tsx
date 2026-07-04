"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { BlogRecord } from "@/lib/db";

const CATEGORIES = [
  "Contract Drafting",
  "Property & Real Estate",
  "Labour & Employment",
  "Legal Documentation",
  "Dispute Resolution",
  "Corporate & Company Law",
  "Consumer Protection",
  "Cyber Law",
  "Other",
];

type Props = {
  mode: "new" | "edit";
  blog?: BlogRecord;
};

export default function BlogForm({ mode, blog }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(blog?.title ?? "");
  const [slug, setSlug] = useState(blog?.slug ?? "");
  const [category, setCategory] = useState(blog?.category ?? CATEGORIES[0]);
  const [excerpt, setExcerpt] = useState(blog?.excerpt ?? "");
  const [date, setDate] = useState(blog?.date ?? new Date().toISOString().slice(0, 10));
  const [readTime, setReadTime] = useState(blog?.readTime ?? "5 min read");
  const [content, setContent] = useState(blog?.content ?? "");
  const [coverImage, setCoverImage] = useState(blog?.coverImage ?? "");
  const [published, setPublished] = useState(blog?.published ?? true);
  const [metaTitle, setMetaTitle] = useState(blog?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(blog?.metaDescription ?? "");
  const [ogImage, setOgImage] = useState(blog?.ogImage ?? "");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      title,
      slug,
      category,
      excerpt,
      date,
      readTime,
      content,
      coverImage,
      published,
      metaTitle,
      metaDescription,
      ogImage,
    };

    try {
      const res = await fetch(
        mode === "new" ? "/api/admin/blogs" : `/api/admin/blogs/${blog!.id}`,
        {
          method: mode === "new" ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not save article.");
      }

      router.push("/admin/blogs");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save article.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-10">
      <section className="space-y-5">
        <h2 className="font-display text-lg text-navy-900">Article Content</h2>

        <Field label="Title">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field
          label="URL Slug (optional — auto-generated from title if left blank)"
        >
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="my-article-title"
            className={inputClass}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputClass}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Read Time">
            <input
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              placeholder="5 min read"
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Publish Date">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Cover Image URL (optional)">
            <input
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="/images/my-cover.jpg"
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Excerpt (shown on the blog card)">
          <textarea
            required
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label="Content (separate paragraphs with a blank line)">
          <textarea
            required
            rows={14}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`${inputClass} font-mono text-[13px] leading-relaxed`}
          />
        </Field>

        <label className="flex items-center gap-2 font-sans text-sm text-navy-900">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="h-4 w-4 accent-gold-500"
          />
          Published (visible on the public Blog page)
        </label>
      </section>

      <section className="space-y-5 border-t border-navy-900/10 pt-8">
        <div>
          <h2 className="font-display text-lg text-navy-900">
            SEO Meta Tags for this Article
          </h2>
          <p className="mt-1 font-sans text-sm text-ink-700">
            Leave blank to fall back to the title and excerpt above.
          </p>
        </div>

        <Field label="Meta Title">
          <input
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            placeholder={title || "Same as title"}
            className={inputClass}
          />
        </Field>

        <Field label="Meta Description">
          <textarea
            rows={3}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            placeholder={excerpt || "Same as excerpt"}
            className={inputClass}
          />
        </Field>

        <Field label="Open Graph Image URL">
          <input
            value={ogImage}
            onChange={(e) => setOgImage(e.target.value)}
            placeholder="/og-image.svg"
            className={inputClass}
          />
        </Field>
      </section>

      {error && <p className="font-sans text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-4 border-t border-navy-900/10 pt-6">
        <button
          type="submit"
          disabled={saving}
          className="rounded-sm bg-navy-950 px-8 py-3 font-sans text-xs uppercase tracking-[0.16em] text-cream-50 transition-colors hover:bg-gold-400 hover:text-navy-950 disabled:opacity-60"
        >
          {saving
            ? "Saving..."
            : mode === "new"
              ? "Publish Article"
              : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "mt-1.5 w-full border border-navy-900/15 bg-cream-50 px-3 py-2 font-sans text-sm text-navy-900 focus:border-gold-500 focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
        {label}
      </label>
      {children}
    </div>
  );
}
