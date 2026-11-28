"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { species, type Status } from "@/lib/data";
import BirdCard from "./BirdCard";
import styles from "./BirdCarousel.module.css";

const TABS: { id: Status | "all"; label: string }[] = [
  { id: "all", label: "All" }, { id: "resident", label: "Residents" }, { id: "winter", label: "Winter visitors" }, { id: "monsoon", label: "Monsoon visitors" },
];

/** Tabbed, swipeable row of species cards with arrow controls and a position counter. */
export default function BirdCarousel({ slugs }: { slugs?: string[] }) {
  const [tab, setTab] = useState<Status | "all">("all");
  const [pos, setPos] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const list = useMemo(() => {
    const base = slugs ? species.filter((s) => slugs.includes(s.slug)) : species;
    return tab === "all" ? base : species.filter((s) => s.status === tab);
  }, [tab, slugs]);

  useEffect(() => { track.current?.scrollTo({ left: 0, behavior: "instant" as ScrollBehavior }); setPos(0); }, [tab]);
  const onScroll = () => {
    const t = track.current; if (!t) return;
    const card = t.firstElementChild as HTMLElement | null; if (!card) return;
    setPos(Math.round(t.scrollLeft / (card.offsetWidth + 20)));
  };
  const step = (d: number) => {
    const t = track.current; if (!t) return;
    const card = t.firstElementChild as HTMLElement | null; const w = card ? card.offsetWidth + 20 : 300;
    t.scrollBy({ left: d * w * Math.max(1, Math.floor(t.clientWidth / w)), behavior: "smooth" });
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <div className={styles.tabs} role="tablist" aria-label="Filter birds">
          {TABS.map((t) => (
            <button key={t.id} role="tab" type="button" className="chip" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
        <div className={styles.nav}>
          <span className={styles.count} aria-live="polite">{Math.min(pos + 1, list.length)} / {list.length}</span>
          <button type="button" className={`${styles.arrow} press`} onClick={() => step(-1)} aria-label="Previous birds">←</button>
          <button type="button" className={`${styles.arrow} press`} onClick={() => step(1)} aria-label="Next birds">→</button>
        </div>
      </div>
      <div ref={track} className={styles.track} onScroll={onScroll}>
        {list.map((s) => <div key={s.slug} className={styles.cell}><BirdCard s={s} reveal={false} /></div>)}
      </div>
    </div>
  );
}
