// src/lib/models/JobApplication.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IJobApplication extends Document {
  fullName: string;
  age: number;
  phoneNumber: string;
  skillLevel: "Skilled" | "Unskilled" | "Housekeeping" | "Technical";
  experienceYears: number;
  preferredLocation: string;
  status: "New" | "Reviewed";
  resumeUrl: string; // NEW: The link to the uploaded document
  extractedDOB?: string;
  extractedAddress?: string;
  extractedAadhaar?: string;
  createdAt: Date;
  updatedAt: Date;
}

const JobApplicationSchema: Schema = new Schema(
  {
    fullName: { type: String, required: true },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [18, "Applicant must be at least 18 years old."],
      max: [40, "Applicant must be 40 years old or younger."],
    },
    phoneNumber: { type: String, required: true },
    skillLevel: {
      type: String,
      enum: ["Skilled", "Unskilled", "Housekeeping", "Technical"],
      required: true,
    },
    experienceYears: { type: Number, default: 0 },
    preferredLocation: { type: String, required: true },
    status: {
      type: String,
      enum: ["New", "Reviewed"],
      default: "New",
    },
    extractedDOB: {
      type: String,
      default: "Not Found",
    },
    extractedAddress: {
      type: String,
      default: "Not Found",
    },
    extractedAadhaar: {
      type: String,
      default: "[Aadhaar Redacted]",
    },
    resumeUrl: { type: String, required: true }, // NEW: Tell MongoDB to expect a link
  },
  {
    timestamps: true,
  },
);

const JobApplication =
  mongoose.models.JobApplication ||
  mongoose.model<IJobApplication>("JobApplication", JobApplicationSchema);

export default JobApplication;
