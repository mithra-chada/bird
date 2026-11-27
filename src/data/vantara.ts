export interface InitiativeItem {
  id: string;
  title: string;
  icon: string;
  image: string;
  alt: string;
  description: string;
}

export interface FounderQuote {
  id: string;
  role: string;
  name: string;
  quote: string;
  image: string;
}

export interface CenterSlide {
  title: string;
  description: string;
  fullDetail: string;
  image: string;
  alt: string;
}

export interface MilestoneItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface BiomeSpot {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  videoUrl: string;
  hotspots: string[];
}

export interface ResourceItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  href: string;
  isExternal?: boolean;
}

export const SITE_ASSETS = {
  logoSvg: "/sites/vantara/media/vantara_logo_cdf7d7017c_34ab67facd.svg",
  heroVideo: "/sites/vantara/media/NOVEMBER_2026_HOMAPAGE_HORIZONTAL_c3a982fdbe.mp4",
  heroPoster: "/sites/vantara/media/NOVEMBER_2026_HOMAPAGE_HORIZONTAL_aefdfde6fc.jpg",
  parrotVideo: "/sites/vantara/media/desktop_parrot_3456e1d113.mp4",
  parrotPoster: "/sites/vantara/media/01_Desktop_Parrot_0001_2d10123364.jpg",
  ctaBg: "/sites/vantara/media/Contact_Us_Homepage_Nov_26_b900fe5ea6.jpg",
  rktewtLogo: "/sites/vantara/media/RKTEWT_ea03da9115.svg",
  gzrrcLogo: "/sites/vantara/media/animals_2368399b4c.svg",
  relianceLogo: "/sites/vantara/media/Reliance_Foundation_Logo_0a13ce17b5.svg",
  weCareLogo: "/sites/vantara/media/we_care_2cffe151b4.svg",
  ogImage: "/sites/vantara/media/Open_Graph_077fb4a212.jpg",
  policyPdf: "https://cms.vantara.in/uploads/Terms_and_conditions_and_Privacy_policy_2_23f2bc8e78.pdf",
};

export const CORE_INITIATIVES: InitiativeItem[] = [
  {
    id: "rescue",
    title: "Rescue and Recovery",
    icon: "/sites/vantara/media/Wildlife_rescue_d6a386abbb.svg",
    image: "/sites/vantara/media/Rescue_Nov_26_7d4c1dbd7e.jpg",
    alt: "Rescue and Recovery - Core Initiative at Vantara",
    description:
      "At Vantara, rescue is the foundation of animal care. We locate and secure wildlife impacted by habitat loss, conflict, or confinement, conducting every operation with precision and compassion. Our teams minimise stress, provide immediate veterinary support, and ensure a safe, stabilised transition into structured recovery, whether animals arrive from within India or internationally.",
  },
  {
    id: "treatment",
    title: "Treatment and Care",
    icon: "/sites/vantara/media/Veterinary_support_ee4e40e3d4.svg",
    image: "/sites/vantara/media/Treatment_and_Care_Nov_26_2ed6557f2d.jpg",
    alt: "Treatment and Care - Core Initiative at Vantara",
    description:
      "We provide advanced medical treatment and holistic care for rescued, injured, and medically compromised animals. Our state-of-the-art hospitals, diagnostics, and species-specific nutrition ensure expert care. By combining modern medicine with compassionate supervision, animals regain health, vitality, and long-term well-being in protected sanctuaries.",
  },
  {
    id: "rehabilitation",
    title: "Rehabilitation & Support",
    icon: "/sites/vantara/media/Capacity_building_f95cb107aa.svg",
    image: "/sites/vantara/media/Rehabilitation_Nov_26_224c4e87d9.jpg",
    alt: "Rehabilitation & Support - Core Initiative at Vantara",
    description:
      "At Vantara, we rehabilitate injured and ill native Indian species through structured, species-appropriate care. Following medical recovery under human care, animals undergo targeted conditioning to restore strength, mobility, and essential survival skills in naturalistic enclosures.",
  },
  {
    id: "conservation",
    title: "Conservation, Breeding & Rewilding",
    icon: "/sites/vantara/media/Conservation_4bf9e75b27.svg",
    image: "/sites/vantara/media/Conservation_Nov_26_f0defcf8ee.jpg",
    alt: "Conservation, Breeding & Rewilding - Core Initiative at Vantara",
    description:
      "We integrate ex-situ (human care) and in-situ (wild) conservation to protect endangered species through ethical breeding, habitat restoration, and rewilding. Ex-situ programs prioritise genetic diversity and advanced reproductive science, strengthening wild ecosystems.",
  },
];

