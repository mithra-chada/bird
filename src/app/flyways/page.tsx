import type { Metadata } from "next";
import Words from "@/components/Words";
import PageHero from "@/components/PageHero";
import FlywayGlobe from "@/components/flyways/FlywayGlobe";
import ArrivalCalendar from "@/components/flyways/ArrivalCalendar";
import FilmBand from "@/components/home/FilmBand";
import BirdCarousel from "@/components/birds/BirdCarousel";
import Cite from "@/components/Cite";
import { species } from "@/lib/data";
import { migration } from "@/content/story";

export const metadata: Metadata = {
  title: "Flyways: where Manjira's birds come from",
  description: "Seven winter journeys from breeding grounds across Eurasia to the Manjeera reservoir in Telangana, and a calendar of when each species is recorded.",
};

export default function FlywaysPage() {
  const visitors = species.filter((s) => s.status === "winter" || s.status === "monsoon").map((s) => s.slug);
  return (
    <>
      <PageHero video="flock-foggy" kicker={`The migration · ${migration.kicker}`} title={migration.title[0]} accent={migration.title[1]}
        lead={<>{migration.body.map((b) => <p key={b.t}>{b.t}<Cite refs={b.refs} /></p>)}</>} />

      <section className="section band" aria-labelledby="globe-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>Breeding grounds → Manjeera</p>
            <h2 id="globe-h" className="h2" data-reveal="words"><Words>Seven journeys, <em>one destination.</em></Words></h2>
            <p className="lead" data-reveal>Choose a bird to follow its route, or let the tour run. Drag the globe to turn it.</p>
          </div>
          <FlywayGlobe />
          <p className="credit" style={{ marginTop: 24, color: "var(--on-teal-muted)" }}>{migration.arcsNote}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="cal-h">
        <div className="wrap">
          <div className="head wide">
            <p className="label" data-reveal>The calendar of arrivals<Cite refs={[2]} /></p>
            <h2 id="cal-h" className="h2" data-reveal="words"><Words>When the water <em>fills with wings.</em></Words></h2>
            <p className="lead" data-reveal>{migration.calendarNote.replace("Turmeric marks winter visitors, indigo monsoon visitors, chalk residents.", "Reed marks winter visitors, teal monsoon visitors, grey residents.")}</p>
          </div>
          <ArrivalCalendar slugs={migration.calendarSlugs} />
        </div>
      </section>

      <FilmBand id="flock-hokersar">
        <p className="label" style={{ color: "rgba(247,243,234,.8)" }}>The cool season</p>
        <p className="h2" style={{ maxWidth: "16ch" }}>November to March, <em>at first light.</em></p>
      </FilmBand>

      <section className="section" aria-labelledby="vis-h">
        <div className="wrap">
          <div className="head">
            <p className="label" data-reveal>Seasonal visitors in the atlas</p>
            <h2 id="vis-h" className="h2" data-reveal="words"><Words>The ones who <em>come and go.</em></Words></h2>
          </div>
          <BirdCarousel slugs={visitors} />
        </div>
      </section>
    </>
  );
}
