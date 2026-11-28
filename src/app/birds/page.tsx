import type { Metadata } from "next";
import Words from "@/components/Words";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Atlas from "@/components/birds/Atlas";
import Compare from "@/components/birds/Compare";
import Cite from "@/components/Cite";
import Counter from "@/components/Counter";
import { checklist } from "@/lib/data";
import { wings } from "@/content/story";
import styles from "./birds.module.css";

export const metadata: Metadata = {
  title: "The birds of Manjira",
  description: "An atlas of 40 birds photographed on the Manjeera reservoir, with field marks, diet, months recorded and calls, plus all 174 species with research-grade records.",
};

export default function BirdsPage() {
  return (
    <>
      <PageHero video="painted-stork-sultanpur" kicker="The birds of Manjeera" title="202 species," accent="one shoreline." lead={<p>{wings.lead}<Cite refs={wings.leadRefs} /></p>} />

      <section className="section tight">
        <div className="wrap">
          <ul className={styles.counts}>
            {wings.counts.map((c) => (
              <li key={c.label} data-reveal>
                <span className="num"><Counter value={c.value} /></span>
                <span className={styles.cLabel}>{c.label}<Cite refs={c.refs} /></span>
                <span className="small muted">{c.note}</span>
              </li>
            ))}
          </ul>
          <p className="small muted" style={{ maxWidth: "70ch", marginTop: 22 }}>{wings.caveat}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="atlas-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>The atlas</p>
            <h2 id="atlas-h" className="h2" data-reveal="words"><Words>Forty birds, <em>every one photographed here.</em></Words></h2>
            <p className="lead" data-reveal>Field marks, diet, the months they are recorded and, for most, a voice to listen to.</p>
          </div>
          <Atlas />
        </div>
      </section>

      <section className="section" style={{ background: "var(--sand)" }} aria-labelledby="apart-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>Field skills</p>
            <h2 id="apart-h" className="h2" data-reveal="words"><Words>Tell them <em>apart.</em></Words></h2>
            <p className="lead" data-reveal>Four pairs that are easy to confuse at a distance. Drag the line to compare.</p>
          </div>
          <Compare />
        </div>
      </section>

      <section className="section band" aria-labelledby="log-h">
        <div className="wrap">
          <div className={styles.logHead}>
            <div className="head" style={{ marginBottom: 0 }}>
              <p className="label" data-reveal>The field log</p>
              <h2 id="log-h" className="h2" data-reveal="words"><Words>What birders <em>saw this month.</em></Words></h2>
            </div>
            <a className="btn ghost" href={wings.ebird} target="_blank" rel="noreferrer">eBird hotspot L34705268 <span className="arrow" aria-hidden>↗</span></a>
          </div>
          <div className={styles.log}>
            <div>
              <p className="label">Recent checklists<Cite refs={[1]} /></p>
              <table className={styles.table}>
                <caption className="sr-only">Recent eBird checklists at the hotspot</caption>
                <thead><tr><th>Date</th><th>Start</th><th>Species</th><th>Observer</th></tr></thead>
                <tbody>{wings.recent.map((r, i) => <tr key={i}><td>{r.date}</td><td>{r.start}</td><td className="num">{r.species}</td><td>{r.observer}</td></tr>)}</tbody>
              </table>
              <p className="small muted" style={{ marginTop: 14 }}>{wings.month}</p>
            </div>
            <div>
              <p className="label">New for the hotspot · November 2026</p>
              <ul className={styles.plainList}>
                {wings.newSpecies.map((n) => <li key={n.common}><span className="h4">{n.common}</span><span className="small muted"><i>{n.scientific}</i> · ×{n.count} · {n.date}</span></li>)}
              </ul>
            </div>
            <div>
              <p className="label">More often here than in the region</p>
              <ul className={styles.iconic}>
                {wings.iconic.map((b) => <li key={b.common}><span>{b.common}</span><b className="num">{b.x}×</b><i style={{ transform: `scaleX(${b.x / 13})` }} /></li>)}
              </ul>
              <p className="small muted" style={{ marginTop: 14 }}>{wings.iconicNote} {wings.audioNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="roll-h">
        <div className="wrap">
          <div className="head wide">
            <p className="label" data-reveal>The roll call<Cite refs={[2]} /></p>
            <h2 id="roll-h" className="h2" data-reveal="words"><Words>All 174 species <em>with research-grade records.</em></Words></h2>
            <p className="lead" data-reveal>Linked names have a full profile. Numbers are research-grade iNaturalist records from the reservoir reach.</p>
          </div>
          <ol className={styles.cols}>
            {checklist.map((c) => (
              <li key={c.scientific}>
                {c.slug ? <Link href={`/birds/${c.slug}/`} className={styles.pro}>{c.common}</Link> : <span>{c.common}</span>}
                <span className={styles.cnt}>{c.count}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
