"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Cite from "@/components/Cite";
import { future } from "@/content/story";
import styles from "./StorageGauge.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Singur storage: the water drains with scroll from full capacity to early-November 2026. */
export default function StorageGauge() {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const { full, now, asked, dead } = future.storage;

  useGSAP(() => {
    const set = (v: number) => {
      if (fill.current) fill.current.style.height = `${(v / full) * 100}%`;
      if (num.current) num.current.textContent = v.toFixed(2);
      if (pct.current) pct.current.textContent = `${((v / full) * 100).toFixed(1)}% of full storage`;
    };
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const o = { v: full }; set(full);
      gsap.to(o, { v: now, ease: "none", onUpdate: () => set(o.v), scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => set(now));
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root} className={styles.wrap}>
      <div className={styles.read}>
        <p className="label">Singur reservoir storage · TMC ft<Cite refs={[6]} /></p>
        <p className={styles.num}><span ref={num}>{now.toFixed(2)}</span></p>
        <p className="label"><span ref={pct}>{((now / full) * 100).toFixed(1)}% of full storage</span></p>
        <p className="small muted">{future.tmc}</p>
        {future.storageText.map((t) => <p key={t.t} className="body">{t.t}<Cite refs={t.refs} /></p>)}
      </div>
      <div className={styles.tank} role="img" aria-label={`Storage falls from ${full} to ${now} TMC ft; asked minimum ${asked}; dead storage ${dead}`}>
        <div ref={fill} className={styles.fill} style={{ height: `${(now / full) * 100}%` }}><span className={styles.wave} /></div>
        <span className={styles.mark} style={{ bottom: "100%" }}>Full storage {full}</span>
        <span className={`${styles.mark} ${styles.warn}`} style={{ bottom: `${(asked / full) * 100}%` }}>Asked minimum {asked}</span>
        <span className={`${styles.mark} ${styles.danger}`} style={{ bottom: `${(dead / full) * 100}%` }}>Dead storage {dead}</span>
      </div>
    </div>
  );
}
