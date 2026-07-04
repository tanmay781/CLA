import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllPageMeta, setPageMeta, type PageMetaKey } from "@/lib/db";

const VALID_KEYS: PageMetaKey[] = ["global", "/", "/contact", "/blog"];

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  return NextResponse.json(await getAllPageMeta());
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { key, entry } = (body || {}) as { key?: string; entry?: unknown };

  if (!key || !VALID_KEYS.includes(key as PageMetaKey)) {
    return NextResponse.json({ error: "Invalid page key." }, { status: 400 });
  }

  if (
    !entry ||
    typeof entry !== "object" ||
    typeof (entry as Record<string, unknown>).title !== "string" ||
    typeof (entry as Record<string, unknown>).description !== "string"
  ) {
    return NextResponse.json(
      { error: "Title and description are required." },
      { status: 400 }
    );
  }

  const e = entry as Record<string, unknown>;
  await setPageMeta(key as PageMetaKey, {
    title: String(e.title || ""),
    description: String(e.description || ""),
    keywords: String(e.keywords || ""),
    ogTitle: String(e.ogTitle || ""),
    ogDescription: String(e.ogDescription || ""),
    ogImage: String(e.ogImage || ""),
  });

  return NextResponse.json({ ok: true });
}
