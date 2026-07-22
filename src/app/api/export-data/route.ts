// src/app/api/export-data/route.ts
import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";
import connectMongo from "@/lib/mongodb";
import Application from "@/lib/models/JobApplication";
import Quote from "@/lib/models/QuoteRequest";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await connectMongo();

    // Get the type from the URL (?type=jobs or ?type=quotes)
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get("type");

    const workbook = XLSX.utils.book_new();
    let filename = "ILA_Export.xlsx";

    if (type === "jobs") {
      const jobApplications = await Application.find({}).lean();
      const jobsSheet = XLSX.utils.json_to_sheet(
        jobApplications.map((job: any) => ({
          Name: job.fullName || job.name,
          Age: job.age,
          Phone: job.phoneNumber || job.phone,
          Skill_Level: job.skillLevel,
          Location: job.preferredLocation,
          Status: job.status || "Pending",
          // NEW: Extracted fields from OCR
          Aadhaar_Number: job.extractedAadhaar || "[Aadhaar Redacted]",
          DOB: job.extractedDOB || "N/A",
          Address: job.extractedAddress || "N/A",
          Applied_At: new Date(job.createdAt).toLocaleDateString(),
        })),
      );
      XLSX.utils.book_append_sheet(workbook, jobsSheet, "Job Applications");
      filename = "ILA_Job_Applications.xlsx";
    } else if (type === "quotes") {
      const clientQuotes = await Quote.find({}).lean();
      const quotesSheet = XLSX.utils.json_to_sheet(
        clientQuotes.map((quote: any) => ({
          Company: quote.companyName || quote.company,
          Contact: quote.contactPerson,
          Phone: quote.phone || quote.phoneNumber,
          Email: quote.email,
          Service_Required: quote.services ? quote.services.join(", ") : "N/A",
          Status: quote.status || "Pending",
          Requested_At: new Date(quote.createdAt).toLocaleDateString(),
        })),
      );
      XLSX.utils.book_append_sheet(workbook, quotesSheet, "Client Quotes");
      filename = "ILA_B2B_Quotes.xlsx";
    }

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    });
  } catch (error) {
    console.error("Export Error:", error);
    return NextResponse.json(
      { error: "Failed to generate export" },
      { status: 500 },
    );
  }
}
