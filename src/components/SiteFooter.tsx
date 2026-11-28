import Link from "next/link";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={`band ${styles.foot}`}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={`serif ${styles.word}`}>Manjira</p>
            <p className={`telugu ${styles.tel}`}>మంజీర</p>
            <p className="body" style={{ maxWidth: "36ch" }}>Manjeera Wildlife Sanctuary, Sangareddy district, Telangana. About 50 km north-west of Hyderabad.</p>
          </div>
          <nav className={styles.cols} aria-label="Footer">
            <div>
              <p className="label">Explore</p>
              <ul>
                <li><Link href="/birds/">The birds</Link></li>
                <li><Link href="/flyways/">Flyways</Link></li>
                <li><Link href="/sanctuary/">The sanctuary</Link></li>
                <li><Link href="/visit/">Plan a visit</Link></li>
              </ul>
            </div>
            <div>
              <p className="label">Record</p>
              <ul>
                <li><a href="https://ebird.org/hotspot/L34705268" target="_blank" rel="noreferrer">eBird hotspot ↗</a></li>
                <li><a href="https://www.inaturalist.org/observations?iconic_taxa=Aves&quality_grade=research&nelat=17.80&nelng=78.20&swlat=17.55&swlng=77.85" target="_blank" rel="noreferrer">iNaturalist ↗</a></li>
                <li><Link href="/sources/">Sources & credits</Link></li>
              </ul>
            </div>
            <div>
              <p className="label">This site</p>
              <p className="small" style={{ color: "var(--on-teal-muted)" }}>A non-commercial, educational field journal. Footage and photographs are openly licensed and credited where they appear. Figures change as birders submit new records.</p>
            </div>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p className="small">Research compiled 27–28 November 2026.</p>
          <p className="small">Data: eBird · iNaturalist · Prasad et al. 2014 · OpenStreetMap · Natural Earth</p>
        </div>
      </div>
    </footer>
  );
}
