// src/app/api/submit-application/route.ts
import connectToDatabase from "@/lib/mongodb";
import JobApplication from "@/lib/models/JobApplication";
import { v2 as cloudinary } from "cloudinary"; // CHANGED: Cloudinary Import
import nodemailer from "nodemailer";

// 1. Configure Cloudinary with your .env keys
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // Google reCAPTCHA Verification (NEW)
    const captchaToken = formData.get("captchaToken") as string;

    if (!captchaToken) {
      return new Response(
        JSON.stringify({ message: "Security check required." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const recaptchaResponse = await fetch(
      `https://www.google.com/recaptcha/api/siteverify`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captchaToken}`,
      },
    );

    const recaptchaData = await recaptchaResponse.json();

    if (!recaptchaData.success) {
      return new Response(
        JSON.stringify({ message: "Security check failed. Are you a robot?" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // Extract remaining form data
    const fullName = formData.get("fullName") as string;
    const ageString = formData.get("age") as string;
    const phoneNumber = formData.get("phoneNumber") as string;
    const skillLevel = formData.get("skillLevel") as string;
    const preferredLocation = formData.get("preferredLocation") as string;
    const uploadedFile = formData.get("file") as File | null;

    // NEW: Backend Age Validation
    const age = parseInt(ageString, 10);
    if (!age || age < 18 || age > 40) {
      return new Response(
        JSON.stringify({ message: "Age must be between 18 and 40." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // Backend Phone Validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      return new Response(
        JSON.stringify({ message: "Invalid phone number format." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (!uploadedFile) {
      return new Response(
        JSON.stringify({ message: "A CV file is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // ---------------------------------------------------------
    // CHANGED: Upload to Cloudinary via Buffer Stream
    // ---------------------------------------------------------
    const arrayBuffer = await uploadedFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult: any = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "ila_applications",

          resource_type: "raw",

          public_id: `${Date.now()}-${uploadedFile.name}`,
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );

      uploadStream.end(buffer);
    });

    const fileUrl = uploadResult.secure_url;
    console.log("🚨 FRESH CLOUDINARY URL 🚨:", fileUrl);
    // ---------------------------------------------------------

    // Save to MongoDB
    await connectToDatabase();

    // Formatting the string to pass strict database validation
    const formattedSkillLevel =
      skillLevel === "skilled"
        ? "Skilled"
        : skillLevel === "unskilled"
          ? "Unskilled"
          : skillLevel === "housekeeping"
            ? "Housekeeping"
            : "Unskilled";

    const newApplication = new JobApplication({
      fullName,
      age: age,
      phoneNumber,
      skillLevel: formattedSkillLevel,
      experienceYears: 0,
      preferredLocation,
      status: "New",
      resumeUrl: fileUrl, // CHANGED: Replaced blob.url with fileUrl
    });
    await newApplication.save();

    // Email Notification Logic
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      // 1. .trim() prevents formatting errors if there are spaces in your .env file
      const baseUrl = (
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
      ).trim();

      const secureCvLink = `${baseUrl}/api/view-cv?url=${encodeURIComponent(fileUrl)}`;

      // 2. Combine EMAIL_USER and SECONDARY_EMAIL, trim spaces, and remove duplicates
      const allEmails = [
        process.env.EMAIL_USER,
        ...(process.env.SECONDARY_EMAIL
          ? process.env.SECONDARY_EMAIL.split(",")
          : []),
      ]
        .map((email) => email?.trim() || "") // Clean up any spaces around the emails
        .filter((email, index, self) => email && self.indexOf(email) === index); // Keep only unique emails

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: allEmails, // Nodemailer happily accepts an array of strings!
        subject: `🚨 New Job Application: ${fullName}`,
        html: `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #b91c1c;">New Workforce Application</h2>
        <p>A new candidate has applied on the website.</p>
        
        <table style="width: 100%; max-width: 400px; margin-top: 20px; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Name:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${fullName}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Age:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${age} years old</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${phoneNumber}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Skill Level:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${formattedSkillLevel}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Location:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${preferredLocation}</td></tr>
        </table>

        <br/>
        
        <a href="${secureCvLink}" style="display: inline-block; padding: 12px 24px; background-color: #b91c1c; color: #ffffff; text-decoration: none; font-weight: bold; border-radius: 6px; margin-top: 10px;">
          View Attached Document
        </a>
        
        <p style="font-size: 12px; color: #777; margin-top: 30px;">
          Securely stored in ILA Database & Cloudinary.
        </p>
      </div>
    `,
      };

      await transporter.sendMail(mailOptions);
      console.log(
        "✅ Email sent successfully with Secure Link to:",
        allEmails.join(", "),
      );
    } catch (emailError) {
      console.error("❌ EMAIL FAILED TO SEND:");
      console.error(emailError);
    }

    return new Response(
      JSON.stringify({ message: "Application submitted successfully!" }),
      { status: 201, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Failed to submit application:", error);
    return new Response(
      JSON.stringify({
        message: "Internal Server Error. Please try again later.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
