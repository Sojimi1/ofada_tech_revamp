"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { SCHOOL_INFO, PROGRAMMES } from "@/Data/Data";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progDropdown, setProgDropdown] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProgDropdown(false);
    setSearchOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Programmes", href: "/programmes", hasDropdown: true },
    { name: "Admissions", href: "/admissions" },
    { name: "TVET", href: "/tvet" },
    { name: "Student Life", href: "/student-life" },
    { name: "News & Events", href: "/news" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ];

  const filteredProgrammes = searchQuery.trim()
    ? PROGRAMMES.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : PROGRAMMES.slice(0, 5);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-brand-navy text-white text-xs sm:text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 hover:text-brand-amber transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-amber" />
              <span>{SCHOOL_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-brand-amber transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-amber" />
              <span>{SCHOOL_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-block text-slate-300 font-medium tracking-wide">
              {SCHOOL_INFO.hashtag}
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={SCHOOL_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-brand-amber hover:text-brand-navy flex items-center justify-center font-bold text-xs transition-colors"
              >
                f
              </a>
              <a
                href={SCHOOL_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-brand-amber hover:text-brand-navy flex items-center justify-center font-bold text-xs transition-colors"
              >
                in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-slate-200 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/Assets/logo.jpg"
              alt="Ofada Technical School Ltd. Logo"
              className="w-12 h-12 rounded-lg object-cover border border-slate-200 shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <span className="block font-extrabold text-brand-navy text-sm sm:text-base tracking-tight">
                OFADA
              </span>
              <span className="block font-bold text-brand-blue text-[11px] sm:text-xs tracking-wide">
                TECHNICAL SCHOOL LTD.
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-brand-gold">
                {SCHOOL_INFO.motto}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setProgDropdown(true)}
                    onMouseLeave={() => setProgDropdown(false)}
                  >
                    <Link
                      href={item.href}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors ${
                        isActive
                          ? "text-brand-sky bg-blue-50"
                          : "text-slate-700 hover:text-brand-navy hover:bg-slate-100"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </Link>

                    {progDropdown && (
                      <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-5">
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                              11 Practical TVET Departments
                            </span>
                            <Link
                              href="/programmes"
                              className="text-xs font-bold text-brand-sky hover:underline flex items-center gap-1"
                            >
                              View All <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {PROGRAMMES.map((prog) => (
                              <Link
                                key={prog.slug}
                                href={`/programmes/${prog.slug}`}
                                className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-brand-navy transition-colors flex items-center justify-between"
                              >
                                <span>{prog.shortTitle}</span>
                                <span className="text-[10px] text-slate-400">→</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-brand-sky bg-blue-50"
                      : "text-slate-700 hover:text-brand-navy hover:bg-slate-100"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search programmes"
              className="p-2.5 rounded-lg text-slate-600 hover:text-brand-navy hover:bg-slate-100 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/admissions#apply-form"
              className="hidden sm:inline-flex items-center gap-1.5 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold text-sm px-4 py-2.5 rounded-lg shadow-sm transition-all"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="xl:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-1 max-h-[82vh] overflow-y-auto shadow-xl">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-semibold ${
                    isActive
                      ? "bg-blue-50 text-brand-sky"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-slate-100">
              <Link
                href="/admissions#apply-form"
                className="w-full flex items-center justify-center gap-2 bg-brand-amber text-brand-navy font-bold py-3 rounded-xl text-sm"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Apply for Admission Now</span>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programmes (e.g. Solar, ICT, Fashion, Poultry)..."
                className="w-full text-sm text-slate-800 focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 max-h-80 overflow-y-auto divide-y divide-slate-100">
              {filteredProgrammes.length > 0 ? (
                filteredProgrammes.map((prog) => (
                  <Link
                    key={prog.slug}
                    href={`/programmes/${prog.slug}`}
                    className="py-3 flex items-center justify-between hover:bg-slate-50 px-2 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="text-sm font-bold text-brand-navy">{prog.title}</p>
                      <p className="text-xs text-slate-500">{prog.category}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-sky" />
                  </Link>
                ))
              ) : (
                <p className="py-6 text-center text-sm text-slate-500">
                  No matching programmes found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
