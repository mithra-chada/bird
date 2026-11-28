"use client";
import { useEffect, useRef, useState } from "react";
import { pickSource, type Video } from "@/lib/data";
import styles from "./VideoLoop.module.css";

/**
 * Muted, looping, lazy video. Loads near the viewport, plays only while visible, picks the
 * smaller file on small screens, and shows a poster + play button for reduced motion / Save-Data.
 * `fill` makes it cover its positioned parent (for backgrounds).
 */
export default function VideoLoop({ v, className, fill = false, priority = false, ratio, label }: {
  v: Video; className?: string; fill?: boolean; priority?: boolean; ratio?: string; label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [manual, setManual] = useState(false);
  const [playing, setPlaying] = useState(false);
  const pick = () => pickSource(v, ref.current?.parentElement?.clientWidth || window.innerWidth);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setManual(Boolean(reduce || saveData));
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSrc(pick()); near.disconnect(); } }, { rootMargin: priority ? "120% 0px" : "50% 0px" });
    near.observe(el);
    return () => near.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v, priority]);

  useEffect(() => {
    const el = ref.current; if (!el || !src || manual) return;
    const vis = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().then(() => setPlaying(true)).catch(() => setManual(true));
      else { el.pause(); setPlaying(false); }
    }, { threshold: 0.15 });
    vis.observe(el);
    return () => vis.disconnect();
  }, [src, manual]);

  const toggle = () => {
    const el = ref.current; if (!el) return;
    if (!src) setSrc(pick());
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {}); else { el.pause(); setPlaying(false); }
  };

  return (
    <div className={`${fill ? styles.fill : styles.box} ${className ?? ""}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <video ref={ref} className={styles.video} poster={v.poster} src={src ?? undefined} muted loop playsInline preload="none" aria-label={label ?? v.caption} />
      {manual && (
        <button type="button" className={`${styles.play} press`} onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>{playing ? "❚❚" : "▶"}</button>
      )}
    </div>
  );
}

/** One-line credit for a clip. */
export function VideoCredit({ v, className }: { v: Video; className?: string }) {
  return (
    <p className={`credit ${className ?? ""}`}>
      {v.caption}{v.place !== "Location not stated" ? `, ${v.place}` : ""}. Film: <a href={v.page} target="_blank" rel="noreferrer">{v.author}</a> · {v.source}
    </p>
  );
}
