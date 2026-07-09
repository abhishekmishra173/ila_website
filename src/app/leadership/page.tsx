// src/app/leadership/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LEADERSHIP_TEAM, LEADERSHIP_VALUES } from "@/constants/data";

// Framer motion variants for smooth scroll entrances
const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function LeadershipPage() {
  // We extract the SVGs into a local array so we can map them dynamically with your data!
  const valueIcons = [
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      key="icon-1"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      ></path>
    </svg>,
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      key="icon-2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      ></path>
    </svg>,
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      key="icon-3"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      ></path>
    </svg>,
  ];

  return (
    <div className="flex flex-col w-full bg-white">
      {/* 1. HERO HEADER - Fixed top padding for Navbar clearance */}
      <section className="pt-28 pb-16 lg:pt-36 sm:pb-24 bg-slate-50 border-b border-slate-200">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUpVariants}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500 pb-2">
            The Vision Behind ILA
          </h1>
          <p className="text-xl sm:text-2xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            Decades of industrial management expertise, driving operational
            excellence and absolute compliance for our partners.
          </p>
        </motion.div>
      </section>

      {/* 2. FOUNDER PROFILE(S) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {LEADERSHIP_TEAM.map((leader, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              className="bg-white p-8 sm:p-12 rounded-2xl shadow-lg border border-gray-100 max-w-3xl mx-auto relative overflow-hidden mb-12 last:mb-0"
            >
              {/* Decorative top accent line */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-slate-900 to-red-700"></div>

              <div className="text-center sm:text-left">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
                  {leader.name}
                </h2>
                <p className="text-lg sm:text-xl font-bold text-red-700 mb-4 uppercase tracking-wider">
                  {leader.role}
                </p>

                {/* LinkedIn Button */}
                {leader.linkedinUrl && (
                  <div className="mb-8 flex justify-center sm:justify-start">
                    <a
                      href={leader.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-bold text-slate-900 hover:text-blue-700 transition-colors group"
                    >
                      <svg
                        className="w-6 h-6 mr-2 text-slate-400 group-hover:text-blue-700 transition-colors"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                      Connect on LinkedIn
                    </a>
                  </div>
                )}

                {/* Dynamic Bio Paragraphs */}
                <div className="space-y-5 text-slate-600 text-base sm:text-lg leading-relaxed">
                  {leader.bio.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. DESK OF THE DIRECTORS (Blockquote) */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        {/* Abstract decorative background circle */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          <svg
            className="w-16 h-16 text-red-600 mx-auto mb-8 opacity-80"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <h2 className="text-3xl font-black text-white mb-8">
            From the Desk of the Directors
          </h2>
          <p className="text-2xl sm:text-3xl text-slate-300 font-medium leading-relaxed mb-10 italic">
            "{LEADERSHIP_TEAM[0]?.directorQuote}"
          </p>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </motion.div>
      </section>

      {/* 4. LEADERSHIP VALUES GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
          >
            {LEADERSHIP_VALUES.map((value, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariants}
                className="flex flex-col items-center"
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${idx === 1 ? "bg-slate-100 text-slate-800" : "bg-red-50 text-red-600"}`}
                >
                  {valueIcons[idx]}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="py-20 bg-slate-50 border-t border-slate-200 text-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUpVariants}
        >
          <h2 className="text-3xl font-black text-slate-900 mb-6">
            Ready to upgrade your workforce?
          </h2>
          <Link
            href="/for-companies/request-quote"
            className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-10 py-4 rounded-md shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Partner with our Leadership Team
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
