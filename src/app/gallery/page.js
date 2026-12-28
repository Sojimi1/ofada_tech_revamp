"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GALLERY_ITEMS } from "@/Data/Data";

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Campus", "Solar & Electrical", "ICT Lab", "Agriculture", "Workshops", "Events"];

  const filtered =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div>
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; Gallery
          </p>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider">
              Visual Highlights
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              Campus & Workshop Gallery
            </h1>
            <p className="text-slate-200 text-base sm:text-lg">
              Explore snapshots of our facilities, practical sessions, TVET partnerships, and students in action.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                  filter === cat
                    ? "bg-brand-navy text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-brand-sky"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-sky">
                    {item.category}
                  </span>
                  <h2 className="font-bold text-brand-navy text-base mt-1">
                    {item.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
