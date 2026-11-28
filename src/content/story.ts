// Narrative copy, taken from the reference field journal (manjeeraprojectv1.vercel.app).
// Numbers in `refs` are source numbers listed on /sources.

export const place = {
  name: "Manjira",
  telugu: "మంజీర",
  full: "Manjeera Wildlife Sanctuary",
  where: "Sangareddy · Telangana · India",
  established: "Est. June 1978",
  coords: "17.69° N · 78.00° E",
  tagline: "Where the water remembers the wings.",
  intro: "An immersive exploration of the wetlands, birds and biodiversity of Manjeera, Telangana.",
  distance: "About 50 km north-west of Hyderabad.",
};

export const wetland = {
  kicker: "Manjira River · 724 km",
  title: ["A river that learned", "to stand still."],
  lead: "The Manjira rises in the Balaghat hills of Maharashtra and runs 724 km before it joins the Godavari.",
  leadRefs: [5],
  paras: [
    { t: "In Sangareddy district it is stopped twice: by the Singur dam upstream and the Manjeera dam downstream, about 20 km apart.", refs: [7] },
    { t: "Between them the river slows into a long reservoir of drowned scrub, braided channels, reed fringes and islands.", refs: [] },
    { t: "The sanctuary was declared in June 1978. It was created first to save the mugger crocodile, which by 1974 was down to “only four pairs”, and was later widened to protect everything else that depends on the water.", refs: [4] },
    { t: "The same reservoir also supplies drinking water to Hyderabad and Secunderabad.", refs: [4, 3] },
  ],
  stats: [
    { value: 1978, unit: "", label: "Declared a sanctuary", note: "June 1978, first as a refuge for the mugger crocodile.", refs: [4] },
    { value: 36, unit: "km", label: "Of the Manjira River", note: "The sanctuary follows this reach between the two dams.", refs: [4, 3] },
    { value: 20, unit: "km²", label: "Of water and shore", note: "Prasad et al. give 2,800 ha.", refs: [4, 7] },
    { value: 9, unit: "", label: "Small islands", note: "A 2024 report counts six where most birds gather; OpenStreetMap maps seven islets.", refs: [4, 3, 7] },
  ],
};

export const wings = {
  kicker: "Birds of Manjeera",
  headline: "species, one shoreline.",
  lead: "That is how many species 66 birders have recorded across 102 checklists at the eBird hotspot Anantha Padmanabha Swamy Temple -- Manjeera, on the reservoir near Sangareddy.",
  leadRefs: [1],
  counts: [
    { value: 202, label: "On the eBird hotspot", note: "Checklists from one shoreline, as of November 2026", refs: [1] },
    { value: 174, label: "With research-grade iNaturalist records", note: "Photographed across the whole reservoir reach", refs: [2] },
    { value: 164, label: "In the 2010–12 field survey", note: "53 families: 107 resident, 55 winter, 2 summer migrants", refs: [3] },
  ],
  caveat: "The three counts differ because each covers a different patch of shore, a different span of years and a different amount of effort. They are not competing totals.",
  recent: [
    { date: "14 Nov 2026", start: "12:23", species: 28, observer: "Neelkant Girish" },
    { date: "14 Nov 2026", start: "06:30", species: 96, observer: "Dee Raw" },
    { date: "1 Nov 2026", start: "07:21", species: 96, observer: "Murari Varma" },
    { date: "1 Nov 2026", start: "07:21", species: 96, observer: "Sujith Ravindran" },
    { date: "1 Nov 2026", start: "07:05", species: 41, observer: "Murari Varma" },
  ],
  newSpecies: [
    { common: "Dusky Crag-Martin", scientific: "Ptyonoprogne concolor", count: 6, date: "14 Nov 2026" },
    { common: "Wire-tailed Swallow", scientific: "Hirundo smithii", count: 8, date: "14 Nov 2026" },
    { common: "Green-winged Teal", scientific: "Anas crecca", count: 2, date: "14 Nov 2026" },
    { common: "Red Collared-Dove", scientific: "Streptopelia tranquebarica", count: 2, date: "14 Nov 2026" },
    { common: "Spotted Dove", scientific: "Spilopelia chinensis", count: 6, date: "14 Nov 2026" },
  ],
  month: "November 2026: 125 species from 6 checklists by 4 eBirders.",
  iconic: [
    { common: "Grey-bellied Cuckoo", x: 13 }, { common: "Taiga Flycatcher", x: 13 }, { common: "Common Snipe", x: 12 },
    { common: "Chestnut-tailed Starling", x: 8.7 }, { common: "Common Hawk-Cuckoo", x: 7.8 }, { common: "Brahminy Kite", x: 7.6 },
  ],
  iconicNote: "How much more often each species appears on checklists here than in the wider region (eBird).",
  audioNote: "No bird audio or soundscapes had been uploaded to this hotspot. You could be the first to add one.",
  ebird: "https://ebird.org/hotspot/L34705268",
};

