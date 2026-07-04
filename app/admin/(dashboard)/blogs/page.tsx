import Link from "next/link";
import { listBlogs } from "@/lib/db";
import BlogsTable from "@/components/admin/BlogsTable";

export default async function AdminBlogsPage() {
  const blogs = await listBlogs({ includeUnpublished: true });

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-navy-900">Blogs</h1>
          <p className="mt-2 font-sans text-sm text-ink-700">
            Published articles appear as cards on the public Blog page.
          </p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="rounded-sm bg-gold-400 px-6 py-3 font-sans text-xs uppercase tracking-[0.16em] text-navy-950 transition-colors hover:bg-gold-300"
        >
          + New Article
        </Link>
      </div>

      <div className="mt-8">
        <BlogsTable initialBlogs={blogs} />
      </div>
    </div>
  );
}
