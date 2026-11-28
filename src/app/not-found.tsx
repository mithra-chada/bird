import Link from "next/link";
import { PlainHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PlainHero kicker="Page not found" title="This page has" accent="migrated." lead={<p>The link may be old, or the page may have moved. Everything on the site starts from the home page.</p>} />
      <section className="section tight"><div className="wrap"><Link href="/" className="btn">Back to Manjira <span className="arrow" aria-hidden>→</span></Link></div></section>
    </>
  );
}
