// src/app/api/update-status/route.ts
import { NextResponse } from "next/server";
import connectMongo from "@/lib/mongodb";
import Quote from "@/lib/models/QuoteRequest";
import Application from "@/lib/models/JobApplication";

export async function PATCH(request: Request) {
  try {
    await connectMongo();

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const id = searchParams.get("id");
    const newStatus = searchParams.get("status") || "Reviewed";

    if (!id || !type) {
      return NextResponse.json(
        { error: "Missing ID or Type" },
        { status: 400 },
      );
    }

    // Update B2B Quotes
    if (type === "quote") {
      await Quote.findByIdAndUpdate(id, { status: newStatus });
    }
    // Update Job Applications
    else if (type === "app") {
      await Application.findByIdAndUpdate(id, { status: newStatus });
    }

    return NextResponse.json({ success: true, status: newStatus });
  } catch (error) {
    console.error("Status Update Error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}
