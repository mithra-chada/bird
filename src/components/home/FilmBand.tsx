"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import VideoLoop from "@/components/VideoLoop";
import { video } from "@/lib/data";
import styles from "./FilmBand.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A framed film that opens out to full bleed as it scrolls into view, with a line of text over it. */
export default function FilmBand({ id, children }: { id: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const v = video(id);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(frame.current, { clipPath: "inset(7% 6% 7% 6% round 28px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 10%", scrub: 0.6 },
      });
      gsap.fromTo(`.${styles.text}`, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "top 15%", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <section ref={root} className={styles.band} aria-label={v.caption}>
      <div ref={frame} className={styles.frame}>
        <VideoLoop v={v} fill />
        <div className={styles.scrim} />
        <div className={`wrap ${styles.text}`}>{children}</div>
        <p className={styles.credit}>{v.caption}{v.place !== "Location not stated" ? `, ${v.place}` : ""}. Film: <a href={v.page} target="_blank" rel="noreferrer">{v.author}</a> · {v.source}</p>
      </div>
    </section>
  );
}