export const FOUNDER_QUOTES: FounderQuote[] = [
  {
    id: "nita-ambani",
    role: "FOUNDER OF RELIANCE FOUNDATION",
    name: "Smt. Nita Mukesh Ambani",
    quote:
      "The Vedas have taught us the profound philosophy of Vasudhaiva Kutumbakam. Vantara stands as a living testament to this belief. Mukesh and I are incredibly proud of our son, Anant, for creating the world’s largest rescue and rehabilitation centre in Jamnagar. Vantara is where the wounded find care, the voiceless are heard, and nature flourishes in harmony with humanity.",
    image: "/sites/vantara/media/Quote_6e5bdf866c.jpg",
  },
  {
    id: "anant-ambani",
    role: "OUR FOUNDER",
    name: "Shri. Anant Mukesh Ambani",
    quote:
      "I see God in animals and Vantara is my temple. It is born from a belief that every being, no matter how big or small, deserves dignity, care, freedom, and a chance to heal and live. At Vantara, we are not just saving animals; we are healing ecosystems, restoring balance, and redefining coexistence for our future generations.",
    image: "/sites/vantara/media/quote_desk_d2d2eb19e8.jpg",
  },
];

export const SANCTUARY_CENTERS: Record<
  "RKTEWT" | "GZRRC",
  {
    label: string;
    heading: string;
    summary: string;
    slides: CenterSlide[];
  }
