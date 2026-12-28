import React from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { NEWS_EVENTS } from "@/Data/Data";

export const metadata = {
  title: "News & Events",
  description:
    "Latest news, practical assessments, TVET partnerships, and student milestones at Ofada Technical School Ltd.",
};

export default function NewsPage() {
  return (
    <div>
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; News & Events
          </p>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider">
              Campus Chronicles
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              News, Practical Showcases & Events
            </h1>
            <p className="text-slate-200 text-base sm:text-lg">
              Stay updated with student projects, practical assessments, industry partnerships, and admission announcements.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {NEWS_EVENTS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold mb-3">
                    <span className="bg-blue-50 text-brand-sky px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-brand-navy mb-3">
                    {item.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {item.content}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href="/admissions#apply-form"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-sky hover:underline"
                  >
                    <span>Join Our Next Practical Cohort</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
