import Link from "next/link";
import { listBlogs } from "@/lib/db";
import ChangePasswordForm from "@/components/admin/ChangePasswordForm";

export default async function AdminDashboardPage() {
  const blogs = await listBlogs({ includeUnpublished: true });
  const published = blogs.filter((b) => b.published).length;
  const drafts = blogs.length - published;

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-3xl text-navy-900">Dashboard</h1>
      <p className="mt-2 font-sans text-sm text-ink-700">
        Manage your site&rsquo;s SEO meta tags and blog content.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="border border-navy-900/10 bg-cream-50 p-6">
          <p className="font-display text-3xl text-navy-900">{blogs.length}</p>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
            Total Articles
          </p>
        </div>
        <div className="border border-navy-900/10 bg-cream-50 p-6">
          <p className="font-display text-3xl text-navy-900">{published}</p>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
            Published
          </p>
        </div>
        <div className="border border-navy-900/10 bg-cream-50 p-6">
          <p className="font-display text-3xl text-navy-900">{drafts}</p>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
            Drafts
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Link
          href="/admin/meta"
          className="group border border-navy-900/10 bg-cream-50 p-6 transition-colors hover:border-gold-400"
        >
          <h2 className="font-display text-lg text-navy-900">Meta Tags</h2>
          <p className="mt-1.5 font-sans text-sm text-ink-700">
            Edit SEO titles, descriptions, keywords, and OG images for Home,
            Reach Us, and the Blog index.
          </p>
        </Link>
        <Link
          href="/admin/blogs"
          className="group border border-navy-900/10 bg-cream-50 p-6 transition-colors hover:border-gold-400"
        >
          <h2 className="font-display text-lg text-navy-900">Blogs</h2>
          <p className="mt-1.5 font-sans text-sm text-ink-700">
            Create, edit, publish, or remove articles — including each
            article&rsquo;s own SEO meta tags.
          </p>
        </Link>
      </div>

      <div className="mt-10 border border-navy-900/10 bg-cream-50 p-6">
        <h2 className="font-display text-lg text-navy-900">Change Password</h2>
        <p className="mt-1.5 font-sans text-sm text-ink-700">
          Update the password used to sign in to this panel.
        </p>
        <div className="mt-5 max-w-sm">
          <ChangePasswordForm />
        </div>
      </div>
    </div>
  );
}
