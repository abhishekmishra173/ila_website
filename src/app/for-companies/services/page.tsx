// src/app/for-companies/services/page.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { SERVICES_LIST } from "@/constants/data";
import CostEstimator from "@/components/CostEstimator";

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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20"
        >
          {SERVICES_LIST.map((service, index) => {
            const serviceNumber = (index + 1).toString().padStart(2, "0");

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative group bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-start min-h-[260px]"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <div className="absolute -bottom-4 -right-2 text-9xl font-black text-slate-50 group-hover:text-red-50 transition-colors duration-500 select-none pointer-events-none z-0">
                  {serviceNumber}
                </div>
                <div className="relative z-10 flex flex-col items-start h-full">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
                    <span className="text-xl font-black text-red-600 group-hover:text-white transition-colors duration-300">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-red-700 transition-colors duration-300 pr-4">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 leading-relaxed pr-2">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* COST ESTIMATOR SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="bg-slate-900 rounded-3xl p-6 sm:p-10 lg:p-14 mb-10 shadow-2xl flex flex-col lg:flex-row items-center gap-12"
        >
          {/* Left Side: Marketing Text */}
          <div className="lg:w-1/2 text-white">
            <h2 className="text-3xl lg:text-4xl font-black mb-6 leading-tight">
              Calculate Your <span className="text-red-500">ROI</span>{" "}
              Instantly.
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed pr-4">
              Stop guessing your labor costs. Use our interactive manpower
              estimator to get a rough idea of your monthly budget based on
              real-time market rates for factory workers.
            </p>
            <ul className="space-y-5 text-slate-300 font-medium">
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 shrink-0">
                  ✓
                </div>
                Transparent daily base rates
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 shrink-0">
                  ✓
                </div>
                Overtime shift calculations built-in
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 shrink-0">
                  ✓
                </div>
                Zero hidden fees in the initial estimate
              </li>
            </ul>
          </div>

          {/* Right Side: The Interactive Component */}
          <div className="lg:w-1/2 w-full">
            <CostEstimator />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
