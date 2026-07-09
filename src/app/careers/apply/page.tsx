"use client";

import { motion } from "framer-motion";
import JobApplicationForm from "@/components/JobApplicationForm";

export default function ApplyPage() {
  return (
    // FIX RETAINED: pt-28 lg:pt-36 pushes content safely below the navbar
    <main className="min-h-screen bg-slate-50 pt-28 lg:pt-36 pb-20 px-4 sm:px-6 lg:px-8">
      {/* HEADER ANIMATION */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent pb-2">
          Join Our Workforce
        </h1>
        <p className="mt-4 text-lg text-slate-800 font-medium">
          Apply today and get placed with leading industrial giants. Fill out
          the form below and our team will get in touch with you shortly.
        </p>
      </motion.div>

      {/* FORM ANIMATION WRAPPER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-3xl mx-auto"
      >
        <JobApplicationForm />
      </motion.div>
    </main>
  );
}
