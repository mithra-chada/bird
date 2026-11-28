import Link from "next/link";
import type { CSSProperties } from "react";
import { type Species, STATUS_LABEL } from "@/lib/data";
import styles from "./BirdCard.module.css";
import Img from "@/components/Img";

export default function BirdCard({ s, style, reveal = true, size = "md" }: { s: Species; style?: CSSProperties; reveal?: boolean; size?: "md" | "lg" }) {
  const img = s.photo?.img;
  return (
    <Link href={`/birds/${s.slug}/`} className={`${styles.card} ${size === "lg" ? styles.lg : ""}`} style={style} data-reveal={reveal ? "" : undefined}>
      <div className={styles.ph}>
        {img && <Img img={img} alt={`${s.common}, photographed at Manjira`} sizes="(max-width: 600px) 72vw, (max-width: 1100px) 34vw, 320px" style={{ objectPosition: `${s.focus[0]}% ${s.focus[1]}%` }} />}
        <span className={`tag ${s.status !== "resident" ? s.status : ""} ${styles.status}`}>{STATUS_LABEL[s.status]}</span>
      </div>
      <div className={styles.body}>
        <h3 className={`h4 ${styles.name}`}>{s.common}</h3>
        <p className={styles.sci}>{s.scientific}</p>
      </div>
    </Link>
  );
}
