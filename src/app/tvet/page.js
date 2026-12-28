import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Award } from "lucide-react";
import { PROGRAMMES } from "@/Data/Data";

export const metadata = {
  title: "TVET Initiative",
  description:
    "Technical and Vocational Education and Training (TVET) at Ofada Technical School Ltd. — Skills for Employment, Entrepreneurship & a Sustainable Future.",
};

export default function TvetPage() {
  const pathway = [
    {
      step: "1",
      title: "Practical Training",
      desc: "Gain hands-on technical skills in equipped workshops and laboratories.",
    },
    {
      step: "2",
      title: "Competence Mastery",
      desc: "Build measurable industry-ready proficiency through real projects.",
    },
    {
      step: "3",
      title: "Recognised Certification",
      desc: "Earn competency certificates aligned with national TVET standards.",
    },
    {
      step: "4",
      title: "Employment or Enterprise",
      desc: "Step directly into gainful employment or launch your own business.",
    },
  ];

  return (
    <div>
      {/* Banner */}
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; TVET
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Federal Ministry of Education TVET Alignment</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                TVET: Skills for Employment, Entrepreneurship & a Sustainable Future.
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                At Ofada Technical School Ltd., our Technical and Vocational Education and Training (TVET) programmes equip students with practical skills, industry knowledge, and real experience to thrive in today&apos;s economy.
              </p>
              <div className="pt-2">
                <Link
                  href="/programmes"
                  className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
                >
                  <span>Explore TVET Programmes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <img
                src="/Assets/Home/TVETMou1.jpg"
                alt="TVET Partnership Signing"
                className="w-full h-64 object-cover rounded-2xl border-2 border-white/15"
              />
              <img
                src="/Assets/Home/TVETMou2.jpg"
                alt="TVET Technical Delegation"
                className="w-full h-64 object-cover rounded-2xl border-2 border-white/15 mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What is TVET & Key Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
              Understanding TVET
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy">
              What is TVET?
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Technical and Vocational Education and Training (TVET) provides hands-on, competency-based education that equips individuals with the practical skills, technical knowledge, and professional work ethic required for immediate employment, self-employment, and entrepreneurship.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Our TVET framework directly supports national youth empowerment by turning raw talent into certified, income-generating expertise across 11 vital economic sectors.
            </p>
          </div>

          <div className="lg:col-span-6 bg-brand-light p-8 rounded-3xl border border-slate-200">
            <h3 className="font-extrabold text-xl text-brand-navy mb-5 flex items-center gap-2">
              <Award className="w-5 h-5 text-brand-sky" />
              <span>Key Benefits of Our TVET Model</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              {[
                "95% Hands-On Workshop Training",
                "Entrepreneurship & Self-Reliance",
                "Industry-Relevant Curriculum",
                "Real-World Project Experience",
                "Direct Employment Pathways",
                "National Economic Contribution",
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 bg-white p-3.5 rounded-xl border border-slate-200/80 font-semibold text-brand-navy">
                  <CheckCircle2 className="w-4 h-4 text-brand-sky shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* From Training to Opportunities Pathway */}
      <section className="py-16 bg-brand-light border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
              Student Progression
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
              From Training to Opportunities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pathway.map((p) => (
              <div key={p.step} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-brand-navy text-brand-amber font-extrabold flex items-center justify-center mb-4">
                  {p.step}
                </div>
                <h3 className="font-extrabold text-lg text-brand-navy mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All 11 TVET Areas */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Accredited Trade Areas
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
                Our 11 TVET Areas of Training
              </h2>
            </div>
            <Link
              href="/admissions#apply-form"
              className="inline-flex items-center gap-2 bg-brand-amber text-brand-navy font-bold text-sm px-5 py-3 rounded-xl"
            >
              <span>Apply for TVET Intake</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROGRAMMES.map((prog) => (
              <Link
                key={prog.slug}
                href={`/programmes/${prog.slug}`}
                className="p-5 rounded-2xl border border-slate-200 hover:border-brand-sky hover:shadow-md transition-all bg-slate-50/60"
              >
                <h3 className="font-extrabold text-brand-navy text-base">{prog.shortTitle}</h3>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{prog.summary}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-sky mt-3">
                  Explore Trade <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
