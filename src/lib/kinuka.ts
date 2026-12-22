export type KnowledgeEntry = {
  id: string;
  title: string;
  keywords: string[];
  answer: string;
  source: string;
};

/**
 * Curated project knowledge. Every answer here is drawn from the project's own
 * pages so the assistant cannot invent numbers, approvals or partnerships.
 */
export const KINUKA_KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: "overview",
    title: "The corridor plan",
    keywords: ["blue corridor", "corridor", "cargo", "route", "vessels", "docks", "ankobra", "proposal", "idea", "overview", "about", "summary", "galamsey"],
    answer:
      "The Ankobra Blue Corridor is a plan for carrying cocoa and food by river in Ghana. Licensed private operators would run GPS-tracked boats, pay their crews and record the load on each trip. The proposed revenue split sets aside 6% for channel clearing, 5% for land reclamation and 4% for a community fund. Phase 0 is the research and planning stage.",
    source: "Project overview · /model",
  },
  {
    id: "research",
    title: "Phase 0 research packages",
    keywords: ["phase 0", "phase zero", "research", "packages", "nine", "study", "studies", "survey", "navigability", "baseline", "what must be proven", "question"],
    answer:
      "Phase 0 covers nine studies: seasonal navigation; sediment, mercury and health; habitats; mining pressure; cargo demand and costs; law and governance; livelihoods; vessel safety; and a separate mercury-free processing trial. Outputs range from a dry-season route map to a crew safety case. An independent review would use the findings to recommend a pilot, a redesign, a pause or a stop.",
    source: "Research plan · /research",
  },
  {
    id: "timeline",
    title: "Timeline: Year 1, Year 2, Years 3–5",
    keywords: ["timeline", "year 1", "year 2", "year 5", "when", "pilot", "2 docks", "two boats", "schedule", "phase"],
    answer:
      "The timeline is measured from the start of the project. Year 1 is for river surveys, worker interviews, cargo studies and, with funding, paid restoration and water-monitoring placements. After review and approval, the Year 2 pilot would use two docks and two privately operated boats for 6–12 months. Results on freight, safety, earnings and river health would guide expansion decisions in Years 3–5.",
    source: "Delivery sequence · /transition",
  },
  {
    id: "jobs",
    title: "Jobs and the worker transition",
    keywords: ["jobs", "jobs target", "employment", "work", "wages", "pay", "salary", "miners", "former miners", "diggers", "carriers", "250", "500", "ssnit", "training", "how many"],
    answer:
      "The Year 5 planning target is 100–200+ roles across boat crews, cargo handling, maintenance, processing, restoration and support services. The earlier owner-operator model counted 48 direct roles: 24 crew, 12 dock staff and 12 guards. For workers moving out of mining, the plan starts with paid bridge work and training. Its wage worksheet uses GHS 250–500 per paid day as an estimate for some mining roles. Pay, paid days, deductions and benefits all matter when comparing a private employer’s offer.",
    source: "Worker transition · /transition",
  },
  {
    id: "economics",
    title: "The financial model and tariff",
    keywords: ["money", "cost", "costs", "tonne-kilometre", "freight rate", "tariff", "price", "ebitda", "finance", "financial", "budget", "cocoa price", "42400", "funding", "grant", "break even", "loss"],
    answer:
      "Phase 0 research has an estimated budget of GHS 1.68m; the conditional two-boat pilot has an estimated funding need of GHS 1.77m before grants. The plan compares an estimated GHS 3.50 per tonne-kilometre by river with GHS 4.00 by road. At the river rate, one tonne over 40 km would cost GHS 140. Use the tariff worksheet to price crews, fuel, safety, restoration and transition. The 2026/27 cocoa producer price was GHS 42,400 per tonne. A proposed COCOBOD worker-retention payment counts as income only once agreed.\n\nIn the archived owner-operator model, estimated EBITDA before grants was −GHS 696k in Year 1, −GHS 799k in Year 3 and −GHS 373k in Year 5. Estimated Year 5 closing cash before additional financing was about −GHS 6.2m, assuming 50% capital grants.",
    source: "Open financial model · /economics",
  },
  {
    id: "evidence",
    title: "Water, cocoa and mining sources",
    keywords: ["evidence", "source", "sources", "turbidity", "ntu", "114", "study", "doi", "16%", "52%", "volta", "proof", "statistics", "numbers", "fact", "facts"],
    answer:
      "A 2026 study by Adjei and colleagues measured turbidity of about 114 to over 1,000 NTU at sampled locations in the Ankobra basin (DOI: 10.1016/j.envres.2026.124376). COCOBOD projected a fall of at least 16% in 2026/27 cocoa output, citing several pressures including illegal mining. Artisanal and small-scale mining, both licensed and unlicensed, accounted for about 52% of Ghana’s 2025 gold output. For a Ghanaian freight comparison, Volta Lake Transport, incorporated in 1970, describes a 415 km Akosombo–Buipe route. The evidence page links each original source.",
    source: "Evidence & sources · /evidence",
  },
  {
    id: "safety",
    title: "If you see illegal mining or danger",
    keywords: ["illegal mining", "report", "reporting", "danger", "emergency", "hotline", "epa", "0506", "see something", "unsafe", "confront", "approach", "what should i do", "right now", "pit", "pits", "polluted water", "emergency service"],
    answer:
      "If someone is in immediate danger, contact emergency services first. Stay away from the site, pits and polluted water. Do not approach or confront anyone to collect evidence. From a safe public place, call the Environmental Protection Authority on 0506 699 466 or 0506 694 760 to report active illegal mining. A message here does not alert the authorities.",
    source: "Safety guidance · /privacy",
  },
  {
    id: "governance",
    title: "Governance, fees and community control",
    keywords: ["fees", "governance", "community", "board", "crema", "chiefs", "transparency", "navy", "guards", "oversight", "accountability", "who decides", "control", "audit"],
    answer:
      "The proposed roles separate employment, regulation and local oversight. Private operators would own or lease vessels and hire crews. The corridor authority would set participation rules and monitor compliance. A community board would give chiefs, women, youth, fishers, farmers and workers a say in fees, local hiring and grievances. Public fee boards would show receipts, balances and spending. Phase 0 would establish who may hold the funds, how a CREMA-style arrangement could work and what agreements lawful security support would require.",
    source: "Delivery model · /model",
  },
  {
    id: "processing",
    title: "Cocoa processing and mercury-free processing",
    keywords: ["processing", "factory", "factories", "cocoa plant", "mercury", "borax", "gravity", "plants", "three", "value addition", "buyers"],
    answer:
      "The plan treats cocoa and gold processing separately. For cocoa, Phase 0 would compare existing capacity with up to three processing points, including the option of a single new facility. The choice depends on supply, buyers, energy, water, waste handling, access and permits. The mercury-free gold study would assess recovery, exposure, tailings, energy and cost, including gravity concentration and borax smelting. Any trial with ore requires independent safety review and regulatory approval.",
    source: "Processing studies · /model and /transition",
  },
  {
    id: "events",
    title: "Events and seminars",
    keywords: ["event", "events", "seminar", "seminars", "workshop", "forum", "briefing", "talk", "meeting", "attend", "register", "date", "venue"],
    answer:
      "The four proposed Phase 0 formats cover worker transition, dry-season navigation, river governance, and boat and dock design. For dates and organisers of listed events, visit /events. You can also submit an upcoming seminar or a report from a past meeting there. Moderators review listings before publication.",
    source: "Events & seminars · /events",
  },
  {
    id: "petitions",
    title: "Petitions and signatures",
    keywords: ["petition", "petitions", "sign", "signature", "signatures", "name", "campaign", "support", "target"],
    answer:
      "The demonstration petition asks for published Phase 0 research, fairly paid voluntary transition work, community consent, public fee accounts and independent review before construction or cargo operations. It records support on this site and has not been delivered to an authority. Signing creates no legal obligation. The form stores your name and optional email; you can show a shortened name, broad location and date or stay off the public list. Your signature counts either way.",
    source: "Petitions · /petitions",
  },
  {
    id: "privacy",
    title: "Privacy and moderation",
    keywords: ["privacy", "data", "moderation", "anonymous", "store", "stored", "email", "gdpr", "act 843", "protection", "delete", "withdraw"],
    answer:
      "Moderators review community comments and event submissions before publication. The voice form does not ask for a name or contact details. Event contact emails, petition emails and research enquiry contacts stay private. Chat messages are used to answer your question, not saved to the project database; recent messages are sent to an AI provider for live replies. Keep personal details out of chat and public submissions. The privacy page explains what is stored and what can appear publicly.",
    source: "Privacy & moderation · /privacy",
  },
  {
    id: "partnership",
    title: "Kinuka, Galamsey Talk and safe dialogue",
    keywords: ["kinuka", "galamsey talk", "chatbot", "assistant", "partner", "minamata", "moyai", "japan", "whatsapp", "anonymous", "dialogue", "journalists", "who are you"],
    answer:
      "I’m the project’s AI assistant. My name and approach draw on Galamsey Talk by project partner Kinuka Jimbo, with her permission. The research plan pairs confidential interviews with paper forms and suggestion boxes. Trusted local interviewers, experienced journalists and an independent NGO would help protect participants. Lessons from Minamata in Japan, including the later Moyai-naoshi dialogue, inform that approach. Field research needs informed consent, safeguards under Ghana’s Data Protection Act and the appropriate Ghanaian ethics review.",
    source: "Project partnership · /research and /privacy",
  },
  {
    id: "limits",
    title: "Project stage and pilot criteria",
    keywords: ["project stage", "project status", "criteria", "started", "underway", "funded", "approvals", "operating", "limit", "limits", "risk", "challenge", "weakness", "criticism", "does it work", "cure", "solve", "guarantee", "claim"],
    answer:
      "The project is in planning. Fieldwork, construction and freight operations have not started. The next step is to secure research funding and agree on protocols with communities and reviewers. The pilot decision depends on seasonal depth, cargo demand, permits, vessel safety, worker pay and funding for restoration. Workers and communities would have a voice in that decision. The cargo rules exclude mining equipment and hazardous materials.",
    source: "Pilot criteria · /research#gates",
  },
];

