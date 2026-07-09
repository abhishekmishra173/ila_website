// src/app/for-companies/compliance/page.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { COMPLIANCE_DATA } from "@/constants/data";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function CompliancePage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              ></path>
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500  pb-2">
            100% Statutory Compliance
          </h1>
          <p className="text-lg text-slate-600 font-medium">
            We take complete legal responsibility for all our associates,
            ensuring our clients operate with zero risk and total peace of mind.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
        >
          {COMPLIANCE_DATA.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex items-center justify-between hover:border-green-500 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-2 h-12 bg-green-500 rounded-full group-hover:bg-red-600 transition-colors"></div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Registration
                  </p>
                  <h3 className="text-lg font-black text-slate-900">
                    {item.name}
                  </h3>
                </div>
              </div>
              <div className="bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
                <p className="text-sm font-mono font-bold text-slate-700">
                  {item.value}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
