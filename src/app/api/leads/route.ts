import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const leads = await db.getLeads();
    return NextResponse.json(leads);
  } catch (err: any) {
    return NextResponse.json(
      { error: "Internal Server Error in fetching lead logs" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
