import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { SCHOOL_INFO, PROGRAMMES } from "@/Data/Data";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/Assets/logo.jpg"
                alt="Ofada Technical School Logo"
                className="w-12 h-12 rounded-lg object-cover border border-white/20"
              />
              <div>
                <p className="font-extrabold text-white text-base leading-tight">
                  OFADA
                </p>
                <p className="font-bold text-blue-300 text-xs">
                  TECHNICAL SCHOOL LTD.
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-amber">
                  {SCHOOL_INFO.motto}
                </p>
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Providing practical, technical, and vocational education that equips young Nigerians with industry-ready skills for employment and entrepreneurship.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SCHOOL_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-amber hover:text-brand-navy flex items-center justify-center font-bold text-sm transition-colors"
              >
                f
              </a>
              <a
                href={SCHOOL_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-amber hover:text-brand-navy flex items-center justify-center font-bold text-sm transition-colors"
              >
                in
              </a>
              <span className="text-xs font-bold text-brand-amber tracking-wide">
                {SCHOOL_INFO.hashtag}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-brand-amber transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-brand-amber transition-colors">About Us</Link></li>
              <li><Link href="/programmes" className="hover:text-brand-amber transition-colors">All Programmes</Link></li>
              <li><Link href="/admissions" className="hover:text-brand-amber transition-colors">Admissions</Link></li>
              <li><Link href="/tvet" className="hover:text-brand-amber transition-colors">TVET Initiative</Link></li>
              <li><Link href="/student-life" className="hover:text-brand-amber transition-colors">Student Life</Link></li>
              <li><Link href="/news" className="hover:text-brand-amber transition-colors">News & Events</Link></li>
              <li><Link href="/gallery" className="hover:text-brand-amber transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-brand-amber transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Featured Programmes */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Top Departments
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PROGRAMMES.slice(0, 7).map((prog) => (
                <li key={prog.slug}>
                  <Link
                    href={`/programmes/${prog.slug}`}
                    className="hover:text-brand-amber transition-colors"
                  >
                    {prog.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/programmes"
                  className="text-brand-amber font-semibold hover:underline inline-flex items-center gap-1"
                >
                  View All 11 Programmes <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-amber shrink-0 mt-1" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-amber shrink-0" />
                <a
                  href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, "")}`}
                  className="hover:text-brand-amber"
                >
                  {SCHOOL_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-amber shrink-0" />
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="hover:text-brand-amber"
                >
                  {SCHOOL_INFO.email}
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <Link
                href="/admissions#apply-form"
                className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.name} All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <span>|</span>
            <span className="text-slate-300">Designed for a Better Tomorrow</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
