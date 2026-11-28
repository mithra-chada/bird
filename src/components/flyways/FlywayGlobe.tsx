"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { geoOrthographic, geoPath, geoGraticule10, geoInterpolate, geoDistance } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import landTopo from "@/content/land-110m.json";
import { journeys, bySlug, STATUS_LABEL } from "@/lib/data";
import { MANJIRA, haversine, fmtKm } from "@/lib/geo";
import Spark from "@/components/birds/Spark";
import styles from "./FlywayGlobe.module.css";
import Img from "@/components/Img";

const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topo, topo.objects.land);
const M: [number, number] = [MANJIRA.lon, MANJIRA.lat];

export default function FlywayGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(0);
  const [touring, setTouring] = useState(true);
  const state = useRef({ rot: [-80, -32] as [number, number], target: [-80, -32] as [number, number], draw: 0, sel: 0, dragging: false });

  // tour
  useEffect(() => {
    if (!touring || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setSel((s) => (s + 1) % journeys.length), 5200);
    return () => clearInterval(id);
  }, [touring]);

  useEffect(() => {
    const j = journeys[sel];
    const mid = geoInterpolate([j.origin.lon, j.origin.lat], M)(0.45);
    state.current.target = [-mid[0], -mid[1] + 4];
    state.current.draw = 0; state.current.sel = sel;
  }, [sel]);

  useEffect(() => {
    const cv = canvas.current!, ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, last = performance.now();
    const proj = geoOrthographic().clipAngle(90).precision(0.4);
    const path = geoPath(proj, ctx);
    const grat = geoGraticule10();

    const size = () => {
      const r = wrap.current!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio, 2); w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr; cv.style.width = `${w}px`; cv.style.height = `${h}px`;
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(wrap.current!);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const s = state.current;
      if (!s.dragging) {
        const k = reduce ? 1 : 1 - Math.exp(-dt * 2.6);
        s.rot[0] += (((s.target[0] - s.rot[0] + 540) % 360) - 180) * k;
        s.rot[1] += (s.target[1] - s.rot[1]) * k;
      }
      s.draw = Math.min(1, s.draw + dt * (reduce ? 10 : 0.7));
      const R = Math.min(w, h) * 0.44;
      proj.rotate([s.rot[0], s.rot[1]]).scale(R).translate([w / 2, h / 2]);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // halo + ocean
      const g = ctx.createRadialGradient(w / 2 - R * 0.3, h / 2 - R * 0.35, R * 0.1, w / 2, h / 2, R);
      g.addColorStop(0, "#2a504b"); g.addColorStop(1, "#16302d");
      ctx.beginPath(); ctx.arc(w / 2, h / 2, R + 14, 0, Math.PI * 2); ctx.fillStyle = "rgba(247,243,234,0.04)"; ctx.fill();
      ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(247,243,234,0.18)"; ctx.stroke();
      ctx.beginPath(); path(grat); ctx.strokeStyle = "rgba(247,243,234,0.07)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); path(land); ctx.fillStyle = "#e9e1d0"; ctx.fill(); ctx.strokeStyle = "rgba(22,48,45,0.55)"; ctx.lineWidth = 0.5; ctx.stroke();

      // all routes faint, selected route drawn progressively
      journeys.forEach((j, i) => {
        const a: [number, number] = [j.origin.lon, j.origin.lat];
        const interp = geoInterpolate(a, M);
        const n = i === s.sel ? Math.max(2, Math.round(60 * s.draw)) : 60;
        const coords = Array.from({ length: n + 1 }, (_, t) => interp(i === s.sel ? (t / 60) : t / 60));
        ctx.beginPath(); path({ type: "LineString", coordinates: coords });
        if (i === s.sel) { ctx.strokeStyle = "#a5763b"; ctx.lineWidth = 3.5; ctx.stroke(); ctx.strokeStyle = "#f7f3ea"; ctx.lineWidth = 1.2; ctx.setLineDash([2, 6]); ctx.stroke(); ctx.setLineDash([]); }
        else { ctx.strokeStyle = "rgba(247,243,234,0.32)"; ctx.lineWidth = 1.4; ctx.stroke(); }
        const visible = geoDistance(a, [-s.rot[0], -s.rot[1]]) < Math.PI / 2;
        const p = proj(a);
        if (p && visible) {
          ctx.beginPath(); ctx.arc(p[0], p[1], i === s.sel ? 7 : 4, 0, Math.PI * 2);
          ctx.fillStyle = i === s.sel ? "#f7f3ea" : "rgba(247,243,234,0.8)"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#16302d"; ctx.stroke();
          if (i === s.sel) {
            const pulse = (now / 1000) % 1.6 / 1.6;
            ctx.beginPath(); ctx.arc(p[0], p[1], 7 + pulse * 18, 0, Math.PI * 2); ctx.strokeStyle = `rgba(247,243,234,${1 - pulse})`; ctx.lineWidth = 1.5; ctx.stroke();
          }
        }
      });
      const m = proj(M);
      if (m && geoDistance(M, [-s.rot[0], -s.rot[1]]) < Math.PI / 2) {
        ctx.beginPath(); ctx.arc(m[0], m[1], 8, 0, Math.PI * 2); ctx.fillStyle = "#a5763b"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#f7f3ea"; ctx.stroke();
        ctx.font = "12px var(--font-sans), sans-serif"; ctx.fillStyle = "#f7f3ea"; ctx.fillText("MANJIRA", m[0] + 13, m[1] + 4);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // drag to spin
    let start: { x: number; y: number; rot: [number, number] } | null = null;
    const down = (e: PointerEvent) => { start = { x: e.clientX, y: e.clientY, rot: [...state.current.rot] as [number, number] }; state.current.dragging = true; cv.setPointerCapture(e.pointerId); setTouring(false); };
    const move = (e: PointerEvent) => {
      if (!start) return;
      const k = 0.35;
      state.current.rot = [start.rot[0] + (e.clientX - start.x) * k, Math.max(-70, Math.min(70, start.rot[1] - (e.clientY - start.y) * k))];
      state.current.target = [...state.current.rot] as [number, number];
    };
    const up = () => { start = null; state.current.dragging = false; };
    cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up); };
  }, []);

  const j = journeys[sel], s = bySlug(j.slug)!;
  const km = haversine(j.origin, MANJIRA);

  return (
    <div className={styles.layout}>
      <div className={styles.list} role="tablist" aria-label="Seven winter journeys">
        {journeys.map((x, i) => (
          <button key={x.slug} type="button" role="tab" aria-selected={i === sel} className={`${styles.item} press`} onClick={() => { setSel(i); setTouring(false); }}>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.name}>{x.common}</span>
            <span className="mono small">{fmtKm(haversine(x.origin, MANJIRA))} km</span>
          </button>
        ))}
        <button type="button" className="chip" aria-pressed={touring} onClick={() => setTouring(!touring)}>{touring ? "❚❚ Pause tour" : "▶ Play tour"}</button>
      </div>

      <div ref={wrap} className={styles.globe}>
        <canvas ref={canvas} aria-label={`Globe showing the route from ${j.breeds} to Manjira. Drag to spin.`} role="img" />
        <p className={`label ${styles.hint}`}>Drag to spin the globe</p>
      </div>

      <div className={styles.card} aria-live="polite">
        {s.photo?.img && (
          // eslint-disable-next-line @next/next/no-img-element
          <Img key={s.slug} img={s.photo.img} sizes="(max-width: 680px) 92vw, 330px" alt={s.common} className={styles.cardImg} style={{ objectPosition: `${s.focus[0]}% ${s.focus[1]}%` }} />
        )}
        <div className={styles.cardBody}>
          <p className="label">Breeds in</p>
          <h3 className="h4">{j.breeds}</h3>
          <p>{j.line}</p>
          <dl className={styles.dl}>
            <div><dt className="label muted">Straight line</dt><dd className="num">{fmtKm(km)} <small>km</small></dd></div>
            <div><dt className="label muted">Status here</dt><dd>{STATUS_LABEL[s.status]}</dd></div>
          </dl>
          <p className="label muted">Months with records at Manjira</p>
          <Spark months={s.inat.months} className={styles.spark} />
          <Link href={`/birds/${s.slug}/`} className="btn light">{s.common} profile <span className="arrow" aria-hidden>→</span></Link>
        </div>
      </div>
    </div>
  );
}
