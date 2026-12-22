export const REGIONS = ["Western", "Western North", "Other Ghana", "Outside Ghana"] as const;
export type Region = (typeof REGIONS)[number];

export const STAKEHOLDER_GROUPS = [
  "River community",
  "Cocoa or food producer",
  "Boat operator or crew",
  "Mining community",
  "Trader or transporter",
  "Research or technical",
  "Public institution",
  "Other",
] as const;
export type StakeholderGroup = (typeof STAKEHOLDER_GROUPS)[number];

export const VOICE_TOPICS = [
  { value: "river", label: "River health & restoration" },
  { value: "cargo", label: "Cargo, docks & transport" },
  { value: "livelihoods", label: "Work & livelihoods" },
  { value: "transition", label: "Miner transition & training" },
  { value: "safety", label: "Boat safety & security" },
  { value: "governance", label: "Governance & revenue" },
  { value: "research", label: "Research methods" },
  { value: "events", label: "Events & seminars" },
  { value: "petitions", label: "Petitions & commitments" },
  { value: "other", label: "Something else" },
] as const;
export type VoiceTopic = (typeof VOICE_TOPICS)[number]["value"];

export const RESEARCH_INTERESTS = [
  "Hydrology & water quality",
  "Ecology & restoration",
  "Cargo economics",
  "Boat design & safety",
  "Law & governance",
  "Livelihoods & community research",
  "Worker transition & technical training",
  "Boat operations & maintenance",
  "Cocoa processing & value addition",
  "Mercury-free processing",
  "Data, mapping & monitoring",
  "Research funding",
  "Other",
] as const;
export type ResearchInterest = (typeof RESEARCH_INTERESTS)[number];

export const RESEARCH_PACKAGES = [
  {
    number: "01",
    title: "Hydrology & navigability",
    question: "Where and when could a boat move safely without making erosion, flooding or access worse?",
    work: "Wet- and dry-season depth and flow surveys, obstruction mapping, landing-site review, downstream water-utility needs, and safe disposal options for any dredged material.",
    output: "Seasonal route atlas, dry-season operating limits and no-go constraints",
  },
  {
    number: "02",
    title: "Sediment, mercury & health",
    question: "How do turbidity and mercury exposure vary across the river, its sediment and its food web?",
    work: "Independent turbidity, sediment and fish-tissue mercury sampling, including estuary and tributary hotspots where justified. Health research needs ethics approval and informed consent.",
    output: "Sampling protocol and a map of risks to water utilities",
  },
  {
    number: "03",
    title: "Habitat & biodiversity",
    question: "Which banks, wetlands and habitats must be protected before any infrastructure is considered?",
    work: "Habitat mapping, sensitive-season review and restoration ecology with qualified local partners.",
    output: "Sensitivity map and restoration principles",
  },
  {
    number: "04",
    title: "Mining-pressure mapping",
    question: "How do legal status, mining pressure, river condition and community priorities intersect?",
    work: "Compare lawful public data with field verification. Do not publish information that could expose communities or help illegal operators.",
    output: "Aggregated pressure map and monitoring plan",
  },
  {
    number: "05",
    title: "Cargo & cost economics",
    question: "Would cooperatives and food traders choose this service over road at a price that covers its full cost?",
    work: "Origin-destination interviews, cocoa-price and road-cost comparisons, loading trials, insurance, backhaul, transition payroll and options for a COCOBOD retention incentive.",
    output: "Demand evidence, tariff formula and an open cost model",
  },
  {
    number: "06",
    title: "Law & governance",
    question: "Who may operate, regulate, insure and enforce each part of the proposal?",
    work: "Review navigation, environmental, mining, labour, SSNIT, procurement and security rules, plus Ghana’s Data Protection Act (Act 843), research ethics and CREMA-style co-management options.",
    output: "Permits register, ethics protocol and responsibility matrix",
  },
  {
    number: "07",
    title: "Livelihoods & trust",
    question: "How do earnings, skills and working conditions shape people’s choice of work?",
    work: "Measure daily earnings, seasonality and worker expectations with entry-level miners. Pair trusted local interviewers and journalists with an independent NGO; use confidential interviews, paper forms, suggestion boxes and separate stakeholder dialogues.",
    output: "Earnings baseline, costed employment options and a confidential interview protocol",
  },
  {
    number: "08",
    title: "Boat & safety engineering",
    question: "Can a standard Ghanaian-built boat meet the route’s load, stability, tracking and emergency requirements?",
    work: "Naval architecture, load tests, life-saving equipment, communications, maintenance, crew competence and rescue planning.",
    output: "Vessel design and safety case for approval",
  },
  {
    number: "09",
    title: "Mercury-free processing trials",
    question: "What recovery, exposure and waste controls would a mercury-free processing trial require?",
    work: "Independent review of gravity concentration and borax smelting, exposure controls, tailings, energy, economics and regulation.",
    output: "Trial protocol—or a decision not to proceed",
  },
] as const;

