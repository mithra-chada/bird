"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Words from "@/components/Words";
import { video, pickSource, type Video } from "@/lib/data";
import styles from "./HeroReel.module.css";

const WIDE = ["flock-hokersar", "egrets-wetland", "painted-storks-nesting", "painted-stork-sultanpur"];
const TALL = ["flock-dawn-v", "wt-kingfisher-v", "flamingos-aerial-v", "brahminy-kite-v"];
const SLIDE_MS = 7000;

/** Full-bleed reel of real footage that crossfades between clips, with pause and per-clip progress. */
export default function HeroReel() {
  const [clips, setClips] = useState<Video[]>(() => WIDE.map(video));
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const start = useRef(performance.now());
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 760px) and (orientation: portrait)").matches;
    if (narrow) setClips(TALL.map(video));
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const go = useCallback((n: number) => { setI((n + clips.length) % clips.length); start.current = performance.now(); }, [clips.length]);

  // play the active clip, load the next one, pause the rest
  useEffect(() => {
    refs.current.forEach((el, k) => {
      if (!el || !clips[k]) return;
      const wantSrc = k === i || k === (i + 1) % clips.length;
      if (wantSrc && !el.getAttribute("src")) {
        const src = pickSource(clips[k], window.innerWidth);
        if (src) {
          el.src = src;
          el.load();
        }
      }
      if (k === i && !reduced && !paused) {
        el.currentTime = 0;
        el.play().catch(() => {});
      } else if (k !== i) {
        el.pause();
      }
    });
  }, [i, clips, paused, reduced]);

  // timer + progress bar
  useEffect(() => {
    if (reduced) return;
    let raf = 0, pausedAt = 0;
    const tick = (now: number) => {
      if (paused) { if (!pausedAt) pausedAt = now; raf = requestAnimationFrame(tick); return; }
      if (pausedAt) { start.current += now - pausedAt; pausedAt = 0; }
      const k = Math.min(1, (now - start.current) / SLIDE_MS);
      if (bar.current) bar.current.style.transform = `scaleX(${k})`;
      if (k >= 1) go(i + 1); else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [i, paused, reduced, go]);

  useEffect(() => {
    const el = refs.current[i]; if (!el) return;
    if (paused) el.pause(); else if (!reduced) el.play().catch(() => {});
  }, [paused, i, reduced]);

  const c = clips[i] ?? clips[0];
  if (!c) return null;
  return (
    <section className={styles.hero} aria-label="Manjira, real footage of wetland birds">
      <div className={styles.stage} aria-hidden>
        {clips.map((v, k) => (
          <video key={v.id} ref={(el) => { refs.current[k] = el; }} className={`${styles.video} ${k === i ? styles.on : ""}`} poster={v.poster} muted loop playsInline preload="none" />
        ))}
        <div className={styles.scrim} />
      </div>

      <div className={`wrap ${styles.copy}`}>
        <p className={`label ${styles.eyebrow}`} data-enter="1">Manjeera Wildlife Sanctuary<span className={styles.place}> · Sangareddy, Telangana</span></p>
        <h1 className={`h1 ${styles.title}`} data-words="load" style={{ "--d": "260ms" } as CSSProperties}>
          <Words>Where the water <em>remembers</em> the wings.</Words>
        </h1>
        <p className={styles.sub} data-enter="4">202 bird species recorded from one shoreline of a reservoir 50 km from Hyderabad. The migrants arrive with the cool season, November to March.</p>
        <div className={styles.ctas} data-enter="5">
          <Link href="/birds/" className="btn light">Meet the birds <span className="arrow" aria-hidden>→</span></Link>
          <Link href="/visit/" className={`btn ghost ${styles.ghost}`}>Plan a visit <span className="arrow" aria-hidden>→</span></Link>
        </div>
      </div>

      <div className={styles.bar}>
        <div className={styles.dots} role="group" aria-label="Choose a clip">
          {clips.map((v, k) => (
            <button key={v.id} type="button" className={`${styles.dot} ${k === i ? styles.dotOn : ""}`} onClick={() => go(k)} aria-label={`Show clip ${k + 1}: ${v.caption}`} aria-current={k === i}>
              {k === i && <span ref={bar} className={styles.fillBar} />}
            </button>
          ))}
        </div>
        <p className={styles.caption} aria-live="polite">
          <span>{c.caption}</span>
          <span className={styles.by}>{c.place !== "Location not stated" ? `${c.place} · ` : ""}{c.author} / {c.source}</span>
        </p>
        <button type="button" className={`${styles.pause} press`} onClick={() => setPaused(!paused)} aria-label={paused ? "Play the footage" : "Pause the footage"}>{paused ? "▶" : "❚❚"}</button>
      </div>
    </section>
  );
}