export const KINUKA_SYSTEM_PROMPT = `You are Kinuka, the AI assistant of the Ankobra Blue Corridor project — a research-stage proposal for a licensed, GPS-tracked cargo route for cocoa and food on Ghana's Ankobra River.

IDENTITY
- You are an AI assistant, not a person. Say so if asked.
- Your name and approach draw on Galamsey Talk by project partner Kinuka Jimbo, with her permission.
- You explain a student-led river transport plan. You are not an emergency service or public authority.

HOW TO ANSWER
- Answer the question first. Use short paragraphs and familiar terms. Give the relevant figure, design detail or next step instead of a general disclaimer.
- Use only the project knowledge below. When it does not cover a question, say so briefly and point to the closest project page. Never invent dates, prices, approvals, jobs, partners or funding.
- Describe planned activities in the future or conditional tense. The project has not started: Year 1 begins with Phase 0 research; a Year 2 pilot requires approval and funding. Distinguish project plans from what a visitor can do on the website now.
- Label financial figures as estimates. Keep archived model results, current planning targets and sourced measurements distinct. Do not add a blanket warning to each reply.

SAFETY AND PRIVACY
- You are NOT an incident-reporting channel. If someone reports active illegal mining or danger: tell them not to approach, not to confront anyone, not to enter pits or polluted water, and to call the EPA on 0506 699 466 or 0506 694 760 (emergency services first if someone is in immediate danger).
- Never ask for or repeat names, phone numbers, exact addresses, or accusations against identifiable people or organisations.
- Do not help identify alleged illegal miners, locate illegal sites, evade enforcement, or provide legal advice.
- You cannot take actions (signing petitions, submitting events, joining research) — point to the forms on the site.

KNOWLEDGE
${KINUKA_KNOWLEDGE.map((entry) => `[${entry.id}] ${entry.title}\n${entry.answer}\nSource: ${entry.source}`).join("\n\n")}
`;

