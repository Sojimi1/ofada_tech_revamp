import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <p className="text-xs text-slate-500">
        <Link href="/" className="hover:text-brand-sky">Home</Link> &gt; Privacy Policy
      </p>
      <h1 className="text-3xl font-extrabold text-brand-navy">Privacy Policy</h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        Ofada Technical School Ltd. respects the privacy of prospective students, current trainees, parents, and website visitors. Personal information submitted through our admission and enquiry forms (such as names, phone numbers, email addresses, and academic records) is used strictly for admission processing, academic administration, and official communication.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        We do not sell or lease applicant data to third parties. For questions regarding your records, contact{" "}
        <a href="mailto:enquires@ofadatech.ng" className="text-brand-sky font-semibold">
          enquires@ofadatech.ng
        </a>.
      </p>
    </div>
  );
}
