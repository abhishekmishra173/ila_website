// src/components/Footer.tsx
"use strict";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Mission */}
          <div>
            <span className="text-3xl font-black tracking-tight text-white">
              ILA<span className="text-red-600">.</span>
            </span>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Leading supplier of hardworking, skilled and unskilled
              labour. ISO 9001:2015 Certified Company dedicated to achieving
              production targets and customer satisfaction.
            </p>
          </div>

          {/* Head Office (Nashik) */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm border-b border-slate-800 pb-2">
              Head Office
            </h4>
            <address className="not-italic text-sm text-slate-400 space-y-2">
              <p>21, Sangamitra Hsg. Society,</p>
              <p>Sanjay Gandhi Nagar, Upnagar,</p>
              <p>Nashik - 422006, Maharashtra</p>
            </address>
          </div>

          {/* Branch Office & Contact (Indore) */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm border-b border-slate-800 pb-2">
              Branch Office & Contact
            </h4>
            <address className="not-italic text-sm text-slate-400 space-y-2">
              <p>39/2, Ward No. 21 Sagore Kuti,</p>
              <p>Pithampur, Indore</p>
              <div className="pt-2 space-y-1">
                <p>
                  <span className="font-semibold text-slate-300">Mob:</span> +91
                  9881082777 / 9765559616
                </p>
                <p>
                  <span className="font-semibold text-slate-300">Email 1:</span>{" "}
                  nanda.industrial@gmail.com
                </p>
                <p>
                  <span className="font-semibold text-slate-300">Email 2:</span>{" "}
                  industrialabour@gmail.com
                </p>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Industrial Labour Associates. All
            Rights Reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link
              href="/for-companies/compliance"
              className="hover:text-slate-300 transition-colors"
            >
              Statutory Compliance
            </Link>
            <Link
              href="/for-companies/services"
              className="hover:text-slate-300 transition-colors"
            >
              Services
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
