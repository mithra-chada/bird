"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { comparePairs, bySlug } from "@/lib/data";
import styles from "./Compare.module.css";
import Img from "@/components/Img";

/** "Tell them apart": drag (or use arrow keys) to wipe between two look-alike species. */
export default function Compare({ initial }: { initial?: string }) {
  const [pairId, setPairId] = useState(initial ?? comparePairs[0].id);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const pair = comparePairs.find((p) => p.id === pairId)!;
  const A = bySlug(pair.a.slug)!, B = bySlug(pair.b.slug)!;

  const fromEvent = (clientX: number) => {
    const r = box.current?.getBoundingClientRect(); if (!r) return;
    setPos(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.tabs} role="tablist" aria-label="Look-alike pairs">
        {comparePairs.map((p) => (
          <button key={p.id} role="tab" type="button" className="chip" aria-selected={p.id === pairId} aria-pressed={p.id === pairId} onClick={() => { setPairId(p.id); setPos(50); }}>{p.label}</button>
        ))}
      </div>
      <div
        ref={box} className={styles.stage}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); fromEvent(e.clientX); }}
        onPointerMove={(e) => { if (e.buttons) fromEvent(e.clientX); }}
      >
        {B.photo?.img && <Img img={B.photo.img} alt={B.common} sizes="(max-width: 1400px) 92vw, 1300px" className={styles.img} style={{ objectPosition: `${B.focus[0]}% ${B.focus[1]}%` }} />}
        <div className={styles.top} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {A.photo?.img && <Img img={A.photo.img} alt={A.common} sizes="(max-width: 1400px) 92vw, 1300px" className={styles.img} style={{ objectPosition: `${A.focus[0]}% ${A.focus[1]}%` }} />}
        </div>
        <div className={styles.handle} style={{ left: `${pos}%` }}>
          <button
            type="button" className={styles.knob} role="slider" aria-label={`Compare ${A.common} and ${B.common}`}
            aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
            onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 5)); }}
          >⟷</button>
        </div>
        <span className={`${styles.tag} ${styles.tagA}`}>{A.common}</span>
        <span className={`${styles.tag} ${styles.tagB}`}>{B.common}</span>
      </div>
      <div className={styles.keys}>
        {[{ s: A, k: pair.a.key }, { s: B, k: pair.b.key }].map(({ s, k }) => (
          <div key={s.slug}>
            <Link href={`/birds/${s.slug}/`} className="">{s.common} →</Link>
            <p className="muted"><i>{s.scientific}</i></p>
            <p>{k}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
