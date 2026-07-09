// src/app/for-companies/services/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES_LIST } from "@/constants/data"; // IMPORTING YOUR NEW DATA

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* PAGE HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-orange-600 mb-6 tracking-tight">
            Our Operational Services
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed">
            We offer all types of labour and services at reasonable rates with
            guaranteed continuity in supply and service quality.
          </p>
        </motion.div>

        {/* INTERACTIVE SERVICES GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16"
        >
          {SERVICES_LIST.map((service, index) => {
            // Automatically generate the 01, 02, 03 formatting
            const serviceNumber = (index + 1).toString().padStart(2, "0");

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative group bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-start min-h-[260px]"
              >
                {/* Animated Red Top Border */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                {/* Large Background Watermark Number */}
                <div className="absolute -bottom-4 -right-2 text-9xl font-black text-slate-50 group-hover:text-red-50 transition-colors duration-500 select-none pointer-events-none z-0">
                  {serviceNumber}
                </div>

                {/* Card Content */}
                <div className="relative z-10 flex flex-col items-start h-full">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
                    <span className="text-xl font-black text-red-600 group-hover:text-white transition-colors duration-300">
                      {index + 1}
                    </span>
                  </div>

                  {/* Pulling the Title */}
                  <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-red-700 transition-colors duration-300 pr-4">
                    {service.title}
                  </h3>

                  {/* Pulling the Description */}
                  <p className="text-sm font-medium text-slate-500 leading-relaxed pr-2">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* BOTTOM CALL TO ACTION */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex justify-center"
        >
          <Link
            href="/for-companies/request-quote"
            className="inline-flex items-center justify-center bg-red-700 hover:bg-red-800 text-white font-black text-lg px-10 py-5 rounded-xl shadow-[0_8px_20px_rgba(220,38,38,0.2)] hover:shadow-[0_12px_25px_rgba(220,38,38,0.4)] transition-all duration-300 hover:-translate-y-1"
          >
            Request a Quote for Services
            <svg
              className="w-5 h-5 ml-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              ></path>
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
