// src/app/page.tsx
"use client";

import Hero from "@/components/Hero";

const EXPERTISE = [
  {
    title: "Industrial Manpower Supply",
    description: "Delivering highly reliable, vetted workers to maintain uninterrupted production lines and fulfill your daily operational demands.",
  },
  {
    title: "Contract Labour Management",
    description: "End-to-end administration of contract workers, ensuring smooth integration, tracking, and full legal compliance on your site.",
  },
  {
    title: "Housekeeping Services",
    description: "Comprehensive facility cleaning and sanitation services matching strict industrial safety and material protocols.",
  },
  {
    title: "Production Support Services",
    description: "Assisting your core manufacturing processes with dedicated support personnel to boost efficiency and output.",
  },
  {
    title: "Material Handling Operations",
    description: "Expert staff for safe loading, unloading, and internal logistics to keep your supply chain moving seamlessly.",
  },
  {
    title: "Payroll & Statutory Compliance",
    description: "Flawless processing of wages, PF, ESIC, and other regulatory requirements to protect your enterprise from liabilities.",
  },
  {
    title: "Skilled & Technical Workforce Deployment",
    description: "Providing specialized technicians and trained operators tailored to your specific mechanical and industrial needs.",
  },
];

const TRUST_FACTORS = [
  { title: "100% Statutory Compliance", description: "Strict adherence to all government labour laws, eliminating legal risks." },
  { title: "Experienced Management Team", description: "Veteran supervisors seamlessly handle daily labour operations on your behalf." },
  { title: "Fast Deployment", description: "A robust roster allowing rapid scaling of your workforce during peak cycles." },
  { title: "Safety and Training Focus", description: "Rigorous safety briefings to minimize workplace hazards and accidents." },
  { title: "Transparent Payroll", description: "Accurate, timely wage distributions with detailed reporting for your records." },
  { title: "Customized Solutions", description: "Tailored staffing strategies designed specifically for your facility's unique needs." },
  { title: "Reliable Attendance", description: "Strict shift management ensures continuous coverage and minimizes absenteeism." },
  { title: "Dedicated Client Support", description: "A single point of contact providing rapid responses to daily operational needs." },
  { title: "Ethical Business Practices", description: "Total integrity, ensuring fair treatment of workers and transparent dealings." },
  { title: "Long-Term Partnership", description: "We invest in your business goals to become an integrated extension of your team." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />

      <div className="flex flex-col w-full">
        <section className="py-24 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
                Our Expertise
              </h2>
              <p className="text-lg text-slate-600 font-medium">
                Engineered to support seamless industrial processes and achieve your production targets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {EXPERTISE.map((item, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 flex flex-col group">
                  <div className="bg-red-50 text-red-700 w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900">Our Mission</h2>
                </div>
                <p className="text-lg text-slate-700 leading-relaxed font-medium">
                  To provide reliable, efficient, and compliant workforce solutions that contribute to our clients' growth while creating sustainable employment opportunities for workers.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900">Our Vision</h2>
                </div>
                <p className="text-lg text-slate-700 leading-relaxed font-medium">
                  To become India's most trusted manpower solutions partner by consistently delivering quality services, maintaining the highest standards of compliance, and fostering long-term client relationships.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-white">
                Why Industries Trust Us
              </h2>
              <div className="w-20 h-1 bg-red-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {TRUST_FACTORS.map((factor, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1 text-slate-100">{factor.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed font-medium">{factor.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