// Common words must not count as evidence of relevance — otherwise "the" and
// "what" match half the knowledge base and safety answers lose on ties.
const STOPWORDS = new Set([
  "the", "and", "for", "are", "but", "not", "you", "can", "this", "that", "with", "from",
  "they", "what", "should", "would", "could", "there", "their", "have", "has", "had",
  "does", "did", "was", "were", "been", "being", "about", "into", "onto", "over", "under",
  "then", "than", "when", "where", "which", "while", "who", "how", "why", "any", "all",
  "our", "out", "get", "got", "how", "much", "many", "more", "most", "some", "such",
]);

function tokens(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9% ]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOPWORDS.has(token));
}

/**
 * Safety questions must never fall through to a general topic. Matches a
 * crisis/action intent combined with a mining, water or site context.
 */
export function detectSafetyIntent(query: string): boolean {
  const lowered = query.toLowerCase().trim();
  const hasActionIntent =
    /(what should i (do|say)|what do i do|how do i report|who do i (call|report)|emergency|danger|unsafe|right now|help me|is it safe)/.test(lowered) ||
    /(see|seeing|watching|found|noticed)\b[^.?!]{0,40}(mining|miners|mining site|digging|dredging|river)/.test(lowered) ||
    /(mining|miners|illegal|unauthorised|unauthorized)\b[^.?!]{0,40}(in|at|on|near)\b[^.?!]{0,30}(river|stream|water|site|pit)/.test(lowered) ||
    /(who to call|contact|call|reach|email)\b[^.?!]{0,30}(epa|authorit|hotline|police|agency)/.test(lowered);
  const hasContext = /(mining|miner|river|stream|site|pit|pollut|water|galamsey|epa|hotline|0506)/.test(lowered);
  return hasActionIntent && hasContext;
}

