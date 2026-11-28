"use client";
import Link from "next/link";
import { useState } from "react";
import VideoLoop, { VideoCredit } from "@/components/VideoLoop";
import Cite from "@/components/Cite";
import { video, scene, type Credit } from "@/lib/data";
import styles from "./Chapters.module.css";
import Img from "@/components/Img";

type Chapter = { id: string; title: string; body: string; refs: number[]; href: string; cta: string; media: { video?: string; scene?: string; alt?: string } };

const CHAPTERS: Chapter[] = [
  { id: "wetland", title: "The wetland", body: "The Manjira is stopped twice in Sangareddy district, by the Singur dam upstream and the Manjeera dam downstream, about 20 km apart. Between them the river slows into a long reservoir of drowned scrub, braided channels, reed fringes and islands.", refs: [7], href: "/sanctuary/", cta: "The sanctuary", media: { scene: "satellite", alt: "Singur Lake from orbit, 18 Nov 2024. Contains modified Copernicus Sentinel data (ESA)" } },
  { id: "birds", title: "The birds", body: "202 species at one eBird hotspot on the reservoir, 174 with research-grade iNaturalist records and 164 in the 2010–12 field survey. Painted storks are named among the significant breeders here.", refs: [1, 2, 3], href: "/birds/", cta: "Meet the birds", media: { video: "painted-storks-preening" } },
  { id: "migration", title: "The migration", body: "The 2010–12 survey recorded 55 winter migrants. Wildlife photographers have since reported 117 migratory species. Most arrive with the cool season, which is why November to March is the time to visit.", refs: [3, 7, 4], href: "/flyways/", cta: "Where they come from", media: { video: "flock-foggy" } },
  { id: "islands", title: "The islands", body: "Sources count nine small islands with wide marshy fringes where waterbirds nest. Water keeps out dogs, people and most predators. The sanctuary itself began in 1978 as a refuge for the mugger crocodile.", refs: [4, 3], href: "/sanctuary/#islands", cta: "Explore the reach", media: { video: "wetland-roost" } },
  { id: "water", title: "The water", body: "In early November 2026 the Singur reservoir held 2.60 of 29.91 TMC ft. The same water supplies Hyderabad, and in dry years people and wildlife draw on the same shrinking pool.", refs: [6, 3], href: "/sanctuary/#future", cta: "The water, in detail", media: { scene: "Manjeera Dam", alt: "The Manjeera dam at Kalpagur with low water" } },
];

/** Only the open chapter runs a video; its neighbours hold just the poster, so one decoder works at a time. */
function Media({ c, active }: { c: Chapter; active: boolean }) {
  if (c.media.video) {
    const v = video(c.media.video);
    // eslint-disable-next-line @next/next/no-img-element
    return active ? <VideoLoop v={v} fill priority /> : <img src={v.poster} alt="" className={styles.img} loading="lazy" decoding="async" />;
  }
  const s = scene(c.media.scene!) as Credit | undefined;
  return s?.img ? <Img img={s.img} alt={c.media.alt ?? ""} sizes="(max-width: 900px) 92vw, 56vw" className={styles.img} /> : null;
}

export default function Chapters() {
  const [open, setOpen] = useState(0);
  const cur = CHAPTERS[open];
  const s = cur.media.scene ? scene(cur.media.scene) : undefined;
  return (
    <div className={styles.grid}>
      <ol className={styles.list}>
        {CHAPTERS.map((c, i) => (
          <li key={c.id} className={`${styles.item} ${i === open ? styles.open : ""}`}>
            <button type="button" className={styles.trigger} aria-expanded={i === open} aria-controls={`ch-${c.id}`} onClick={() => setOpen(i)}>
              <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`h3 ${styles.t}`}>{c.title}</span>
              <span className={styles.plus} aria-hidden />
            </button>
            <div id={`ch-${c.id}`} className={styles.panel} role="region" aria-label={c.title}>
              <div className={styles.inner}>
                <p className="body">{c.body}<Cite refs={c.refs} /></p>
                <Link href={c.href} className="btn ghost">{c.cta} <span className="arrow" aria-hidden>→</span></Link>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.side}>
        <div className={styles.stage}>
          {CHAPTERS.map((c, i) => (
            <div key={c.id} className={`${styles.layer} ${i === open ? styles.layerOn : ""}`} aria-hidden={i !== open}>
              {Math.abs(i - open) <= 1 && <Media c={c} active={i === open} />}
            </div>
          ))}
        </div>
        {cur.media.video ? <VideoCredit v={video(cur.media.video)} /> : s && (
          <p className="credit">{cur.media.alt}. Photo: <a href={s.url} target="_blank" rel="noreferrer">{s.credit.split(",")[0]}</a>, {s.credit.split(",").slice(1).join(",").trim()}, via Wikimedia Commons.</p>
        )}
      </div>
    </div>
  );
}
