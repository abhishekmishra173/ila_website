# ILA Solutions | Enterprise Workforce & Labour Management Platform

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer)

A premium, enterprise-grade B2B web platform developed for **Industrial Labour Associates (ILA)**. This application serves as a high-performance digital brochure, client acquisition portal, and secure administrative dashboard for providing ISO 9001:2015 certified workforce solutions across major industrial hubs in Maharashtra (Nashik, Sinnar, Chakan, and Pune).

🌐 **Live Website:** [www.ilasolutions.in](https://www.ilasolutions.in)

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Comprehensive Feature Set](#comprehensive-feature-set)
- [Tech Stack](#tech-stack)
- [Getting Started (Local Development)](#getting-started-local-development)
- [Environment Variables Setup](#environment-variables-setup)
- [SEO, Metadata & Business Growth](#seo-metadata--business-growth)
- [Launch & B2B Growth Operations](#launch--b2b-growth-operations)
- [Troubleshooting & Common Issues](#troubleshooting--common-issues)
- [Deployment Checklist] (#deployment-checklist)

---

## 🏢 About the Project

ILA Solutions requires a high-performance, SEO-optimized web presence to attract manufacturing giants while simultaneously processing incoming job applications from the workforce.

This platform bridges the gap between B2B client acquisition and B2C workforce recruitment. It features fully animated UI components, hyper-targeted local SEO, native browser translation compatibility, and a secure backend for data management, file uploads, and multi-recipient email notifications.

---

## ✨ Comprehensive Feature Set

### 1. Frontend (UI/UX & Accessibility)

- **Native Translation Support:** Built strictly with semantic HTML5 elements and UTF-8 encoding, ensuring perfect compatibility with browser translators for native languages like Hindi and Marathi.
- **Enterprise Animations:** Smooth, stagger-delayed entrance animations powered by `framer-motion` across the Services, Leadership, and Client pages.
- **Responsive Architecture:** 100% mobile-first design, optimized for HR Managers on desktops and laborers applying via mobile devices.

### 2. Secure Admin Dashboard (HQ Portal)

- **Dynamic Application Management:** A protected route for ILA management to review incoming B2B quotes and job applications.
- **Interactive Status Toggles:** Real-time database syncing that toggles application statuses (e.g., clicking the review icon updates the MongoDB `status` to 'reviewed' and turns the UI tick green).

### 3. Backend & Infrastructure

- **Cloudinary Buffer Streams:** Secure, server-side CV/Resume uploading directly to cloud storage without saving files to the local disk.
- **Multi-Recipient Email Engine:** Custom `nodemailer` configuration that instantly routes new leads and applications to multiple stakeholders simultaneously.
- **Form Security & Validation:** Google reCAPTCHA v3 integrated to block bot submissions, alongside API-level validation enforcing age constraints (18-40) and phone number formatting.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Database:** MongoDB & Mongoose
- **File Storage:** Cloudinary
- **Email Dispatch:** Nodemailer (Gmail SMTP via Google App Passwords)

---

## 🚀 Getting Started (Local Development)

### 1. Clone the repository & Install Dependencies

```bash
git clone [https://github.com/your-username/ila-associates.git](https://github.com/your-username/ila-associates.git)
cd ila-associates
npm install
```

### 2. Run the development server

```bash
npm run dev
```

_Open http://localhost:3000 in your browser to view the application._

### Environment Variables

Create a `.env.local` file in the root directory and add the following configuration. **Never commit this file to version control.**

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://<user>:<password>@cluster...

# Cloudinary Storage
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email Dispatch (Nodemailer)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your_16_character_google_app_password
SECONDARY_EMAIL=email1@gmail.com,email2@gmail.com,email3@gmail.com

# Google reCAPTCHA
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_public_site_key
RECAPTCHA_SECRET_KEY=your_secret_key

# Application Settings
NEXT_PUBLIC_BASE_URL=http://localhost:3000 # Use production domain on Vercel

# Admin Dashboard
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_secure_password
```

## 📈 SEO, Metadata & Business Growth

This platform is engineered to dominate local search results for industrial workforce queries in Maharashtra.

### 1. Global Metadata Architecture

Implemented via `src/app/layout.tsx`, the application uses a dynamic `template: "%s | ILA Solutions"` to guarantee brand consistency. It includes highly targeted keywords like _"industrial labour supply Sinnar"_ and _"statutory compliant workforce Maharashtra"_.

### 2. Strategic Sitemap (`sitemap.ts`)

The Next.js sitemap automatically generates search priorities based on business goals:

- **Priority 1.0:** Homepage
- **Priority 0.9:** B2B Services & Quote Request pages (Conversion focus)
- **Weekly Crawl Rates:** Ensures newly posted jobs or services are indexed immediately.

---

## 💼 Launch & B2B Growth Operations

Post-deployment strategies integrated into the project lifecycle to drive B2B client acquisition.

### 1. The "Day 1" Google Checklist

- **Google Search Console (GSC):** Submit `sitemap.xml` immediately upon deployment to force search indexing.
- **Google Analytics (GA4):** Track B2B user flow and conversion rates on the "Request Quote" page.
- **Google Business Profile:** Register the physical Nashik address and explicitly list service areas (Nashik, Sinnar, Chakan, Pune) to capture local "near me" searches.

### 2. B2B Authority Building

- **Publish Case Studies:** Document operational successes (e.g., scaling manpower for local auto ancillary plants) targeting keywords like _contract labour_ and _shift management_.
- **LinkedIn Networking:** Leverage the website as a digital brochure to connect directly with Plant Managers, HR Heads, and Operations Directors in the Maharashtra MIDC zones.
- **Directory Backlinks:** List the website on platforms like IndiaMART and TradeIndia to build domain authority.

### 3. Reputation & Compliance Management

- **Compliance Newsletter:** Utilize the platform to capture emails and distribute updates on Maharashtra labor laws, positioning the leadership team as strategic consultants.
- **Client Reviews:** Drive 5-star Google reviews highlighting "statutory compliance" and "reliability."

---

## ⚠️ Troubleshooting & Common Issues

### 1. Email Fails to Send (`535-5.7.8 Username and Password not accepted`)

- **Cause:** Google has blocked or revoked the SMTP App Password for security reasons.
- **Fix:** Go to Google Account Security → 2-Step Verification → App Passwords. Delete the old password, generate a new 16-character password, update the `EMAIL_PASS` in your `.env.local`, and **restart your development server**.

### 2. Console Warning: `WebSocket connection failed: Page entered Back-Forward Cache`

- **Cause:** This is a standard Next.js development warning when the browser restores a page from memory (bfcache), breaking the Hot Module Replacement (HMR) socket.
- **Fix:** Safely ignore. This only occurs in `npm run dev` and has absolutely zero impact on the production build or users.

## 🌍 Deployment Checklist

This project is fully optimized for **Vercel**.

1. Connect your GitHub repository to Vercel.
2. Navigate to **Project Settings > Environment Variables** in Vercel and paste all keys from your `.env.local` (ensure `NEXT_PUBLIC_BASE_URL` is set to your live domain).
3. Click **Deploy**.
4. Configure your custom domain (`www.ilasolutions.in`).

---

_Architected and Developed by Abhishek Mishra for Industrial Labour Associates. ISO 9001:2015 Certified._
