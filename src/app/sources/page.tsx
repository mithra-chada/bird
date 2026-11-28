import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { sources, facts, species, checklist, scenes, voices, videos, STATUS_LABEL, IUCN_LABEL, SOURCE_ID } from "@/lib/data";
import styles from "./sources.module.css";

export const metadata: Metadata = {
  title: "Sources & credits",
  description: "Every figure, photograph, recording and video on this site, traced to its source and licence.",
};

const NAV = [["sources", "Sources"], ["verified", "Verified vs. editorial"], ["facts", "Facts"], ["ebird", "eBird snapshot"], ["media", "Species & media"], ["video", "Video"], ["checklist", "Full checklist"], ["methods", "Methods & limits"]];

export default function SourcesPage() {
  const methods = fs.readFileSync(path.join(process.cwd(), "src", "content", "methods.txt"), "utf8");
  return (
    <div className={styles.page}>
      <div className={`wrap ${styles.layout}`}>
        <aside className={styles.nav}>
          <p className="label">Field journal · Appendix</p>
          <ol>{NAV.map(([id, l]) => <li key={id}><a href={`#${id === "ebird" ? "ebird-snapshot" : id}`}>{l}</a></li>)}</ol>
          <Link href="/" className="btn ghost">Back to Manjira <span className="arrow" aria-hidden>←</span></Link>
        </aside>
        <div className={styles.body}>
          <h1 className="h1">Sources <em>&amp; credits</em></h1>
          <p className="lead">Everything on this site traces back to a source listed here. Where sources disagree, we show the disagreement rather than choose a winner.</p>

          <h2 id="sources" className="h2">Sources</h2>
          <ol className={styles.sources}>
            {sources.map((s) => (
              <li key={s.id} id={s.id}>
                <span className="small muted">[{s.n}]</span>
                <div>
                  <a href={s.url} target="_blank" rel="noreferrer" className="h4">{s.title} ↗</a>
                  <p className="small">{s.publisher}</p>
                  {s.notes.map((n) => <p key={n} className="small muted">{n}</p>)}
                </div>
                <div className={styles.kind}><span className="label">{s.kind}</span><span className="small muted">{s.date}</span></div>
              </li>
            ))}
          </ol>

          <h2 id="verified" className="h2">Verified vs. editorial</h2>
          <div className={styles.three}>
            <div><h3 className="label">Verified observations</h3><p>Species counts, monthly records, checklists and photographs from eBird, iNaturalist (research grade) and Wikimedia Commons, all with locations at Manjeera or within the reservoir reach.</p></div>
            <div><h3 className="label">Sourced facts</h3><p>History, area, islands, crocodiles, water levels and threats, each with a citation. Where figures conflict we give both.</p></div>
            <div><h3 className="label">Editorial & general knowledge</h3><p>Field marks, diets, general regional status, the ecosystem web, migration routes, the field code and the writing itself. These are general natural history, not site-specific claims, unless a citation says otherwise. Video loops are filmed elsewhere; each names where it was filmed when its source states it.</p></div>
          </div>

          <h2 id="facts" className="h2">Facts</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>Fact</th><th>Value</th><th>Note</th><th>Source</th></tr></thead>
              <tbody>{facts.map((f) => (
                <tr key={f.fact}><td>{f.fact}</td><td className="h4">{f.value}</td><td className="small muted">{f.note}</td><td className="small muted">{f.refs.map((r) => <a key={r} href={`#${SOURCE_ID[r]}`}>[{r}]</a>)}</td></tr>
              ))}</tbody>
            </table>
          </div>

          <h2 id="ebird-snapshot" className="h2">eBird snapshot</h2>
          <p>Hotspot L34705268, “Anantha Padmanabha Swamy Temple -- Manjeera”, Sangareddy, Telangana, India: 202 species, 102 checklists, 66 eBirders. November 2026: 125 species from 6 checklists. Habitat photographs on the hotspot page are © their authors and are linked, not reproduced: ML657891054 (Shubham Nagla), ML654554390 (Sriram Reddy), ML635499441 (Anirudh Singh).</p>

          <h2 id="media" className="h2">Species & media</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>Species</th><th>Status</th><th>iNat records</th><th>IUCN</th><th>Photograph</th><th>Recording</th></tr></thead>
              <tbody>{species.map((s) => (
                <tr key={s.slug}>
                  <td><Link href={`/birds/${s.slug}/`} className="h4">{s.common}</Link><br /><i className="small muted">{s.scientific}</i></td>
                  <td className="small">{STATUS_LABEL[s.status]}<br /><span className="muted">{s.statusBasis}</span></td>
                  <td className="small muted">{s.inat.count}</td>
                  <td className="small">{s.iucn ? IUCN_LABEL[s.iucn] : "—"}</td>
                  <td className="small">{s.photo ? <><a href={s.photo.page} target="_blank" rel="noreferrer">{s.photo.attribution ?? `${s.photo.author} · ${s.photo.license}`}</a><br /><span className="muted">{s.photo.license} · {s.photo.date}</span></> : "—"}</td>
                  <td className="small">{s.sound ? <><a href={s.sound.page} target="_blank" rel="noreferrer">{s.sound.attribution}</a><br /><span className="muted">{s.sound.license} · {s.sound.scope === "global" ? "outside India" : s.sound.scope === "india" ? "India" : "Manjeera"} · {s.sound.place}</span></> : "—"}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <div className={styles.two}>
            <div>
              <h3 className="label">Scene photographs</h3>
              <ul className={styles.plain}>{scenes.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.name}</a> — {s.credit}</li>)}</ul>
            </div>
            <div>
              <h3 className="label">Dawn voices</h3>
              <ul className={styles.plain}>{voices.map((v) => <li key={v.url}><a href={v.url} target="_blank" rel="noreferrer">{v.name}</a> — {v.credit}</li>)}</ul>
              <p className="small muted">The wind, water and insect bed is synthesised in the browser with the Web Audio API. No recording is used for it.</p>
            </div>
          </div>

          <h2 id="video" className="h2">Video</h2>
          <p className="small muted">Openly licensed clips from Pexels (Pexels License) and Wikimedia Commons (Creative Commons), trimmed to short silent loops. None was filmed at Manjeera. Where the source names the place it was filmed, the site shows it; otherwise it says the location is not stated.</p>
          <ul className={styles.plain}>
            {videos.map((v) => <li key={v.id}><a href={v.page} target="_blank" rel="noreferrer">{v.file}</a> — {v.author}, {v.license}{v.licenseUrl && <> (<a href={v.licenseUrl} target="_blank" rel="noreferrer">licence</a>)</>}. {v.caption}, {v.place}.</li>)}
          </ul>

          <h2 id="checklist" className="h2">Full checklist · {checklist.length} species</h2>
          <p className="small muted">Research-grade iNaturalist bird observations within 17.55–17.80°N, 77.85–78.20°E, retrieved 27 Nov 2026, with record counts.</p>
          <ol className={styles.check}>
            {checklist.map((c) => <li key={c.scientific}>{c.slug ? <Link href={`/birds/${c.slug}/`}>{c.common}</Link> : c.common} <i className="muted">{c.scientific}</i> <span className="mono small muted">· {c.count}</span></li>)}
          </ol>

          <h2 id="methods" className="h2">Methods & limits</h2>
          <p>{methods}</p>
          <p>Distances on this site are great-circle (straight-line) distances from each species’ general breeding range to Manjira, computed from the coordinates used for the migration arcs. They are not measured flight paths.</p>
        </div>
      </div>
    </div>
  );
}
