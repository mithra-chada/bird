"use client";
import { useEffect, useRef, useState } from "react";
import ReachSvg from "@/components/ReachSvg";
import Cite from "@/components/Cite";
import { islands } from "@/content/story";
import styles from "./ReachStory.module.css";

type Focus = "reach" | "upper" | "why" | "dam";

/** Scrollytelling: a sticky OpenStreetMap map that zooms as each step scrolls past. */
export default function ReachStory() {
  const [focus, setFocus] = useState<Focus>("reach");
  const steps = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setFocus((e.target as HTMLElement).dataset.step as Focus); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.current.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <div className={styles.wrap}>
      <div className={styles.sticky}>
        <div className={styles.mapBox} data-focus={focus}>
          <ReachSvg className={styles.map} focus={focus} showTowns theme="light" />
        </div>
        <p className="credit">© OpenStreetMap contributors · ODbL. The eBird hotspot and nesting sites are deliberately not plotted.</p>
      </div>
      <ol className={styles.steps}>
        {islands.steps.map((s, i) => (
          <li key={s.id} ref={(el) => { steps.current[i] = el; }} data-step={s.id} className={`${styles.step} ${focus === s.id ? styles.active : ""}`}>
            <p className="label">{s.kicker}</p>
            <h3 className="h2">{s.title}</h3>
            <p className="body">{s.body}<Cite refs={s.refs} /></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