export const DELIVERY_MODEL = [
  {
    actor: "Private operators",
    role: "Own or lease boats and facilities, hire and pay their workers, and meet cargo, safety and labour standards.",
  },
  {
    actor: "Corridor authority",
    role: "Set service rules, oversee licensing, monitor safety and labour standards, and publish compliance reports.",
  },
  {
    actor: "Community co-management board",
    role: "Represent chiefs, women, youth, fishers, farmers and worker groups in fee oversight, local hiring agreements and grievances.",
  },
  {
    actor: "Navy & Blue Water Guards",
    role: "Coordinate security under an approved agreement, within each agency’s lawful mandate. Community and labour decisions remain with civilian representatives.",
  },
] as const;

export const TIMELINE = [
  {
    period: "Year 1 · Phase 0",
    title: "Research, relationships and bridge work",
    text: "Survey the river, compare river and road freight costs, and document worker earnings. Seek funding for paid restoration work, water monitoring and pre-apprenticeship placements.",
  },
  {
    period: "Year 2 · Conditional pilot",
    title: "Two docks and two boats",
    text: "Subject to the research review, run a 6–12 month pilot. Record cargo volumes, safety incidents, wages, worker retention and changes along the river.",
  },
  {
    period: "Years 3–5 · Expansion review",
    title: "Build a local support economy",
    text: "Use the pilot results to size the fleets, workshops and restoration teams. The Year 5 planning target is 100–200+ roles across these and related services.",
  },
] as const;

export const WORKER_PATHWAYS = [
  {
    from: "Diggers & general site labour",
    to: "Paid restoration crews, dock handling and deckhand apprenticeships",
    bridge: "PPE, safe-work training, tool familiarisation, literacy-friendly instruction and a supervised work record.",
  },
  {
    from: "Carriers & head-loading roles",
    to: "Cargo handling, warehouse work, boat crew and food-logistics roles",
    bridge: "Safe lifting, load securing, stock records, customer service and a recognised work reference.",
  },
  {
    from: "Washers & processing helpers",
    to: "Water-quality stewardship, licensed processing support and environmental monitoring",
    bridge: "Mercury-risk education, sampling protocols, laboratory support and exposure-safe work procedures.",
  },
  {
    from: "Machine operators & repairers",
    to: "Boat mechanics, dock maintenance and lawful land-reclamation work",
    bridge: "Engine diagnostics, electrical systems, maintenance logs and recognised technical assessment.",
  },
] as const;

export const TRANSITION_STANDARDS = [
  "No recruitment fee charged to a worker",
  "Written terms, paid hours and a clear grievance route",
  "SSNIT and other statutory contributions where legally applicable",
  "PPE, life jackets and task-specific safety training before deployment",
  "Transparent selection with women and local youth included",
  "A recognised certificate or work reference after training",
  "Voluntary, confidential follow-up on earnings and retention",
  "No public naming of people leaving illegal mining",
] as const;

export const WORKFORCE_ECOSYSTEM = [
  "Private boat crews and cargo handlers",
  "Boat mechanics and dock maintenance teams",
  "Fuel, charging and vessel-support services where viable",
  "Cocoa and food processing, quality control and packaging",
  "Restoration crews and community water-quality stewards",
  "Cooperative logistics, administration and compliance",
] as const;

