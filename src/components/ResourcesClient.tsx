"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ALL_RESOURCES } from "@/data/vantara";

const CATEGORIES = ["All Resources", "Media", "General Articles", "Research Papers", "Coffee Table Book"];

export function ResourcesClient() {
  const [category, setCategory] = useState("All Resources");
  const [order, setOrder] = useState<"newest" | "oldest">("newest");

  const filtered = ALL_RESOURCES.filter((item) =>
    category === "All Resources"
      ? true
      : item.category.toLowerCase() === category.toLowerCase()
  );

  const ordered = order === "newest" ? filtered : [...filtered].reverse();

  return (
    <section className="px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-[1360px]">
        {/* Filters & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1916]/12 pb-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`btn-tactile rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#1E1916] text-[#FBF8F2]"
                      : "border border-[#1E1916]/20 bg-white/70 text-[#1E1916] hover:bg-[#EAE0D0]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOrder((o) => (o === "newest" ? "oldest" : "newest"))}
            className="btn-tactile rounded-full border border-[#1E1916]/20 px-4 py-2 text-xs font-medium text-[#1E1916] hover:bg-[#EAE0D0]"
          >
            {order === "newest" ? "From new to old" : "From old to new"}
          </button>
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {ordered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#1E1916]/10 bg-[#F4EEE3] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE0D0]">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-widest text-[#70665E]">
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl leading-snug text-[#1E1916]">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#2F2924]">{item.summary}</p>
                </div>
                <div className="mt-6">
                  <a
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className="btn-tactile inline-flex items-center gap-2 rounded-full border border-[#1E1916]/25 px-5 py-2 text-xs font-medium text-[#1E1916] hover:bg-[#1E1916] hover:text-[#FBF8F2]"
                  >
                    {item.href.endsWith(".pdf") ? "Download PDF" : "View Article"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

