import type { ReactNode } from "react";
import type { CSSProperties } from "react";
import VideoLoop from "./VideoLoop";
import Words from "./Words";
import { video as getVideo, type Video } from "@/lib/data";
import styles from "./PageHero.module.css";

type HeroImg = { url: string; alt: string; credit: ReactNode; position?: string; srcset?: string };

/** One hero for every inner page: full-bleed real footage or photograph, title bottom-left, credit bottom-right. */
export default function PageHero({ kicker, title, accent, lead, video, image, children }: {
  kicker: string; title: string; accent?: string; lead?: ReactNode; video?: string; image?: HeroImg; children?: ReactNode;
}) {
  const v: Video | undefined = video ? getVideo(video) : undefined;
  return (
    <section className={styles.hero}>
      <div className={styles.media} aria-hidden>
        {v && <VideoLoop v={v} fill priority />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {!v && image && <img src={image.url} srcSet={image.srcset} sizes="100vw" alt="" fetchPriority="high" decoding="async" style={{ objectPosition: image.position ?? "50% 50%" }} />}
        <div className={styles.scrim} />
      </div>
      <div className={`wrap ${styles.copy}`}>
        <p className={`label ${styles.kicker}`} data-enter="1">{kicker}</p>
        <h1 className={`h1 ${styles.title}`} data-words="load" style={{ "--d": "220ms" } as CSSProperties}><Words>{title}{accent && <> <em>{accent}</em></>}</Words></h1>
        {lead && <div className={styles.lead} data-enter="3">{lead}</div>}
        {children && <div data-enter="4">{children}</div>}
      </div>
      <p className={styles.credit}>
        {v ? <>{v.caption}{v.place !== "Location not stated" ? `, ${v.place}` : ""}. Film: <a href={v.page} target="_blank" rel="noreferrer">{v.author}</a> · {v.source}</> : image?.credit}
      </p>
    </section>
  );
}

/** Quiet text-only header for utility pages (Sources). */
export function PlainHero({ kicker, title, accent, lead }: { kicker: string; title: string; accent?: string; lead?: ReactNode }) {
  return (
    <section className={styles.plain}>
      <div className="wrap">
        <p className="label" data-enter="1">{kicker}</p>
        <h1 className="h1" data-words="load" style={{ marginTop: 18, "--d": "160ms" } as CSSProperties}><Words>{title}{accent && <> <em>{accent}</em></>}</Words></h1>
        {lead && <div className="lead" style={{ marginTop: 22, maxWidth: "62ch" }}>{lead}</div>}
      </div>
    </section>
  );
}
