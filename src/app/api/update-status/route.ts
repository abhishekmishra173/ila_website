// src/app/api/update-status/route.ts
import connectMongo from "@/lib/mongodb";
import Quote from "@/lib/models/QuoteRequest";
import Application from "@/lib/models/JobApplication";

export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const id = searchParams.get("id");

    if (!id || !type) {
      return new Response(JSON.stringify({ message: "Missing id or type" }), {
        status: 400,
      });
    }

    await connectMongo();

    // Update the specific record to 'Reviewed'
    if (type === "quote") {
      await Quote.findByIdAndUpdate(id, { status: "Reviewed" });
    } else if (type === "app") {
      await Application.findByIdAndUpdate(id, { status: "Reviewed" });
    } else {
      return new Response(JSON.stringify({ message: "Invalid type" }), {
        status: 400,
      });
    }

    return new Response(
      JSON.stringify({ message: "Status updated successfully" }),
      { status: 200 },
    );
  } catch (error) {
    console.error("Update error:", error);
    return new Response(JSON.stringify({ message: "Server error" }), {
      status: 500,
    });
  }
}
