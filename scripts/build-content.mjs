// Builds src/content/*.json from the reference audit in ../_reference.
// Every fact, count and credit comes from the reference site; media URLs are resolved
// back to their original open-licence sources (iNaturalist, Wikimedia Commons) and
// map geometry comes from OpenStreetMap (ODbL) via Overpass.
//   node scripts/build-content.mjs            (full, with network lookups)
//   node scripts/build-content.mjs --offline  (skip network; keeps previous media/geo files)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REF = path.resolve(ROOT, "..", "_reference");
const B = path.join(REF, "source-bundle");
const OUT = path.join(ROOT, "src", "content");
const OFFLINE = process.argv.includes("--offline");
const UA = "BirdSanctuarySite/1.0 (educational, non-commercial)";
fs.mkdirSync(OUT, { recursive: true });

const read = (f) => fs.readFileSync(path.join(B, f), "utf8");
const write = (name, data) => {
  fs.writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 1));
  console.log("wrote", name, Array.isArray(data) ? `(${data.length})` : "");
};
const decode = (s) =>
  s.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

/** Evaluate the JS literal (array/object) that starts at the bracket before `anchor`. */
function literal(js, anchor, open = "[") {
  const at = js.indexOf(anchor);
  if (at < 0) throw new Error("anchor not found: " + anchor);
  const start = js.lastIndexOf(open, at);
  let depth = 0, i = start, q = null;
  for (; i < js.length; i++) {
    const c = js[i];
    if (q) { if (c === "\\") { i++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if (c === "[" || c === "{") depth++;
    else if (c === "]" || c === "}") { depth--; if (depth === 0) break; }
  }
  return vm.runInNewContext("(" + js.slice(start, i + 1) + ")", Object.create(null), { timeout: 1000 });
}

async function getJSON(url, init = {}) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { ...init, headers: { "User-Agent": UA, ...(init.headers || {}) } });
    if (res.status === 429 || res.status >= 500) { await new Promise((r) => setTimeout(r, 4000 * (attempt + 1))); continue; }
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return res.json();
  }
  throw new Error("gave up: " + url);
}