> = {
  RKTEWT: {
    label: "RKTEWT",
    heading: "Elephant Care Centre",
    summary:
      "Across 998 acres of protected land, the Radhe Krishna Temple Elephant Welfare Trust at Vantara shelters more than 260 elephants rescued from lives of hardship, from logging camps, city streets, and circuses. Here, they rediscover freedom, friendship, and the joy of living in an environment that mirrors the wild, cared for with compassion and respect.",
    slides: [
      {
        title: "Hydrotherapy for Gentle Giants",
        description:
          "Targeted pressurised jets gently massage the body to ease arthritis and joint pain, improve circulation, and support healing in elephants with chronic strain.",
        fullDetail:
          "At RKTEWT, custom-engineered hydrotherapy pools with warm water and high-volume massage jets relieve chronic joint stress, arthritis, and repetitive strain sustained from decades of hard labour on city roads and logging camps.",
        image: "/sites/vantara/media/Elephant_Jacuzzi_Bath_4f62e4eeb7.jpg",
        alt: "Elephant getting a jacuzzi bath.",
      },
      {
        title: "Advanced Elephant Surgery Care",
        description:
          "State-of-the-art facilities and expert veterinarians perform advanced surgeries that restore mobility, vision, and overall quality of life for elephants.",
        fullDetail:
          "Equipped with hydraulic patient lifts, specialized anaesthesia delivery systems, and hyperbaric oxygen therapy, Vantara's Elephant Hospital treats up to three elephants simultaneously under specialist veterinary supervision.",
        image: "/sites/vantara/media/A92_I8654_6f62e26b5d.jpg",
        alt: "Advanced Surgical Capabilities for Elephants",
      },
      {
        title: "Ayurvedic Healing Oil Therapy",
        description:
          "Rooted in Ayurveda, therapeutic oil massages calm the body, ease chronic discomfort, and support deeper healing and long-term physical balance.",
        fullDetail:
          "Caretakers trained in compassionate husbandry administer herbal and Ayurvedic oil treatments that soothe dry skin, crack lesions, and muscular fatigue while strengthening trust with rescued elephants.",
        image: "/sites/vantara/media/Oil_Massage_Of_Elephant_c5fbc9b832.jpg",
        alt: "Elephant getting Oil Massage.",
      },
      {
        title: "Food Enrichment for Elephants",
        description:
          "From puzzle feeders to hidden treats, food enrichment keeps elephants mentally engaged, physically active, and connected to natural foraging instincts.",
        fullDetail:
          "Daily nutrition combines species-calibrated khichdi, fresh green fodder, seasonal fruits, and concealed puzzle feeders across forest corridors to stimulate natural browsing and herd social behaviour.",
        image: "/sites/vantara/media/Trunks_of_Elephants_e5425b938a.jpg",
        alt: "Food enrichment at RKTEWT",
      },
    ],
  },
  GZRRC: {
    label: "GZRRC",
    heading: "Wild Animals Rescue Centre",
    summary:
      "Across Vantara, the Greens Zoological, Rescue and Rehabilitation Centre (GZRRC) provides a safe haven for rescued, injured, and orphaned wildlife. Established with CZA approval, it offers naturalistic homes, expert care, and Asia’s largest wildlife hospital. Animals receive advanced treatment and compassionate care, supporting recovery, rewilding, and long-term conservation outcomes.",
    slides: [
      {
        title: "Advanced Wildlife Ambulance Care",
        description:
          "GZRRC operates one of India’s most advanced wildlife ambulances, safely transporting animals of all sizes using climate control and specialised medical equipment.",
        fullDetail:
          "Custom climate-controlled wildlife rescue ambulances ensure critical medical monitoring, oxygen support, and low-stress long-distance transit for rescued carnivores, ungulates, birds, and reptiles.",
        image: "/sites/vantara/media/Animal_Ambulances_Fleet_Vantara_58795bf37d.jpg",
        alt: "Fleet of Animal Ambulances at Vantara.",
      },
      {
        title: "Cooperative Care Through Training",
        description:
          "Positive reinforcement builds trust between animals and handlers by replacing restraint with cooperation, allowing animals to participate willingly in their own care.",
        fullDetail:
          "Voluntary target training lets veterinary teams perform routine blood draws, ultrasounds, and paw examinations safely without stressful physical restraint or unnecessary sedation.",
        image: "/sites/vantara/media/Leopard_Aerieal_View_3566a2cab0.jpg",
        alt: "Leopards relaxing in naturalistic habitat",
      },
      {
        title: "Science-Led Nutrition Programs",
        description:
          "At GZRRC, nutrition is engineered with scientific accuracy, ensuring every animal receives a personalised, nutrient-rich diet that supports healing and vitality.",
        fullDetail:
          "Vantara's automated nutrition kitchens prepare custom species-specific meals backed by veterinary toxicology and pathology surveillance for every resident animal.",
        image: "/sites/vantara/media/Animal_Nutrition_Center_1_Nov_25_f96c3d6664.JPG",
        alt: "Animal nutrition center at Vantara",
      },
      {
        title: "Healing Through Social Bonds",
        description:
          "Carefully planned introductions help animals form stable social groups, reducing stress, improving well-being, and supporting emotional recovery through natural companionship.",
        fullDetail:
          "Expansive multi-acre socialisation habitats allow solitary trauma survivors to gradually bond into compatible family pods and prides guided by animal behaviourists.",
        image: "/sites/vantara/media/Adult_Lions_0f0d9ee669.jpeg",
        alt: "Lions socialising in naturalistic habitat",
      },
    ],
  },
};

