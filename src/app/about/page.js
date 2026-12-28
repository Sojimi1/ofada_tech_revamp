import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Building2,
  Users,
  Award,
  ShieldCheck,
} from "lucide-react";
import { SCHOOL_INFO } from "@/Data/Data";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Ofada Technical School Ltd., our vision, mission, core values, workshops, and leadership.",
};

export default function AboutPage() {
  const facilities = [
    "Modern Workshops & Practical Labs",
    "ICT & Networked Computer Laboratory",
    "Fashion & Garment Design Studio",
    "Commercial Catering & Hospitality Kitchen",
    "Livestock & Animal Husbandry Farm Unit",
    "Solar PV & Electrical Training Bay",
  ];

  const management = [
    { role: "Proprietor / Governing Board", desc: "Strategic governance, industry partnerships, and institutional vision." },
    { role: "Director", desc: "Overall institutional leadership, TVET compliance, and external relations." },
    { role: "Principal / Head of School", desc: "Academic standards, workshop curriculum delivery, and student discipline." },
    { role: "Vice Principal (Academics & Practicals)", desc: "Departmental coordination, practical assessments, and instructor supervision." },
    { role: "School Administrator", desc: "Admissions processing, student records, and campus operations." },
    { role: "Bursar / Accounts Officer", desc: "Tuition administration, financial transparency, and procurement." },
  ];

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; About Us
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider">
                {SCHOOL_INFO.motto}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                Practical Education for a Brighter and More Productive Nigeria.
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Ofada Technical School Ltd. is committed to providing quality technical and vocational education that equips students with practical skills, industry knowledge, and the right values to succeed.
              </p>
              <div className="pt-2">
                <Link
                  href="/programmes"
                  className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-6 py-3 rounded-xl text-sm transition-colors"
                >
                  <span>Explore Our Programmes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/Assets/Home/ofada_school.jpg"
                alt="Ofada Technical School Building"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl border-4 border-white/15 shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Bar */}
      <section className="bg-brand-blue text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-amber">500+</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">Students Trained</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">11</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">Practical Programmes</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-amber">95%</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">Hands-On Practical Training</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">100%</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">Industry & Enterprise Focus</p>
          </div>
        </div>
      </section>

      {/* Our Story, Vision & Mission */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
              Our Story
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy">
              Bridging the Technical Skills Gap in Ogun State & Beyond
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Ofada Technical School Ltd. was established with a passion for practical education and a clear mission to bridge the skills gap in Nigeria. We believe that every young person can achieve a prosperous future through structured, hands-on technical and vocational training.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Over the years, we have trained and empowered hundreds of young men and women with market-ready craftsmanship, digital competence, agricultural expertise, and the entrepreneurial mindset required to create wealth.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="bg-brand-light p-6 rounded-2xl border border-slate-200">
              <h3 className="font-extrabold text-brand-navy text-lg mb-2">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To be a leading technical and vocational institution developing skilled, innovative, and self-reliant individuals for a better and prosperous society.
              </p>
            </div>
            <div className="bg-brand-light p-6 rounded-2xl border border-slate-200">
              <h3 className="font-extrabold text-brand-navy text-lg mb-2">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To provide practical, industry-relevant education and training that equips students with the skills, knowledge, and values needed for employment, entrepreneurship, and national development.
              </p>
            </div>
            <div className="bg-brand-navy text-white p-6 rounded-2xl">
              <h3 className="font-bold text-brand-amber text-sm uppercase tracking-wider mb-3">
                Our Core Values
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-semibold">
                {[
                  "Discipline",
                  "Integrity",
                  "Excellence",
                  "Practicality",
                  "Innovation",
                  "Self-Reliance",
                ].map((val) => (
                  <div key={val} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & Management */}
      <section className="py-16 bg-brand-light border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Facilities */}
          <div>
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Campus Infrastructure
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
                Our Training Facilities
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {facilities.map((fac, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-xl border border-slate-200 flex items-center gap-3 shadow-sm"
                >
                  <Building2 className="w-5 h-5 text-brand-sky shrink-0" />
                  <span className="font-bold text-sm text-brand-navy">{fac}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Management */}
          <div>
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Governance & Administration
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
                Our Management Structure
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {management.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-navy flex items-center justify-center mb-3">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-navy text-base">{m.role}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