export const MODEL_ALLOCATIONS = [
  { label: "Channel clearing", value: 6, note: "Only where research shows it is needed and environmentally acceptable." },
  { label: "Land reclamation", value: 5, note: "Restore damaged land and monitor its recovery after planting." },
  { label: "Community fund", value: 4, note: "Priorities and oversight to be agreed with participating communities." },
] as const;

export const ECONOMIC_INPUTS = [
  { label: "Illustrative route", value: "40 km", note: "One-way distance used to estimate fuel use and trip costs." },
  { label: "Boat capacity", value: "12 tonnes", note: "Estimated payload for vessel design and load tests." },
  { label: "Diesel use", value: "6 L/hour", note: "Estimated consumption for a diesel vessel underway." },
  { label: "Base tariff", value: "GHS 3.50/t-km", note: "Estimated freight charge per tonne carried one kilometre." },
  { label: "Road benchmark", value: "GHS 4.00/t-km", note: "Estimated road rate for comparison with quotes from traders and cooperatives." },
] as const;

export const EBITDA_CASES = [
  { year: "Year 1", value: -696000, display: "−GHS 696,000" },
  { year: "Year 3", value: -799000, display: "−GHS 799,000" },
  { year: "Year 5", value: -373000, display: "−GHS 373,000" },
] as const;

export const EVIDENCE_SOURCES = [
  {
    title: "Satellite-based assessment of mining-related sediment influence on water quality in an extractive river basin",
    publisher: "Adjei et al. · Environmental Research · 2026",
    finding: "Across sampled locations in the Ankobra basin, the study reported turbidity from approximately 114 to more than 1,000 NTU. The readings clustered by location.",
    href: "https://doi.org/10.1016/j.envres.2026.124376",
  },
  {
    title: "Ghana’s cocoa production is expected to fall 16% next season",
    publisher: "Reuters via CNBC Africa · 31 July 2026",
    finding: "COCOBOD projected at least a 16% fall in 2026/27 output, citing weather, the crop cycle and disease, with illegal mining among the pressures in Western and Western North.",
    href: "https://www.cnbcafrica.com/2026/ghanas-cocoa-production-is-expected-to-fall-16-next-season",
  },
  {
    title: "Ghana opens 2026/27 Cocoa Season with producer price of Ghc 42,400 per tonne",
    publisher: "Ghana News Agency · 26 September 2026",
    finding: "The announced 2026/27 producer price was GHS 42,400 per tonne of cocoa. The price is a reference point for comparing freight costs with crop value.",
    href: "https://gna.org.gh/2026/09/ghana-opens-2026-27-cocoa-season-with-producer-price-of-ghc-42400-per-tonne/",
  },
  {
    title: "Ghana Denies Illegal Mining Fight Has Failed",
    publisher: "Rio Times · reporting a Ghana Chamber of Mines statement · 2026",
    finding: "Artisanal and small-scale miners produced about 52% of Ghana’s gold in 2025. That total includes both licensed and unlicensed activity.",
    href: "https://www.riotimesonline.com/ghana-denies-illegal-mining-fight-has-failed/",
  },
  {
    title: "Profile of Volta Lake Transport Ltd",
    publisher: "Volta Lake Transport Ltd · official company profile",
    finding: "Incorporated in 1970, Volta Lake Transport describes its 415 km Akosombo–Buipe freight operation, a Ghanaian example of moving goods by inland waterway.",
    href: "http://vltcgh.com/about_us/profile.php",
  },
  {
    title: "Ghana Maritime Authority insists life jackets are mandatory for water transport",
    publisher: "Graphic Online · 11 April 2026",
    finding: "The report describes Ghana’s inland-water Code of Operation, including mandatory life jackets and approved load limits.",
    href: "https://www.graphic.com.gh/news/general-news/ghana-news-3-co-wives-5-children-perish-in-canoe-disaster-maritime-authority-insists-life-jackets-use-mandatory-for-all-water-transport.html",
  },
] as const;

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}