"use client";
import Link from "next/link";
import { useState } from "react";
import { species, MONTHS, STATUS_LABEL } from "@/lib/data";
import styles from "./MonthPicker.module.css";
import Img from "@/components/Img";

/** Pick a month: which of the 40 profiled birds have research-grade records then. */
export default function MonthPicker() {
  const [m, setM] = useState(() => 0);
  const list = species.filter((s) => s.inat.months[m] > 0).sort((a, b) => b.inat.months[m] - a.inat.months[m]);
  const cool = m >= 10 || m <= 2;
  return (
    <div className={styles.wrap}>
      <div className={styles.months} role="radiogroup" aria-label="Month">
        {MONTHS.map((mm, i) => (
          <button key={mm} type="button" role="radio" aria-checked={m === i} className={`${styles.m} press ${i >= 10 || i <= 2 ? styles.coolBtn : ""}`} onClick={() => setM(i)}>
            {mm}
            <i style={{ height: `${Math.min(100, species.filter((s) => s.inat.months[i] > 0).length * 4)}%` }} aria-hidden />
          </button>
        ))}
      </div>
      <p className={styles.sum} aria-live="polite">
        <b className="display">{list.length}</b> of the 40 profiled birds have records in <b>{MONTHS[m]}</b>
        {cool ? ". It's the cool season, the best time to visit." : ". The cool season, November to March, is busiest."}
      </p>
      <ul className={styles.list}>
        {list.map((s) => (
          <li key={s.slug}>
            <Link href={`/birds/${s.slug}/`} className={styles.item}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {s.photo?.img && <Img img={s.photo.img} alt="" sizes="60px" style={{ objectPosition: `${s.focus[0]}% ${s.focus[1]}%` }} />}
              <span><b>{s.common}</b><small>{STATUS_LABEL[s.status]} · {s.inat.months[m]} record{s.inat.months[m] > 1 ? "s" : ""}</small></span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="small muted">Research-grade iNaturalist records from the reservoir reach. Records follow when people visit as well as when birds are present, so read the pattern, not the totals.</p>
    </div>
  );
}
