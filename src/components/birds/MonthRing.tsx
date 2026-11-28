import { MONTHS } from "@/lib/data";

/** Twelve spokes sized by records per month; a reed arc marks November–March (the cool season). */
export default function MonthRing({ months, className }: { months: number[]; className?: string }) {
  const total = months.reduce((a, b) => a + b, 0), max = Math.max(1, ...months);
  const R = 96, cx = 130, cy = 130, step = (Math.PI * 2) / 12;
  const arc = (a0: number, a1: number, r: number) => {
    const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1}`;
  };
  return (
    <svg viewBox="0 0 260 260" className={className} role="img" aria-label={`${total} research-grade iNaturalist records by month: ${months.map((m, i) => `${MONTHS[i]} ${m}`).join(", ")}`}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="currentColor" strokeOpacity="0.12" />
      <path d={arc(10 * step - step / 2, 15 * step - step / 2, R + 13)} fill="none" stroke="#a5763b" strokeWidth="3" strokeLinecap="round" />
      {months.map((m, i) => {
        const a = i * step, len = m ? 14 + (m / max) * 58 : 3;
        const x0 = cx + (R - len) * Math.sin(a), y0 = cy - (R - len) * Math.cos(a), x1 = cx + R * Math.sin(a), y1 = cy - R * Math.cos(a);
        const lx = cx + (R + 28) * Math.sin(a), ly = cy - (R + 28) * Math.cos(a);
        return (
          <g key={i}>
            <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={m ? "#16302d" : "currentColor"} strokeOpacity={m ? 0.9 : 0.2} strokeWidth="7" strokeLinecap="round" />
            <text x={lx} y={ly + 4} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fill="currentColor" opacity="0.6">{MONTHS[i][0]}</text>
          </g>
        );
      })}
      <text x={cx} y={cy + 8} textAnchor="middle" fontFamily="var(--font-serif)" fontWeight="300" fontSize="46" fill="currentColor">{total}</text>
      <text x={cx} y={cy + 28} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="9.5" letterSpacing="1.6" fill="currentColor" opacity="0.6">RECORDS</text>
    </svg>
  );
}
