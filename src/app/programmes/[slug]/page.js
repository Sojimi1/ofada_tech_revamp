import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Wrench,
  Clock,
  Briefcase,
  Users,
  FileText,
} from "lucide-react";
import { PROGRAMMES } from "@/Data/Data";

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const prog = PROGRAMMES.find((p) => p.slug === params.slug);
  if (!prog) return { title: "Programme Not Found" };
  return {
    title: prog.title,
    description: prog.summary,
  };
}

export default function ProgrammeDetailPage({ params }) {
  const prog = PROGRAMMES.find((p) => p.slug === params.slug);

  if (!prog) {
    notFound();
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-4">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt;{" "}
            <Link href="/programmes" className="hover:text-brand-amber">Programmes</Link> &gt;{" "}
            <span className="text-brand-amber">{prog.shortTitle}</span>
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-brand-amber text-brand-navy text-xs font-extrabold uppercase">
                  {prog.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-slate-200 text-xs font-semibold">
                  {prog.pillars.join(" • ")}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                {prog.title}
              </h1>
              <p className="text-lg font-semibold text-brand-amber">{prog.tagline}</p>
              <p className="text-slate-200 leading-relaxed">{prog.summary}</p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={`/admissions?programme=${prog.slug}#apply-form`}
                  className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
                >
                  <span>Apply for this Programme</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Admission Guide</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src={prog.image}
                alt={prog.title}
                className="w-full h-72 sm:h-80 object-cover rounded-2xl border-4 border-white/15 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="py-12 bg-brand-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {prog.highlights.map((h, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-brand-navy text-sm mb-1">{h.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Overview & Who Is This For */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Programme Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
                What You Will Achieve
              </h2>
              <p className="text-slate-600 leading-relaxed">{prog.overview}</p>

              <div className="pt-4">
                <h3 className="font-extrabold text-brand-navy text-lg mb-4">
                  What You Will Learn (Curriculum Modules)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {prog.curriculum.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-sky shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-slate-800">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Who is this for & Tools */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-brand-light p-6 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 text-brand-navy font-extrabold text-lg mb-4">
                  <Users className="w-5 h-5 text-brand-sky" />
                  <h3>Who Is This Programme For?</h3>
                </div>
                <ul className="space-y-3">
                  {prog.whoIsThisFor.map((who, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-1" />
                      <span>{who}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-navy text-white p-6 rounded-2xl">
                <div className="flex items-center gap-2 font-extrabold text-lg mb-4 text-brand-amber">
                  <Wrench className="w-5 h-5" />
                  <h3>Workshop Tools & Facilities</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  {prog.tools.map((tool, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-brand-amber font-bold">•</span>
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Training Levels & Duration */}
          <div>
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Structured Progression
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-1">
                Training Levels & Duration
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {prog.levels.map((lvl, idx) => (
                <div
                  key={idx}
                  className="bg-brand-light p-6 rounded-2xl border border-slate-200 relative"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-navy text-brand-amber font-extrabold text-sm flex items-center justify-center mb-4">
                    {idx + 1}
                  </div>
                  <h3 className="font-extrabold text-lg text-brand-navy">{lvl.level}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{lvl.desc}</p>
                  <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-xs font-bold text-brand-sky">
                    <Clock className="w-4 h-4" />
                    <span>Duration: {lvl.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Opportunities */}
          <div className="bg-blue-50/70 border border-blue-100 rounded-3xl p-8">
            <div className="flex items-center gap-2 text-brand-navy font-extrabold text-2xl mb-6">
              <Briefcase className="w-6 h-6 text-brand-sky" />
              <h2>Career & Entrepreneurship Opportunities</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {prog.careers.map((career, idx) => (
                <div
                  key={idx}
                  className="bg-white px-4 py-3.5 rounded-xl border border-slate-200 font-bold text-sm text-brand-navy flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                  <span>{career}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-brand-blue text-white text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Ready to Start Your {prog.shortTitle} Journey?
          </h2>
          <p className="text-slate-200 text-sm sm:text-base">
            Join Ofada Technical School Ltd. today and turn practical skills into sustainable income.
          </p>
          <div className="pt-2">
            <Link
              href={`/admissions?programme=${prog.slug}#apply-form`}
              className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-8 py-3.5 rounded-xl transition-colors"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
