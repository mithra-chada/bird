"use client";
import { useEffect, useRef } from "react";

/** Rolls a number up from a start value when it first scrolls into view. SSR renders the final value. */
export default function Counter({ value, from, decimals = 0, duration = 1.6, className }: {
  value: number; from?: number; decimals?: number; duration?: number; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = from ?? (value > 1000 ? Math.round(value * 0.82) : 0);
    const fmt = (n: number) => (decimals ? n.toFixed(decimals) : Math.round(n).toString());
    let raf = 0, played = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || played) return;
      played = true; io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / (duration * 1000));
        const eased = 1 - Math.pow(1 - k, 4);
        el.textContent = fmt(start + (value - start) * eased);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    el.textContent = fmt(start);
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, from, decimals, duration]);
  return <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>{decimals ? value.toFixed(decimals) : value}</span>;
}