export const migration = {
  kicker: "Central Asian Flyway",
  title: ["Every winter,", "the north arrives."],
  body: [
    { t: "The 2010–12 survey recorded 55 winter migrants among Manjeera’s 164 species.", refs: [3] },
    { t: "Wildlife photographers have since reported 117 migratory species here.", refs: [7] },
    { t: "Most arrive with the cool season, which is why November to March is the time to visit.", refs: [4] },
  ],
  arcsNote: "Arcs are illustrative great circles from each species’ general breeding range, not tracking data. Land: Natural Earth.",
  calendarNote: "Each dot is a month; its size is that month’s share of the species’ research-grade iNaturalist records from the reservoir reach. Turmeric marks winter visitors, indigo monsoon visitors, chalk residents. The records are sparse and follow when people visit, so read the shapes, not the totals.",
  calendarSlugs: [
    "bar-headed-goose", "ruddy-shelduck", "garganey", "greater-flamingo", "rosy-starling", "bluethroat", "western-marsh-harrier",
    "greater-spotted-eagle", "common-snipe", "pied-cuckoo", "grey-bellied-cuckoo", "asian-openbill", "glossy-ibis",
    "painted-stork", "baya-weaver", "indian-pond-heron", "white-throated-kingfisher", "lesser-whistling-duck",
  ],
};

export const islands = {
  kicker: "The islands",
  title: ["Nine islands,", "one refuge."],
  steps: [
    { id: "reach", kicker: "01 · The reach", title: "Between two dams", body: "The Singur dam holds the upper water. About 20 km downstream, the Manjeera dam closes the reach. The dashed line marks the sanctuary boundary as mapped in OpenStreetMap.", refs: [7, 8] },
    { id: "upper", kicker: "02 · The upper reservoir", title: "Islands with marshy fringes", body: "Sources count nine small islands. Their wide marshy edges give waterbirds places to nest. Four have names: Puttigadda, Bapangadda, Sangamadda and Karnamgadda. We don’t know which outline matches which name, so none are labelled.", refs: [4, 3] },
    { id: "why", kicker: "03 · Why islands matter", title: "Out of reach", body: "Water keeps out dogs, people and most predators. Ground-nesters such as the River Tern depend on bare islets and sandbars like this. Nesting sites are deliberately not marked on this map.", refs: [] },
    { id: "dam", kicker: "04 · Manjeera dam", title: "Where it began: the mugger", body: "Below the islets near the dam, OpenStreetMap marks the “Manjeera Crocodile Pond”. The sanctuary was created for the mugger crocodile before it was a refuge for birds.", refs: [8, 4] },
  ],
  hotspot: "The eBird hotspot behind this site’s species counts, “Anantha Padmanabha Swamy Temple -- Manjeera”, is on this reservoir. Its exact location is on eBird, and we haven’t marked it here.",
};

export const mugger = {
  kicker: "Crocodylus palustris · Mugger",
  title: ["Before the birds,", "the crocodile."],
  stats: [
    { big: "4 pairs", body: "left by 1974, when the state set up a crocodile sanctuary at this site.", refs: [4] },
    { big: "170–600", body: "today, depending on whom you ask: “more than 170” (2024) or “approximately 400 to 600”.", refs: [7, 4] },
    { big: "Keep back", body: "Muggers bask on banks and islets. Watch from the bund, never from the water’s edge.", refs: [] },
  ],
};

