// src/app/careers/clients/page.tsx
"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import { CLIENTS_LIST } from "@/constants/data"; // IMPORTING YOUR DATA

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const, // <--- THIS is the magic fix!
    },
  },
};

export default function ClientsPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-linear-to-r from-red-600 to-orange-500  pb-2">
            Our Elite Clients
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed">
            Trusted by industry leaders across Maharashtra to deliver
            uninterrupted, high-quality workforce solutions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* LOOPING THROUGH YOUR CONSTANTS HERE */}
          {CLIENTS_LIST.map((client, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-red-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
              {/* Ensure '.sector' and '.desc' match the property names in your data.ts file! */}
              <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-red-700 transition-colors pl-2">
                {client.name}
              </h3>
              <p className="text-slate-600 font-medium pl-2">
                {client.location}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