export const MILESTONES: MilestoneItem[] = [
  {
    title: "GAURI, OUR FIRST RESCUE",
    description:
      "Rescued after years in chains, her steps at Vantara laid our foundation for compassionate care for all beings.",
    image: "/sites/vantara/media/Gauri_First_Rescue_39a76a1015.jpg",
    alt: "Rescue of Gauri The Elephant - Journey of Growth",
  },
  {
    title: "VANTARA FOUNDATION DAY",
    description:
      "Inaugurated by Honourable Prime Minister last year, recognising a national vision for wildlife care.",
    image: "/sites/vantara/media/PM_Inaugration_347a91cbd5.jpg",
    alt: "Prime Minister Shri. Narendra Modi Inauguration of Vantara",
  },
  {
    title: "GLOBAL HUMANITARIAN AWARD",
    description:
      "Our founder, Shri Anant Ambani, became the youngest and first Asian to receive a global honour for wildlife conservation.",
    image: "/sites/vantara/media/Global_Humanitarian_Award_to_Shri_Anant_Ambani_c21569d495.jpg",
    alt: "Shri Anant Ambani Awarded Global Humanitarian Award 2025",
  },
  {
    title: "WORLD’S LARGEST ELEPHANT HOSPITAL",
    description:
      "Advanced elephant hospital designed to treat three elephants simultaneously with specialist veterinary care.",
    image: "/sites/vantara/media/Elephant_Hospital_c5c6b5c035.jpg",
    alt: "World's Largest Elephant Hospital at Vantara",
  },
  {
    title: "PRANI MITRA AWARD",
    description:
      "Honoured with the national Prani Mitra Award 2025 for leadership in animal welfare and conservation.",
    image: "/sites/vantara/media/Prani_Mitra_Award_27688758ac.jpg",
    alt: "Vantara receives Prani Mitra Award",
  },
  {
    title: "REWILDING SPOTTED DEER",
    description:
      "Rewilded 56 spotted deer into Barda Wildlife Sanctuary, strengthening ecosystem resilience.",
    image: "/sites/vantara/media/Rewilding_Spotted_Deers_1_3b8a20ae08.jpg",
    alt: "Rewilding Spotted Deer",
  },
  {
    title: "HUMANE CONSERVATION CERTIFICATION",
    description:
      "Certified by the Global Humane Society for meeting the highest standards of humane conservation.",
    image: "/sites/vantara/media/Humane_Conservation_Certification_5d05141d29.JPG",
    alt: "Certified by Global Humane Society",
  },
  {
    title: "NATIONAL REFERRAL CENTRE",
    description:
      "Recognised as the National Referral Centre for Wildlife (West Zone) under the One Health framework.",
    image: "/sites/vantara/media/National_Referral_Centre_d801e89adf.jpg",
    alt: "National Referral Centre for Wildlife",
  },
  {
    title: "WORLD’S LARGEST WILDLIFE HOSPITAL",
    description:
      "Established a multispecialty wildlife hospital for advanced diagnostics, surgery and long-term care.",
    image: "/sites/vantara/media/Multi_speciality_wildlife_hospital_41b65fd94e.jpg",
    alt: "World's largest Wildlife Hospital at Vantara",
  },
  {
    title: "SEAZA MEMBERSHIP",
    description:
      "Joined the Southeast Asian zoo network to exchange expertise and strengthen welfare practices.",
    image: "/sites/vantara/media/SEAZA_ace85dc9bd.jpg",
    alt: "Vantara Becomes SEAZA Member",
  },
  {
    title: "REWILDING TURTLES IN INDONESIA",
    description:
      "Rewilded 20 snake-necked turtles in Indonesia, supporting native populations and ecosystems.",
    image: "/sites/vantara/media/Indonesia_Rewilding_3_29fd94442d.jpeg",
    alt: "Vantara rewilded 20 snake-necked turtles in Indonesia",
  },
  {
    title: "EARAZA MEMBERSHIP",
    description:
      "Joined the Eurasian zoo association to collaborate on welfare standards, research and training.",
    image: "/sites/vantara/media/EARAZA_Certificate_b15fb15682.jpg",
    alt: "Global Zoo Collaborations EARAZA Certificate",
  },
];

export const MISSION_PILLARS: InitiativeItem[] = [
  {
    id: "healing-home",
    title: "A Healing Home",
    icon: "/sites/vantara/media/Test_1_3a41811ea1.svg",
    image: "/sites/vantara/media/A_Healing_Home_Nov_26_2d538231ab.jpg",
    alt: "A Healing Home",
    description:
      "Rescued animals experience healing through expert care, fostering a rewarding and positive environment for their improved welfare.",
  },
  {
    id: "science-nutrition",
    title: "Nutrition enhanced with Science",
    icon: "/sites/vantara/media/Test_2_0cb772498b.svg",
    image: "/sites/vantara/media/Nutrition_Enhanced_With_Science_Nov_26_1114fc55ee.jpg",
    alt: "Nutrition enhanced with Science",
    description:
      "From puzzle feeders to olfactory challenges, our science-backed enrichment methods enhance every wild animal's mental and physical well-being.",
  },
  {
    id: "holistic-welfare",
    title: "Holistic Animal Welfare",
    icon: "/sites/vantara/media/Humanitarian_initiatives_7055a587b7.svg",
    image: "/sites/vantara/media/Holistic_Animal_Welfare_Nov_26_3c36ef9af7.jpg",
    alt: "Holistic Animal Welfare",
    description:
      "By blending permanent environmental upgrades and engaging activities, we create a balanced environment that prioritises holistic growth and happiness.",
  },
  {
    id: "sustaining-futures",
    title: "Sustaining Wildlife Futures",
    icon: "/sites/vantara/media/Striving_for_balance_ee48a71700.svg",
    image: "/sites/vantara/media/Sustaining_Wildlife_Future_Nov_26_c9078884f6.jpg",
    alt: "Sustaining Wildlife Futures",
    description:
      "Through conservation breeding, habitat restoration, and scientific research, we safeguard endangered species and strengthen biodiversity for generations to come.",
  },
];

