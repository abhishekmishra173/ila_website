"use client";

import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function B2BQuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error" | "captcha_error"
  >("idle");
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPhoneError(null);
    setSubmitStatus("idle");

    if (!captchaToken) {
      setSubmitStatus("captcha_error");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const phoneNumber = formData.get("phoneNumber") as string;

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setPhoneError("Please enter a valid 10-digit phone number.");
      return;
    }

    setIsSubmitting(true);

    const data = {
      companyName: formData.get("companyName") as string,
      contactPerson: formData.get("contactPerson") as string,
      email: formData.get("email") as string,
      phoneNumber: phoneNumber,
      primaryService: formData.get("workerCategory") as string,
      workerCount: Number(formData.get("workerCount")),
      message: formData.get("message") as string,
      location: "General Inquiry",
      captchaToken: captchaToken,
    };

    try {
      const response = await fetch("/api/request-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        form.reset();
        setCaptchaToken(null);
        recaptchaRef.current?.reset();
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-10 rounded-xl shadow-lg border border-gray-100 max-w-3xl mx-auto mt-8"
    >
      {/* Status Banners */}
      {submitStatus === "success" && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-md text-center mb-6">
          <p className="text-emerald-700 font-bold">✅ Request Received!</p>
          <p className="text-emerald-600 text-sm">
            Our corporate team will contact you within 24 hours.
          </p>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-md text-center mb-6">
          <p className="text-red-700 font-bold">❌ Something went wrong.</p>
        </div>
      )}

      {submitStatus === "captcha_error" && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-md text-center mb-6">
          <p className="text-amber-800 font-bold">⚠️ Security Check Required</p>
          <p className="text-amber-700 text-sm">
            Please check the "I'm not a robot" box before submitting.
          </p>
        </div>
      )}

      <div className="space-y-6">
        {/* Company & Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              name="companyName"
              required
              placeholder="e.g., Jindal Saw Ltd."
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Contact Person *
            </label>
            <input
              type="text"
              name="contactPerson"
              required
              placeholder="Authorized Signatory / HR Manager"
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Official Email ID *
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="manager@company.com"
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phoneNumber"
              required
              placeholder="+91"
              onChange={() => setPhoneError(null)}
              className={`w-full px-4 py-3 rounded-md border  border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all ${phoneError ? "border-red-500 bg-red-50" : "border-gray-300 focus:ring-red-700"}`}
            />
            {phoneError && (
              <p className="mt-1 text-xs text-red-600 font-bold">
                {phoneError}
              </p>
            )}
          </div>
        </div>

        {/* Requirements Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Primary Service Required *
            </label>
            <select
              name="workerCategory"
              required
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 outline-none bg-white"
            >
              <option value="">Select Service...</option>
              <option value="Labour Supply">Labour Supply</option>
              <option value="Housekeeping">Housekeeping</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Loading">Loading / Unloading</option>
              <option value="Gardening">Industrial Gardening</option>
              <option value="Pilgar">Pilgar Operations</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Estimated Headcount
            </label>
            <input
              type="number"
              name="workerCount"
              placeholder="e.g., 20"
              min="1"
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Additional Requirements
          </label>
          <textarea
            name="message"
            rows={4}
            placeholder="Specify location and shift timings..."
            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 outline-none resize-none"
          ></textarea>
        </div>

        {/* The reCAPTCHA Checkbox */}
        <div className="pt-4 flex justify-center sm:justify-start">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
            onChange={(token) => setCaptchaToken(token)}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-md shadow-lg transition-all text-lg disabled:opacity-70"
        >
          {isSubmitting ? "Sending..." : "Request Official Quote"}
        </button>
      </div>
    </form>
  );
}
