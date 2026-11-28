import { geoOrthographic, geoPath, geoGraticule10, geoInterpolate } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import landTopo from "@/content/land-110m.json";
import { MANJIRA } from "@/lib/geo";

const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topo, topo.objects.land);

/** Static orthographic globe: great-circle from a breeding range to Manjira (rendered at build time). */
export default function OriginMap({ origin, label, className }: { origin: { lat: number; lon: number }; label: string; className?: string }) {
  const mid = geoInterpolate([origin.lon, origin.lat], [MANJIRA.lon, MANJIRA.lat])(0.5);
  const size = 420;
  const proj = geoOrthographic().rotate([-mid[0], -mid[1] + 8]).scale(size * 0.62).translate([size / 2, size / 2]).clipAngle(90);
  const path = geoPath(proj);
  const route = path({ type: "LineString", coordinates: [[origin.lon, origin.lat], [MANJIRA.lon, MANJIRA.lat]] }) || "";
  const o = proj([origin.lon, origin.lat]), m = proj([MANJIRA.lon, MANJIRA.lat]);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label={`Illustrative route from ${label} to Manjira`}>
      <defs>
        <radialGradient id="og" cx="40%" cy="35%"><stop offset="0" stopColor="#2a504b" /><stop offset="1" stopColor="#16302d" /></radialGradient>
      </defs>
      <circle cx={size / 2} cy={size / 2} r={size * 0.62} fill="url(#og)" stroke="none" />
      <path d={path(geoGraticule10()) || ""} fill="none" stroke="#f7f3ea" strokeOpacity="0.08" />
      <path d={path(land) || ""} fill="#e9e1d0" fillOpacity="0.92" stroke="#16302d" strokeWidth="0.5" />
      <path d={route} fill="none" stroke="#a5763b" strokeWidth="3.5" strokeLinecap="round" pathLength={1} className="route-draw" />
      <path d={route} fill="none" stroke="#f7f3ea" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="2 6" />
      {o && <g><circle cx={o[0]} cy={o[1]} r="9" fill="#f7f3ea" stroke="#16302d" strokeWidth="2" /><circle cx={o[0]} cy={o[1]} r="16" fill="none" stroke="#f7f3ea" strokeOpacity="0.6" className="pulse" /></g>}
      {m && <g><circle cx={m[0]} cy={m[1]} r="9" fill="#a5763b" stroke="#f7f3ea" strokeWidth="2" /><text x={m[0] + 14} y={m[1] + 5} fontFamily="var(--font-sans)" fontSize="13" letterSpacing="1" fill="#f7f3ea">MANJIRA</text></g>}
    </svg>
  );
}
