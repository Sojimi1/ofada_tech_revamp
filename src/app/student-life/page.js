import React from "react";
import Link from "next/link";
import { Users, Shield, Award, Sparkles, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Student Life",
  description:
    "Discover campus culture, practical workshop life, mentorship, and student entrepreneurship at Ofada Technical School Ltd.",
};

export default function StudentLifePage() {
  const pillars = [
    {
      icon: Sparkles,
      title: "Hands-On Workshop Culture",
      desc: "Students spend 95% of their training hours actively building, wiring, sewing, cooking, farming, and coding in real workshop environments.",
    },
    {
      icon: Users,
      title: "Peer Collaboration & Exhibitions",
      desc: "End-of-term practical exhibitions allow students to showcase finished garments, solar installations, culinary dishes, and tech projects.",
    },
    {
      icon: Award,
      title: "Entrepreneurship & Business Clinics",
      desc: "Every trainee learns pricing, customer service, digital marketing, and basic bookkeeping to turn their trade into a profitable enterprise.",
    },
    {
      icon: Shield,
      title: "Safe, Disciplined Campus",
      desc: "Located in a serene learning environment in Ofada, Ogun State, fostering respect, punctuality, workshop safety, and teamwork.",
    },
  ];

  return (
    <div>
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; Student Life
          </p>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider">
              Campus Experience
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              Learn, Create, Collaborate & Thrive.
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Life at Ofada Technical School Ltd. blends rigorous practical skill acquisition with mentorship, teamwork, and personal character development.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((item, i) => (
              <div
                key={i}
                className="bg-brand-light p-7 rounded-2xl border border-slate-200 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-navy text-brand-amber flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-extrabold text-lg text-brand-navy mb-2">{item.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <img
              src="/Assets/Home/skills_training.png"
              alt="Workshop Training"
              className="w-full h-64 object-cover rounded-2xl shadow-sm"
            />
            <img
              src="/Assets/Home/school1.jpg"
              alt="ICT Lab Students"
              className="w-full h-64 object-cover rounded-2xl shadow-sm"
            />
            <img
              src="/Assets/Home/school2.jpg"
              alt="Agriculture Field Practice"
              className="w-full h-64 object-cover rounded-2xl shadow-sm"
            />
          </div>

          <div className="bg-brand-blue text-white rounded-3xl p-8 sm:p-12 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Experience Our Campus Firsthand
            </h2>
            <p className="text-slate-200 max-w-xl mx-auto text-sm sm:text-base">
              Prospective students and parents are welcome to tour our workshops and interact with instructors in Ofada.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-gold text-brand-navy font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
              >
                <span>Book a Campus Tour</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
