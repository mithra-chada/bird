import { MONTHS } from "@/lib/data";

/** Twelve small bars: research-grade iNaturalist records per month; the cool season (Nov–Mar) in reed. */
export default function Spark({ months, className }: { months: number[]; className?: string }) {
  const max = Math.max(1, ...months);
  return (
    <svg viewBox="0 0 120 22" className={className} role="img" aria-label={`Records by month: ${months.map((m, i) => `${MONTHS[i]} ${m}`).join(", ")}`}>
      {months.map((m, i) => {
        const h = m ? 3 + (m / max) * 17 : 1.2, cool = i >= 10 || i <= 2;
        return <rect key={i} x={i * 10 + 1.5} y={22 - h} width="6" height={h} rx="1.5" fill={cool ? "#a5763b" : "currentColor"} opacity={m ? (cool ? 1 : 0.7) : 0.2} />;
      })}
    </svg>
  );
}
