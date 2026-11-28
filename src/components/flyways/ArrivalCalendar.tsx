"use client";
import Link from "next/link";
import { useState } from "react";
import { bySlug, MONTHS, STATUS_LABEL } from "@/lib/data";
import styles from "./ArrivalCalendar.module.css";

const COLOR = { winter: "#a5763b", monsoon: "#3c6a6a", resident: "#b4ad9e", local: "#7d8b6a" } as const;

/** Research-grade iNaturalist records per month, by species: dot size = that month's share of the species' records. */
export default function ArrivalCalendar({ slugs }: { slugs: string[] }) {
  const [month, setMonth] = useState<number | null>(null);
  const rows = slugs.map((s) => bySlug(s)!).filter(Boolean);
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <caption className="sr-only">Research-grade iNaturalist records per month, by species, from the reservoir reach</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Species</span></th>
            {MONTHS.map((m, i) => (
              <th key={m} scope="col">
                <button type="button" className={`${styles.mBtn} press ${month === i ? styles.mOn : ""} ${i >= 10 || i <= 2 ? styles.cool : ""}`} aria-pressed={month === i} onClick={() => setMonth(month === i ? null : i)}>{m}</button>
              </th>
            ))}
            <th scope="col" className={styles.stCol}>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => {
            const total = s.inat.months.reduce((a, b) => a + b, 0) || 1;
            const dim = month !== null && s.inat.months[month] === 0;
            return (
              <tr key={s.slug} className={dim ? styles.dim : ""}>
                <th scope="row"><Link href={`/birds/${s.slug}/`}>{s.common}</Link></th>
                {s.inat.months.map((n, i) => (
                  <td key={i} className={month === i ? styles.colOn : ""}>
                    <span className={styles.dot} style={{ width: n ? 6 + (n / total) * 30 : 3, height: n ? 6 + (n / total) * 30 : 3, background: n ? COLOR[s.status] : "currentColor", opacity: n ? 1 : 0.22 }} title={`${s.common}, ${MONTHS[i]}: ${n} record${n === 1 ? "" : "s"}`} />
                    <span className="sr-only">{n}</span>
                  </td>
                ))}
                <td className={`label ${styles.stCol}`}>{STATUS_LABEL[s.status]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <ul className={styles.legend}>
        {(["winter", "monsoon", "resident"] as const).map((k) => <li key={k}><i style={{ background: COLOR[k] }} />{STATUS_LABEL[k]}</li>)}
        <li className="muted">Click a month to see who is recorded then.</li>
      </ul>
    </div>
  );
}
