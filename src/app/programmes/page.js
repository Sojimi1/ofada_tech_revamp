"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PROGRAMMES } from "@/Data/Data";

export default function ProgrammesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Engineering & Energy",
    "Digital & Tech",
    "Creative & Vocational",
    "Agriculture & Agribusiness",
    "Manufacturing & Production",
    "Construction & Woodwork",
  ];

  const filtered =
    selectedCategory === "All"
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; Programmes
          </p>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider">
              Skill Up For Income
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              Our Programmes & Departments
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Practical skills for real opportunities. Explore our 11 hands-on technical and vocational programmes designed to prepare you for employment, entrepreneurship, and a self-reliant future.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter & Grid */}
      <section className="py-14 lg:py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-brand-navy text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-brand-sky"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Programmes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((prog) => (
              <div
                key={prog.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-52 relative overflow-hidden bg-slate-100">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {prog.category}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                  <div>
                    <h2 className="text-xl font-extrabold text-brand-navy">
                      {prog.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {prog.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {prog.levels.map((lvl, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-semibold bg-blue-50 text-brand-blue px-2.5 py-1 rounded-md"
                        >
                          {lvl.level.split("–")[0].trim()} ({lvl.duration})
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      href={`/programmes/${prog.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-sky hover:text-brand-navy"
                    >
                      <span>View Programme</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/admissions?programme=${prog.slug}#apply-form`}
                      className="text-xs font-bold bg-brand-amber/20 hover:bg-brand-amber text-brand-navy px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Apply
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
