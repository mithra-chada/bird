"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CONTACT_FAQS } from "@/data/vantara";

export function ContactClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <section className="px-6 py-16 md:px-14 md:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-12">
          {/* Channels */}
          <div className="space-y-8 lg:col-span-5">
            <h2 className="font-display text-4xl text-[#1E1916]">Get in Touch With Us</h2>
            <div className="space-y-6 rounded-2xl bg-[#F2ECE0] p-8 text-sm">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#70665E]">
                  For General Queries
                </p>
                <a href="mailto:contact@vantara.in" className="mt-2 block text-base font-medium text-[#1E1916]">
                  contact@vantara.in
                </a>
                <a href="tel:+919016012345" className="mt-1 block text-[#5E554D]">
                  +91 90160 12345
                </a>
              </div>
              <div className="border-t border-[#1E1916]/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#70665E]">For Media</p>
                <a href="mailto:media@vantara.in" className="mt-2 block text-base font-medium text-[#1E1916]">
                  media@vantara.in
                </a>
                <a href="tel:+917016012345" className="mt-1 block text-[#5E554D]">
                  +91 70160 12345
                </a>
              </div>
              <div className="border-t border-[#1E1916]/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#70665E]">
                  For Career Opportunities
                </p>
                <a href="mailto:careers@vantara.in" className="mt-2 block text-base font-medium text-[#1E1916]">
                  careers@vantara.in
                </a>
              </div>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="rounded-2xl bg-[#0B2B22] p-8 text-[#FBF8F2] md:p-10 lg:col-span-7">
            <h3 className="font-display text-3xl">Send a Message</h3>
            {sent ? (
              <div className="mt-6 rounded-xl border border-white/15 bg-[#061E17] p-6">
                <p className="font-display text-2xl text-[#D8C8B0]">Message received</p>
                <p className="mt-2 text-sm text-[#CFDAD5]">
                  Thank you for connecting with Vantara. Our team will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="btn-tactile mt-5 rounded-full border border-white/25 px-5 py-2 text-xs text-white"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#FBF8F2] placeholder:text-[#9BB0A7]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#FBF8F2] placeholder:text-[#9BB0A7]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#FBF8F2] placeholder:text-[#9BB0A7]"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Your message or wildlife conservation inquiry..."
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#FBF8F2] placeholder:text-[#9BB0A7]"
                />
                <button
                  type="submit"
                  className="btn-tactile rounded-full bg-[#FBF8F2] px-7 py-3 text-sm font-medium text-[#1E1916] hover:bg-[#EAE0D0]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#FAF7F1] px-6 py-20 md:px-14">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="font-display text-4xl text-[#1E1916] md:text-5xl">Frequently Asked Questions</h2>
          <div className="mt-8 divide-y divide-[#1E1916]/12">
            {CONTACT_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="btn-tactile flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-2xl text-[#1E1916]">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && <p className="mt-3 text-sm leading-relaxed text-[#2F2924]">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

