// src/app/ila-hq-portal/DashboardClient.tsx
"use client";
import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ExportButton from "@/components/ExportButton";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { PDFDownloadLink } from "@react-pdf/renderer";
import CandidatePDF from "@/components/CandidatePDF";
const KANBAN_STAGES = ["New", "Quote Sent", "Contract Signed", "Deployed"];

export default function DashboardClient({
  initialQuotes,
  initialApps,
}: {
  initialQuotes: any[];
  initialApps: any[];
}) {
  // FIX 1: Prevent Recharts hydration mismatch by checking if component is mounted
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [quotes, setQuotes] = useState(initialQuotes || []);
  const [apps, setApps] = useState(initialApps || []);

  const [searchTerm, setSearchTerm] = useState("");
  const [skillFilter, setSkillFilter] = useState("All");
  const [appStatusFilter, setAppStatusFilter] = useState("All");

  const [deleteTarget, setDeleteTarget] = useState<{
    type: "quote" | "app";
    id: string;
    name: string;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Safely count 'New' items, defaulting to New if status is missing
  const newQuotesCount = quotes.filter((q) => q.status === "New" || !q.status).length;
  const newAppsCount = apps.filter((a) => a.status === "New" || !a.status).length;

  // --- DRAG AND DROP HANDLERS ---
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("quoteId", id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); 
  };

  const handleDrop = async (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    const quoteId = e.dataTransfer.getData("quoteId");
    if (!quoteId) return;

    // 1. Optimistic UI Update (Instant snap)
    setQuotes((prev) =>
      prev.map((q) => (q._id === quoteId ? { ...q, status: newStatus } : q))
    );

    // 2. Background API Call (FIX 2: encodeURIComponent handles spaces in "Quote Sent")
    try {
      await fetch(`/api/update-status?type=quote&id=${quoteId}&status=${encodeURIComponent(newStatus)}`, { 
        method: "PATCH" 
      });
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  // Mark Job App as Reviewed
  const markAppAsReviewed = async (id: string) => {
    setApps(apps.map((a) => (a._id === id ? { ...a, status: "Reviewed" } : a)));
    try {
      await fetch(`/api/update-status?type=app&id=${id}&status=Reviewed`, { method: "PATCH" });
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  // Delete Record
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(
        `/api/delete-record?type=${deleteTarget.type}&id=${deleteTarget.id}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        if (deleteTarget.type === "quote")
          setQuotes(quotes.filter((q) => q._id !== deleteTarget.id));
        else setApps(apps.filter((a) => a._id !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } catch (error) {
      console.error("Failed to delete", error);
    } finally {
      setIsDeleting(false);
    }
  };

  // FIX 3: Bulletproof Search Filters (prevents crash if old data is missing a name)
  const filteredQuotes = quotes.filter((q) => {
    const company = q.companyName || "";
    const contact = q.contactPerson || q.name || "";
    const term = searchTerm.toLowerCase();
    return company.toLowerCase().includes(term) || contact.toLowerCase().includes(term);
  });

  const filteredApps = apps.filter((a) => {
    const name = a.fullName || a.name || "";
    const phone = a.phoneNumber || "";
    const term = searchTerm.toLowerCase();
    
    const matchesSearch = name.toLowerCase().includes(term) || phone.includes(term);
    const matchesSkill = skillFilter === "All" || a.skillLevel === skillFilter;
    const matchesStatus = appStatusFilter === "All" || a.status === appStatusFilter;
    
    return matchesSearch && matchesSkill && matchesStatus;
  });

  // Analytics Data
  const skillData = [
    { name: 'Skilled', value: apps.filter(a => a.skillLevel === 'Skilled').length },
    { name: 'Unskilled', value: apps.filter(a => a.skillLevel === 'Unskilled').length },
    { name: 'Housekeeping', value: apps.filter(a => a.skillLevel === 'Housekeeping').length },
  ].filter(d => d.value > 0);
  
  const PIE_COLORS = ['#0f172a', '#b91c1c', '#f59e0b']; 

  const overviewData = [
    { name: 'Quotes', New: quotes.filter(q => q.status === 'New' || !q.status).length, Reviewed: quotes.filter(q => q.status !== 'New' && q.status).length },
    { name: 'Apps', New: apps.filter(a => a.status === 'New' || !a.status).length, Reviewed: apps.filter(a => a.status === 'Reviewed').length },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-10 pt-28 lg:pt-36 relative">
      <div className="max-w-[1600px] mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black tracking-tight mb-4 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent pb-2">
              🔒 ILA HQ Secure Portal
            </h1>
            <p className="text-slate-500 font-medium mt-0 ml-8">
              Management console for incoming B2B inquiries and candidate applications.
            </p>
          </div>
          <a href="/" className="text-red-700 font-bold hover:cursor-pointer transition-all">
            &larr; Back to Site
          </a>
        </div>

        {/* Analytics & Filters Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            {/* Pie Chart */}
            <div className="h-48 flex flex-col items-center">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider w-full text-center mb-2">Workforce Skills</h3>
              {isMounted && skillData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart margin={{ bottom: 15 }}>
                    <Pie data={skillData} cx="50%" cy="45%" innerRadius={40} outerRadius={65} paddingAngle={5} dataKey="value">
                      {skillData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={30} iconType="circle" wrapperStyle={{ paddingTop: "20px" }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-slate-400 text-sm mt-10">No data available</p>
              )}
            </div>

            {/* Bar Chart */}
            <div className="h-48 flex flex-col items-center">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider w-full text-center mb-2">Pipeline Overview</h3>
              {isMounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={overviewData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{fontSize: 12}} />
                    <YAxis allowDecimals={false} tick={{fontSize: 12}} />
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ paddingTop: "10px" }}/>
                    <Bar dataKey="New" fill="#b91c1c" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Reviewed" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Search & Filters */}
          <div className="bg-slate-900 p-6 rounded-xl shadow-md border border-slate-800 flex flex-col justify-center space-y-4">
            <h3 className="text-white font-bold text-lg mb-2">🔍 Live Filters</h3>
            <input 
              type="text" 
              placeholder="Search by name, company, or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-red-500 transition-all"
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-400 text-xs font-bold uppercase block mb-1">Skill (Apps)</label>
                <select value={skillFilter} onChange={(e) => setSkillFilter(e.target.value)} className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-lg px-3 py-2.5 focus:outline-none cursor-pointer">
                  <option value="All">All Skills</option>
                  <option value="Skilled">Skilled</option>
                  <option value="Unskilled">Unskilled</option>
                  <option value="Housekeeping">Housekeeping</option>
                </select>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-bold uppercase block mb-1">Status (Apps)</label>
                <select value={appStatusFilter} onChange={(e) => setAppStatusFilter(e.target.value)} className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-lg px-3 py-2.5 focus:outline-none cursor-pointer">
                  <option value="All">All Status</option>
                  <option value="New">New</option>
                  <option value="Reviewed">Reviewed</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* --- FULL WIDTH B2B KANBAN BOARD --- */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col">
          <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white flex items-center">
              🏢 B2B Lead Pipeline
              {newQuotesCount > 0 && (
                <span className="ml-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-black">
                  {newQuotesCount} New
                </span>
              )}
            </h2>
            <ExportButton type="quotes" label="Export Quotes" />
          </div>

          <div className="p-6 bg-slate-100 overflow-x-auto">
            <div className="flex gap-4 min-w-[1100px]">
              {KANBAN_STAGES.map((stage) => {
                // Safely map older "Reviewed" quotes into the "Quote Sent" column
                const stageQuotes = filteredQuotes.filter((q) => {
                  const safeStatus = q.status || "New"; 
                  return safeStatus === stage || (safeStatus === "Reviewed" && stage === "Quote Sent");
                });

                return (
                  <div 
                    key={stage} 
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, stage)}
                    className="flex-1 bg-slate-200/50 rounded-xl border border-slate-300 flex flex-col h-[500px]"
                  >
                    {/* Column Header */}
                    <div className="p-3 border-b border-slate-300 bg-slate-200 font-bold text-slate-800 flex justify-between items-center rounded-t-xl">
                      {stage}
                      <span className="bg-white px-2 py-0.5 rounded-full text-xs text-slate-500 shadow-sm">
                        {stageQuotes.length}
                      </span>
                    </div>

                    {/* Column Body (Scrollable) */}
                    <div className="p-3 flex-1 overflow-y-auto space-y-3">
                      <AnimatePresence>
                        {stageQuotes.map((quote) => (
                          <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            key={quote._id}
                            draggable={true} // Explicit boolean for HTML5 dragging
                            onDragStart={(e: any) => handleDragStart(e, quote._id)}
                            className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-shadow relative group"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-black text-slate-900 text-sm">{quote.companyName || "Unknown Company"}</h3>
                              <button
                                onClick={() => setDeleteTarget({ type: "quote", id: quote._id, name: quote.companyName || "this quote" })}
                                className="text-slate-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                            </div>
                            <div className="text-xs text-slate-600 space-y-1">
                              <p><span className="font-bold text-slate-400">Contact:</span> {quote.contactPerson || quote.name || "N/A"}</p>
                              <p><span className="font-bold text-slate-400">Phone:</span> {quote.phoneNumber || quote.phone || "N/A"}</p>
                              <p><span className="font-bold text-slate-400">Service:</span> <span className="bg-red-50 text-red-700 px-1 py-0.5 rounded">{quote.primaryService || "General"}</span></p>
                              <p className="text-[10px] text-slate-400 mt-2 block border-t pt-1 border-slate-100">{new Date(quote.createdAt).toLocaleDateString()}</p>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* --- FULL WIDTH JOB APPLICATIONS GRID --- */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col">
          <div className="bg-red-700 p-4 border-b border-red-800 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white flex items-center">
              👷‍♂️ Job Applications
              {newAppsCount > 0 && (
                <span className="ml-3 bg-white text-red-700 text-xs px-2 py-1 rounded-full font-black">
                  {newAppsCount} New
                </span>
              )}
            </h2>
            <ExportButton type="jobs" label="Export Jobs" />
          </div>

          <div className="p-6 bg-slate-50">
            {filteredApps.length === 0 ? (
              <p className="text-slate-500 text-center py-8 font-medium">No applications match your search filters.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredApps.map((app: any) => {
                  const isReviewed = app.status === "Reviewed";
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={app._id}
                      className={`p-5 rounded-xl border flex flex-col transition-all ${isReviewed ? "bg-slate-100 border-slate-200 opacity-70 grayscale-[20%]" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}
                    >
                      <div className="flex justify-between items-start border-b border-slate-200 pb-3 mb-3">
                        <div className="flex items-center gap-3">
                          <h3
                            className={`font-black text-lg ${isReviewed ? "text-slate-600 line-through" : "text-slate-900"}`}
                          >
                            {app.fullName || app.name || "Unknown"}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1">
                          {!isReviewed && (
                            <button
                              onClick={() => markAppAsReviewed(app._id)}
                              className="text-slate-400 hover:text-green-600 hover:bg-green-50 p-1 rounded transition-all"
                              title="Mark as Reviewed"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </button>
                          )}
                          <button
                            onClick={() =>
                              setDeleteTarget({
                                type: "app",
                                id: app._id,
                                name: app.fullName || "this application",
                              })
                            }
                            className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1 rounded transition-all"
                            title="Delete"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-slate-700 mb-5 flex-grow">
                        <p>
                          <span className="font-bold text-slate-900 block uppercase text-[10px] text-slate-500">
                            Phone
                          </span>{" "}
                          {app.phoneNumber || "N/A"}
                        </p>
                        <p>
                          <span className="font-bold text-slate-900 block uppercase text-[10px] text-slate-500">
                            Skill
                          </span>{" "}
                          {app.skillLevel || "N/A"}
                        </p>
                        <p className="col-span-2">
                          <span className="font-bold text-slate-900 block uppercase text-[10px] text-slate-500">
                            Location
                          </span>{" "}
                          {app.preferredLocation || "N/A"}
                        </p>

                        <div className="col-span-2 mt-1 pt-2 border-t border-slate-200 space-y-1">
                          <p>
                            <span className="font-bold text-slate-900 block uppercase text-[10px] text-slate-500">
                              Identity (OCR)
                            </span>{" "}
                            <span className="text-red-600 font-mono text-[10px] font-bold bg-red-50 px-1 py-0.5 rounded">
                              {app.extractedAadhaar || "[Redacted]"}
                            </span>
                          </p>
                          <p>
                            <span className="font-bold text-slate-900 block uppercase text-[10px] text-slate-500">
                              DOB
                            </span>{" "}
                            {app.extractedDOB || "Not Found"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 w-full mt-2">
                        {/* Button 1: Original CV View */}
                        {app.resumeUrl ? (
                          <a
                            href={app.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex-1 flex justify-center items-center font-bold py-2 rounded-lg text-xs transition-colors shadow-sm ${isReviewed ? "bg-slate-400 hover:bg-slate-500 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`}
                          >
                            Open Original
                          </a>
                        ) : (
                          <div className="flex-1 text-center bg-red-50 text-red-600 border border-red-100 font-bold py-2 rounded-lg text-[10px] flex items-center justify-center">
                            ❌ No File
                          </div>
                        )}

                        {/* Button 2: The New Generated PDF Profile */}
                        {isMounted && (
                          <PDFDownloadLink
                            document={<CandidatePDF application={app} />}
                            fileName={`ILA_Profile_${app.fullName?.replace(/\s+/g, "_") || "Candidate"}.pdf`}
                            className="flex-1 flex justify-center items-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg text-[10px] transition-colors shadow-sm"
                          >
                            {({ loading }) =>
                              loading ? "Generating..." : "Download PDF"
                            }
                          </PDFDownloadLink>
                        )}
                        {/* NEW: Free WhatsApp Direct Message Button */}
                        <a
                          href={`https://wa.me/91${app.phoneNumber}?text=${encodeURIComponent(`Hello ${app.fullName}, this is ILA Workforce Solutions. We have reviewed your profile!`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex justify-center items-center bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold py-2 rounded-lg text-[10px] transition-colors shadow-sm"
                          title="Message on WhatsApp"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* CONFIRMATION MODAL */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setDeleteTarget(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 overflow-hidden border border-slate-100 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">Delete Record?</h3>
              <p className="text-slate-500 text-sm mb-6">Are you sure you want to permanently delete <strong className="text-slate-800">{deleteTarget.name}</strong>?</p>
              <div className="flex gap-3 w-full">
                <button onClick={() => setDeleteTarget(null)} disabled={isDeleting} className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition-colors">Cancel</button>
                <button onClick={confirmDelete} disabled={isDeleting} className="w-1/2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors flex justify-center items-center">{isDeleting ? "Deleting..." : "Yes, Delete"}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}