export const BIOMES: BiomeSpot[] = [
  {
    id: "elephants",
    name: "Kingdom of Elephants",
    subtitle: "998-acre Radhe Krishna Temple Elephant Welfare Trust Sanctuary",
    image: "/sites/vantara/media/KOE_1_922cdbb1fa.png",
    videoUrl: "https://cms.vantara.in/uploads/3_hospital_4ecfc97f26.mp4",
    hotspots: ["Nutrition Centre", "Elephant Hospital", "Hydrotherapy Pools"],
  },
  {
    id: "leopards",
    name: "Kingdom of Leopards",
    subtitle: "Naturalistic forest & arboreal sanctuaries across GZRRC",
    image: "/sites/vantara/media/Kingdom_of_Leopards_921828dfa5.jpg",
    videoUrl: "https://cms.vantara.in/uploads/4_leopard_injected_0854841bbc.mp4",
    hotspots: ["Ranging Forest", "Snow Leopard", "Multispecialty hospital"],
  },
  {
    id: "savannah",
    name: "Savannah Plains",
    subtitle: "Expansive grassland ecosystems for wild herds & giraffes",
    image: "/sites/vantara/media/Savannah_Plains_413f42d26b.jpg",
    videoUrl: "https://cms.vantara.in/uploads/Giraffe_in_the_savannahs_15_Nov_8d05bc12ac.mp4",
    hotspots: ["Socialisation space", "Wild herds", "Zebras and Elands", "Graceful Giraffes"],
  },
];

export const COLLAGE_IMAGES = [
  "/sites/vantara/media/Collage_1_Nov_26_1b8e8f5608.jpg",
  "/sites/vantara/media/Collage_2_Nov_26_b6783967b1.jpg",
  "/sites/vantara/media/Collage_3_Nov_26_da254aaa13.jpg",
  "/sites/vantara/media/Collage_4_Nov_26_0ad618e56e.jpg",
  "/sites/vantara/media/Collage_5_Nov_26_20d378b0ea.jpg",
  "/sites/vantara/media/Collage_6_Nov_26_3c3fbcf851.jpg",
  "/sites/vantara/media/Collage_7_Nov_26_86d1dfacc0.jpg",
  "/sites/vantara/media/Collage_8_Nov_26_a3679dec2c.jpg",
  "/sites/vantara/media/Collage_9_Nov_26_915bbbe4aa.jpg",
  "/sites/vantara/media/Collage_10_Nov_26_295defb9b7.jpg",
  "/sites/vantara/media/Collage_11_Oct_26_635684aa38.jpg",
];

export const FEATURED_ARTICLE: ResourceItem = {
  id: "sc-clean-chit",
  date: "Sep 2026",
  category: "GENERAL ARTICLES",
  title: "\"Allow good things to happen in the country\" - Supreme Court on SIT clean chit to Vantara.",
  summary:
    "The Supreme Court today noted that no contravention of law has been reported by the SIT as against Vantara and the complaints stand closed.",
  image: "/sites/vantara/media/SIT_Clean_Chit_to_Vantara_b6d160f72e.jpg",
  href: "/en/resources",
};

