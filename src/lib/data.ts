import speciesJson from "@/content/species.json";
import journeysJson from "@/content/journeys.json";
import webJson from "@/content/web.json";
import compareJson from "@/content/compare.json";
import sourcesJson from "@/content/sources.json";
import factsJson from "@/content/facts.json";
import checklistJson from "@/content/checklist.json";
import scenesJson from "@/content/scenes.json";
import voicesJson from "@/content/voices.json";
import videosJson from "@/content/videos.json";

export type Img = { url: string; medium: string; w?: number; h?: number; srcset?: string } | null;
export type Photo = {
  source: string; page: string; author?: string; attribution?: string; license: string; licenseUrl?: string;
  date?: string; place?: string; caption?: string; atManjeera?: boolean; img: Img;
};
export type Sound = {
  source: string; page: string; attribution: string; license: string; date?: string; place?: string;
  scope: "manjeera" | "india" | "global"; file: string; audio: { url: string; type: string } | null;
};
export type Status = "resident" | "winter" | "monsoon" | "local";
export type Species = {
  slug: string; common: string; scientific: string; family: string; status: Status; statusLabel: string;
  statusBasis: string; habitats: string[]; diet: string; fieldMarks: string[]; story: string; siteNote?: string;
  focus: [number, number]; index: number; iucn: string | null; inat: { count: number; months: number[] };
  photo: Photo | null; sound: Sound | null;
  journey: { breeds: string; origin: { lat: number; lon: number }; line: string } | null;
};
export type Journey = { slug: string; common: string; breeds: string; origin: { lat: number; lon: number }; line: string };
export type WebNode = { id: string; label: string; kind: "water" | "plant" | "prey" | "bird" | "predator"; note: string; slug?: string };
export type ComparePair = { id: string; label: string; a: { slug: string; key: string }; b: { slug: string; key: string } };
export type Source = { id: string; n: number; url: string; title: string; publisher: string; notes: string[]; kind: string; date: string };
export type Fact = { fact: string; value: string; note: string; refs: number[] };
export type ChecklistRow = { common: string; scientific: string; count: number; profiled: boolean; slug: string | null };
export type Credit = { url: string; name: string; credit: string; img?: Img; audio?: { url: string; type: string } | null };
export type VideoSource = { w: number; src: string };
export type Video = {
  id: string; caption: string; place: string; species: string | null; seconds: number;
  src: string; srcMobile?: string; sources: VideoSource[];
  poster: string; author: string; license: string; licenseUrl: string; page: string; file: string;
  source: "Pexels" | "Wikimedia Commons"; orientation: "h" | "v"; primary: boolean;
};

/**
 * Sharpest sensible file for a slot: the smallest tier at least as wide as the slot's
 * CSS width × device pixel ratio (DPR capped at 2.5), else the largest tier available.
 */
export function pickSource(v: Video, cssWidth: number): string {
  if (!v) return "";
  const dpr = typeof window === "undefined" ? 1 : Math.min(window.devicePixelRatio || 1, 2.5);
  let need = Math.max(320, cssWidth) * dpr;
  // Respect the connection: Save-Data or slow links get a lighter tier so playback never stalls.
  const conn = typeof navigator === "undefined" ? undefined : (navigator as Navigator & { connection?: { saveData?: boolean; downlink?: number; effectiveType?: string } }).connection;
  if (conn) {
    // downlink estimates are coarse (and capped at 10 Mbps in Chrome), so only Save-Data or a genuinely
    // slow connection type (2G/3G) lowers the tier; everyone else gets full quality.
    if (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType ?? "")) need = Math.min(need, 1280);
  }
  const rawSources: VideoSource[] = (v.sources && Array.isArray(v.sources) && v.sources.length > 0)
    ? v.sources
    : [
        ...(v.srcMobile ? [{ w: 960, src: v.srcMobile }] : []),
        ...(v.src ? [{ w: 1920, src: v.src }] : []),
      ];
  if (rawSources.length === 0) return v.src || v.srcMobile || "";
  const asc = [...rawSources].sort((a, b) => a.w - b.w);
  return (asc.find((s) => s.w >= need * 0.92) ?? asc[asc.length - 1]).src;
}

export const species = speciesJson as unknown as Species[];
export const journeys = journeysJson as Journey[];
export const web = webJson as { nodes: WebNode[]; links: [string, string][] };
export const comparePairs = compareJson as ComparePair[];
export const sources = sourcesJson as Source[];
export const facts = factsJson as Fact[];
export const checklist = checklistJson as ChecklistRow[];
export const scenes = scenesJson as Credit[];
export const voices = voicesJson as Credit[];

type RawVideo = {
  id: string; caption: string; place: string; species: string | null; seconds: number;
  src?: string; srcMobile?: string; sources?: VideoSource[];
  poster: string; author: string; license: string; licenseUrl: string; page: string; file: string;
  source: "Pexels" | "Wikimedia Commons"; orientation: "h" | "v"; primary: boolean;
};

export const videos = (videosJson as RawVideo[]).map((v) => ({
  ...v,
  src: v.src ?? (v.sources && v.sources.length > 0 ? v.sources[v.sources.length - 1].src : ""),
  sources: (v.sources && Array.isArray(v.sources) && v.sources.length > 0)
    ? v.sources
    : [
        ...(v.srcMobile ? [{ w: 960, src: v.srcMobile }] : []),
        ...(v.src ? [{ w: 1920, src: v.src }] : []),
      ],
})) as Video[];

export const bySlug = (slug: string) => species.find((s) => s.slug === slug);
export const videosFor = (slug: string) => videos.filter((v) => v.species === slug).sort((a, b) => Number(b.primary) - Number(a.primary));
export const videoFor = (slug: string) => videosFor(slug)[0];
export const videoCredit = (v: Video) => `${v.caption}. ${v.place === "Location not stated" ? "" : `${v.place}. `}${v.author} · ${v.source}`;
export const video = (id: string) => videos.find((v) => v.id === id)!;
export const scene = (needle: string) => scenes.find((s) => s.name.includes(needle));

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const STATUS_LABEL: Record<Status, string> = {
  resident: "Resident", winter: "Winter visitor", monsoon: "Monsoon / summer visitor", local: "Local mover",
};
export const HABITAT_LABEL: Record<string, string> = {
  "open-water": "Open water", marsh: "Reeds & floating leaves", shore: "Shallows & mud", fields: "Fields, grass & scrub", sky: "Sky",
};
export const IUCN_LABEL: Record<string, string> = {
  LC: "Least Concern", NT: "Near Threatened", VU: "Vulnerable", EN: "Endangered", CR: "Critically Endangered",
};

/** Source number → anchor id on /sources (matches the reference numbering). */
export const SOURCE_ID: Record<number, string> = Object.fromEntries(sources.map((s) => [s.n, s.id]));

export function photoCredit(p: Photo) {
  return p.source === "iNaturalist" ? `${p.attribution ?? `© ${p.author}`} · iNaturalist` : `${p.author} · ${p.license} · Wikimedia Commons`;
}
export function soundWhere(s: Sound) {
  if (s.scope === "manjeera") return "recorded at Manjeera";
  const place = s.place ? s.place.split(",").slice(-2).join(",").trim() : "";
  return place ? `recorded at ${place}` : "reference recording";
}