export const ecosystem = {
  kicker: "The ecosystem",
  title: ["Pull one thread,", "the whole web moves."],
  lead: "Water feeds the plants, the plants shelter fish and insects, and those feed the birds and the predators above them. Select any strand to follow it.",
  note: "An editorial illustration of general ecological links, using taxa recorded at Manjeera. These links come from each group’s known diet and habitat, not from site-specific studies.",
  noteRefs: [3, 4, 6],
  counts: [
    { value: 57, label: "Fish species" }, { value: 31, label: "Reptiles" }, { value: 14, label: "Amphibians" },
    { value: 18, label: "Invertebrates" }, { value: 88, label: "Plant species" },
  ],
  countsNote: "Figures from the report prepared for the Ramsar proposal, as quoted by Telangana Today (4 Nov 2026). The same report lists mammals including the smooth-coated otter, Indian flying fox, jungle cat and Indian jackal. An earlier checklist cited in the 2014 survey counted 60 butterflies, 26 reptiles and 18 mammals.",
  countsRefs: [6, 3],
  stories: [
    { title: "Reeds → nests", caption: "A male Baya Weaver collects fresh green grass for a nest at the sanctuary, August 2020. Photo: Hari K Patibanda, CC BY 2.0.", scene: "Male Baya Weaver" },
    { title: "Insects → birds", caption: "A young Black Drongo with a beetle taken from the lake bank, August 2020. Photo: Hari K Patibanda, CC BY 2.0.", scene: "Juvenile Drongo" },
  ],
};

export const future = {
  kicker: "The future",
  title: ["A sanctuary made of water", "is only as safe as the water."],
  storage: { full: 29.91, now: 2.6, asked: 1.5, dead: 0.87 },
  storageText: [
    { t: "In early November 2026, Singur held 2.60 TMC ft against a full capacity of 29.91. Planned drawdowns for drinking water would leave only the 0.87 TMC ft of dead storage.", refs: [6] },
    { t: "Environmentalists asked for at least 1.5 TMC ft in Singur and 0.5 TMC ft in Manjeera until the June 2027 monsoon. Without it, the report warned, both dams “are expected to go dry entirely before the mid-summer”.", refs: [6] },
  ],
  tmc: "1 TMC ft (a thousand million cubic feet) is about 28 million cubic metres.",
  threats: [
    { title: "Falling storage", body: "The reservoir is the main source of drinking water for Greater Hyderabad, Medak and Nizamabad. In dry years, people and wildlife draw on the same shrinking pool.", refs: [3, 6] },
    { title: "Habitat loss", body: "The 2014 survey named habitat loss as the main pressure on both migrant and resident birds.", refs: [3] },
    { title: "Pesticides in the farmland", body: "Low numbers of farmland birds such as buntings, larks and weavers were linked to habitat loss and pesticide use in the surrounding fields.", refs: [3] },
    { title: "Firewood from nesting trees", body: "Waterbird nesting on Prosopis juliflora declined as villagers cut the trees for firewood.", refs: [3] },
  ],
  ramsar: {
    kicker: "Ramsar · Wetland of international importance",
    title: "Proposed.",
    body: "In June 2024 the state began preparing a proposal to list Manjeera under the Ramsar Convention. Telangana had no Ramsar site at the time, so this would be its first. We could not confirm a designation as of November 2026.",
    refs: [7],
    link: "https://rsis.ramsar.org/",
  },
};

export const fieldCode = {
  title: "The field code",
  lead: "How to visit a place that is still deciding whether it can survive its visitors. These are good-practice guidelines, written for Manjeera.",
  rules: [
    { t: "Give the islands a wide berth.", b: "Nesting colonies abandon eggs when disturbed. Watch from the bund, not from a boat." },
    { t: "Listen here, not there.", b: "Don’t play calls in the field, especially in the breeding season. The recordings on this site are for this site only." },
    { t: "Let flocks rest.", b: "Never walk or drive at roosting or feeding birds to make them fly. Their winter fat is their fuel for the journey home." },
    { t: "No drones.", b: "Raptors attack them and waterbirds panic. Leave the sky to the harriers." },
    { t: "Respect the mugger.", b: "Crocodiles bask on banks and islets. Keep well back from the water’s edge." },
    { t: "Carry it all out.", b: "Plastic and fishing line kill waterbirds long after you have gone home." },
    { t: "Come early, come in winter.", b: "November to March, at first light, when the water is busiest." },
    { t: "Count, and share.", b: "Submit your checklist to eBird. Every list becomes data that can protect this place." },
  ],
};

export const visitFacts = [
  { label: "Where", value: "Sangareddy district, Telangana", note: "About 50 km north-west of Hyderabad.", refs: [4, 3] },
  { label: "Best season", value: "November – March", note: "Most winter visitors arrive with the cool season.", refs: [4] },
  { label: "Best time of day", value: "First light", note: "When the water is busiest.", refs: [] },
  { label: "Temperature range", value: "15 – 42 °C", note: "Across the year.", refs: [4, 3] },
  { label: "Where to watch", value: "From the bund", note: "Never from a boat near the islands or at the water’s edge.", refs: [] },
];