export const HOME_MEDIA_RESOURCES: ResourceItem[] = [
  {
    id: "blackbucks-banni",
    date: "Aug 15, 2026",
    category: "MEDIA",
    title: "20 blackbucks released into Banni Grasslands on India’s 80th Independence Day, marking a conservation milestone",
    summary:
      "On India’s 80th Independence Day, 20 blackbucks were released into the Banni Grasslands, marking a milestone in native species restoration. Vantara’s veterinary and translocation expertise supported the release, strengthening Banni’s native herbivore community and ecosystem.",
    image: "/sites/vantara/media/Banni_Blackbuck_05e5845a0a.jpg",
    href: "/en/resources",
  },
  {
    id: "world-elephant-day",
    date: "Aug 12, 2026",
    category: "MEDIA",
    title: "Vantara expands elephant welfare outreach across India and globally on World Elephant Day",
    summary:
      "On World Elephant Day, Vantara expands elephant welfare efforts across India and globally, from strengthening care for 182 elephants and empowering caregivers to inspiring children and advancing action on human-elephant conflict.",
    image: "/sites/vantara/media/Elephant19_aa8c484069.jpg",
    href: "/en/resources",
  },
  {
    id: "john-scanlon",
    date: "Sep 2026",
    category: "MEDIA",
    title: "Vantara Appoints Former CITES Secretary-General John E. Scanlon AO as Independent Chair of Governing Council",
    summary:
      "Vantara appoints John E. Scanlon AO as independent Chair of its newly established Governing Council, strengthening independent governance, due diligence and oversight as Vantara advances its focus on animal welfare, wildlife conservation and in situ conservation.",
    image: "/sites/vantara/media/John_E_Scanlon_d7f2481d87.png",
    href: "/en/resources",
  },
  {
    id: "champions-of-care",
    date: "Oct 6, 2026",
    category: "MEDIA",
    title: "Anant Ambani Launches National Initiative to Transform Community Animal Welfare in India",
    summary:
      "Vantara launches Champions of Care, bringing together more than 50 animal welfare organisations across India to strengthen community animal welfare and support animals in need.",
    image: "/sites/vantara/media/IMG_5133_JPG_c30e09ec64.jpeg",
    href: "https://cms.vantara.in/uploads/Website_Final_PR_Champions_of_Care_Vantara_3f7f199ce9.pdf",
    isExternal: true,
  },
];

export const ALL_RESOURCES: ResourceItem[] = [
  FEATURED_ARTICLE,
  ...HOME_MEDIA_RESOURCES,
  {
    id: "madagascar-mou",
    date: "Nov 24, 2026",
    category: "MEDIA",
    title: "Vantara Signs 10-Year Madagascar Partnership, Delivering on Its Pledge to Protect Animals in Their Range Countries",
    summary:
      "Fulfilling its 19 August commitment to India’s CITES Management Authority, Vantara will help return animals seized across the globe to Madagascar for care and, where possible, rewilding; build a national conservation centre; and train local wildlife experts.",
    image: "/sites/vantara/media/Mo_U_Partnership_db4f1e57ea.jpeg",
    href: "https://cms.vantara.in/uploads/FINAL_MADAGASCAR_SIGNS_MOU_WITH_VANTARA_c0326f6180.pdf",
    isExternal: true,
  },
  {
    id: "earaza-2026",
    date: "Oct 30, 2026",
    category: "MEDIA",
    title: "Vantara Brings the World's Wildlife Community to Jamnagar for EARAZA Annual Conference 2026",
    summary:
      "Vantara hosts global wildlife leaders in Jamnagar to strengthen conservation partnerships at the EARAZA Annual Conference 2026.",
    image: "/sites/vantara/media/EARAZA_Certificate_b15fb15682.jpg",
    href: "https://cms.vantara.in/uploads/PR_Vantara_Brings_the_World_s_Wildlife_Community_to_Jamnagar_c858c9d93d.pdf",
    isExternal: true,
  },
  {
    id: "wild-dogs",
    date: "Oct 22, 2026",
    category: "Research Papers",
    title: "Immobilisation and Socialisation Strategies in African Wild Dogs (Lycaon pictus)",
    summary:
      "How veterinary intervention and scent-blending help African Wild Dogs form peaceful packs for better management in facilities.",
    image: "/sites/vantara/media/RP_07253_1_JPG_3136e87814.jpeg",
    href: "https://cms.vantara.in/uploads/International_Journal_of_Zoology_2026_Allwin_Immobilisation_and_Socialisation_Strategies_in_African_Wild_Dogs_Lycaon_2fd088628d.pdf",
    isExternal: true,
  },
  {
    id: "tusk-research",
    date: "Sep 22, 2026",
    category: "Research Papers",
    title: "When One Tusk Becomes Many, the dental mystery.",
    summary: "A Case Series and Consideration of Developmental Mechanisms.",
    image: "/sites/vantara/media/RP_Tusk_8386edc90c.jpg",
    href: "https://cms.vantara.in/uploads/fvets_13_1914647_1_c07caa802c.pdf",
    isExternal: true,
  },
  {
    id: "coffee-table-book",
    date: "Oct 2026",
    category: "Coffee Table Book",
    title: "Vantara Coffee Table Book",
    summary: "Visual stories capturing sanctuary life, rescues, and dedicated conservation care in Jamnagar.",
    image: "/sites/vantara/media/Vantara_Book_Cover_21684f61d7.jpeg",
    href: "https://cms.vantara.in/uploads/Coffee_Table_Book_Oct_26_ed7e045946.pdf",
    isExternal: true,
  },
];

