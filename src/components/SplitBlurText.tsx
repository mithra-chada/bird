"use client";

import { useEffect, useRef, useState } from "react";

interface SplitBlurTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  mode?: "char" | "word";
  baseDelayMs?: number;
  staggerMs?: number;
  immediate?: boolean;
}

/**
 * Reproduces Vantara's blur-and-rise reveal typography:
 * initial: translateY(30px), filter: blur(6px), opacity: 0
 * triggered: translateY(0), filter: blur(0px), opacity: 1
 * curves: transform 1s cubic-bezier(0.04,0.56,0.08,1), filter 0.9s cubic-bezier(0.2,0,0,1), opacity 0.67s cubic-bezier(0.2,0,0,1)
 */
export function SplitBlurText({
  text,
  as: Tag = "h2",
  className = "",
  mode = "char",
  baseDelayMs = 0,
  staggerMs,
  immediate = false,
}: SplitBlurTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = window.setTimeout(() => setTriggered(true), 60);
      return () => window.clearTimeout(id);
    }

    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTriggered(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [immediate]);

  const words = text.split(" ");
  const stepMs = staggerMs ?? (mode === "char" ? 18 : 65);
  let runningIdx = 0;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`relative ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wIdx) => {
          if (mode === "word") {
            const delay = baseDelayMs + wIdx * stepMs;
            return (
              <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
                <span
                  className={`split-blur-item ${triggered ? "is-triggered" : ""}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {word}
                </span>
                {wIdx < words.length - 1 ? "\u00A0" : ""}
              </span>
            );
          }

          const chars = Array.from(word);
          return (
            <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
              {chars.map((ch, cIdx) => {
                const delay = baseDelayMs + runningIdx * stepMs;
                runningIdx += 1;
                return (
                  <span
                    key={`${wIdx}-${cIdx}`}
                    className={`split-blur-item ${triggered ? "is-triggered" : ""}`}
                    style={{ transitionDelay: `${delay}ms` }}
                  >
                    {ch}
                  </span>
                );
              })}
              {wIdx < words.length - 1 ? "\u00A0" : ""}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

