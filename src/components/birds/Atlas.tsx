"use client";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { species, STATUS_LABEL, HABITAT_LABEL, type Status } from "@/lib/data";
import BirdCard from "./BirdCard";
import Spark from "./Spark";
import styles from "./Atlas.module.css";

const STATUSES: (Status | "all")[] = ["all", "resident", "winter", "monsoon", "local"];
const HABITATS = ["all", "open-water", "marsh", "shore", "fields", "sky"];

export default function Atlas() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");
  const [hab, setHab] = useState("all");
  const [view, setView] = useState<"gallery" | "index">("gallery");
  const dq = useDeferredValue(q.trim().toLowerCase());

  const list = useMemo(() => species.filter((s) =>
    (status === "all" || s.status === status) &&
    (hab === "all" || s.habitats.includes(hab)) &&
    (!dq || `${s.common} ${s.scientific} ${s.family}`.toLowerCase().includes(dq)),
  ), [status, hab, dq]);

  const count = (st: Status | "all") => st === "all" ? species.length : species.filter((s) => s.status === st).length;

  return (
    <div className={styles.atlas}>
      <div className={styles.controls}>
        <label className={styles.search}>
          <span className="label">Search the atlas</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a bird, a family, a Latin name…" aria-describedby="atlas-count" />
        </label>
        <p id="atlas-count" className={`mono ${styles.count}`} aria-live="polite">{list.length} / {species.length}</p>
        <div className={styles.views} role="group" aria-label="View">
          {(["gallery", "index"] as const).map((v) => (
            <button key={v} type="button" className="chip" aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>
          ))}
        </div>
      </div>
      <div className={styles.filters}>
        <div role="group" aria-label="Status">
          <span className="label muted">Status</span>
          {STATUSES.map((st) => (
            <button key={st} type="button" className="chip" aria-pressed={status === st} onClick={() => setStatus(st)}>
              {st === "all" ? "All" : STATUS_LABEL[st]}<sup>{count(st)}</sup>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Habitat">
          <span className="label muted">Habitat</span>
          {HABITATS.map((h) => (
            <button key={h} type="button" className="chip" aria-pressed={hab === h} onClick={() => setHab(h)}>{h === "all" ? "All" : HABITAT_LABEL[h]}</button>
          ))}
        </div>
      </div>

      {list.length === 0 && <p className={styles.empty}>No bird matches that. Try another name or clear a filter.</p>}

      {view === "gallery" ? (
        <div className={styles.grid}>
          {list.map((s) => <BirdCard key={s.slug} s={s} reveal={false} />)}
        </div>
      ) : (
        <ol className={styles.index}>
          {list.map((s) => (
            <li key={s.slug}>
              <Link href={`/birds/${s.slug}/`} className={styles.row}>
                <span className="mono muted">{String(s.index + 1).padStart(2, "0")}</span>
                <span className={`display ${styles.rowName}`}>{s.common}</span>
                <span className={styles.rowSci}><i>{s.scientific}</i><small>{s.habitats.map((h) => HABITAT_LABEL[h]).join(" · ")}</small></span>
                <span className="label">{STATUS_LABEL[s.status]}</span>
                <Spark months={s.inat.months} className={styles.rowSpark} />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
