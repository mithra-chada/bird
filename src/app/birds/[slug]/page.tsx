import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { species, bySlug, videosFor, comparePairs, STATUS_LABEL, HABITAT_LABEL, IUCN_LABEL, photoCredit } from "@/lib/data";
import { MANJIRA, haversine, fmtKm } from "@/lib/geo";
import PageHero from "@/components/PageHero";
import VideoLoop, { VideoCredit } from "@/components/VideoLoop";
import MonthRing from "@/components/birds/MonthRing";
import CallPlayer from "@/components/birds/CallPlayer";
import OriginMap from "@/components/birds/OriginMap";
import styles from "./species.module.css";
import Img from "@/components/Img";

export function generateStaticParams() {
  return species.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = bySlug((await params).slug);
  if (!s) return {};
  return {
    title: `${s.common} (${s.scientific})`,
    description: `${s.common} at Manjeera Wildlife Sanctuary: ${s.story}`,
    openGraph: s.photo?.img ? { images: [{ url: s.photo.img.url, alt: s.common }] } : undefined,
  };
}

export default async function SpeciesPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = bySlug((await params).slug);
  if (!s) notFound();
  const prev = species[(s.index + species.length - 1) % species.length];
  const next = species[(s.index + 1) % species.length];
  const films = videosFor(s.slug);
  const pair = comparePairs.find((p) => p.a.slug === s.slug || p.b.slug === s.slug);
  const twin = pair ? bySlug(pair.a.slug === s.slug ? pair.b.slug : pair.a.slug) : null;
  const km = s.journey ? haversine(s.journey.origin, MANJIRA) : 0;
  const records = s.inat.months.reduce((a, b) => a + b, 0);

  return (
    <article>
      <PageHero
        kicker={`No. ${String(s.index + 1).padStart(2, "0")} of ${species.length} · ${s.family}`}
        title={s.common}
        lead={<><p><i>{s.scientific}</i></p><p>{s.story}</p></>}
        image={s.photo?.img ? {
          url: s.photo.img.url, srcset: s.photo.img.srcset, alt: s.common, position: `${s.focus[0]}% ${s.focus[1]}%`,
          credit: <>{s.photo.atManjeera ? "Recorded in the Manjeera reservoir area. " : ""}{photoCredit(s.photo)} · {s.photo.date} · <a href={s.photo.page} target="_blank" rel="noreferrer">source</a></>,
        } : undefined}
      />

      <section className="section tight">
        <div className="wrap">
          <dl className={styles.facts}>
            <div data-reveal><dt className="label">Status</dt><dd className="h4">{s.statusLabel}</dd><dd className="small muted">{STATUS_LABEL[s.status]} · {s.statusBasis}</dd></div>
            <div data-reveal><dt className="label">Habitat</dt><dd className="h4">{s.habitats.map((h) => HABITAT_LABEL[h]).join(", ")}</dd></div>
            <div data-reveal><dt className="label">IUCN</dt><dd className="h4">{s.iucn ? IUCN_LABEL[s.iucn] : "Not listed here"}</dd><dd className="small muted">via iNaturalist, Nov 2026</dd></div>
            <div data-reveal><dt className="label">Records here</dt><dd className="h4">{records} research-grade</dd><dd className="small muted">iNaturalist, reservoir reach</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.main}>
            <div data-reveal>
              <p className="label">Field marks</p>
              <ol className={styles.marks}>{s.fieldMarks.map((m, i) => <li key={m}><span>{String(i + 1).padStart(2, "0")}</span>{m}</li>)}</ol>
            </div>
            <div className={styles.two}>
              <div data-reveal><p className="label">Diet</p><p className="lead">{s.diet}</p></div>
              {s.siteNote && <div data-reveal><p className="label">At Manjeera</p><p className="lead">{s.siteNote}</p></div>}
            </div>
            {films.length > 0 && (
              <div className={styles.films}>
                <p className="label">On film</p>
                {films.slice(0, 1).map((v) => (
                  <figure key={v.id} className={styles.film}>
                    <div data-reveal="media" className="media" style={{ aspectRatio: v.orientation === "v" ? "4 / 5" : "16 / 9" }}><VideoLoop v={v} fill /></div>
                    <VideoCredit v={v} />
                  </figure>
                ))}
                {films.length > 1 && (
                  <div className={styles.moreFilms}>
                    {films.slice(1, 3).map((v) => (
                      <figure key={v.id} className={styles.film}>
                        <div className="media" style={{ aspectRatio: "16 / 10" }}><VideoLoop v={v} fill /></div>
                        <VideoCredit v={v} />
                      </figure>
                    ))}
                  </div>
                )}
                <p className="small muted">Footage is filmed elsewhere and shows behaviour you can watch at Manjira; each clip names where it was filmed when the source says so.</p>
              </div>
            )}
            {s.sound && <div data-reveal><p className="label" style={{ marginBottom: 14 }}>Voice</p><CallPlayer sound={s.sound} name={s.common} /></div>}
          </div>

          <aside className={styles.side}>
            <div className={`panel ${styles.card}`} data-reveal>
              <p className="label">When it’s recorded here</p>
              <MonthRing months={s.inat.months} className={styles.ring} />
              <p className="small muted">Research-grade iNaturalist records from the reservoir reach, by month. The reed arc marks November–March. Counts show where people looked as well as where the birds were.</p>
            </div>
            {s.journey && (
              <div className={`band ${styles.card} ${styles.journey}`} data-reveal>
                <p className="label">Where it comes from</p>
                <OriginMap origin={s.journey.origin} label={s.journey.breeds} className={styles.globe} />
                <p className="h4">{s.journey.breeds}</p>
                <p className="small">{s.journey.line}</p>
                <p className="num" style={{ fontSize: "2rem" }}>≈ {fmtKm(km)} <span className="small" style={{ fontFamily: "var(--font-sans)" }}>km to Manjira</span></p>
                <p className="credit" style={{ color: "var(--on-teal-muted)" }}>Great circle from the general breeding range: illustrative, not tracking data.</p>
                <Link href="/flyways/" className="btn light">All seven journeys <span className="arrow" aria-hidden>→</span></Link>
              </div>
            )}
            {twin && pair && (
              <div className={`panel ${styles.card}`} data-reveal>
                <p className="label">Easily confused with</p>
                <Link href={`/birds/${twin.slug}/`} className="h3">{twin.common} →</Link>
                <p className="small">{pair.a.slug === s.slug ? pair.b.key : pair.a.key}</p>
                <Link href="/birds/#apart-h" className="small link" style={{ justifySelf: "start" }}>Compare side by side</Link>
              </div>
            )}
          </aside>
        </div>
      </section>

      <nav className={styles.pager} aria-label="Browse species">
        <Link href={`/birds/${prev.slug}/`} className={styles.pg}>
          {prev.photo?.img && <Img img={prev.photo.img} alt="" sizes="88px" style={{ objectPosition: `${prev.focus[0]}% ${prev.focus[1]}%` }} />}
          <span><span className="label">Previous</span><span className="h3">{prev.common}</span></span>
        </Link>
        <Link href={`/birds/${next.slug}/`} className={`${styles.pg} ${styles.pgNext}`}>
          <span><span className="label">Next</span><span className="h3">{next.common}</span></span>
          {next.photo?.img && <Img img={next.photo.img} alt="" sizes="88px" style={{ objectPosition: `${next.focus[0]}% ${next.focus[1]}%` }} />}
        </Link>
      </nav>
    </article>
  );
}
