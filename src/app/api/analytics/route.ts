import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { pathname, buttonId, text } = await request.json();

    if (!pathname || !buttonId) {
      return NextResponse.json(
        { error: "Pathname and buttonId are required" },
        { status: 400 }
      );
    }

    const clickRecord = {
      pathname: pathname,
      buttonId: buttonId,
      text: text || "unnamed-btn",
      date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    };

    await db.saveClick(clickRecord);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Error in analytics tracking handler:", err);
    return NextResponse.json(
      { error: "Internal Server Error in tracking analytics" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const clicks = await db.getClicks();
    return NextResponse.json(clicks);
  } catch (err: any) {
    return NextResponse.json(
      { error: "Internal Server Error in fetching analytics" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
