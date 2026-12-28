"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { SCHOOL_INFO } from "@/Data/Data";
import Faq from "../Components/Faq";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "Admissions Enquiry",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const contactFaqs = [
    {
      q: "Where is Ofada Technical School Ltd. located?",
      a: "We are located in Ofada, Obafemi Owode Local Government Area, Ogun State, Nigeria (easily accessible via the Lagos–Ibadan Expressway / Mowe–Ofada corridor).",
    },
    {
      q: "What are your school opening hours?",
      a: "Monday to Friday: 8:00 AM – 4:00 PM (Full-Time Classes & Admin Office). Saturday: 8:00 AM – 12:00 PM (Weekend / Part-Time Programmes). Closed on Sundays and Public Holidays.",
    },
    {
      q: "How can I apply for admission?",
      a: "You can apply online via our Admissions page or visit the school's Admissions Office in Ofada during weekday working hours.",
    },
    {
      q: "Can I visit the school before applying?",
      a: "Yes! Prospective students, parents, and corporate partners are warmly welcome to visit our campus and inspect our workshops Monday through Friday between 9:00 AM and 3:00 PM.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      {/* Banner */}
      <section className="bg-brand-navy text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-brand-amber">Home</Link> &gt; Contact Us
          </p>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-wider">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              We&apos;re Here to Help.
            </h1>
            <p className="text-slate-200 text-base sm:text-lg">
              Have a question about admissions, programme fees, partnerships, or want to schedule a campus tour? Reach out to our team today.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="py-16 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <h2 className="text-xl font-extrabold text-brand-navy">
                Our Contact Information
              </h2>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-sky flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Call or WhatsApp</p>
                  <a
                    href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, "")}`}
                    className="font-bold text-brand-navy hover:text-brand-sky text-sm"
                  >
                    {SCHOOL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-sky flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Send Us an Email</p>
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="font-bold text-brand-navy hover:text-brand-sky text-sm"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-sky flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Campus Location</p>
                  <p className="font-bold text-brand-navy text-sm">{SCHOOL_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-sky flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-sm">
                  <p className="text-xs font-bold uppercase text-slate-400 mb-1">School Opening Hours</p>
                  <p className="text-slate-700 font-medium">{SCHOOL_INFO.hours.weekdays}</p>
                  <p className="text-slate-700 font-medium">{SCHOOL_INFO.hours.saturday}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{SCHOOL_INFO.hours.sunday}</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${SCHOOL_INFO.whatsapp}?text=Hello%20Ofada%20Technical%20School%2C%20I%20would%20like%20to%20make%20an%20enquiry.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl text-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <iframe
                title="Ofada Technical School Location Map"
                src="https://www.google.com/maps?q=Ofada,+Ogun+State,+Nigeria&output=embed"
                className="w-full h-60 border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-extrabold text-brand-navy mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Fill in the form below and our administrative desk will respond promptly.
              </p>

              {sent ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                  <h3 className="text-xl font-extrabold text-brand-navy">Message Sent!</h3>
                  <p className="text-sm text-slate-700">
                    Thank you for contacting Ofada Technical School Ltd. We will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="text-xs font-bold text-brand-sky hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+234 800 000 0000"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Enquiry Type *
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-sky"
                    >
                      <option>Admissions & Fee Schedule</option>
                      <option>Programme & Curriculum Details</option>
                      <option>Schedule a School Visit</option>
                      <option>TVET / Corporate Partnership</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we assist you?"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-sky"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-blue text-white font-bold py-4 rounded-xl transition-colors text-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy text-center mb-8">
            Frequently Asked Questions
          </h2>
          <Faq items={contactFaqs} />
        </div>
      </section>
    </div>
  );
}
