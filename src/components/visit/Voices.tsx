"use client";
import { useRef, useState } from "react";
import { voices } from "@/lib/data";
import styles from "./Voices.module.css";

/** Four dawn voices you are likely to hear, from CC-licensed iNaturalist recordings. */
export default function Voices() {
  const [playing, setPlaying] = useState<number | null>(null);
  const refs = useRef<(HTMLAudioElement | null)[]>([]);
  const toggle = (i: number) => {
    refs.current.forEach((a, j) => { if (a && j !== i) { a.pause(); a.currentTime = 0; } });
    const a = refs.current[i]; if (!a) return;
    if (playing === i) { a.pause(); setPlaying(null); } else { a.play().then(() => setPlaying(i)).catch(() => setPlaying(null)); }
  };
  return (
    <ul className={styles.list}>
      {voices.filter((v) => v.audio).map((v, i) => (
        <li key={v.url} className={playing === i ? styles.on : ""}>
          <button type="button" className={`${styles.btn} press`} onClick={() => toggle(i)} aria-label={`${playing === i ? "Pause" : "Play"} the ${v.name}`}>{playing === i ? "❚❚" : "▶"}</button>
          <div>
            <p className="h4" style={{ textTransform: "capitalize" }}>{v.name}</p>
            <p className="credit">{v.credit} · <a href={v.url} target="_blank" rel="noreferrer">iNaturalist ↗</a></p>
          </div>
          <span className={styles.eq} aria-hidden>{[0, 1, 2, 3, 4].map((k) => <i key={k} style={{ animationDelay: `${k * 0.11}s` }} />)}</span>
          <audio ref={(el) => { refs.current[i] = el; }} src={v.audio!.url} preload="none" onEnded={() => setPlaying(null)} />
        </li>
      ))}
    </ul>
  );
}
