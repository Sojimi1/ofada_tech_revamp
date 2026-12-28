"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-brand-navy hover:bg-slate-50 transition-colors"
            >
              <span className="text-sm sm:text-base">{item.q}</span>
              <span className="w-7 h-7 rounded-full bg-blue-50 text-brand-sky flex items-center justify-center shrink-0">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
