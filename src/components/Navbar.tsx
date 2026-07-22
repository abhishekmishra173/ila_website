// src/components/Navbar.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";


export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // NEW: State to check if user has applied before
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // NEW: Check the browser's local storage when the Navbar loads
    if (typeof window !== "undefined") {
      const appliedFlag = localStorage.getItem("ila_has_applied");
      if (appliedFlag === "true") {
        setHasApplied(true);
      }
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/for-companies/services" },
    { name: "Compliance", href: "/for-companies/compliance" },
    { name: "Elite Clients", href: "/careers/clients" },
    { name: "Leadership", href: "/leadership" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white/30 hover:bg-white/60 backdrop-blur-lg border-b border-black/40"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex justify-between items-center h-16 lg:h-20 gap-4">
            {/* BRAND LOGO IDENTITY */}
            <Link
              href="/"
              className="flex items-center gap-3 group shrink-0 z-10"
              aria-label="Industrial Labour Associates Home"
            >
              <div className="relative flex items-center justify-center h-10 lg:h-14 w-auto bg-white/50 p-1.5 rounded-lg backdrop-blur-md shadow-sm border border-white/60">
                <Image
                  src="/images/ila_logo.jpg"
                  alt="Industrial Labour Associates Logo"
                  width={160}
                  height={90}
                  priority
                  className="object-contain h-full w-auto [clip-path:inset(3px)] group-hover:scale-105 transition-transform duration-300 ease-out"
                />
              </div>

              {/* DESKTOP TEXT */}
              <div className="hidden lg:flex flex-col border-l-2 border-slate-200 pl-4">
                <span className="text-xl font-black tracking-tight text-slate-900 leading-none group-hover:text-red-700 transition-colors duration-300">
                  ILA
                </span>
                <span className="text-[9px] font-bold text-red-700 mt-1 uppercase tracking-wider">
                  Workforce Solutions
                </span>
              </div>
            </Link>

            {/* MOBILE CENTERED TEXT */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:hidden flex flex-col items-center pointer-events-none whitespace-nowrap">
              <span className="text-xl font-black tracking-tight text-slate-900 leading-none">
                ILA
              </span>
              <span className="text-[9px] font-bold text-red-700 mt-1 uppercase tracking-wider">
                Workforce Solutions
              </span>
            </div>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-8 text-sm lg:text-base font-bold text-slate-800 whitespace-nowrap">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative transition-colors py-2 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text hover:text-transparent after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-gradient-to-r after:from-red-600 after:to-orange-500 after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* DESKTOP CTA BUTTONS */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-5 shrink-0">
              
              <Link
                href="/careers/apply"
                className="relative transition-colors py-2 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text hover:text-transparent after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-gradient-to-r after:from-red-600 after:to-orange-500 after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left text-sm lg:text-base font-extrabold"
              >
                Find a Job
              </Link>

              {/* CHANGED: Desktop Track Status is now conditionally rendered */}
              {hasApplied && (
                <Link
                  href="/track-status"
                  className="text-slate-800 hover:text-red-600 font-extrabold mx-4"
                >
                  Track Status
                </Link>
              )}

              <Link
                href="/for-companies/request-quote"
                className="text-xs sm:text-sm lg:text-base bg-red-700 hover:bg-red-800 text-white font-extrabold px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 rounded-md shadow-md transition-all text-center whitespace-nowrap active:scale-95"
              >
                Hire Manpower
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <div className="md:hidden flex items-center z-10">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md bg-white/50 border border-white/60 text-slate-900 hover:bg-white/80 transition-colors ml-1"
                aria-label="Toggle navigation menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE FULL-SCREEN MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col space-y-4 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-bold text-slate-800 hover:text-red-700 transition-colors py-2 border-b border-slate-100"
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-6 flex flex-col space-y-4">
                {/* CHANGED: Mobile Track Status is now conditionally rendered */}
                {hasApplied && (
                  <Link
                    href="/track-status"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full border-2 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 font-bold py-3.5 rounded-xl transition-all text-center flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-5 h-5 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      ></path>
                    </svg>
                    Track Application Status
                  </Link>
                )}

                <Link
                  href="/careers/apply"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3.5 rounded-xl transition-colors text-center shadow-sm"
                >
                  Apply for Jobs (B2C)
                </Link>
                <Link
                  href="/for-companies/request-quote"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-colors text-center"
                >
                  Partner with Us (B2B)
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
