"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogRecord } from "@/lib/db";

export default function BlogsTable({ initialBlogs }: { initialBlogs: BlogRecord[] }) {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete.");
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    } catch {
      alert("Could not delete this article. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  if (blogs.length === 0) {
    return (
      <div className="border border-dashed border-navy-900/20 bg-cream-50 px-6 py-16 text-center">
        <p className="font-sans text-sm text-ink-700">
          No articles yet. Create your first one to see it appear on the
          public Blog page.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-navy-900/10 bg-cream-50">
      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="flex flex-col gap-3 border-b border-navy-900/10 px-6 py-5 last:border-none sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-[0.1em] ${
                  blog.published
                    ? "bg-green-100 text-green-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {blog.published ? "Published" : "Draft"}
              </span>
              <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-gold-600">
                {blog.category}
              </span>
            </div>
            <h3 className="mt-1.5 truncate font-display text-lg text-navy-900">
              {blog.title}
            </h3>
            <p className="mt-0.5 font-sans text-xs text-ink-700/70">
              /blog/{blog.slug} &middot;{" "}
              {new Date(blog.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            {blog.published && (
              <Link
                href={`/blog/${blog.slug}`}
                target="_blank"
                className="font-sans text-xs uppercase tracking-[0.12em] text-ink-700 link-underline"
              >
                View
              </Link>
            )}
            <Link
              href={`/admin/blogs/${blog.id}/edit`}
              className="font-sans text-xs uppercase tracking-[0.12em] text-gold-600 link-underline"
            >
              Edit
            </Link>
            <button
              onClick={() => handleDelete(blog.id, blog.title)}
              disabled={deletingId === blog.id}
              className="font-sans text-xs uppercase tracking-[0.12em] text-red-700 link-underline disabled:opacity-50"
            >
              {deletingId === blog.id ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
