"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function CookieBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-[360px] rounded-2xl border border-[#1E1916]/10 bg-[#FAF6EE] p-6 text-[#1E1916] shadow-2xl md:bottom-6 md:right-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-2xl font-light tracking-tight text-[#1E1916]">Allow Cookies</h3>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close cookie banner"
          className="btn-tactile flex h-7 w-7 items-center justify-center rounded-full border border-[#1E1916]/15 text-[#1E1916]/70 hover:bg-[#1E1916]/5 hover:text-[#1E1916]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-[#5E554D]">
        By using our site, you agree to our use of cookies to enhance your experience and analyze site traffic.
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="btn-tactile mt-5 inline-flex h-10 min-w-[136px] items-center justify-center rounded-full bg-[#1E1916] px-6 text-sm font-medium text-[#FBF8F2] hover:bg-[#322B27]"
      >
        Allow
      </button>
    </aside>
  );
}

