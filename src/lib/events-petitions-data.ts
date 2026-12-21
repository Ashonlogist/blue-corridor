export const EVENT_FORMATS = [
  {
    number: "01",
    title: "Worker Transition Roundtable",
    type: "Proposed seminar",
    audience: "Entry-level mining workers, private employers, training providers and worker representatives",
    focus: "Compare paid days, take-home earnings, safety and training with the reality of mining work. No participant should be asked to identify themselves as an illegal miner.",
    output: "An anonymised requirements note for Year 1 bridge work and private hiring.",
  },
  {
    number: "02",
    title: "Dry-Season River & Utility Briefing",
    type: "Proposed technical seminar",
    audience: "Hydrologists, boat operators, water utilities, fishers, environmental scientists and local assemblies",
    focus: "Review seasonal depth, safe navigation, downstream treatment risks and responsible dredged-material handling before any route is approved.",
    output: "A research protocol, monitoring partners and explicit dry-season no-go questions.",
  },
  {
    number: "03",
    title: "River Governance & Safe Dialogue Forum",
    type: "Proposed community forum",
    audience: "Chiefs, women, youth, fisher and farmer groups, NGOs, journalists and public institutions",
    focus: "Test CREMA-informed co-management, public fee boards, non-digital feedback and safeguards against retaliation or elite capture.",
    output: "A draft participation charter and terms of reference for a community co-management board.",
  },
  {
    number: "04",
    title: "Modern Boat & Dock Design Review",
    type: "Proposed design workshop",
    audience: "Ghanaian boatbuilders, naval architects, cargo owners, crew representatives and safety regulators",
    focus: "Assess aluminium or hybrid vessel options, shaded modular docks, cargo handling, accessibility, maintenance, GPS and emergency systems.",
    output: "A locally maintainable concept brief and a list of required engineering tests.",
  },
] as const;

export const EVENT_TYPES = [
  "Seminar",
  "Community forum",
  "Technical briefing",
  "Design workshop",
  "Public meeting",
  "Other",
] as const;

export const EVENT_STATUSES = ["planned", "held"] as const;
export type EventStatus = (typeof EVENT_STATUSES)[number];

export const PETITION_REGIONS = [
  "Western",
  "Western North",
  "Ashanti",
  "Central",
  "Eastern",
  "Greater Accra",
  "Other Ghana",
  "Outside Ghana",
  "Prefer not to say",
] as const;

export type PetitionRegion = (typeof PETITION_REGIONS)[number];

export const DEMO_PETITION = {
  slug: "research-before-pilot",
  title: "Support research and worker transition before any Ankobra pilot",
  shortTitle: "Research before pilot",
  recipient: "Future project partners and decision-makers",
  summary: "A demonstration petition asking that any corridor pilot follow independent research, safe worker transition, community consent and a clear financial case.",
  statement: "I support a research-first Ankobra Blue Corridor. Before any pilot, the project should publish evidence on navigability and water quality, offer voluntary and fairly paid transition pathways for entry-level mining workers, establish community oversight, and show how private operations and restoration will be funded. I also support the right of affected communities to reject or reshape the proposal.",
  asks: [
    "Publish Phase 0 methods, findings and unresolved risks",
    "Fund voluntary transition work before asking people to leave mining",
    "Require community consent, public fee accounts and independent review",
    "Do not begin construction or cargo operations until the decision gates pass",
  ],
  targetCount: 500,
} as const;
