// src/lib/models/QuoteRequest.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IQuoteRequest extends Document {
  companyName: string;
  contactPerson: string;
  email: string;
  phoneNumber: string;
  workerCount: number;
  primaryService: string;
  location: string;
  message?: string;
  status: string;
 
  createdAt: Date;
}

const QuoteRequestSchema: Schema = new Schema(
  {
    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    workerCount: { type: Number, required: true },
    primaryService: { type: String, required: true },
    location: { type: String, required: true },
    message: { type: String },
    status: {
      type: String,
      enum: ["New", "Reviewed", "Quote Sent", "Contract Signed", "Deployed"],
      default: "New",
    },
  },
  {
    timestamps: true,
  },
);

const QuoteRequest =
  mongoose.models.QuoteRequest ||
  mongoose.model<IQuoteRequest>("QuoteRequest", QuoteRequestSchema);

export default QuoteRequest;
