"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import AmbientSound from "./AmbientSound";
import styles from "./SiteHeader.module.css";

const NAV = [
  { href: "/birds/", label: "Birds" },
  { href: "/flyways/", label: "Flyways" },
  { href: "/sanctuary/", label: "The Sanctuary" },
  { href: "/visit/", label: "Visit" },
];
const SOLID_ROUTES = ["/sources/"];

export default function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  // a 60px marker at the top of the page: no scroll listener, no work on every scroll frame
  useEffect(() => {
    const el = sentinel.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const solid = scrolled || open || SOLID_ROUTES.some((r) => path.startsWith(r));
  const active = (href: string) => path.startsWith(href);

  return (
    <>
    <div ref={sentinel} className={styles.sentinel} aria-hidden />
    <header className={`${styles.wrap} ${solid ? styles.solid : ""}`}>
      <div className={styles.pill}>
        <Link href="/" className={styles.brand} aria-label="Manjira, home">
          <span className={`serif ${styles.word}`}>Manjira</span>
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`${styles.link} ${active(n.href) ? styles.on : ""}`} aria-current={active(n.href) ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className={styles.tools}>
          <AmbientSound />
          <Link href="/visit/" className={`${styles.cta} press`}>Plan a visit</Link>
          <button type="button" className={`${styles.menuBtn} press`} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
            <span className={`${styles.burger} ${open ? styles.x : ""}`} aria-hidden><i /><i /></span>
          </button>
        </div>
      </div>

      <div id="site-menu" className={`${styles.menu} ${open ? styles.menuOpen : ""}`} hidden={!open}>
        <ol className={styles.menuList}>
          {[{ href: "/", label: "Home" }, ...NAV, { href: "/sources/", label: "Sources" }].map((n, i) => (
            <li key={n.href} style={{ transitionDelay: `${open ? 80 + i * 55 : 0}ms` }}>
              <Link href={n.href} className={`serif ${(n.href === "/" ? path === "/" : active(n.href)) ? styles.mOn : ""}`}>{n.label}</Link>
            </li>
          ))}
        </ol>
        <p className={`small muted ${styles.menuFoot}`}>Manjeera Wildlife Sanctuary · Sangareddy, Telangana</p>
      </div>
    </header>
    </>
  );
}
