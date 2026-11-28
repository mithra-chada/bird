import Link from "next/link";
import Words from "@/components/Words";
import HeroReel from "@/components/home/HeroReel";
import Chapters from "@/components/home/Chapters";
import FilmBand from "@/components/home/FilmBand";
import BirdCarousel from "@/components/birds/BirdCarousel";
import VideoLoop, { VideoCredit } from "@/components/VideoLoop";
import Counter from "@/components/Counter";
import Cite from "@/components/Cite";
import { video, scene, journeys } from "@/lib/data";
import { MANJIRA, haversine, fmtKm } from "@/lib/geo";
import { wetland, wings } from "@/content/story";
import styles from "./home.module.css";
import Img from "@/components/Img";

export default function Home() {
  const jacana = scene("Jacana in Courtship");
  const flock2008 = scene("Migratory Birds Manjira");
  const travel = journeys.map((j) => ({ ...j, km: haversine(j.origin, MANJIRA) })).sort((a, b) => b.km - a.km);

  return (
    <>
      <HeroReel />

      {/* 01 · The wetland */}
      <section className="section">
        <div className={`wrap ${styles.intro}`}>
          <div className={styles.introText}>
            <p className="label" data-reveal>The wetland · Manjira River, 724 km</p>
            <h2 className="h2" data-reveal="words"><Words>A river that learned <em>to stand still.</em></Words></h2>
            <p className="lead" data-reveal>{wetland.lead}<Cite refs={wetland.leadRefs} /></p>
            <p className="body" data-reveal>{wetland.paras[2].t}<Cite refs={wetland.paras[2].refs} /> {wetland.paras[3].t}<Cite refs={wetland.paras[3].refs} /></p>
            <dl className={styles.stats}>
              {wetland.stats.map((s) => (
                <div key={s.label} data-reveal>
                  <dd className="num"><Counter value={s.value} />{s.unit && <span className={styles.unit}>{s.unit}</span>}</dd>
                  <dt className="small muted">{s.label}<Cite refs={s.refs} /></dt>
                </div>
              ))}
            </dl>
          </div>
          {jacana?.img && (
            <figure className={styles.introFig}>
              <div className={`media ${styles.tall}`} data-reveal="media">
                <Img img={jacana.img} alt="A Pheasant-tailed Jacana in breeding plumage on the lotus beds at Manjira" sizes="(max-width: 960px) 92vw, 36vw" style={{ objectPosition: "58% 50%" }} />
              </div>
              <figcaption className="credit">A Pheasant-tailed Jacana in courtship display at Manjira, August 2020. Photo: <a href={jacana.url} target="_blank" rel="noreferrer">Hari K Patibanda</a>, CC BY 2.0, via Wikimedia Commons.</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* 02 · Chapters */}
      <section className={`section ${styles.chapters}`}>
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>Life on the reservoir</p>
            <h2 className="h2" data-reveal="words"><Words>Five ways into <em>one wetland.</em></Words></h2>
          </div>
          <Chapters />
        </div>
      </section>

      {/* 03 · Counts */}
      <section className="section band">
        <div className={`wrap ${styles.counts}`}>
          <div>
            <p className="label" data-reveal>The wings</p>
            <h2 className="h2" data-reveal="words"><Words><span className="num">202</span> species, <em>one shoreline.</em></Words></h2>
            <p className="lead" data-reveal style={{ marginTop: 22 }}>{wings.lead}<Cite refs={wings.leadRefs} /></p>
            <ul className={styles.countList}>
              {wings.counts.map((c) => (
                <li key={c.label} data-reveal>
                  <span className={`num ${styles.big}`}><Counter value={c.value} /></span>
                  <span><span className={styles.cLabel}>{c.label}<Cite refs={c.refs} /></span><span className="small muted">{c.note}</span></span>
                </li>
              ))}
            </ul>
            <p className="small muted" style={{ maxWidth: "60ch" }}>{wings.caveat}</p>
          </div>
          <figure className={styles.portrait}>
            <div className="media" data-reveal="media" style={{ aspectRatio: "9 / 14" }}><VideoLoop v={video("wt-kingfisher-v")} fill /></div>
            <VideoCredit v={video("wt-kingfisher-v")} />
          </figure>
        </div>
      </section>

      {/* 04 · Birds */}
      <section className="section">
        <div className="wrap">
          <div className={styles.rowHead}>
            <div className="head" style={{ marginBottom: 0 }}>
              <p className="label" data-reveal>The atlas · 40 profiles</p>
              <h2 className="h2" data-reveal="words"><Words>Every one photographed <em>on this reservoir.</em></Words></h2>
            </div>
            <Link href="/birds/" className="btn ghost">Open the atlas <span className="arrow" aria-hidden>→</span></Link>
          </div>
          <BirdCarousel />
        </div>
      </section>

      {/* 05 · Film moment */}
      <FilmBand id="glossy-ibis">
        <p className="label" style={{ color: "rgba(247,243,234,.8)" }}>From the field code</p>
        <p className="h2" style={{ maxWidth: "18ch" }}>Let flocks rest. <em>Their winter fat is their fuel for the journey home.</em></p>
      </FilmBand>

      {/* 06 · Flyways */}
      <section className="section">
        <div className={`wrap ${styles.fly}`}>
          <figure className={styles.portrait}>
            <div className="media" data-reveal="media" style={{ aspectRatio: "9 / 14" }}><VideoLoop v={video("flamingos-aerial-v")} fill /></div>
            <VideoCredit v={video("flamingos-aerial-v")} />
          </figure>
          <div>
            <p className="label" data-reveal>The migration · Central Asian Flyway</p>
            <h2 className="h2" data-reveal="words"><Words>Every winter, <em>the north arrives.</em></Words></h2>
            <p className="lead" data-reveal style={{ marginTop: 22 }}>The 2010–12 survey recorded 55 winter migrants among Manjeera’s 164 species.<Cite refs={[3]} /> Seven of them, traced from their breeding grounds:</p>
            <ol className={styles.travel}>
              {travel.map((j) => (
                <li key={j.slug} data-reveal>
                  <Link href={`/birds/${j.slug}/`} className={styles.tRow}>
                    <span className="h4">{j.common}</span>
                    <span className="small muted">{j.breeds}</span>
                    <span className={styles.km}>{fmtKm(j.km)} km</span>
                    <i className={styles.tBar} style={{ transform: `scaleX(${j.km / travel[0].km})` }} />
                  </Link>
                </li>
              ))}
            </ol>
            <p className="credit" style={{ marginTop: 14 }}>Straight-line distances from each species’ general breeding range: illustrative, not tracking data.</p>
            <Link href="/flyways/" className="btn" style={{ marginTop: 28 }}>Follow the flyways <span className="arrow" aria-hidden>→</span></Link>
          </div>
        </div>
      </section>

      {/* 07 · Visit */}
      <section className={`section ${styles.visit}`}>
        <div className="wrap">
          <div className={`panel ${styles.visitPanel}`}>
            {flock2008?.img && (
              <figure className={styles.visitFig}>
                <div className="media" data-reveal="media">
                  <Img img={flock2008.img} alt="Painted storks, a grey heron and cormorants in the shallows at Manjira, February 2008" sizes="(max-width: 960px) 92vw, 46vw" />
                </div>
                <figcaption className="credit">February, in the shallows at Manjira. Photo: <a href={flock2008.url} target="_blank" rel="noreferrer">Ravinder Thakur</a>, CC BY-SA 3.0, via Wikimedia Commons.</figcaption>
              </figure>
            )}
            <div className={styles.visitText}>
              <p className="label" data-reveal>Plan a visit</p>
              <h2 className="h2" data-reveal="words"><Words>Come early, <em>come in winter.</em></Words></h2>
              <p className="lead" data-reveal>November to March, at first light, when the water is busiest. Watch from the bund, keep back from the water’s edge, and give the islands a wide berth.</p>
              <div className={styles.ctas} data-reveal>
                <Link href="/visit/" className="btn">Plan your visit <span className="arrow" aria-hidden>→</span></Link>
                <a href="https://ebird.org/hotspot/L34705268" className="btn ghost" target="_blank" rel="noreferrer">eBird hotspot <span className="arrow" aria-hidden>↗</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
