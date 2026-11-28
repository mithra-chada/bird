import type { Metadata } from "next";
import Words from "@/components/Words";
import PageHero from "@/components/PageHero";
import Cite from "@/components/Cite";
import Counter from "@/components/Counter";
import ReachStory from "@/components/sanctuary/ReachStory";
import FoodWeb from "@/components/sanctuary/FoodWeb";
import StorageGauge from "@/components/sanctuary/StorageGauge";
import { scene, type Credit } from "@/lib/data";
import { wetland, islands, mugger, ecosystem, future } from "@/content/story";
import styles from "./sanctuary.module.css";
import Img from "@/components/Img";

export const metadata: Metadata = {
  title: "The sanctuary: wetland, islands, mugger and water",
  description: "The Manjira reach between the Singur and Manjeera dams: how the reservoir formed, its nine islands, the mugger crocodile, the food web and the falling water.",
};

function Photo({ c, alt, caption, ratio, className, sizes = "(max-width: 960px) 92vw, 1300px" }: { c?: Credit; alt: string; caption: string; ratio: string; className?: string; sizes?: string }) {
  if (!c?.img) return null;
  const [who, ...rest] = c.credit.split(",");
  return (
    <figure className={`${styles.fig} ${className ?? ""}`}>
      <div className="media" data-reveal="media" style={{ aspectRatio: ratio }}>
        <Img img={c.img} alt={alt} sizes={sizes} />
      </div>
      <figcaption className="credit">{caption} Photo: <a href={c.url} target="_blank" rel="noreferrer">{who.replace("User:", "")}</a>, {rest.join(",").trim()}, via Wikimedia Commons.</figcaption>
    </figure>
  );
}

export default function SanctuaryPage() {
  return (
    <>
      <PageHero video="egrets-wetland" kicker={`The wetland · ${wetland.kicker}`} title={wetland.title[0]} accent={wetland.title[1]}
        lead={<p>{wetland.lead}<Cite refs={wetland.leadRefs} /></p>} />

      <section className="section">
        <div className={`wrap ${styles.wet}`}>
          <div className={styles.wetText}>
            {wetland.paras.map((p) => <p key={p.t} className="lead" data-reveal>{p.t}<Cite refs={p.refs} /></p>)}
            <dl className={styles.stats}>
              {wetland.stats.map((s) => (
                <div key={s.label} data-reveal>
                  <dd className="num"><Counter value={s.value} />{s.unit && <span className={styles.unit}>{s.unit}</span>}</dd>
                  <dt className="small"><b>{s.label}</b><Cite refs={s.refs} /></dt>
                  <dd className="small muted">{s.note}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Photo c={scene("Jacana Flying Away")} alt="A Pheasant-tailed Jacana taking off from the lotus beds at Manjira" caption="A Pheasant-tailed Jacana takes off from the lotus beds at Manjira, August 2020." ratio="3 / 4.2" sizes="(max-width: 960px) 92vw, 34vw" />
        </div>
      </section>

      <section className="section" id="islands" style={{ paddingTop: 0 }} aria-labelledby="isl-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>{islands.kicker}</p>
            <h2 id="isl-h" className="h2" data-reveal="words"><Words>{islands.title[0]} <em>{islands.title[1]}</em></Words></h2>
          </div>
          <Photo c={scene("satellite")} alt="Singur Lake seen from orbit by Sentinel-2" caption="Singur Lake from orbit, 18 Nov 2024. Contains modified Copernicus Sentinel data (ESA)." ratio="16 / 8" className={styles.sat} />
          <ReachStory />
          <p className="small muted" style={{ maxWidth: "70ch", marginTop: 24 }}>{islands.hotspot} <a className="link" href="https://ebird.org/hotspot/L34705268" target="_blank" rel="noreferrer">Open the hotspot on eBird ↗</a></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="mug-h">
        <div className="wrap">
          <div className={`panel ${styles.mug}`}>
            <div>
              <p className="label" data-reveal>{mugger.kicker}</p>
              <h2 id="mug-h" className="h2" data-reveal="words"><Words>{mugger.title[0]} <em>{mugger.title[1]}</em></Words></h2>
            </div>
            <ul className={styles.mugList}>
              {mugger.stats.map((m) => <li key={m.big} data-reveal><span className="num">{m.big}</span><span className="body">{m.body}<Cite refs={m.refs} /></span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="web" style={{ paddingTop: 0 }} aria-labelledby="web-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>{ecosystem.kicker}</p>
            <h2 id="web-h" className="h2" data-reveal="words"><Words>{ecosystem.title[0]} <em>{ecosystem.title[1]}</em></Words></h2>
            <p className="lead" data-reveal>{ecosystem.lead}</p>
          </div>
          <FoodWeb />
          <p className="small muted" style={{ marginTop: 18, maxWidth: "80ch" }}>{ecosystem.note}<Cite refs={ecosystem.noteRefs} /></p>
          <div className={styles.stories}>
            {ecosystem.stories.map((st) => (
              <Photo key={st.title} c={scene(st.scene)} alt={st.caption} caption={`${st.title}. ${st.caption.split(". Photo:")[0]}.`} ratio="3 / 2" sizes="(max-width: 960px) 92vw, 46vw" />
            ))}
          </div>
          <ul className={styles.eco}>
            {ecosystem.counts.map((c) => <li key={c.label} data-reveal><span className="num"><Counter value={c.value} /></span><span className="small">{c.label}</span></li>)}
          </ul>
          <p className="small muted" style={{ maxWidth: "80ch" }}>{ecosystem.countsNote}<Cite refs={ecosystem.countsRefs} /></p>
        </div>
      </section>

      <section className="section" id="future" style={{ background: "var(--sand)" }} aria-labelledby="fut-h">
        <div className="wrap">
          <div className="head wide">
            <p className="label" data-reveal>{future.kicker}</p>
            <h2 id="fut-h" className="h2" data-reveal="words"><Words>{future.title[0]} <em>{future.title[1]}</em></Words></h2>
          </div>
          <StorageGauge />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Photo c={scene("Manjeera Dam")} alt="The Manjeera dam at Kalpagur, Sangareddy, with low water" caption="Manjeera Dam, Kalpagur, Sangareddy, June 2016." ratio="16 / 7" />
          <div className={styles.threats}>
            <p className="label">What the water carries</p>
            <ol>
              {future.threats.map((t, i) => <li key={t.title} data-reveal><span className={styles.tn}>{String(i + 1).padStart(2, "0")}</span><h3 className="h3">{t.title}</h3><p className="body">{t.body}<Cite refs={t.refs} /></p></li>)}
            </ol>
          </div>
          <div className={`band ${styles.ramsar}`} data-reveal>
            <p className="label">{future.ramsar.kicker}</p>
            <p className="h1">{future.ramsar.title}</p>
            <p className="body" style={{ maxWidth: "62ch" }}>{future.ramsar.body}<Cite refs={future.ramsar.refs} /> Check the <a className="link" href={future.ramsar.link} target="_blank" rel="noreferrer">Ramsar Sites Information Service ↗</a> for the current status.</p>
          </div>
        </div>
      </section>
    </>
  );
}
