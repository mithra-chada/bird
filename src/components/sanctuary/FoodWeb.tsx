"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { web, type WebNode } from "@/lib/data";
import styles from "./FoodWeb.module.css";

const KINDS: WebNode["kind"][] = ["water", "plant", "prey", "bird", "predator"];
const KIND_LABEL = { water: "Water", plant: "Plants", prey: "Fish, frogs & insects", bird: "Birds", predator: "Predators" };
const KIND_COLOR = { water: "#3c6a6a", plant: "#6f8a5b", prey: "#c08a5a", bird: "#1c201d", predator: "#a5763b" };
const W = 1000, H = 680, PAD = 40, VW = 1110; // extra width so right-hand labels fit

/** "Pull one thread": a five-tier food web; select a node to light up only its strands. */
export default function FoodWeb() {
  const [sel, setSel] = useState<string | null>("water");
  const [hover, setHover] = useState<string | null>(null);
  const active = hover ?? sel;

  const pos = useMemo(() => {
    const out: Record<string, { x: number; y: number }> = {};
    KINDS.forEach((k, ci) => {
      const col = web.nodes.filter((n) => n.kind === k);
      const x = PAD + 70 + (ci * (W - 2 * PAD - 140)) / (KINDS.length - 1);
      col.forEach((n, i) => { out[n.id] = { x, y: col.length === 1 ? H / 2 : PAD + (i * (H - 2 * PAD)) / (col.length - 1) }; });
    });
    return out;
  }, []);

  const linked = useMemo(() => {
    if (!active) return new Set<string>();
    const s = new Set([active]);
    web.links.forEach(([a, b]) => { if (a === active) s.add(b); if (b === active) s.add(a); });
    return s;
  }, [active]);

  const node = web.nodes.find((n) => n.id === (active ?? ""));

  return (
    <div className={styles.wrap}>
      <div className={styles.legend}>
        {KINDS.map((k) => <span key={k}><i style={{ background: KIND_COLOR[k] }} />{KIND_LABEL[k]}</span>)}
      </div>
      <div className={styles.grid}>
        <svg viewBox={`0 0 ${VW} ${H}`} className={styles.svg} role="group" aria-label="Food web of the Manjira wetland">
          <g fill="none">
            {web.links.map(([a, b]) => {
              const p = pos[a], q = pos[b]; if (!p || !q) return null;
              const on = active && (a === active || b === active);
              const mx = (p.x + q.x) / 2;
              return <path key={a + b} d={`M${p.x},${p.y} C${mx},${p.y} ${mx},${q.y} ${q.x},${q.y}`} stroke={on ? "#a5763b" : "#1c201d"} strokeOpacity={on ? 0.9 : active ? 0.05 : 0.12} strokeWidth={on ? 2.6 : 1.2} className={styles.link} />;
            })}
          </g>
          {web.nodes.map((n) => {
            const p = pos[n.id]; const on = !active || linked.has(n.id);
            return (
              <g key={n.id} transform={`translate(${p.x},${p.y})`} className={styles.node} style={{ opacity: on ? 1 : 0.25 }}
                tabIndex={0} role="button" aria-pressed={sel === n.id} aria-label={`${n.label}: ${n.note}`}
                onClick={() => setSel(sel === n.id ? null : n.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(sel === n.id ? null : n.id); } }}
                onPointerEnter={() => setHover(n.id)} onPointerLeave={() => setHover(null)} onFocus={() => setHover(n.id)} onBlur={() => setHover(null)}>
                <circle r={n.id === active ? 11 : 7} fill={KIND_COLOR[n.kind]} stroke="#f7f3ea" strokeWidth="2" />
                <text x={16} y="5" textAnchor="start" fontFamily="var(--font-sans)" fontSize="14" fill="#1c201d">{n.label}</text>
              </g>
            );
          })}
        </svg>
        <aside className={styles.panel} aria-live="polite">
          {node ? (
            <>
              <p className="label" style={{ color: KIND_COLOR[node.kind] }}>{KIND_LABEL[node.kind]}</p>
              <h3 className="h3">{node.label}</h3>
              <p>{node.note}</p>
              <p className="label muted">Linked to</p>
              <ul className={styles.links}>
                {[...linked].filter((id) => id !== node.id).map((id) => {
                  const m = web.nodes.find((x) => x.id === id)!;
                  return <li key={id}><button type="button" className="chip" onClick={() => setSel(id)}>{m.label}</button></li>;
                })}
              </ul>
              {node.slug && <Link href={`/birds/${node.slug}/`} className="btn ghost">{node.label} profile <span className="arrow" aria-hidden>→</span></Link>}
            </>
          ) : <p className="muted">Select any strand to follow it.</p>}
        </aside>
      </div>
    </div>
  );
}
