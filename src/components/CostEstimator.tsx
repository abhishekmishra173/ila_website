// src/components/CostEstimator.tsx
"use client";
import { useState } from "react";
import Link from "next/link"; // NEW: Import Next.js Link

export default function CostEstimator() {
  const [headcount, setHeadcount] = useState(10);
  const [shift, setShift] = useState(8);
  const [skill, setSkill] = useState("Unskilled");

  // Base daily rates (You can adjust these exact numbers to match your actual pricing!)
  const baseRates = {
    Housekeeping: 450,
    Unskilled: 500,
    Skilled: 800,
  };

  // Calculation Logic
  const dailyRate = baseRates[skill as keyof typeof baseRates];
  // If 12-hour shift, add 50% to the daily rate (Overtime)
  const shiftMultiplier = shift === 12 ? 1.5 : 1;
  // Assume 26 working days in a month
  const estimatedMonthlyCost = dailyRate * shiftMultiplier * 26 * headcount;

  return (
    <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 p-6 text-center">
        <h3 className="text-2xl font-black text-white tracking-tight">
          Manpower Cost Estimator
        </h3>
        <p className="text-slate-400 text-sm mt-1">
          Get an instant rough estimate for your factory.
        </p>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        {/* Skill Level Selection */}
        <div>
          <label className="text-slate-900 font-bold text-sm uppercase tracking-wider mb-3 block">
            1. Skill Category
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["Housekeeping", "Unskilled", "Skilled"].map((type) => (
              <button
                key={type}
                onClick={() => setSkill(type)}
                className={`py-2 px-1 text-xs sm:text-sm font-bold rounded-lg border-2 transition-all ${
                  skill === type
                    ? "bg-red-50 border-red-600 text-red-700"
                    : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Shift Duration */}
        <div>
          <label className="text-slate-900 font-bold text-sm uppercase tracking-wider mb-3 block">
            2. Shift Duration
          </label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setShift(8)}
              className={`w-1/2 py-2 text-sm font-bold rounded-lg transition-all ${shift === 8 ? "bg-white shadow text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
            >
              8 Hours (Standard)
            </button>
            <button
              onClick={() => setShift(12)}
              className={`w-1/2 py-2 text-sm font-bold rounded-lg transition-all ${shift === 12 ? "bg-white shadow text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
            >
              12 Hours (Overtime)
            </button>
          </div>
        </div>

        {/* Headcount Slider */}
        <div>
          <div className="flex justify-between items-end mb-4">
            <label className="text-slate-900 font-bold text-sm uppercase tracking-wider">
              3. Required Headcount
            </label>
            <span className="text-2xl font-black text-red-600">
              {headcount}{" "}
              <span className="text-sm text-slate-500 font-medium">
                Workers
              </span>
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={headcount}
            onChange={(e) => setHeadcount(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
          />
          <div className="flex justify-between text-xs text-slate-400 font-bold mt-2">
            <span>1</span>
            <span>50</span>
            <span>100+</span>
          </div>
        </div>
      </div>

      {/* Result Footer */}
      <div className="bg-slate-50 border-t border-slate-200 p-6 md:p-8">
        <p className="text-slate-500 font-bold text-xs uppercase tracking-wider text-center mb-1">
          Estimated Monthly Budget
        </p>
        <h4 className="text-4xl font-black text-slate-900 text-center tracking-tight mb-6">
          ₹{estimatedMonthlyCost.toLocaleString("en-IN")}
        </h4>

        {/* CHANGED: Now uses Next.js Link and points to the correct B2B quote form */}
        <Link
          href="/for-companies/request-quote"
          className="block w-full bg-red-600 hover:bg-red-700 text-white text-center font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95"
        >
          Request Official Proposal &rarr;
        </Link>
        <p className="text-[10px] text-slate-400 text-center mt-4">
          *Estimates are for planning purposes only and exclude specific PF/ESIC
          compliances or service charges.
        </p>
      </div>
    </div>
  );
}
