// src/components/Hero.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { COMPANY_STATS } from "@/constants/data";

export default function Hero() {
  return (
    <div className="relative bg-slate-50 overflow-hidden min-h-screen flex flex-col justify-between pt-24 sm:pt-32">
      {/* 1. ULTRA-SHARP WIDE ANGLE PHOTOGRAPHIC BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpeg"
          alt="Modern Industrial Workforce Environment"
          fill
          priority
          quality={100}
          className="object-cover object-center"
        />
        {/* POLISH: A sophisticated radial gradient overlay that highlights the center text without muddying the font */}
        <div className="absolute inset-0 bg-white/40 sm:bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.95)_0%,_rgba(255,255,255,0.4)_60%,_transparent_100%)]"></div>
      </div>

      {/* 2. MAIN HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex flex-col justify-center pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }} // FIXED: Opacity must be 0, not 50
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="block text-xl sm:text-2xl font-black text-red-700 tracking-widest uppercase mb-4">
              Industrial Labour Associates
            </span>

            {/* POLISH: Cleaned up invalid tailwind classes for a sharp, readable gradient */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.15] mt-2 text-center w-full mx-auto pb-2 text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-red-700">
              Your Trusted Partner for Skilled & Unskilled Manpower Solutions
            </h1>

            {/* POLISH: Reduced font weight slightly so it doesn't fight the main headline */}
            <p className="mt-6 text-lg sm:text-xl text-slate-700 font-medium sm:font-semibold max-w-2xl mx-auto leading-relaxed mb-10">
              Serving Manufacturing | Pharmaceuticals | Warehousing | Logistics
              | Engineering | Commercial Establishments
            </p>
          </motion.div>

          {/* Animated Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }} // Sped up the delay slightly for a snappier load
            className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6"
          >
            <Link
              href="/for-companies/request-quote"
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-[0_8px_20px_rgba(220,38,38,0.2)] hover:shadow-[0_12px_25px_rgba(220,38,38,0.4)] hover:-translate-y-1 transition-all duration-300 text-center"
            >
              Partner with Us (B2B)
            </Link>

            <Link
              href="/careers/apply"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-bold text-lg px-8 py-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
            >
              Apply for Jobs (B2C)
            </Link>
          </motion.div>
        </div>
      </div>

      {/* 3. DYNAMIC METRIC TRUST BANNER STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="relative z-10 bg-white/90 backdrop-blur-md border-t border-slate-200 py-10 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {COMPANY_STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col group">
                <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight group-hover:text-red-700 transition-colors duration-300">
                  {stat.value}
                </span>
                <span className="mt-2 text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
