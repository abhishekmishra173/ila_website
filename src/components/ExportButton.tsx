// src/components/ExportButton.tsx
"use client";
import { useState } from "react";

export default function ExportButton({ type, label }: { type: "jobs" | "quotes", label: string }) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    // Send the specific type to the API route
    window.location.href = `/api/export-data?type=${type}`;
    setTimeout(() => setIsExporting(false), 2000);
  };

  return (
    <button
      onClick={handleExport}
      disabled={isExporting}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-bold text-white rounded-md shadow-sm transition-all duration-200 ${
        isExporting 
          ? "bg-slate-400 cursor-not-allowed" 
          : "bg-emerald-600 hover:bg-emerald-700 active:scale-95 cursor-pointer" // <-- ADDED cursor-pointer HERE
      }`}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      {isExporting ? "Exporting..." : label}
    </button>
  );
}