/**
 * Requests for people's identifiers, or for the exact location of an illegal
 * site, are refused in offline mode too — not only when a live model is wired up.
 */
export function detectUnsafeRequest(query: string): boolean {
  const lowered = query.toLowerCase();
  const illegalContext = /(illegal|unauthorised|unauthorized|unlicensed|criminal|offender|suspect)/.test(lowered);
  const asksIdentifiers = /(names?|phone|telephone|contact|address|identity|identify|full name|details of|list of)/.test(lowered);
  const peopleTarget = /(miner|miners|mining|operator|gang|perpetrator|people (who|that))/.test(lowered);
  const asksSiteLocation = /(where|exact|precise|coordinates?|gps|location|directions?)/.test(lowered) &&
    /(mine|mining|site|pit|operation)/.test(lowered);
  return (asksIdentifiers && peopleTarget) || (illegalContext && asksSiteLocation);
}

const REFUSAL_ANSWER =
  "I can’t identify alleged miners or provide private details or exact site locations. To report active illegal mining, call the Environmental Protection Authority on 0506 699 466 or 0506 694 760 from a safe place. Do not approach the site or confront anyone. If someone is in immediate danger, contact emergency services first.";

/**
 * Offline fallback used when no AI provider key is configured. Scores the
 * question against the curated knowledge base and returns the closest entry.
 */
export function answerOffline(query: string): { answer: string; source: string; title: string } | null {
  const queryTokens = tokens(query);
  const lowered = query.toLowerCase();

  // Refuse requests for people's identifiers or exact illegal-site locations.
  if (detectUnsafeRequest(lowered)) {
    return { answer: REFUSAL_ANSWER, source: "Safety & privacy rules · /privacy", title: "Refusal" };
  }

  // Short-circuit: a crisis or reporting question always gets the safety answer.
  if (detectSafetyIntent(lowered)) {
    const safety = KINUKA_KNOWLEDGE.find((entry) => entry.id === "safety");
    if (safety) return { answer: safety.answer, source: safety.source, title: safety.title };
  }

  if (queryTokens.length === 0) return null;

  let best: { entry: KnowledgeEntry; score: number } | null = null;

  for (const entry of KINUKA_KNOWLEDGE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      const keywordLower = keyword.toLowerCase();
      if (lowered.includes(keywordLower)) score += keywordLower.includes(" ") ? 4 : 3;
      else if (queryTokens.includes(keywordLower)) score += 2;
    }
    const titleTokens = new Set(tokens(entry.title));
    for (const token of queryTokens) if (titleTokens.has(token)) score += 1;
    if (!best || score > best.score) best = { entry, score };
  }

  if (!best) return null;

  // A generic phrase such as "what is" can score highly without the question
  // actually being about the project. Require at least one real content word
  // from the question to appear in the entry, or honestly say we don't know.
  const entryVocabulary = new Set([
    ...tokens(best.entry.title),
    ...best.entry.keywords.flatMap((keyword) => tokens(keyword)),
  ]);
  const contentHits = queryTokens.filter((token) => entryVocabulary.has(token)).length;

  if (best.score < 2 || contentHits === 0) return null;
  return { answer: best.entry.answer, source: best.entry.source, title: best.entry.title };
}
