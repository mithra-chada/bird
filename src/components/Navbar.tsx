"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { SITE_ASSETS } from "@/data/vantara";

interface NavbarProps {
  muted?: boolean;
  onToggleAudio?: () => void;
}

export function Navbar({ muted = true, onToggleAudio }: NavbarProps) {
  const pathname = usePathname() || "/en";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/" || pathname === "/en";
  const isResources = pathname.includes("/resources");
  const isAbout = pathname.includes("/about-us");
  const isContact = pathname.includes("/contact-us");

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav
          aria-label="Primary"
          className="flex h-16 w-full max-w-[680px] items-center justify-between rounded-full border border-white/10 bg-[#1E1916]/65 px-5 text-[#F8F2E7] shadow-lg backdrop-blur-md md:w-auto md:min-w-[560px] md:px-7"
        >
          {/* Mobile left mute toggle */}
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={muted ? "Unmute ambient audio" : "Mute ambient audio"}
            className="btn-tactile flex h-9 w-9 items-center justify-center rounded-full text-[#F8F2E7]/90 hover:bg-white/10 md:hidden"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {/* Desktop left links */}
          <div className="hidden items-center gap-6 text-[15px] md:flex">
            <Link
              href="/en"
              className={`btn-tactile border-b pb-0.5 transition-colors hover:text-white ${
                isHome ? "border-white text-white" : "border-transparent text-[#F8F2E7]/85"
              }`}
            >
              Home
            </Link>
            <Link
              href="/en/resources"
              className={`btn-tactile border-b pb-0.5 transition-colors hover:text-white ${
                isResources ? "border-white text-white" : "border-transparent text-[#F8F2E7]/85"
              }`}
            >
              Resources
            </Link>
          </div>

          {/* Center Vantara SVG Logo */}
          <Link href="/en" className="btn-tactile flex items-center justify-center px-4" aria-label="Vantara Home">
            <img
              src={SITE_ASSETS.logoSvg}
              alt="Vantara - Every Life Matters"
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop right links */}
          <div className="hidden items-center gap-6 text-[15px] md:flex">
            <Link
              href="/en/about-us"
              className={`btn-tactile border-b pb-0.5 transition-colors hover:text-white ${
                isAbout ? "border-white text-white" : "border-transparent text-[#F8F2E7]/85"
              }`}
            >
              About
            </Link>
            <Link
              href="/en/contact-us"
              className={`btn-tactile border-b pb-0.5 transition-colors hover:text-white ${
                isContact ? "border-white text-white" : "border-transparent text-[#F8F2E7]/85"
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile right hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="btn-tactile flex h-9 w-9 items-center justify-center rounded-full text-[#F8F2E7] hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen overlay menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B2B22] px-6 pb-10 pt-28 text-[#FBF8F2] md:hidden">
          <div className="flex flex-col gap-5 font-display text-4xl">
            <Link href="/en" onClick={() => setMobileOpen(false)} className="border-b border-white/15 pb-3">
              Home
            </Link>
            <Link href="/en/resources" onClick={() => setMobileOpen(false)} className="border-b border-white/15 pb-3">
              Resources
            </Link>
            <Link href="/en/about-us" onClick={() => setMobileOpen(false)} className="border-b border-white/15 pb-3">
              About
            </Link>
            <Link href="/en/contact-us" onClick={() => setMobileOpen(false)} className="border-b border-white/15 pb-3">
              Contact Us
            </Link>
            <a
              href="https://www.linkedin.com/company/vantaraofficial/"
              target="_blank"
              rel="noopener noreferrer"
              className="pb-3 text-[#D8C8B0]"
            >
              Career
            </a>
          </div>
          <div className="text-sm text-[#D8C8B0]">
            <p>contact@vantara.in</p>
            <p className="mt-1">+91 90160 12345</p>
          </div>
        </div>
      )}
    </>
  );
}

