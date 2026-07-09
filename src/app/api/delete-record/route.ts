// src/app/api/delete-record/route.ts
import connectMongo from "@/lib/mongodb";
import Quote from "@/lib/models/QuoteRequest";
import Application from "@/lib/models/JobApplication";
import { v2 as cloudinary } from "cloudinary";

// 1. Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper to extract the exact Cloudinary file name from the long URL
const getPublicIdFromUrl = (url: string) => {
  try {
    const parts = url.split("/upload/");
    if (parts.length < 2) return null;
    const pathParts = parts[1].split("/");
    pathParts.shift(); // Remove the version number (e.g., v1783105158)
    return pathParts.join("/"); // Returns folder/filename (e.g., ila_applications/12345-resume.pdf)
  } catch (e) {
    return null;
  }
};

export async function DELETE(request: Request) {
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

    if (type === "quote") {
      // Quotes don't have files, just delete from Mongo
      await Quote.findByIdAndDelete(id);
    } else if (type === "app") {
      // 1. Find the application FIRST to get the Cloudinary link
      const app = await Application.findById(id);

      if (app && app.resumeUrl) {
        const publicId = getPublicIdFromUrl(app.resumeUrl);
        if (publicId) {
          // 2. Delete the PDF from Cloudinary Vault
          // Crucial: We must specify resource_type: "raw" because that's how we uploaded it!
          await cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
          console.log(`✅ Cloudinary file deleted: ${publicId}`);
        }
      }

      // 3. Delete the text record from MongoDB
      await Application.findByIdAndDelete(id);
      console.log(`✅ MongoDB record deleted: ${id}`);
    } else {
      return new Response(JSON.stringify({ message: "Invalid type" }), {
        status: 400,
      });
    }

    return new Response(
      JSON.stringify({ message: "Deleted completely from everywhere" }),
      { status: 200 },
    );
  } catch (error) {
    console.error("Delete error:", error);
    return new Response(JSON.stringify({ message: "Server error" }), {
      status: 500,
    });
  }
}
