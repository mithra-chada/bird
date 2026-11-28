import geo from "@/content/reach-geo.json";

type Focus = "reach" | "upper" | "why" | "dam";
const [VX, VY, VW, VH] = geo.viewBox as number[];
const manjiraDam = geo.dams.find((d) => /manj/i.test(d.name))?.at ?? [VW * 0.7, VH * 0.6];
const singurDam = geo.dams.find((d) => /singur/i.test(d.name))?.at ?? [VW * 0.25, VH * 0.2];
const ZOOM: Record<Focus, { cx: number; cy: number; s: number }> = {
  reach: { cx: VW / 2, cy: VH / 2, s: 1 },
  upper: { cx: singurDam[0] + 170, cy: singurDam[1] + 150, s: 1.75 },
  why: { cx: singurDam[0] + 170, cy: singurDam[1] + 150, s: 1.75 },
  dam: { cx: manjiraDam[0] - 40, cy: manjiraDam[1] - 10, s: 2.1 },
};

/** The Singur–Manjeera reach from OpenStreetMap: water, islets, dams, river, sanctuary boundary, towns. */
export default function ReachSvg({ className, theme = "light", showDams = true, showTowns = false, focus, title = "Map of the Manjira reach between the Singur and Manjeera dams" }: {
  className?: string; theme?: "dark" | "light"; showDams?: boolean; showTowns?: boolean; focus?: Focus; title?: string;
}) {
  const col = theme === "dark"
    ? { water: "#2f5753", edge: "#9fbab5", isle: "#8aa36f", text: "#f7f3ea", river: "#9fbab5", bound: "#f7f3ea", dam: "#d9c3a0" }
    : { water: "#a9c3be", edge: "#3c6a6a", isle: "#7d9466", text: "#1c201d", river: "#3c6a6a", bound: "#a5763b", dam: "#1c201d" };
  const z = ZOOM[focus ?? "reach"];
  const tx = VW / 2 - z.cx * z.s, ty = VH / 2 - z.cy * z.s;
  return (
    <svg viewBox={`${VX} ${VY} ${VW} ${VH}`} className={className} role="img" aria-label={title} data-focus={focus ?? "reach"} style={{ overflow: "hidden" }}>
      <title>{title}</title>
      <g style={{ transform: `translate(${tx}px, ${ty}px) scale(${z.s})`, transformOrigin: "0 0", transition: "transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)" }}>
        <g fill="none" stroke={col.bound} strokeWidth={2 / z.s} strokeDasharray="8 7" opacity="0.55">
          {geo.boundary.map((d, i) => <path key={i} d={d} />)}
        </g>
        <g fill="none" stroke={col.river} strokeWidth="2.4" opacity="0.7">
          {geo.river.map((d, i) => <path key={i} d={d} className="reach-river" />)}
        </g>
        <g fill={col.water} stroke={col.edge} strokeWidth="2" strokeLinejoin="round" fillRule="evenodd">
          {geo.water.map((wt, i) => <path key={i} d={wt.d} className={`reach-water ${wt.between ? "reach-between" : ""}`} />)}
        </g>
        <g fill={col.isle} stroke={col.edge} strokeWidth="1.6" className="reach-islets">
          {geo.islets.map((d, i) => <path key={i} d={d} className="reach-islet" />)}
        </g>
        {showTowns && geo.towns.map((t) => (
          <g key={t.name}>
            <circle cx={t.at[0]} cy={t.at[1]} r="6" fill={col.text} />
            <text x={t.at[0] + 12} y={t.at[1] + 6} fill={col.text} fontFamily="var(--font-serif)" fontSize="26">{t.name}</text>
          </g>
        ))}
        {showDams && geo.dams.filter((d) => d.name).filter((d, i, a) => a.findIndex((x) => x.name === d.name) === i).map((d) => (
          <g key={d.name} className="reach-dam">
            <path d={d.d} stroke={col.dam} strokeWidth="6" fill="none" strokeLinecap="round" />
            <circle cx={d.at[0]} cy={d.at[1]} r="9" fill={col.dam} stroke={col.water} strokeWidth="3" />
            <text x={d.at[0] + 16} y={d.at[1] - 12} fill={col.text} fontFamily="var(--font-sans)" fontSize="19" fontWeight="500" letterSpacing="1.5">{d.name.toUpperCase()}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export const reachAttribution = geo.attribution;