// ---------- 1. Species, media records, journeys, food web, look-alikes ----------
const species = JSON.parse(fs.readFileSync(path.join(REF, "species-40.json"), "utf8"));
const atlasJs = read("2eh2gx5uwvapv.js");
const mStart = atlasJs.indexOf(`JSON.parse('{"painted-stork"`) + 12;
let mEnd = mStart;
while (!(atlasJs[mEnd] === "'" && atlasJs[mEnd - 1] !== "\\")) mEnd++;
const mediaRec = JSON.parse(atlasJs.slice(mStart, mEnd).replace(/\\'/g, "'").replace(/\\\\/g, "\\"));

const journeys = literal(read("2w25qiihjs-z6.js"), '{slug:"bar-headed-goose",common:"Bar-headed Goose",breeds:');
const storyJs = read("1n8zst6wwx0fl.js");
const webNodes = literal(storyJs, '{id:"water",label:"Water",kind:"water"');
const webLinks = literal(storyJs, '[["water","hydrilla"]').filter((l) => Array.isArray(l));
const compare = literal(storyJs, '{id:"jacanas"');

// ---------- 2. Sources page: sources, facts, species-media rows, scenes, voices, checklist ----------
const src = read("sources.html");
const sources = [];
const olStart = src.indexOf('<li id="ebird"');
const ol = src.slice(olStart, src.indexOf("</ol>", olStart));
for (const block of ol.split(/(?=<li id=")/)) {
  const id = block.match(/^<li id="([\w-]+)"/)?.[1]; if (!id) continue;
  const n = +(block.match(/>\[(?:<!-- -->)?(\d+)/)?.[1] || 0);
  const a = block.match(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
  const ps = [...block.matchAll(/<p class="([^"]*)">([\s\S]*?)<\/p>/g)].map((m) => ({ cls: m[1], text: decode(m[2]) }));
  const label = ps.filter((p) => p.cls.includes("t-label"));
  const rest = ps.filter((p) => !p.cls.includes("t-label"));
  sources.push({
    id, n, url: a?.[1] || "", title: decode(a?.[2] || "").replace(/ ↗$/, ""),
    publisher: rest[0]?.text || "", notes: rest.slice(1, -1).map((p) => p.text),
    kind: label.map((p) => p.text).join(" · "), date: rest.at(-1)?.text || "",
  });
}
const tables = [...src.matchAll(/<table[\s\S]*?<\/table>/g)].map((t) =>
  [...t[0].matchAll(/<tr class="border-t[\s\S]*?<\/tr>/g)].map((r) => [...r[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => c[1])));
const facts = tables[0].map((c) => ({ fact: decode(c[0]), value: decode(c[1]), note: decode(c[2] || ""), refs: decode(c[3] || "").match(/\d+/g)?.map(Number) || [] }));
const statusRows = Object.fromEntries(tables[1].map((c) => {
  const slug = c[0].match(/\/species\/([\w-]+)\//)?.[1];
  const [status, basis] = c[1].split(/<br\/?>/).map(decode);
  return [slug, { statusLabel: status, statusBasis: basis }];
}));
const listAfter = (label) => {
  const seg = src.slice(src.indexOf(label));
  const ul = seg.slice(0, seg.indexOf("</ul>"));
  return [...ul.matchAll(/<li><a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>([\s\S]*?)<\/li>/g)].map((m) => ({ url: m[1], name: decode(m[2]), credit: decode(m[3]).replace(/^— /, "") }));
};
const scenes = listAfter("Scene photographs");
const voices = listAfter("Ambient voices in the soundscape");
const checklist = [...src.matchAll(/<li class="break-inside-avoid[^"]*">([\s\S]*?)<span class="italic[^"]*">([\s\S]*?)<\/span>\s*<span class="t-micro[^"]*">([\s\S]*?)<\/span><\/li>/g)]
  .map((m) => ({ common: decode(m[1]), scientific: decode(m[2]), count: +decode(m[3]).replace(/[^\d]/g, "") }));
const methods = decode((src.match(/Methods &amp; limits<\/h2>([\s\S]*?)<\/section>/) || ["", ""])[1]);

// ---------- 3. Merge species ----------
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const profiled = new Set(species.map((s) => s.scientific));
const merged = species.map((s, i) => {
  const r = mediaRec[s.slug] || {};
  const j = journeys.find((x) => x.slug === s.slug);
  return {
    ...s, index: i, statusBasis: statusRows[s.slug]?.statusBasis || "", iucn: r.iucn || null,
    inat: r.inat || { count: 0, months: Array(12).fill(0) },
    photo: r.photo || null, sound: r.sound || null,
    journey: j ? { breeds: j.breeds, origin: j.origin, line: j.line } : null,
  };
});

// ---------- 4. Resolve media URLs (network) ----------
const mediaFile = path.join(OUT, "media-urls.json");
let mediaUrls = fs.existsSync(mediaFile) ? JSON.parse(fs.readFileSync(mediaFile, "utf8")) : {};
if (!OFFLINE) {
  const obsIds = new Set(), commonsTitles = new Set();
  const addPage = (p) => {
    if (!p) return;
    const o = p.match(/inaturalist\.org\/observations\/(\d+)/); if (o) obsIds.add(o[1]);
    const c = p.match(/commons\.wikimedia\.org\/wiki\/(File:.+)$/); if (c) commonsTitles.add(decodeURIComponent(c[1]).replace(/_/g, " "));
  };
  merged.forEach((s) => { addPage(s.photo?.page); addPage(s.sound?.page); });
  scenes.forEach((x) => addPage(x.url)); voices.forEach((x) => addPage(x.url));
  for (const t of ["File:A Pheasant Tailed Jacana Walking on Lotus Leaves (50188304411).jpg"]) commonsTitles.add(t);

  const ids = [...obsIds];
  for (let k = 0; k < ids.length; k += 100) {
    const d = await getJSON(`https://api.inaturalist.org/v1/observations?id=${ids.slice(k, k + 100).join(",")}&per_page=100`);
    for (const o of d.results) {
      const ph = o.photos?.[0], so = o.sounds?.[0];
      let photo = null;
      if (ph) {
        // iNaturalist sizes are long-edge caps: medium 500, large 1024, original (open data) up to 2048
        const w = ph.original_dimensions?.width || 1024, h = ph.original_dimensions?.height || 768, L = Math.max(w, h);
        const at = (size) => ph.url.replace("/square.", `/${size}.`);
        const width = (cap) => Math.round(w * Math.min(1, cap / L));
        const set = [[at("medium"), width(500)], [at("large"), width(1024)], [at("original"), w]].filter(([, ww], i, a) => i === a.findIndex(([, x]) => x === ww));
        photo = { url: at("original"), medium: at("large"), w, h, srcset: set.map(([u, ww]) => `${u} ${ww}w`).join(", ") };
      }
      mediaUrls[`inat:${o.id}`] = { photo, sound: so ? { url: so.file_url, type: so.file_content_type } : null };
    }
  }
  const titles = [...commonsTitles];
  for (let k = 0; k < titles.length; k += 40) {
    const q = new URLSearchParams({ action: "query", titles: titles.slice(k, k + 40).join("|"), prop: "imageinfo", iiprop: "url|size", iiurlwidth: "1600", format: "json", formatversion: "2" });
    const d = await getJSON(`https://commons.wikimedia.org/w/api.php?${q}`);
    for (const p of d.query.pages) {
      const ii = p.imageinfo?.[0]; if (!ii) continue;
      // Wikimedia serves standard thumbnail widths only (960/1280/1920/3840); never ask for more than the original
      // Commons may round the requested width to a standard size, so swap whatever width the URL carries
      const orig = ii.url.split("?")[0];
      const thumb = (w) => /\/thumb\//.test(ii.thumburl)
        ? ii.thumburl.split("?")[0].replace(/\/\d+px-/, `/${w}px-`)
        // small originals come back untouched: derive the standard thumb path from the original URL
        : orig.replace("/wikipedia/commons/", "/wikipedia/commons/thumb/") + `/${w}px-${orig.split("/").pop()}`;
      const set = [960, 1280, 1920, 3840].filter((w) => w < ii.width).map((w) => [thumb(w), w]);
      set.push([ii.url.split("?")[0], ii.width]);
      const best = set[set.length - 1][0], mid = (set.find(([, w]) => w >= 960) || set[set.length - 1])[0];
      mediaUrls[`commons:${p.title}`] = { photo: { url: best, medium: mid, w: ii.width, h: ii.height, srcset: set.map(([u, w]) => `${u} ${w}w`).join(", ") } };
    }
  }
  fs.writeFileSync(mediaFile, JSON.stringify(mediaUrls, null, 1));
  console.log("resolved media", Object.keys(mediaUrls).length);
}
const resolve = (page) => {
  if (!page) return null;
  const o = page.match(/observations\/(\d+)/); if (o) return mediaUrls[`inat:${o[1]}`] || null;
  const c = page.match(/wiki\/(File:.+)$/); if (c) return mediaUrls[`commons:${decodeURIComponent(c[1]).replace(/_/g, " ")}`] || null;
  return null;
};
for (const s of merged) {
  if (s.photo) s.photo.img = resolve(s.photo.page)?.photo || null;
  if (s.sound) s.sound.audio = resolve(s.sound.page)?.sound || null;
}
scenes.forEach((x) => (x.img = resolve(x.url)?.photo || null));
voices.forEach((x) => (x.audio = resolve(x.url)?.sound || null));

// ---------- 5. Reservoir geometry from OpenStreetMap ----------
const geoFile = path.join(OUT, "reach-geo.json");
const rawGeoFile = path.join(ROOT, "scripts", "cache", "overpass-reach.json");
fs.mkdirSync(path.dirname(rawGeoFile), { recursive: true });
{
  try {
    const query = `[out:json][timeout:90];(
      way["natural"="water"](17.55,77.85,17.80,78.20);relation["natural"="water"](17.55,77.85,17.80,78.20);
      way["place"="islet"](17.55,77.85,17.80,78.20);way["waterway"="dam"](17.55,77.85,17.80,78.20);
      way["waterway"="river"]["name"~"Manj",i](17.55,77.85,17.80,78.20);
      relation["boundary"="protected_area"]["name"~"Manj",i](17.4,77.7,17.95,78.35);way["boundary"="protected_area"]["name"~"Manj",i](17.4,77.7,17.95,78.35);
      node["place"~"town|city|village"]["name"~"^(Sangareddy|Sadasivpet|Sadashivpet)$",i](17.4,77.7,17.95,78.35););out geom;`;
    let d = null;
    if (!OFFLINE) {
      for (const ep of ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]) {
        try {
          d = await getJSON(ep, { method: "POST", body: "data=" + encodeURIComponent(query), headers: { "Content-Type": "application/x-www-form-urlencoded" } });
          fs.writeFileSync(rawGeoFile, JSON.stringify(d)); console.log("overpass ok via", ep); break;
        } catch (e) { console.warn("overpass endpoint failed:", ep, e.message); }
      }
    }
    if (!d && fs.existsSync(rawGeoFile)) { d = JSON.parse(fs.readFileSync(rawGeoFile, "utf8")); console.log("using cached Overpass response"); }
    if (!d) throw new Error("no Overpass data (online or cached)");
    // Multipolygon members are often open ways; join them end-to-end into closed rings.
    const same = (a, b) => Math.abs(a.lat - b.lat) < 1e-7 && Math.abs(a.lon - b.lon) < 1e-7;
    const assemble = (ways) => {
      const pool = ways.map((w) => w.slice()), out = [];
      while (pool.length) {
        let ring = pool.shift(), guard = 0;
        while (!same(ring[0], ring.at(-1)) && guard++ < 2000) {
          const end = ring.at(-1), i = pool.findIndex((w) => same(w[0], end) || same(w.at(-1), end));
          if (i < 0) break;
          const w = pool.splice(i, 1)[0]; if (!same(w[0], end)) w.reverse(); ring = ring.concat(w.slice(1));
        }
        if (ring.length > 3) out.push(ring);
      }
      return out;
    };
    const members = (el, role) => (el.members || []).filter((m) => m.geometry && (role === "inner" ? m.role === "inner" : m.role !== "inner")).map((m) => m.geometry);
    const rings = (el) => el.type === "way" ? [el.geometry] : assemble(members(el, "outer"));
    const holes = (el) => el.type === "way" ? [] : assemble(members(el, "inner"));
    const area = (g) => { let a = 0; for (let i = 0; i < g.length - 1; i++) a += g[i].lon * g[i + 1].lat - g[i + 1].lon * g[i].lat; return Math.abs(a / 2); };
    const centroid = (gs) => { const p = gs.flat(); return { lon: p.reduce((s, q) => s + q.lon, 0) / p.length, lat: p.reduce((s, q) => s + q.lat, 0) / p.length }; };
    const water = d.elements.filter((e) => e.tags?.natural === "water")
      .map((e) => { const o = rings(e); return { g: o, inner: holes(e), a: o.reduce((s, r) => s + area(r), 0), name: e.tags?.name || "", kind: e.tags?.water || "", c: centroid(o) }; })
      .filter((x) => x.a > 1.5e-6 && x.g.length).sort((a, b) => b.a - a.a).slice(0, 24);
    // the reservoir between the two dams: the largest water body whose centroid lies between them
    const damPts = d.elements.filter((e) => e.tags?.waterway === "dam" && /singur|manj/i.test(e.tags?.name || "")).map((e) => e.geometry[0]);
    const lonLo = Math.min(...damPts.map((p) => p.lon)), lonHi = Math.max(...damPts.map((p) => p.lon));
    const between = water.find((w) => w.c.lon > lonLo && w.c.lon < lonHi && w.kind === "reservoir") || water.find((w) => w.c.lon > lonLo && w.c.lon < lonHi);
    const islets = d.elements.filter((e) => e.tags?.place === "islet").map((e) => e.geometry).filter(Boolean);
    const dams = d.elements.filter((e) => e.tags?.waterway === "dam").map((e) => ({ g: e.geometry, name: e.tags?.name || "" }));
    const river = d.elements.filter((e) => e.tags?.waterway === "river").map((e) => e.geometry);
    const boundary = d.elements.filter((e) => e.tags?.boundary === "protected_area").flatMap(rings);
    const towns = d.elements.filter((e) => e.type === "node").map((e) => ({ name: e.tags?.name, lat: e.lat, lon: e.lon }));
    // project: equirectangular around 17.68N
    const k = Math.cos((17.68 * Math.PI) / 180);
    // frame on the sanctuary itself (boundary, islets, both dams); the long Singur backwater is clipped by the viewBox
    const all = [...islets.flat(), ...dams.flatMap((x) => x.g), ...boundary.flat(), ...(between ? between.g.flat() : [])]
      .filter((p) => p.lat > 17.5 && p.lat < 17.85 && p.lon > 77.8 && p.lon < 78.25);
    const minLon = Math.min(...all.map((p) => p.lon)) - 0.015, maxLon = Math.max(...all.map((p) => p.lon)) + 0.015;
    const minLat = Math.min(...all.map((p) => p.lat)) - 0.015, maxLat = Math.max(...all.map((p) => p.lat)) + 0.015;
    const W = 1000, H = Math.round((W * (maxLat - minLat)) / ((maxLon - minLon) * k));
    const P = (p) => [((p.lon - minLon) / (maxLon - minLon)) * W, ((maxLat - p.lat) / (maxLat - minLat)) * H];
    const simplify = (pts, tol) => {
      if (pts.length < 3) return pts;
      const d2 = (p, a, b) => { const [x, y] = p, [x1, y1] = a, [x2, y2] = b, dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1))); return (x - x1 - t * dx) ** 2 + (y - y1 - t * dy) ** 2; };
      let max = 0, idx = 0; for (let i = 1; i < pts.length - 1; i++) { const v = d2(pts[i], pts[0], pts[pts.length - 1]); if (v > max) { max = v; idx = i; } }
      return max > tol * tol ? [...simplify(pts.slice(0, idx + 1), tol).slice(0, -1), ...simplify(pts.slice(idx), tol)] : [pts[0], pts[pts.length - 1]];
    };
    const toPath = (g, closed = true, tol = 0.8) => { const p = simplify(g.map(P), tol); return "M" + p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L") + (closed ? "Z" : ""); };
    const geo = {
      viewBox: [0, 0, W, H], bbox: { minLon, maxLon, minLat, maxLat },
      water: water.map((w) => ({
        d: [...w.g, ...w.inner].map((r) => toPath(r)).join(""), outers: w.g.map((r) => toPath(r)),
        name: w.name, kind: w.kind, between: w === between,
      })),
      focus: between ? P(between.c) : [W / 2, H / 2],
      islets: islets.map((g) => toPath(g, true, 0.4)), dams: dams.map((x) => ({ d: toPath(x.g, false, 0.4), name: x.name, at: P(x.g[Math.floor(x.g.length / 2)]) })),
      river: river.map((g) => toPath(g, false, 1.2)), boundary: boundary.map((g) => toPath(g, true, 1.5)),
      towns: towns.filter((t) => t.name).map((t) => ({ name: t.name, at: P(t) })).filter((t) => t.at[0] > 0 && t.at[0] < W && t.at[1] > 0 && t.at[1] < H),
      attribution: "© OpenStreetMap contributors, ODbL",
    };
    fs.writeFileSync(geoFile, JSON.stringify(geo));
    console.log("wrote reach-geo.json", { water: geo.water.length, islets: geo.islets.length, dams: geo.dams.length, towns: geo.towns.map((t) => t.name) });
  } catch (e) { console.warn("Overpass failed, keeping previous reach-geo.json:", e.message); }
}

// ---------- 6. World land for the flyway globe (Natural Earth via world-atlas) ----------
fs.copyFileSync(path.join(ROOT, "node_modules", "world-atlas", "land-110m.json"), path.join(OUT, "land-110m.json"));

// ---------- 7. Write ----------
write("species.json", merged);
write("journeys.json", journeys);
write("web.json", { nodes: webNodes, links: webLinks });
write("compare.json", compare);
write("sources.json", sources);
write("facts.json", facts);
write("checklist.json", checklist.map((c) => ({ ...c, profiled: profiled.has(c.scientific), slug: merged.find((s) => s.scientific === c.scientific)?.slug || null })));
write("scenes.json", scenes);
write("voices.json", voices);
fs.writeFileSync(path.join(OUT, "methods.txt"), methods);
const missingPhoto = merged.filter((s) => !s.photo?.img).map((s) => s.slug);
console.log("\nchecks:", { species: merged.length, journeys: journeys.length, webNodes: webNodes.length, webLinks: webLinks.length, compare: compare.length, sources: sources.length, facts: facts.length, checklist: checklist.length, scenes: scenes.length, voices: voices.length, months: months.length, missingPhoto });
