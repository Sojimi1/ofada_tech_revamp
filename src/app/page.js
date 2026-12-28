import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Wrench,
  Award,
  Briefcase,
  CheckCircle2,
  Calendar,
  Sparkles,
  Users,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { PROGRAMMES, NEWS_EVENTS, GALLERY_ITEMS, SCHOOL_INFO } from "@/Data/Data";

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION (Now directly below the persistent Navbar!) */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-brand-amber text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{SCHOOL_INFO.motto} • Admissions Open</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
                Building Skills.{" "}
                <span className="text-brand-amber block sm:inline">
                  Creating Opportunities.
                </span>{" "}
                Empowering the Future.
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                At Ofada Technical School Ltd., we provide practical, technical, and vocational education that prepares young people for employment, entrepreneurship, and a self-reliant tomorrow.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/admissions#apply-form"
                  className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm sm:text-base"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/programmes"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm sm:text-base"
                >
                  <span>Explore Our Programmes</span>
                </Link>
              </div>

              {/* Key Pillars Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-xl">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-amber">95%</p>
                  <p className="text-xs text-slate-300">Practical Workshop Training</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">11</p>
                  <p className="text-xs text-slate-300">Industry-Relevant Trades</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-amber">500+</p>
                  <p className="text-xs text-slate-300">Skilled Youths Empowered</p>
                </div>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-4 border-white/15 shadow-2xl bg-brand-blue">
                <img
                  src="/Assets/Home/new_building.jpg"
                  alt="Ofada Technical School Campus"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-navy via-brand-navy/85 to-transparent p-6">
                  <span className="inline-block bg-brand-amber text-brand-navy text-xs font-extrabold px-3 py-1 rounded-md uppercase tracking-wider mb-2">
                    Skill Up For Income
                  </span>
                  <p className="text-sm text-white font-medium">
                    Modern workshops, real tools, and experienced instructors in Ofada, Ogun State.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY OFADATECH */}
      <section className="py-16 lg:py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
              Why Choose OfadaTech
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-2">
              Practical Training Built for Real-World Income
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              We bridge the gap between classroom theory and workplace execution so every graduate leaves with demonstrable skills.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Wrench,
                title: "Hands-on Training",
                desc: "Learn by doing in modern workshops, kitchens, farms, and technical labs.",
              },
              {
                icon: Award,
                title: "Skilled Instructors",
                desc: "Learn directly from experienced industry practitioners and master artisans.",
              },
              {
                icon: Layers,
                title: "Diverse Programmes",
                desc: "11 industry-aligned technical and vocational departments tailored to market demand.",
              },
              {
                icon: Briefcase,
                title: "Entrepreneurship Focus",
                desc: "Equipping you to launch profitable ventures and create jobs, not just seek them.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-sky flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-brand-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROGRAMMES / DEPARTMENTS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Our Programmes & Departments
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-2">
                Explore Our 11 Practical Trades
              </h2>
            </div>
            <Link
              href="/programmes"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-sky hover:text-brand-navy"
            >
              <span>View Full Programme Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMMES.map((prog) => (
              <Link
                key={prog.slug}
                href={`/programmes/${prog.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-sky/40 transition-all flex flex-col"
              >
                <div className="h-48 overflow-hidden relative bg-slate-100">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {prog.category}
                  </span>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-brand-navy group-hover:text-brand-sky transition-colors">
                      {prog.shortTitle}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                      {prog.summary}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-sky">
                    <span>Explore Curriculum & Levels</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & VISION / MISSION / VALUES */}
      <section className="py-16 lg:py-20 bg-brand-light border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                About Ofada Technical School Ltd.
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
                Empowering Youths for a Productive & Self-Reliant Nigeria
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Ofada Technical School Ltd. is committed to providing quality technical and vocational education that equips young people with relevant skills for employment, entrepreneurship, and national development.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-brand-navy text-base mb-1">Our Vision</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    To produce skilled, productive, and self-reliant young people driving innovation and enterprise.
                  </p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-brand-navy text-base mb-1">Our Mission</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    To provide quality technical and vocational education through practical training and industry-relevant programmes.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <h3 className="font-bold text-brand-navy text-sm uppercase tracking-wider mb-3">
                  Our Core Values
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Practical Skills",
                    "Discipline",
                    "Excellence",
                    "Creativity",
                    "Integrity",
                    "Self-Reliance",
                  ].map((val) => (
                    <span
                      key={val}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-brand-navy text-xs font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-sky" />
                      {val}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-blue text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* TVET Spotlight Card */}
            <div className="lg:col-span-6">
              <div className="bg-brand-navy text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider mb-4">
                  <ShieldCheck className="w-4 h-4" />
                  <span>National Skills Alignment</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold mb-4">
                  TVET – Skills for a Stronger Nigeria
                </h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6">
                  We support the Federal Ministry of Education&apos;s Technical and Vocational Education and Training (TVET) initiative by empowering young Nigerians with competency-based skills for employment, entrepreneurship, and sustainable economic growth.
                </p>
                <div className="rounded-xl overflow-hidden mb-6 border border-white/15">
                  <img
                    src="/Assets/Home/TVETMou1.jpg"
                    alt="TVET Partnership"
                    className="w-full h-52 object-cover"
                  />
                </div>
                <Link
                  href="/tvet"
                  className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  <span>Learn More About TVET</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST NEWS & EVENTS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Campus Updates
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
                Latest News & Events
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-sky hover:underline"
            >
              <span>View All News & Events</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_EVENTS.slice(0, 3).map((news) => (
              <article
                key={news.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-sky" />
                      <span>{news.date}</span>
                      <span>•</span>
                      <span className="text-brand-sky font-semibold">{news.category}</span>
                    </div>
                    <h3 className="font-bold text-lg text-brand-navy mb-2">
                      {news.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-3">{news.excerpt}</p>
                  </div>
                  <Link
                    href="/news"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-sky hover:underline mt-4 pt-3 border-t border-slate-100"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY HIGHLIGHTS */}
      <section className="py-16 bg-brand-light border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Students In Action
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy mt-1">
                Gallery Highlights
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-sky hover:underline"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_ITEMS.slice(0, 4).map((item, i) => (
              <Link
                key={i}
                href="/gallery"
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent flex items-end p-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-amber">
                      {item.category}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {item.title}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS CALL TO ACTION */}
      <section className="py-16 lg:py-20 bg-brand-blue text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block px-4 py-1 rounded-full bg-white/15 text-brand-amber text-xs font-bold uppercase tracking-widest">
            Admissions Now Open
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Take the Next Step. Build Your Skills. Create Your Future.
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-base sm:text-lg">
            Join hundreds of young Nigerians gaining hands-on technical and vocational mastery at Ofada Technical School Ltd.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/admissions#apply-form"
              className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-8 py-4 rounded-xl shadow-lg transition-all"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-8 py-4 rounded-xl transition-all"
            >
              <Users className="w-4 h-4" />
              <span>Schedule a Campus Visit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
