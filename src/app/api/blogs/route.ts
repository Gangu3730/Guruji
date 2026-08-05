import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { title, subtitle, description, author, content, slug } = await request.json();

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: "Title, slug, and content are required parameters" },
        { status: 400 }
      );
    }

    const blogRecord = {
      slug: slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, "-"),
      title: title.trim(),
      subtitle: subtitle?.trim() || "",
      description: description?.trim() || "",
      author: author?.trim() || "Dr. Yogesh Taneja",
      content: content,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    };

    await db.saveBlog(blogRecord);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Error in blog publishing handler:", err);
    return NextResponse.json(
      { error: "Internal Server Error in publishing blog post" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const blogs = await db.getBlogs();
    return NextResponse.json(blogs);
  } catch (err: any) {
    return NextResponse.json(
      { error: "Internal Server Error in fetching blogs" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
