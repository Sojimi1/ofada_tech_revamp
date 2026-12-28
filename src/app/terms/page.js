import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <p className="text-xs text-slate-500">
        <Link href="/" className="hover:text-brand-sky">Home</Link> &gt; Terms of Use
      </p>
      <h1 className="text-3xl font-extrabold text-brand-navy">Terms of Use</h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        Welcome to the official website of Ofada Technical School Ltd. (www.ofadatech.ng). All curriculum descriptions, academic calendars, and institutional materials published on this site are provided for informational and admission purposes.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        Programme schedules, intake dates, and workshop requirements are subject to periodic updates by the school management in line with national TVET standards.
      </p>
    </div>
  );
}
