import { notFound } from "next/navigation";
import { getBlogById } from "@/lib/db";
import BlogForm from "@/components/admin/BlogForm";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = await getBlogById(id);

  if (!blog) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-navy-900">Edit Article</h1>
      <p className="mt-2 font-sans text-sm text-ink-700">/blog/{blog.slug}</p>
      <div className="mt-8">
        <BlogForm mode="edit" blog={blog} />
      </div>
    </div>
  );
}
