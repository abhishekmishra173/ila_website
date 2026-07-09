// src/app/ila-hq-portal/page.tsx
import React from "react";
import connectMongo from "@/lib/mongodb";
import Quote from "@/lib/models/QuoteRequest";
import Application from "@/lib/models/JobApplication";
import DashboardClient from "./DashboardClient"; // We import the UI here!

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  // 1. Server-Side Data Fetching
  await connectMongo();

  const rawQuotes = await Quote.find({}).sort({ createdAt: -1 });
  const rawApps = await Application.find({}).sort({ createdAt: -1 });

  // 2. Pass clean data to our Interactive Client Component
  return (
    <DashboardClient
      initialQuotes={JSON.parse(JSON.stringify(rawQuotes))}
      initialApps={JSON.parse(JSON.stringify(rawApps))}
    />
  );
}
