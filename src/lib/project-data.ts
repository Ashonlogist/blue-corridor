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
    question: "What is already in the water, sediment and food web—and what would a credible baseline look like?",
    work: "Independent turbidity, sediment and fish-tissue mercury sampling, including estuary and tributary hotspots where justified. Health research needs ethics approval and informed consent.",
    output: "Baseline protocol, utility-risk map and public evidence gaps",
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
    work: "Origin-destination interviews, cocoa-price and road-cost comparisons, loading trials, insurance, backhaul, transition payroll and any COCOBOD incentive concept.",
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
    question: "What do miners, farmers, boat crews and young people actually earn, need and want?",
    work: "Measure daily earnings, seasonality and worker expectations with entry-level miners. Pair trusted local interviewers and journalists with an independent NGO; use confidential interviews, paper forms, suggestion boxes and separate stakeholder dialogues.",
    output: "Verified earnings baseline, transition offers and safe-dialogue protocol",
  },
  {
    number: "08",
    title: "Boat & safety engineering",
    question: "Can a standard Ghanaian-built boat meet the route’s load, stability, tracking and emergency requirements?",
    work: "Naval architecture, load tests, life-saving equipment, communications, maintenance, crew competence and rescue planning.",
    output: "Concept design and safety case for approval",
  },
  {
    number: "09",
    title: "Mercury-free processing trials",
    question: "Could a separate processing concept recover gold safely without shifting pollution elsewhere?",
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
    role: "Set service rules, license participation, monitor outcomes and publish compliance. It does not promise to employ everyone itself.",
  },
  {
    actor: "Community co-management board",
    role: "Represent chiefs, women, youth, fishers, farmers and worker groups in fee oversight, local hiring agreements and grievances.",
  },
  {
    actor: "Navy & Blue Water Guards",
    role: "Handle lawful enforcement and security within their mandates; they do not run community development or labour relations.",
  },
] as const;

export const TIMELINE = [
  {
    period: "Year 1 · Phase 0",
    title: "Research, relationships and bridge work",
    text: "Complete the nine research packages; test earnings and cargo demand; form worker and community structures; and, if funded, offer paid restoration, water-steward and pre-apprenticeship places before boats arrive.",
  },
  {
    period: "Year 2 · Conditional pilot",
    title: "Two docks and two boats",
    text: "Only after the decision gates, test private operation with 2 docks and 2 boats for 6–12 months. Track cargo, safety, wages, retention and river outcomes.",
  },
  {
    period: "Years 3–5 · Conditional scale",
    title: "Build a local support economy",
    text: "Test more operators, mechanics, cargo services, processing and energy services. A planning target of 100–200+ jobs across the ecosystem must be costed before it becomes a forecast.",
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
  { label: "Land reclamation", value: 5, note: "For measured restoration work, not cosmetic planting." },
  { label: "Community fund", value: 4, note: "Priorities and oversight to be agreed with participating communities." },
] as const;

export const ECONOMIC_INPUTS = [
  { label: "Illustrative route", value: "40 km", note: "One-way model assumption; no operating route has been approved." },
  { label: "Boat capacity", value: "12 tonnes", note: "Design assumption to be tested with builders and regulators." },
  { label: "Diesel use", value: "6 L/hour", note: "Placeholder pending vessel and route trials." },
  { label: "Base tariff", value: "GHS 3.50/t-km", note: "Working assumption, not a quoted price." },
  { label: "Road benchmark", value: "GHS 4.00/t-km", note: "Placeholder to be replaced by cooperative and trader quotes." },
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
    finding: "Across sampled locations in the Ankobra basin, the study reported turbidity from approximately 114 to more than 1,000 NTU. Values were spatially clustered, not uniform along the whole river.",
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
    finding: "The announced producer price was GHS 42,400 per tonne. A producer price alone does not prove that a cargo service has a viable anchor customer.",
    href: "https://gna.org.gh/2026/09/ghana-opens-2026-27-cocoa-season-with-producer-price-of-ghc-42400-per-tonne/",
  },
  {
    title: "Ghana Denies Illegal Mining Fight Has Failed",
    publisher: "Rio Times · reporting a Ghana Chamber of Mines statement · 2026",
    finding: "Artisanal and small-scale miners produced about 52% of Ghana’s gold in 2025. This includes licensed and unlicensed activity; it is not a measure of galamsey alone.",
    href: "https://www.riotimesonline.com/ghana-denies-illegal-mining-fight-has-failed/",
  },
  {
    title: "Profile of Volta Lake Transport Ltd",
    publisher: "Volta Lake Transport Ltd · official company profile",
    finding: "VLTL was incorporated in 1970 and describes a 415 km Akosombo–Buipe operation. It is evidence that inland water freight is possible in Ghana—not evidence that the Ankobra is navigable.",
    href: "http://vltcgh.com/about_us/profile.php",
  },
  {
    title: "Ghana Maritime Authority insists life jackets are mandatory for water transport",
    publisher: "Graphic Online · 11 April 2026",
    finding: "National reporting describes mandatory life-jacket use and approved load limits under a Code of Operation. The report concerns national inland-water safety, not an Ankobra-specific approval.",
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