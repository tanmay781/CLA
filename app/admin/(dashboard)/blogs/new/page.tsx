import BlogForm from "@/components/admin/BlogForm";

export default function NewBlogPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-navy-900">New Article</h1>
      <p className="mt-2 font-sans text-sm text-ink-700">
        This will appear as a new card on the public Blog page once published.
      </p>
      <div className="mt-8">
        <BlogForm mode="new" />
      </div>
    </div>
  );
}
