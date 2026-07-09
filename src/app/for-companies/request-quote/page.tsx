"use client";

import { motion } from "framer-motion";
import QuoteRequestForm from "@/components/B2BQuoteForm"; // Assuming this is your component name

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-28 lg:pt-36 pb-20 px-4 sm:px-6 lg:px-8">
      {/* HEADER ANIMATION */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500  pb-2">
          Request Manpower Quote
        </h1>
        <p className="mt-4 text-lg text-slate-800 font-medium">
          Tell us your requirements and production targets. We will provide a
          customized manpower solution tailored to your operational needs.
        </p>
      </motion.div>

      {/* FORM ANIMATION WRAPPER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-3xl mx-auto"
      >
        <QuoteRequestForm />
      </motion.div>
    </main>
  );
}
