// src/app/ila-hq-portal/DashboardClient.tsx
"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ExportButton from "@/components/ExportButton";

export default function DashboardClient({
  initialQuotes,
  initialApps,
}: {
  initialQuotes: any[];
  initialApps: any[];
}) {
  const [quotes, setQuotes] = useState(initialQuotes);
  const [apps, setApps] = useState(initialApps);

  const [deleteTarget, setDeleteTarget] = useState<{
    type: "quote" | "app";
    id: string;
    name: string;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // 1. Calculate how many are actually "New"
  const newQuotesCount = quotes.filter((q) => q.status !== "Reviewed").length;
  const newAppsCount = apps.filter((a) => a.status !== "Reviewed").length;

  // 2. Mark as Reviewed Function
  const markAsReviewed = async (type: "quote" | "app", id: string) => {
    // Instantly update UI for a snappy feel
    if (type === "quote") {
      setQuotes(
        quotes.map((q) => (q._id === id ? { ...q, status: "Reviewed" } : q)),
      );
    } else {
      setApps(
        apps.map((a) => (a._id === id ? { ...a, status: "Reviewed" } : a)),
      );
    }

    // Call API in background
    try {
      await fetch(`/api/update-status?type=${type}&id=${id}`, {
        method: "PATCH",
      });
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  // 3. Delete Function
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);

    try {
      const res = await fetch(
        `/api/delete-record?type=${deleteTarget.type}&id=${deleteTarget.id}`,
        { method: "DELETE" },
      );
      if (res.ok) {
        if (deleteTarget.type === "quote")
          setQuotes(quotes.filter((q) => q._id !== deleteTarget.id));
        else setApps(apps.filter((a) => a._id !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } catch (error) {
      console.error("Failed to delete", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-10 pt-28 lg:pt-36 relative">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black tracking-tight mb-4 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent pb-2">
              🔒 ILA HQ Secure Portal
            </h1>
            <p className="text-slate-500 font-medium mt-0 ml-8">
              Management console for incoming B2B inquiries and candidate
              applications.
            </p>
          </div>
          <a
            href="/"
            className="text-red-700 font-bold hover:cursor-pointer transition-all"
          >
            &larr; Back to Site
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT: B2B QUOTES */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col h-[700px]">
            {/* CHANGED: Added flex justify-between and items-center here */}
            <div className="bg-slate-900 p-4 border-b border-slate-800 shrink-0 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white flex items-center">
                🏢 B2B Quotes
                {/* Dynamically updating Badge */}
                {newQuotesCount > 0 && (
                  <span className="ml-3 bg-white text-slate-900 text-xs px-2 py-1 rounded-full font-black">
                    {newQuotesCount} Quotes
                  </span>
                )}
              </h2>
              {/* NEW: Placed Export Button Inside the Header */}
              <ExportButton type="quotes" label="Export Quotes" />
            </div>

            <div className="p-4 overflow-y-auto grow space-y-4 bg-slate-50">
              {quotes.length === 0 ? (
                <p className="text-slate-500 text-center py-8 font-medium">
                  No quotes received yet.
                </p>
              ) : (
                quotes.map((quote: any) => {
                  const isReviewed = quote.status === "Reviewed";
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={quote._id}
                      className={`p-5 rounded-xl border transition-all ${isReviewed ? "bg-slate-100 border-slate-200 opacity-70 grayscale-[20%]" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}
                    >
                      <div className="flex justify-between items-start border-b border-slate-200 pb-3 mb-4">
                        <div className="flex items-center gap-3">
                          <h3
                            className={`font-black text-xl ${isReviewed ? "text-slate-600 line-through" : "text-slate-900"}`}
                          >
                            {quote.companyName}
                          </h3>
                          {isReviewed && (
                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                              Reviewed
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-slate-500 bg-slate-200/50 px-2 py-1 rounded mr-2">
                            {new Date(quote.createdAt).toLocaleDateString()}
                          </span>

                          {/* Mark as Reviewed Button */}
                          {!isReviewed && (
                            <button
                              onClick={() => markAsReviewed("quote", quote._id)}
                              className="text-slate-400 hover:text-green-600 hover:bg-green-50 p-1.5 rounded-md transition-all active:scale-95"
                              title="Mark as Reviewed"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </button>
                          )}

                          {/* Delete Button */}
                          <button
                            onClick={() =>
                              setDeleteTarget({
                                type: "quote",
                                id: quote._id,
                                name: quote.companyName,
                              })
                            }
                            className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-all active:scale-95"
                            title="Delete Quote"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-sm text-slate-700">
                        <p>
                          <span className="font-bold text-slate-900 text-xs uppercase block mb-1">
                            Contact
                          </span>{" "}
                          {quote.contactPerson || quote.name || "N/A"}
                        </p>
                        <p>
                          <span className="font-bold text-slate-900 text-xs uppercase block mb-1">
                            Phone
                          </span>{" "}
                          {quote.phoneNumber || quote.phone || "N/A"}
                        </p>
                        <p className="sm:col-span-2">
                          <span className="font-bold text-slate-900 text-xs uppercase block mb-1">
                            Email
                          </span>{" "}
                          {quote.email || "N/A"}
                        </p>
                        <p
                          className={`p-2 rounded border ${isReviewed ? "bg-slate-200 border-slate-300" : "bg-red-50 border-red-100"}`}
                        >
                          <span
                            className={`font-bold text-xs uppercase block mb-1 ${isReviewed ? "text-slate-700" : "text-red-900"}`}
                          >
                            Service Needed
                          </span>{" "}
                          {quote.primaryService || "Not specified"}
                        </p>
                        <p className="bg-slate-200/50 p-2 rounded border border-slate-200">
                          <span className="font-bold text-slate-900 text-xs uppercase block mb-1">
                            Location
                          </span>{" "}
                          {quote.location || "Not specified"}
                        </p>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT: JOB APPLICATIONS */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col h-[700px]">
            {/* CHANGED: Added flex justify-between and items-center here */}
            <div className="bg-red-700 p-4 border-b border-red-800 shrink-0 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white flex items-center">
                👷‍♂️ Job Applications
                {/* Dynamically updating Badge */}
                {newAppsCount > 0 && (
                  <span className="ml-3 bg-white text-red-700 text-xs px-2 py-1 rounded-full font-black">
                    {newAppsCount} Applications
                  </span>
                )}
              </h2>
              {/* NEW: Placed Export Button Inside the Header */}
              <ExportButton type="jobs" label="Export Jobs" />
            </div>

            <div className="p-4 overflow-y-auto grow space-y-4 bg-slate-50">
              {apps.length === 0 ? (
                <p className="text-slate-500 text-center py-8 font-medium">
                  No applications received yet.
                </p>
              ) : (
                apps.map((app: any) => {
                  const isReviewed = app.status === "Reviewed";
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={app._id}
                      className={`p-5 rounded-xl border transition-all ${isReviewed ? "bg-slate-100 border-slate-200 opacity-70 grayscale-[20%]" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}
                    >
                      <div className="flex justify-between items-start border-b border-slate-200 pb-3 mb-3">
                        <div className="flex items-center gap-3">
                          <h3
                            className={`font-black text-xl ${isReviewed ? "text-slate-600 line-through" : "text-slate-900"}`}
                          >
                            {app.fullName || app.name || "Unknown"}
                          </h3>
                          {isReviewed && (
                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                              Reviewed
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-slate-400 bg-slate-200/50 px-2 py-1 rounded mr-2">
                            {new Date(app.createdAt).toLocaleDateString()}
                          </span>

                          {/* Mark as Reviewed Button */}
                          {!isReviewed && (
                            <button
                              onClick={() => markAsReviewed("app", app._id)}
                              className="text-slate-400 hover:text-green-600 hover:bg-green-50 p-1.5 rounded-md transition-all active:scale-95"
                              title="Mark as Reviewed"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </button>
                          )}

                          {/* Delete Button */}
                          <button
                            onClick={() =>
                              setDeleteTarget({
                                type: "app",
                                id: app._id,
                                name: app.fullName,
                              })
                            }
                            className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-all active:scale-95"
                            title="Delete Application"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-2 text-sm text-slate-700 mb-5">
                        <p>
                          <span className="font-bold text-slate-900 block text-xs uppercase text-slate-500">
                            Age
                          </span>{" "}
                          {app.age || "N/A"}
                        </p>
                        <p>
                          <span className="font-bold text-slate-900 block text-xs uppercase text-slate-500">
                            Phone
                          </span>{" "}
                          {app.phoneNumber || "N/A"}
                        </p>
                        <p>
                          <span className="font-bold text-slate-900 block text-xs uppercase text-slate-500">
                            Location
                          </span>{" "}
                          {app.preferredLocation || "N/A"}
                        </p>
                        <p className="col-span-2 sm:col-span-3">
                          <span className="font-bold text-slate-900 block text-xs uppercase text-slate-500">
                            Skill Level:
                          </span>{" "}
                          {app.skillLevel || "N/A"}
                        </p>

                        {/* NEW: OCR Extracted Data Display */}
                        <div className="col-span-2 sm:col-span-3 mt-2 pt-3 border-t border-slate-200 space-y-2">
                          <p>
                            <span className="font-bold text-slate-900 block text-xs uppercase text-slate-500">
                              Identity Verification
                            </span>{" "}
                            <span className="text-red-600 font-mono text-xs font-bold bg-red-50 px-1 py-0.5 rounded">
                              {app.extractedAadhaar || "[Aadhaar Redacted]"}
                            </span>
                          </p>
                          <p>
                            <span className="font-bold text-slate-900 block text-xs uppercase text-slate-500">
                              Extracted DOB
                            </span>{" "}
                            {app.extractedDOB || "Not Found"}
                          </p>
                          <p>
                            <span className="font-bold text-slate-900 block text-xs uppercase text-slate-500">
                              Extracted Address
                            </span>{" "}
                            {app.extractedAddress || "Not Found"}
                          </p>
                        </div>
                      </div>

                      {/* CV Button */}
                      {app.resumeUrl ? (
                        <a
                          href={app.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-full flex justify-center items-center font-bold py-3 rounded-lg transition-colors shadow-md ${isReviewed ? "bg-slate-400 hover:bg-slate-500 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`}
                        >
                          <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                            ></path>
                          </svg>
                          View Document
                        </a>
                      ) : (
                        <div className="w-full text-center bg-red-50 text-red-600 border border-red-100 font-bold py-3 rounded-lg text-sm">
                          ❌ No Document Found
                        </div>
                      )}
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRMATION MODAL (No changes needed here!) */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setDeleteTarget(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 overflow-hidden border border-slate-100 text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">
                Delete Record?
              </h3>
              <p className="text-slate-500 text-sm mb-6">
                Are you sure you want to permanently delete{" "}
                <strong className="text-slate-800">{deleteTarget.name}</strong>?
                This action cannot be undone.
              </p>
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setDeleteTarget(null)}
                  disabled={isDeleting}
                  className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="w-1/2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors flex justify-center items-center"
                >
                  {isDeleting ? "Deleting..." : "Yes, Delete"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
