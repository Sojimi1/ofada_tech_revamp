"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Calendar,
  FileCheck2,
  ArrowRight,
  Phone,
  Send,
} from "lucide-react";
import {
  PROGRAMMES,
  ADMISSION_DATES,
  ADMISSION_FAQS,
  SCHOOL_INFO,
} from "@/Data/Data";
import Faq from "../Components/Faq";

export default function AdmissionsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    programme: PROGRAMMES[0].slug,
    category: "Full-Time Programme",
    educationLevel: "SSCE / WAEC / NECO",
    address: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const steps = [
    {
      num: "01",
      title: "Complete Application",
      desc: "Fill out the online application form below or pick up a physical form on campus.",
    },
    {
      num: "02",
      title: "Submit Documents",
      desc: "Provide copies of your birth certificate, passport photos, and academic credentials.",
    },
    {
      num: "03",
      title: "Application Fee",
      desc: "Complete application processing via the school's official designated account.",
    },
    {
      num: "04",
      title: "Screening & Interview",
      desc: "Attend a brief orientation and practical aptitude interaction with department heads.",
    },
    {
      num: "05",
      title: "Admission & Registration",
      desc: "Receive your official admission letter and proceed with workshop registration.",
    },
  ];

  const requiredDocs = [
    "Completed Application Form (Online or Physical)",
    "Birth Certificate or Statutory Age Declaration",
    "Recent Passport Photographs (2 Copies)",
    "Previous School Result or Leaving Certificate (JSS3 / SSCE)",
    "Basic Medical / Health Information Form",
    "Parent / Guardian Contact Details (for applicants under 18)",
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; Admissions
          </p>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-amber text-brand-navy text-xs font-extrabold uppercase tracking-wider">
              Admissions Open
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              Your Future Starts Here.
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Join Ofada Technical School Ltd. and gain hands-on technical skills, industry mentorship, and real certification for employment or entrepreneurship.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="#apply-form"
                className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
              >
                <span>Start Online Application</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-amber" />
                <span>Call Admissions: {SCHOOL_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 5-Step How to Apply Timeline */}
      <section className="py-16 bg-brand-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
              Simple Admission Process
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
              How to Apply in 5 Easy Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map((s) => (
              <div
                key={s.num}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-extrabold bg-brand-navy text-brand-amber px-3 py-1 rounded-lg mb-4">
                    Step {s.num}
                  </span>
                  <h3 className="font-bold text-base text-brand-navy mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Dates, Eligibility & Required Documents */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Important Dates & Categories */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-brand-light p-6 sm:p-8 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-2 text-brand-navy font-extrabold text-xl mb-5">
                <Calendar className="w-5 h-5 text-brand-sky" />
                <h2>2026 Academic & Intake Calendar</h2>
              </div>
              <div className="divide-y divide-slate-200">
                {ADMISSION_DATES.map((d, i) => (
                  <div key={i} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-sm text-brand-navy">{d.stage}</p>
                      <p className="text-xs text-slate-600">{d.date}</p>
                    </div>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                        d.status === "Open Now"
                          ? "bg-green-100 text-green-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {d.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-navy text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="font-extrabold text-xl text-brand-amber mb-4">
                Study Modes & Admission Categories
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                  <span><strong>Full-Time Programmes:</strong> Monday – Friday (8:00 AM – 4:00 PM)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                  <span><strong>Part-Time / Weekend Programmes:</strong> Saturdays (8:00 AM – 12:00 PM)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                  <span><strong>Short Intensive Courses:</strong> 4–12 Week Holiday & Executive Bootcamps</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                  <span><strong>Sponsored / TVET Partnerships:</strong> Corporate & Government Youth Cohorts</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Required Documents & Who Can Apply */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 text-brand-navy font-extrabold text-xl mb-5">
                <FileCheck2 className="w-5 h-5 text-brand-sky" />
                <h2>Required Documents Checklist</h2>
              </div>
              <ul className="space-y-3">
                {requiredDocs.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-1" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50/70 p-6 sm:p-8 rounded-2xl border border-blue-100">
              <h3 className="font-extrabold text-xl text-brand-navy mb-3">
                Who Can Apply?
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li>• Secondary school leavers (JSS3, SSCE, WAEC, NECO, NABTEB)</li>
                <li>• Young adults seeking practical, job-ready vocational skills</li>
                <li>• Graduates and career-changers transitioning into tech, energy, or trades</li>
                <li>• Entrepreneurs looking to master production or technical craftsmanship</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Online Application Form */}
      <section id="apply-form" className="py-16 bg-brand-light border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Online Admission Portal
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-1">
                Submit Your Application
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Complete the form below and our Admissions Office will contact you within 24 hours with your screening schedule and fee breakdown.
              </p>
            </div>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                <h3 className="text-xl font-extrabold text-brand-navy">
                  Application Received Successfully!
                </h3>
                <p className="text-sm text-slate-700 max-w-md mx-auto">
                  Thank you, <strong>{formData.fullName}</strong>. Our Admissions Team has logged your interest in{" "}
                  <strong>
                    {PROGRAMMES.find((p) => p.slug === formData.programme)?.title}
                  </strong>{" "}
                  and will reach out via <strong>{formData.phone}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-brand-sky hover:underline"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Adebayo Oluwaseun"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="e.g. +234 803 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Select Programme / Department *
                    </label>
                    <select
                      value={formData.programme}
                      onChange={(e) =>
                        setFormData({ ...formData, programme: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-sky"
                    >
                      {PROGRAMMES.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Study Mode *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-sky"
                    >
                      <option>Full-Time Programme</option>
                      <option>Part-Time / Weekend Programme</option>
                      <option>Short Intensive Course</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Highest Education Level
                    </label>
                    <select
                      value={formData.educationLevel}
                      onChange={(e) =>
                        setFormData({ ...formData, educationLevel: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-sky"
                    >
                      <option>JSS3 / Basic Education</option>
                      <option>SSCE / WAEC / NECO</option>
                      <option>OND / NCE / Technical Certificate</option>
                      <option>HND / B.Sc. / Adult Learner</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                    Residential Town / City
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    placeholder="e.g. Ofada, Mowe, Abeokuta, Lagos"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-extrabold py-4 rounded-xl shadow-md transition-colors text-sm sm:text-base"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Admission Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Admissions FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <Faq items={ADMISSION_FAQS} />
        </div>
      </section>
    </div>
  );
}
