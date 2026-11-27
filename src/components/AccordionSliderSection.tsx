"use client";

import { useEffect, useState } from "react";
import type { InitiativeItem } from "@/data/vantara";
import { SplitBlurText } from "@/components/SplitBlurText";

interface AccordionSliderSectionProps {
  id?: string;
  heading: string;
  items: InitiativeItem[];
}

export function AccordionSliderSection({ id, heading, items }: AccordionSliderSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = items[activeIndex] ?? items[0];

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  return (
    <section
      id={id}
      className="bg-[#FBF8F2] px-6 py-20 md:px-14 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: SplitBlur Heading + Accordion items */}
        <div className="lg:col-span-5">
          <SplitBlurText
            as="h2"
            text={heading}
            mode="char"
            staggerMs={24}
            className="font-display text-[40px] leading-[1.02] text-[#1E1916] md:text-[56px]"
          />

          <div className="mt-8 space-y-2.5">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl transition-all duration-300 ease-out ${
                    isActive ? "bg-[#E4D6C1] p-6 shadow-xs" : "bg-transparent px-4 py-3.5 hover:bg-[#EFE6D7]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveIndex(idx);
                    }}
                    aria-expanded={isActive}
                    className="btn-tactile flex w-full items-center gap-4 text-left"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center">
                      <img src={item.icon} alt="" className="h-6 w-6 object-contain" />
                    </span>
                    <span
                      className={`text-lg transition-colors md:text-[20px] ${
                        isActive ? "font-medium text-[#1E1916]" : "font-normal text-[#3C3530]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>

                  {isActive && (
                    <p className="mt-4 pl-12 text-[15px] leading-[1.6] text-[#2B2521] animate-in fade-in duration-300">
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Matched full-bleed rounded-2xl photo with crossfade settle */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[#EAE0D0] shadow-sm">
            {items.map((item, idx) => (
              <img
                key={item.id}
                src={item.image}
                alt={item.alt}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                  idx === activeIndex
                    ? "scale-100 opacity-100 blur-0"
                    : "pointer-events-none scale-[1.04] opacity-0 blur-[3px]"
                }`}
              />
            ))}
            <img
              src={current.image}
              alt=""
              aria-hidden="true"
              className="invisible h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
