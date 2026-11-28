"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Credit } from "@/lib/data";
import styles from "./FieldGlass.module.css";

// Positions in % of the photograph (Ravinder Thakur, Manjira, 10 Feb 2008)
const TARGETS = [
  { id: "heron", name: "Grey Heron", note: "Tall and grey, standing on the dead branch above the storks.", x: 58.4, y: 45.1, href: "/birds/" },
  { id: "overhead", name: "A stork overhead", note: "Black-and-white wings, coming in over the water.", x: 66.1, y: 27.7, href: "/birds/painted-stork/" },
  { id: "cormorant", name: "A cormorant", note: "Dark and upright in the shallows, below the branch.", x: 65.2, y: 67.6, href: "/birds/little-cormorant/" },
  { id: "wader", name: "Painted Stork, wading", note: "Waxy-yellow bill and a rose wash on the wing.", x: 85.1, y: 69.8, href: "/birds/painted-stork/" },
  { id: "wings", name: "Painted Stork, drying its wings", note: "Wings held open after feeding.", x: 29.5, y: 58.8, href: "/birds/painted-stork/" },
];
const ZOOM = 2.6, HIT = 5.5, LENS = 0.26, PHOTO_ASPECT = 3 / 4;

/** Background size/position so photo point (fx, fy) sits under the lens centre at ZOOM×. Units: lens widths. */
function lensBg(fx: number, fy: number) {
  const w = ZOOM / LENS, h = w * PHOTO_ASPECT;
  const px = ((fx * w - 0.5) / (w - 1)) * 100, py = ((fy * h - 0.5) / (h - 1)) * 100;
  return { backgroundSize: `${w * 100}% auto`, backgroundPosition: `${px}% ${py}%` };
}

/** Binoculars over a real photograph of Manjira: move the glass, hold still on a bird to identify it. */
export default function FieldGlass({ photo }: { photo: Credit }) {
  const box = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState({ x: 46, y: 52, active: false });
  const [found, setFound] = useState<string[]>([]);
  const [focusing, setFocusing] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const src = photo.img!.url;

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    const hit = TARGETS.find((t) => !found.includes(t.id) && Math.hypot(lens.x - t.x, (lens.y - t.y) * 0.75) < HIT);
    setFocusing(hit?.id ?? null);
    if (hit) timer.current = setTimeout(() => { setFound((f) => [...f, hit.id]); setFocusing(null); }, 650);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [lens.x, lens.y, found]);

  const move = (cx: number, cy: number) => {
    const r = box.current?.getBoundingClientRect(); if (!r) return;
    setLens({ x: Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100)), y: Math.max(0, Math.min(100, ((cy - r.top) / r.height) * 100)), active: true });
  };
  const key = (e: React.KeyboardEvent) => {
    const d = e.shiftKey ? 6 : 2;
    const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
    if (m[e.key]) { e.preventDefault(); setLens((l) => ({ x: Math.max(0, Math.min(100, l.x + m[e.key][0])), y: Math.max(0, Math.min(100, l.y + m[e.key][1])), active: true })); }
  };

  return (
    <div className={styles.wrap}>
      <figure className={styles.fig}>
        <div
          ref={box} className={styles.photo} tabIndex={0} role="application"
          aria-label="A photograph of storks, a heron and a cormorant at Manjira. Move the binoculars with your pointer or the arrow keys; hold still on a bird to identify it."
          onPointerMove={(e) => move(e.clientX, e.clientY)} onPointerDown={(e) => move(e.clientX, e.clientY)} onKeyDown={key}
          onPointerLeave={() => setLens((l) => ({ ...l, active: false }))} onFocus={() => setLens((l) => ({ ...l, active: true }))}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" draggable={false} />
          {TARGETS.filter((t) => found.includes(t.id)).map((t) => (
            <span key={t.id} className={styles.pin} style={{ left: `${t.x}%`, top: `${t.y}%` }}><span>{t.name}</span></span>
          ))}
          <div
            className={`${styles.lens} ${lens.active ? styles.lensOn : ""} ${focusing ? styles.focus : ""}`}
            style={{ left: `${lens.x}%`, top: `${lens.y}%`, backgroundImage: `url("${src}")`, ...lensBg(lens.x / 100, lens.y / 100) }}
            aria-hidden
          />
        </div>
        <figcaption className="credit">February, in the shallows at Manjira. Photo: <a href={photo.url} target="_blank" rel="noreferrer">Ravinder Thakur</a>, CC BY-SA 3.0, via Wikimedia Commons.</figcaption>
      </figure>
      <div className={styles.side}>
        <p className="label">Found {found.length} of {TARGETS.length}</p>
        <ol className={styles.list}>
          {TARGETS.map((t, i) => (
            <li key={t.id} className={found.includes(t.id) ? styles.on : ""}>
              <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
              {found.includes(t.id)
                ? <span><Link href={t.href} className="h4">{t.name}</Link><span className="small muted">{t.note}</span></span>
                : <span className={styles.hidden}>Still hiding…</span>}
            </li>
          ))}
        </ol>
        <div className={styles.btns}>
          <button type="button" className="chip" onClick={() => setFound(TARGETS.map((t) => t.id))}>Reveal all</button>
          <button type="button" className="chip" onClick={() => setFound([])}>Start again</button>
        </div>
      </div>
    </div>
  );
}