export const ABOUT_FACILITIES = [
  {
    title: "Quarantine Units",
    description:
      "Providing dedicated care and monitoring for all arriving animals, ensuring their health and seamless integration into their new environment.",
  },
  {
    title: "Vantara Elephant Hospital",
    description:
      "Provides advanced surgical and medical care for up to three elephants simultaneously with diagnostics, hydraulic lifts, restraints, and a hyperbaric chamber.",
  },
  {
    title: "Enrichment Factories",
    description:
      "We create specialised tools to provide our resident animals with mentally and physically engaging experiences, promoting natural behaviours and positive activities.",
  },
  {
    title: "Sterilisation Service Department",
    description:
      "One of the first veterinary care centres in the country to have a CSSD Mega Unit.",
  },
  {
    title: "Shri Dhirubhai Ambani Central Veterinary Laboratory",
    description:
      "Advances wildlife health and One Health through diagnostics, disease surveillance, and research in pathology, microbiology, molecular biology, and toxicology.",
  },
  {
    title: "Animal Dentistry",
    description:
      "We prioritise animal comfort through gentle, pain-free and stress-free dental procedures.",
  },
  {
    title: "Advanced Wildlife Imaging Centre",
    description:
      "Vantara’s Advanced Wildlife Imaging Centre provides state-of-the-art radiography, ultrasound, CT, and MRI for precise, stress-free wildlife diagnostics.",
  },
  {
    title: "Vantara Nutrition Centres",
    description:
      "These centres ensure every animal receives scientifically curated, species and individual-specific nutrition to support optimal health, recovery and long-term care.",
  },
  {
    title: "Vantara Veterinary Pharmacy",
    description:
      "The Pharmacy ensures timely, precise, and welfare-focused delivery of medicines, supporting the highest standards of animal care and treatment.",
  },
  {
    title: "Temperature-Controlled Habitats",
    description:
      "Our temperature-controlled habitats, including heated lamps, provide consistent warmth and support, mimicking natural sunlight.",
  },
];

export const CONTACT_FAQS = [
  {
    q: "What is Vantara, and what does it aim to achieve?",
    a: "Vantara is an initiative founded by Shri Anant Mukesh Ambani and supported by Reliance Foundation dedicated to wildlife rescue, treatment, rehabilitation, and conservation across over 3,500 acres in Jamnagar, Gujarat.",
  },
  {
    q: "Where is Vantara located, and which areas does it serve?",
    a: "Vantara is located in Jamnagar, Gujarat, India, and collaborates with national and international conservation agencies, rescue operations, and zoological associations worldwide.",
  },
  {
    q: "What kind of animals does Vantara rescue and rehabilitate?",
    a: "Through RKTEWT (over 260 rescued elephants) and GZRRC, Vantara rescues and rehabilitates elephants, big cats, herbivores, reptiles, birds, primates, and distressed native and exotic wildlife.",
  },
  {
    q: "Why was Vantara established, and how does it align with Reliance Foundation’s vision?",
    a: "Guided by the Vedic philosophy of Vasudhaiva Kutumbakam, Vantara translates compassion for all living beings into science-backed medical care, ecological restoration, and long-term biodiversity stewardship.",
  },
  {
    q: "Is Vantara open to visitors?",
    a: "Vantara primarily functions as a protected sanctuary, veterinary research centre, and rehabilitation facility focused on animal comfort and recovery rather than public tourism.",
  },
  {
    q: "How can individuals or organisations volunteer with or support Vantara?",
    a: "Researchers, veterinary specialists, and welfare organisations can reach out to contact@vantara.in or careers@vantara.in to explore collaboration or career opportunities.",
  },
];

