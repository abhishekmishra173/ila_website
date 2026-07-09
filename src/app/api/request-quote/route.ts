// src/app/api/request-quote/route.ts
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import QuoteRequest from "@/lib/models/QuoteRequest";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // 1. Google reCAPTCHA Verification (NEW)
    const recaptchaResponse = await fetch(
      `https://www.google.com/recaptcha/api/siteverify`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${data.captchaToken}`,
      },
    );

    const recaptchaData = await recaptchaResponse.json();

    if (!recaptchaData.success) {
      return NextResponse.json(
        { message: "Security check failed. Are you a robot?" },
        { status: 400 },
      );
    }

    // 2. Backend Phone Validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(data.phoneNumber)) {
      return NextResponse.json(
        { message: "Invalid phone number format." },
        { status: 400 },
      );
    }
    // Save to MongoDB
    await connectToDatabase();
    const newQuote = new QuoteRequest({
      ...data,
      status: "New",
    });
    await newQuote.save();

    // Email Notification Logic
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: `${process.env.EMAIL_USER}, ${process.env.SECONDARY_EMAIL}`,
        subject: `🏢 NEW B2B LEAD: ${data.companyName}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #ff0000;">New Corporate Manpower Request</h2>
            
            <table style="width: 100%; max-width: 500px; margin-top: 20px; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Company:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${data.companyName}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Contact Person:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${data.contactPerson}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Email:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${data.phoneNumber}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Workers Needed:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${data.workerCount}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Category:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${data.primaryService}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Location:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${data.location}</td></tr>
            </table>

            <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-left: 4px solid #0f172a;">
              <strong>Additional Message:</strong><br/>
              ${data.message || "No additional message provided."}
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailError) {
      console.error("❌ B2B EMAIL FAILED:", emailError);
    }

    return NextResponse.json(
      { message: "Quote request submitted successfully!" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to submit quote request:", error);
    return NextResponse.json(
      { message: "Internal Server Error. Please try again later." },
      { status: 500 },
    );
  }
}
