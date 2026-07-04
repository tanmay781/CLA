import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteBlog, getBlogById, updateBlog, type BlogInput } from "@/lib/db";

function validateInput(body: unknown): body is BlogInput {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.title === "string" &&
    b.title.trim().length > 0 &&
    typeof b.excerpt === "string" &&
    b.excerpt.trim().length > 0 &&
    typeof b.category === "string" &&
    b.category.trim().length > 0 &&
    typeof b.date === "string" &&
    b.date.trim().length > 0 &&
    typeof b.readTime === "string" &&
    typeof b.content === "string" &&
    b.content.trim().length > 0 &&
    typeof b.published === "boolean"
  );
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const blog = await getBlogById(id);
  if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(blog);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!validateInput(body)) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const b = body as Record<string, unknown>;
  const updated = await updateBlog(id, {
    title: String(b.title),
    slug: typeof b.slug === "string" ? b.slug : undefined,
    excerpt: String(b.excerpt),
    category: String(b.category),
    date: String(b.date),
    readTime: String(b.readTime),
    content: String(b.content),
    coverImage: String(b.coverImage || ""),
    published: Boolean(b.published),
    metaTitle: String(b.metaTitle || ""),
    metaDescription: String(b.metaDescription || ""),
    ogImage: String(b.ogImage || ""),
  });

  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const ok = await deleteBlog(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
