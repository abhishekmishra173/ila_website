// src/app/api/track-status/route.ts
import { NextResponse } from "next/server";
import connectMongo from "@/lib/mongodb";
import JobApplication from "@/lib/models/JobApplication";

export async function GET(request: Request) {
  try {
    await connectMongo();

    const { searchParams } = new URL(request.url);
    const phone = searchParams.get("phone");

    if (!phone) {
      return NextResponse.json(
        { error: "Phone number is required." },
        { status: 400 },
      );
    }

    // Security: We use .select() to ONLY pull safe, non-sensitive data.
    // We sort by createdAt: -1 to get their most recent application if they applied twice.
    const application = await JobApplication.findOne({ phoneNumber: phone })
      .select("fullName status skillLevel createdAt -_id")
      .sort({ createdAt: -1 });

    if (!application) {
      return NextResponse.json(
        { error: "No application found for this number." },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: application });
  } catch (error) {
    console.error("Track Status Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

