// src/components/CandidatePDF.tsx
import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

// Create styles for the PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    padding: 40,
    fontFamily: "Helvetica",
  },
  header: {
    borderBottom: "2pt solid #b91c1c", // ILA Red
    paddingBottom: 15,
    marginBottom: 20,
  },
  companyName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f172a",
  },
  tagline: {
    fontSize: 10,
    color: "#b91c1c",
    marginTop: 4,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 15,
    textAlign: "center",
    backgroundColor: "#f8fafc",
    padding: 8,
  },
  section: {
    marginBottom: 15,
  },
  row: {
    flexDirection: "row",
    borderBottom: "1pt solid #e2e8f0",
    paddingVertical: 8,
  },
  label: {
    width: "35%",
    fontSize: 11,
    color: "#64748b",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  value: {
    width: "65%",
    fontSize: 12,
    color: "#0f172a",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 9,
    borderTop: "1pt solid #e2e8f0",
    paddingTop: 10,
  },
});

// The actual PDF Component
export default function CandidatePDF({ application }: { application: any }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Brand Header */}
        <View style={styles.header}>
          <Text style={styles.companyName}>Industrial Labour Associates</Text>
          <Text style={styles.tagline}>Official Candidate Profile</Text>
        </View>

        <Text style={styles.title}>Candidate Information</Text>

        {/* Data Rows */}
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>
              {application.fullName || application.name || "N/A"}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Phone Number</Text>
            <Text style={styles.value}>{application.phoneNumber || "N/A"}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Age</Text>
            <Text style={styles.value}>{application.age || "N/A"} Years</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Skill Category</Text>
            <Text style={styles.value}>{application.skillLevel || "N/A"}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Preferred Location</Text>
            <Text style={styles.value}>
              {application.preferredLocation || "N/A"}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>Identity Verification (OCR)</Text>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.label}>Aadhaar Number</Text>
            <Text style={styles.value}>
              {application.extractedAadhaar || "Not Extracted"}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date of Birth</Text>
            <Text style={styles.value}>
              {application.extractedDOB || "Not Extracted"}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Application Date</Text>
            <Text style={styles.value}>
              {new Date(application.createdAt).toLocaleDateString()}
            </Text>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          This document is highly confidential and intended solely for the use
          of authorized B2B partners of Industrial Labour Associates.
        </Text>
      </Page>
    </Document>
  );
}

