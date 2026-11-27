"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_ASSETS } from "@/data/vantara";

function SocialIcon({ kind }: { kind: "facebook" | "instagram" | "youtube" | "linkedin" }) {
  if (kind === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2z" />
      </svg>
    );
  }
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" className="fill-current" />
      </svg>
    );
  }
  if (kind === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M6.9 8.6H3.6V20h3.3V8.6zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.4c0-3.1-1.7-4.8-4.2-4.8-1.9 0-2.9 1-3.4 1.8V8.6H9.6V20h3.3v-6.1c0-1.6.3-3.1 2.2-3.1 1.9 0 1.9 1.8 1.9 3.2V20h3.4v-6.6z" />
    </svg>
  );
}

export function Footer() {
  const [cookiesEnabled, setCookiesEnabled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <footer className="bg-[#0B2B22] px-6 pb-10 pt-16 text-[#FBF8F2] md:px-14">
      {/* Top centered Vantara logo */}
      <div className="mx-auto mb-14 flex max-w-[1360px] justify-center border-b border-white/10 pb-12">
        <Link href="/en" aria-label="Vantara">
          <img src={SITE_ASSETS.logoSvg} alt="Vantara - Every Life Matters" className="h-16 w-auto md:h-20" />
        </Link>
      </div>

      {/* Main split */}
      <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-12">
        {/* Left & Center Info */}
        <div className="flex flex-col justify-between gap-12 lg:col-span-6">
          <div>
            <h3 className="text-lg font-medium text-[#FBF8F2]">United for Protection</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#B6C5BF]">
              An initiative to rescue, protect, and conserve wildlife by Reliance Foundation
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { label: "Facebook", kind: "facebook" as const, href: "https://www.facebook.com/people/Vantara/61557486682303/" },
                { label: "Instagram", kind: "instagram" as const, href: "https://www.instagram.com/vantara/" },
                { label: "YouTube", kind: "youtube" as const, href: "https://www.youtube.com/@reliancevantara" },
                { label: "LinkedIn", kind: "linkedin" as const, href: "https://www.linkedin.com/company/vantaraofficial/" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FBF8F2] hover:bg-white/10"
                >
                  <SocialIcon kind={s.kind} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div className="space-y-6 text-sm">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-[#94A89F]">FOR GENERAL INQUIRIES</p>
                <a href="tel:+919016012345" className="mt-2 block text-[#FBF8F2] hover:underline">
                  +91 90160 12345
                </a>
                <a href="mailto:contact@vantara.in" className="mt-1 block text-[#FBF8F2] hover:underline">
                  contact@vantara.in
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-[#94A89F]">FOR MEDIA</p>
                <a href="tel:+917016012345" className="mt-2 block text-[#FBF8F2] hover:underline">
                  +91 70160 12345
                </a>
                <a href="mailto:media@vantara.in" className="mt-1 block text-[#FBF8F2] hover:underline">
                  media@vantara.in
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-[#94A89F]">FOR CAREER OPPORTUNITIES</p>
                <a href="mailto:careers@vantara.in" className="mt-2 block text-[#FBF8F2] hover:underline">
                  careers@vantara.in
                </a>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-widest text-[#94A89F]">PAGES</p>
              <ul className="mt-3 space-y-2.5 font-display text-2xl text-[#FBF8F2]">
                <li>
                  <Link href="/en" className="hover:text-[#D8C8B0]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/en/resources" className="hover:text-[#D8C8B0]">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/en/about-us" className="hover:text-[#D8C8B0]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/en/contact-us" className="hover:text-[#D8C8B0]">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/vantaraofficial/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D8C8B0]"
                  >
                    Careers
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Panel: Feedback / Required cookies card (matches live screenshot) */}
        <div className="lg:col-span-6">
          <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl bg-[#061E17] p-8 text-center md:p-12">
            {!cookiesEnabled ? (
              <>
                <h4 className="font-display text-4xl leading-tight text-[#FBF8F2]">
                  Feedback form
                  <br />
                  unavailable
                </h4>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9BB0A7]">
                  This form only works with required cookies. It looks like you haven&apos;t enabled them, so the form
                  is temporarily unavailable.
                </p>
                <button
                  type="button"
                  onClick={() => setCookiesEnabled(true)}
                  className="btn-tactile mt-7 rounded-full bg-[#FBF8F2] px-6 py-3 text-sm font-medium text-[#1E1916] hover:bg-[#EAE0D0]"
                >
                  Enable required cookies
                </button>
              </>
            ) : submitted ? (
              <div className="max-w-sm">
                <h4 className="font-display text-3xl text-[#FBF8F2]">Thank you for writing to us.</h4>
                <p className="mt-3 text-sm text-[#B6C5BF]">
                  Your message has been recorded for our team at Vantara.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-tactile mt-6 rounded-full border border-white/25 px-5 py-2.5 text-sm text-[#FBF8F2] hover:bg-white/10"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 text-left">
                <h4 className="font-display text-3xl text-[#FBF8F2]">Share your thoughts</h4>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#FBF8F2] placeholder:text-[#9BB0A7] focus:border-white/40 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#FBF8F2] placeholder:text-[#9BB0A7] focus:border-white/40 focus:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help or collaborate?"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#FBF8F2] placeholder:text-[#9BB0A7] focus:border-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-tactile rounded-full bg-[#FBF8F2] px-6 py-2.5 text-sm font-medium text-[#1E1916] hover:bg-[#EAE0D0]"
                >
                  Submit Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom logos and legal links */}
      <div className="mx-auto mt-14 flex max-w-[1360px] flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-6">
          <a href="https://www.rktewt.in/" target="_blank" rel="noopener noreferrer" aria-label="RKTEWT">
            <img src={SITE_ASSETS.rktewtLogo} alt="RKTEWT" className="h-10 w-auto opacity-90 hover:opacity-100" />
          </a>
          <a href="https://www.gzrrc.in/" target="_blank" rel="noopener noreferrer" aria-label="GZRRC">
            <img src={SITE_ASSETS.gzrrcLogo} alt="GZRRC" className="h-10 w-auto opacity-90 hover:opacity-100" />
          </a>
          <a href="https://reliancefoundation.org/" target="_blank" rel="noopener noreferrer" aria-label="Reliance Foundation">
            <img src={SITE_ASSETS.relianceLogo} alt="Reliance Foundation" className="h-10 w-auto opacity-90 hover:opacity-100" />
          </a>
          <img src={SITE_ASSETS.weCareLogo} alt="We Care" className="h-10 w-auto opacity-90" />
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#9BB0A7]">
          <span>2026 Copyright &copy; All Rights Reserved. Financially Supported by Reliance Foundation.</span>
          <a href={SITE_ASSETS.policyPdf} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Privacy Policy
          </a>
          <a href={SITE_ASSETS.policyPdf} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Terms &amp; Conditions
          </a>
        </div>
      </div>
    </footer>
  );
}

