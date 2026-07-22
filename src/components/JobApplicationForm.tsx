"use client";

import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function JobApplicationForm() {
  // UPDATED: Changed from a single File to an array of Files to support multiple uploads
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // SEPARATED ERROR STATES
  const [fileError, setFileError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error" | "captcha_error"
  >("idle");

  // The Security Token State and Ref
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      // UPDATED: Store all dropped files in the array
      setFiles(Array.from(e.dataTransfer.files));
      setFileError(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      // UPDATED: Store all selected files in the array
      setFiles(Array.from(e.target.files));
      setFileError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Clear previous errors on new submission attempt
    setPhoneError(null);
    setFileError(null);
    setSubmitStatus("idle");

    // Stop the user if they didn't check the box
    if (!captchaToken) {
      setSubmitStatus("captcha_error");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const phoneNumber = formData.get("phoneNumber") as string;

    // 1. Validate Phone First
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setPhoneError("Please enter a valid 10-digit phone number.");
      return; // Stop submission
    }

    // 2. Validate File Second
    if (files.length === 0) {
      setFileError("A CV or Aadhaar document is strictly required to apply.");
      return; // Stop submission
    }

    setIsSubmitting(true);

    // UPDATED: Append all selected files to the formData
    files.forEach((file) => {
      formData.append("file", file);
    });

    // Attach the captcha token alongside the file
    formData.append("captchaToken", captchaToken);

    try {
      const response = await fetch("/api/submit-application", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        localStorage.setItem("ila_has_applied", "true");
        setSubmitStatus("success");
        (e.target as HTMLFormElement).reset();

        // UPDATED: Clear the files array
        setFiles([]);

        // Reset the captcha checkbox after success
        setCaptchaToken(null);
        recaptchaRef.current?.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Submission failed", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-10 rounded-xl shadow-lg border border-gray-100 max-w-2xl mx-auto mt-8"
    >
      <div className="space-y-6">
        {/* Status Banners */}
        {submitStatus === "success" && (
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-md text-center">
            <p className="text-emerald-700 font-bold">
              ✅ Application Received!
            </p>
            <p className="text-emerald-600 text-sm mt-1">
              We will contact you soon.
            </p>
          </div>
        )}
        {submitStatus === "error" && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-md text-center">
            <p className="text-red-700 font-bold">❌ Something went wrong.</p>
            <p className="text-red-600 text-sm mt-1">
              Please try submitting again.
            </p>
          </div>
        )}
        {/* Captcha Error Banner */}
        {submitStatus === "captcha_error" && (
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-md text-center">
            <p className="text-amber-800 font-bold">
              ⚠️ Security Check Required
            </p>
            <p className="text-amber-700 text-sm mt-1">
              Please verify you are human before uploading.
            </p>
          </div>
        )}

        {/* Basic Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              required
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all"
            />
          </div>
          {/* AGE INPUT FIELD */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Age *
            </label>
            <input
              type="number"
              name="age"
              min="18"
              max="40"
              required
              placeholder="Must be 18-40"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-red-700 focus:ring-2 focus:ring-red-700 outline-none transition-all"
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
              className={`w-full px-4 py-3 rounded-md border outline-none transition-all ${
                phoneError
                  ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-600 focus:border-red-600"
                  : "border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700"
              }`}
              onChange={() => setPhoneError(null)}
            />
            {phoneError && (
              <p className="mt-1 text-sm text-red-600 font-semibold">
                {phoneError}
              </p>
            )}
          </div>
        </div>

        {/* Work Preferences */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Skill Level *
            </label>
            <select
              name="skillLevel"
              required
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all bg-white"
            >
              <option value="">Select your skill...</option>
              <option value="skilled">Skilled Labour</option>
              <option value="unskilled">Unskilled Labour</option>
              <option value="housekeeping">Housekeeping / Sanitation</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Preferred Location *
            </label>
            <select
              name="preferredLocation"
              required
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all bg-white"
            >
              <option value="nashik">Nashik City</option>
              <option value="sinnar">Sinnar, MIDC</option>
              <option value="pithampur">Pithampur, Indore</option>
            </select>
          </div>
        </div>

        {/* Drag and Drop CV Upload Zone */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Upload CV or Aadhaar *
          </label>

          {/* NEW INSTRUCTION BOX */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-3 rounded-r-md">
            <p className="text-sm text-slate-700">
              <strong>Important Instructions:</strong>
              <br />• <strong>If uploading Aadhaar Card:</strong> You must
              upload <strong>BOTH</strong> the Front and Back photos. You can
              select multiple images at once.
              <br />• <strong>If uploading CV/Resume:</strong> A single PDF or
              Word document is sufficient.
            </p>
          </div>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`mt-1 flex justify-center px-6 pt-8 pb-8 border-2 border-dashed rounded-lg transition-colors cursor-pointer relative 
              ${isDragging ? "border-red-600 bg-red-50" : "border-gray-300 hover:border-red-500 bg-slate-50"}
              ${fileError ? "border-red-500 bg-red-50" : ""}
            `}
          >
            <div className="space-y-2 text-center">
              <svg
                className={`mx-auto h-12 w-12 ${fileError ? "text-red-500" : "text-gray-400"}`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex text-sm text-gray-600 justify-center">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-transparent rounded-md font-bold text-red-700 hover:text-red-800 focus-within:outline-none px-1"
                >
                  <span>Upload a document</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    multiple // UPDATED: Allows selecting multiple files
                    className="sr-only"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">
                {/* UPDATED: Dynamically list all attached file names */}
                {files.length > 0 ? (
                  <span className="font-bold text-green-700 break-all">
                    ✓ {files.map((f) => f.name).join(", ")} attached
                  </span>
                ) : (
                  "PDF, DOCX, or Images up to 5MB (Select multiple for Aadhaar)"
                )}
              </p>
            </div>
          </div>
          {fileError && (
            <p className="mt-2 text-sm text-red-600 font-semibold">
              {fileError}
            </p>
          )}
        </div>

        {/* The reCAPTCHA Checkbox directly above the submit button */}
        <div className="pt-2 flex justify-center sm:justify-start">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
            onChange={(token) => setCaptchaToken(token)}
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 px-8 rounded-md shadow-lg transition-all duration-200 text-lg disabled:opacity-70 flex justify-center items-center"
          >
            {isSubmitting ? "Uploading Application..." : "Submit Application"}
          </button>
        </div>
      </div>
    </form>
  );
}
