import type { Metadata } from "next";
import Words from "@/components/Words";
import PageHero from "@/components/PageHero";
import Cite from "@/components/Cite";
import MonthPicker from "@/components/visit/MonthPicker";
import FieldGlass from "@/components/visit/FieldGlass";
import Voices from "@/components/visit/Voices";
import { scene } from "@/lib/data";
import { fieldCode, visitFacts, wings } from "@/content/story";
import styles from "./visit.module.css";

export const metadata: Metadata = {
  title: "Plan a visit",
  description: "When to go, where to watch from and how to behave at Manjeera Wildlife Sanctuary: best season, what you can see each month, the field code and how to share your sightings.",
};

export default function VisitPage() {
  const photo = scene("Migratory Birds Manjira");
  return (
    <>
      <PageHero video="flock-hokersar" kicker="Plan a visit" title="Come early," accent="come in winter."
        lead={<p>November to March, at first light, when the water is busiest. A place still deciding whether it can survive its visitors deserves a careful one.</p>} />

      <section className="section tight" aria-labelledby="facts-h">
        <div className="wrap">
          <h2 id="facts-h" className="sr-only">Visit essentials</h2>
          <dl className={styles.facts}>
            {visitFacts.map((f) => (
              <div key={f.label} data-reveal>
                <dt className="label">{f.label}</dt>
                <dd className="h3">{f.value}<Cite refs={f.refs} /></dd>
                <dd className="small muted">{f.note}</dd>
              </div>
            ))}
          </dl>
          <p className="small muted" style={{ maxWidth: "72ch", marginTop: 28 }}>Access, entry rules and timings are set locally and can change. Confirm them before you travel; this site lists only what its sources support.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="month-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>What you can see</p>
            <h2 id="month-h" className="h2" data-reveal="words"><Words>Month by month, <em>bird by bird.</em></Words></h2>
          </div>
          <MonthPicker />
        </div>
      </section>

      {photo?.img && (
        <section className="section" style={{ background: "var(--sand)" }} aria-labelledby="glass-h">
          <div className="wrap">
            <div className="head">
              <p className="label" data-reveal>Field glass</p>
              <h2 id="glass-h" className="h2" data-reveal="words"><Words>Five birds in <em>one photograph.</em></Words></h2>
              <p className="lead" data-reveal>A real February morning at Manjira. Move the binoculars across the shallows and hold steady on a bird to name it. On a phone, drag a finger; with a keyboard, use the arrow keys.</p>
            </div>
            <FieldGlass photo={photo} />
          </div>
        </section>
      )}

      <section className="section band" aria-labelledby="voices-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>Listen before you go</p>
            <h2 id="voices-h" className="h2" data-reveal="words"><Words>Voices of <em>the dawn.</em></Words></h2>
            <p className="lead" data-reveal>Four calls you are likely to hear, from openly licensed recordings. Listen here, not there: don’t play calls in the field.</p>
          </div>
          <Voices />
        </div>
      </section>

      <section className="section" id="code" aria-labelledby="code-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>Good practice, written for Manjeera</p>
            <h2 id="code-h" className="h2" data-reveal="words"><Words>The field <em>code.</em></Words></h2>
            <p className="lead" data-reveal>{fieldCode.lead}</p>
          </div>
          <ol className={styles.code}>
            {fieldCode.rules.map((r, i) => (
              <li key={r.t} data-reveal>
                <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{r.t}</h3>
                <p className="body">{r.b}</p>
              </li>
            ))}
          </ol>
          <div className={`panel ${styles.share}`} data-reveal>
            <div>
              <h3 className="h2">Count, <em>and share.</em></h3>
              <p className="lead" style={{ marginTop: 14 }}>Every checklist submitted to eBird becomes data that can protect this place.</p>
            </div>
            <a href={wings.ebird} className="btn" target="_blank" rel="noreferrer">Add your checklist <span className="arrow" aria-hidden>↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
