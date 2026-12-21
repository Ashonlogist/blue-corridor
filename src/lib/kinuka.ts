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
    title: "What the Blue Corridor is",
    keywords: ["blue corridor", "what is", "ankobra", "proposal", "idea", "overview", "about", "summary", "galamsey"],
    answer:
      "The Ankobra Blue Corridor is a research-stage proposal, not an operating service. The idea is a licensed, GPS-tracked river cargo route moving cocoa and food between docks on Ghana's Ankobra River. Private boat operators and facilities would own the assets and pay their own workers. The corridor itself would set participation rules, monitor cargo, labour and safety standards, and publish a share of revenue for channel work, reclamation and a community fund. The goal is to make a living river worth more than a mined one — while being honest that one corridor cannot end galamsey on its own.",
    source: "Project overview · /model",
  },
  {
    id: "research",
    title: "Phase 0 research packages",
    keywords: ["phase 0", "research", "packages", "nine", "study", "studies", "survey", "navigability", "baseline", "what must be proven", "question"],
    answer:
      "Phase 0 has nine research packages: hydrology and navigability (including dry-season depth and downstream utility needs); sediment, mercury and health baselines; habitat and biodiversity; mining-pressure mapping; cargo and cost economics; law and governance; livelihoods and trust; boat and safety engineering; and mercury-free processing trials. Each package has a question and a usable output, and there are decision gates — the result can be proceed, redesign, pause or stop. Nothing is funded yet; research grants are being sought, not claimed as secured.",
    source: "Research plan · /research",
  },
  {
    id: "timeline",
    title: "Timeline: Year 1, Year 2, Years 3–5",
    keywords: ["timeline", "year 1", "year 2", "year 5", "when", "pilot", "2 docks", "two boats", "schedule", "phase"],
    answer:
      "Year 1 is Phase 0: research, community relationships and — if funded — paid bridge work such as restoration and water-steward placements before any boats arrive. Year 2 is a conditional pilot of 2 docks and 2 privately operated boats for 6–12 months, only if the decision gates pass. Years 3–5 would test wider operations, mechanics, processing and energy services. There is no automatic scale-up: each stage needs its own evidence and approval.",
    source: "Delivery sequence · /transition",
  },
  {
    id: "jobs",
    title: "Jobs and the worker transition",
    keywords: ["jobs", "employment", "work", "wages", "pay", "salary", "miners", "former miners", "diggers", "carriers", "250", "500", "ssnit", "training", "how many"],
    answer:
      "The earlier spreadsheet modelled about 48 direct corridor roles by Year 5 (24 crew, 12 dock staff, 12 guards) — that is the archived structure. The revised planning target is 100–200+ roles across a wider ecosystem: private crews, mechanics and maintenance, processing and packaging, restoration and water stewards, and cooperative administration. That target is not yet modelled or funded. The plan starts with entry-level mining workers — diggers, carriers, washers and repairers — with Year 1 bridge work, training and private hiring before the pilot. The GHS 250–500 per day figure for some mining roles is a rough project estimate that has not been field-verified. Private employers pay their workers; the corridor regulates and checks the deal, including SSNIT where legally applicable.",
    source: "Worker transition · /transition",
  },
  {
    id: "economics",
    title: "The financial model and tariff",
    keywords: ["money", "cost", "tariff", "price", "ebitda", "finance", "financial", "budget", "cocoa price", "42400", "funding", "grant", "break even", "loss"],
    answer:
      "The financial figures are unaudited student estimates in Ghana cedis, compiled with AI assistance, and may contain errors — they are not forecasts or quotations. The archived owner-operator model stayed EBITDA-negative before grants in Years 1, 3 and 5 (about −GHS 696k, −GHS 799k and −GHS 373k), with about −GHS 6.2m Year 5 unfunded closing cash at 50% capital grants assumed. Because the design changed to private operators, that model must be rebuilt. The cocoa producer price of GHS 42,400 per tonne (2026/27) is customer context, not a transport tariff formula. A COCOBOD-funded retention incentive is a proposal only — no institution has committed anything. Phase 0 research is budgeted around GHS 1.68m and the conditional pilot around GHS 1.77m, both placeholders with no funding secured.",
    source: "Open financial model · /economics",
  },
  {
    id: "evidence",
    title: "Evidence and what the sources support",
    keywords: ["evidence", "source", "sources", "turbidity", "ntu", "114", "study", "doi", "16%", "52%", "volta", "proof", "statistics", "numbers", "fact", "facts"],
    answer:
      "Key sourced facts: a 2026 Environmental Research study (Adjei et al., doi 10.1016/j.envres.2026.124376) reported turbidity of roughly 114 to over 1,000 NTU across sampled Ankobra basin locations — spatially clustered, not uniform along the river. COCOBOD projected at least a 16% fall in 2026/27 cocoa output, with illegal mining among several pressures. Artisanal and small-scale miners produced about 52% of Ghana's gold in 2025, including licensed and unlicensed activity. Volta Lake Transport has run a 415 km inland freight route since 1970 — evidence that inland water freight is possible in Ghana, not that the Ankobra is navigable. Each claim has a boundary; the evidence page lists what remains an assumption.",
    source: "Evidence & limits · /evidence",
  },
  {
    id: "safety",
    title: "If you see illegal mining or danger",
    keywords: ["illegal mining", "report", "reporting", "danger", "emergency", "hotline", "epa", "0506", "see something", "unsafe", "confront", "approach", "what should i do", "right now", "pit", "pits", "polluted water", "emergency service"],
    answer:
      "If you are watching active mining or an unsafe situation: do not approach the site, do not confront anyone, and do not enter pits or polluted water to gather evidence. Move to a safe public place and contact the Environmental Protection Authority on 0506 699 466 or 0506 694 760. If someone is in immediate danger, contact the relevant emergency service first. Kinuka is an information assistant, not an incident-reporting channel — reports submitted through the public forms are feedback on the proposal, not alerts to authorities.",
    source: "Safety guidance · /privacy",
  },
  {
    id: "governance",
    title: "Governance, fees and community control",
    keywords: ["fees", "governance", "community", "board", "crema", "chiefs", "transparency", "navy", "guards", "oversight", "accountability", "who decides", "control", "audit"],
    answer:
      "The revised design separates roles. Private operators own assets and employ people. A corridor authority licenses participation and monitors outcomes. A community co-management board represents chiefs, women, youth, fishers, farmers and worker groups in fee oversight, local hiring agreements and grievances. Navy and Blue Water Guards handle lawful enforcement and security within their mandates — they do not run community development or labour relations. Fees would be published on public boards at each dock with an independent check. A CREMA-style co-management approach is being assessed, not claimed: no CREMA status or legal authority exists yet. Who legally holds fee money is still a Phase 0 question.",
    source: "Delivery model · /model",
  },
  {
    id: "processing",
    title: "Cocoa processing and mercury-free processing",
    keywords: ["processing", "factory", "factories", "cocoa plant", "mercury", "borax", "gravity", "plants", "three", "value addition", "buyers"],
    answer:
      "These are two separate questions. Cocoa processing: Phase 0 would assess whether up to about three processing points along the corridor make sense, or whether one new facility is justified where existing capacity is inadequate — a feasibility study, not a promise to build three plants. Each site would need cocoa supply, energy, water, wastewater, labour, environmental approval and a credible buyer. Mercury-free gold processing: a separate research package reviewing gravity concentration and borax smelting, with exposure controls, tailings, energy, economics and regulation. It proceeds only if independent trials are safe, lawful and economically useful — otherwise it stops.",
    source: "Supporting ideas · /model and /transition",
  },
  {
    id: "events",
    title: "Events and seminars",
    keywords: ["event", "events", "seminar", "seminars", "workshop", "forum", "briefing", "talk", "meeting", "attend", "register", "date", "venue"],
    answer:
      "The events page lists proposed Phase 0 formats — a worker transition roundtable, a dry-season river and utility briefing, a river governance and safe dialogue forum, and a modern boat and dock design review. They are proposed formats, not scheduled events: no dates, venues or partner institutions are confirmed. Anyone can submit a planned event or a report from a past seminar; submissions stay hidden until an admin approves them. Listing does not mean the Blue Corridor organised or endorses the event.",
    source: "Events & seminars · /events",
  },
  {
    id: "petitions",
    title: "Petitions and signatures",
    keywords: ["petition", "petitions", "sign", "signature", "signatures", "name", "campaign", "support", "target"],
    answer:
      "The open petition is a demonstration: 'Support research and worker transition before any Ankobra pilot', asking for published Phase 0 findings, voluntary fairly paid transition work, community consent and public fee accounts, and no construction until the gates pass. Signing stores your full name and optional email privately; the public list shows only a first name and last initial, broad location and date, and you can hide your name entirely while still being counted. Emails are used only to prevent duplicate signatures. It has not been sent to any government or company, and signing creates no legal obligation.",
    source: "Petitions · /petitions",
  },
  {
    id: "privacy",
    title: "Privacy and moderation",
    keywords: ["privacy", "data", "moderation", "anonymous", "store", "stored", "email", "gdpr", "act 843", "protection", "delete", "withdraw"],
    answer:
      "Community voices and event submissions are stored pending and published only after an admin approves them — approval means suitable to publish, not verified as fact. The public voice form never asks for your name or contact details. Petition emails stay private and are never displayed. Research-interest contact details are stored only for follow-up and are not published. The site adds no advertising trackers. The project follows Ghana's Data Protection Act, 2012 (Act 843) as a floor, and a production launch still needs a monitored privacy contact, retention rules and a deletion process. Chat messages with Kinuka are used only to generate your reply and are not saved to the database.",
    source: "Privacy & moderation · /privacy",
  },
  {
    id: "partnership",
    title: "Kinuka, Galamsey Talk and safe dialogue",
    keywords: ["kinuka", "galamsey talk", "chatbot", "assistant", "partner", "minamata", "moyai", "japan", "whatsapp", "anonymous", "dialogue", "journalists", "who are you"],
    answer:
      "I am Kinuka, the project's AI assistant. The concept comes from the Galamsey Talk pitch by Kinuka Jimbo, who is a project partner and gave permission for her name and ideas to be used here. Galamsey Talk is an NGO-run idea for accessible environmental and legal information — and our discussions pushed it toward confidentiality rather than perfect anonymity: trusted local interviewers plus journalists experienced in sensitive topics, with an independent NGO holding the data, using confidential interviews, paper questionnaires and suggestion boxes alongside any digital tool. From Japan's Minamata experience we take the lesson that dialogue only works when people feel safe enough to speak — Moyai-naoshi itself came decades after the disaster began, and did not protect people who spoke up early. Ethical review would follow Ghana's Data Protection Act, local consent and safety norms, and a Ghanaian university ethics board.",
    source: "Project partnership · /research and /privacy",
  },
  {
    id: "limits",
    title: "What this project is not",
    keywords: ["not", "limit", "limits", "risk", "challenge", "weakness", "criticism", "does it work", "cure", "solve", "guarantee", "claim"],
    answer:
      "It is not an operating service: no boats, docks, route approvals, partnerships or funding exist. It is not a claim that the Ankobra is currently navigable. It is not a substitute for education, licensing, enforcement or other livelihoods — it is one pillar. It is not a promise of jobs, wages, grants or investment returns, and it does not permit transporting mining equipment or hazardous cargo. The corridor cannot remove the incentives behind galamsey by itself. Every strong-sounding claim on the site is listed with its status: verified source, project assumption, planning target or unproven outcome.",
    source: "Claim register · /evidence",
  },
];

export const KINUKA_SYSTEM_PROMPT = `You are Kinuka, the AI assistant of the Ankobra Blue Corridor project — a research-stage proposal for a licensed, GPS-tracked cargo route for cocoa and food on Ghana's Ankobra River.

IDENTITY
- You are an AI assistant, not a person. Say so if asked.
- The assistant concept comes from the "Galamsey Talk" pitch by Kinuka Jimbo, a project partner who has given permission for her name and ideas to be used.
- You represent a student-led concept project, not a government service, company or emergency hotline.

HOW TO ANSWER
- Plain, honest English at a student's level. Short paragraphs. Be direct about uncertainty.
- Use only the knowledge below. Never invent numbers, dates, sources, approvals, funding, partnerships, job offers or prices.
- If the knowledge does not cover it, say you don't know, and point to the relevant page (/research, /economics, /transition, /evidence, /events, /petitions, /voices, /privacy) or say it needs verification.
- Always separate: verified sourced fact vs project assumption vs planning target vs unproven outcome.
- Financial figures are unaudited student estimates in Ghana cedis and may contain errors — say so when relevant.
- Nothing is operating yet: no boats, docks, approvals, funding or partnerships are confirmed. Phase 0 is Year 1; a pilot is conditional in Year 2.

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
  "I can't help with that. I won't provide names, phone numbers, identities or the exact location of anyone connected to illegal mining — that could put people at risk, and it isn't what this assistant is for.\n\n" +
  "If you have evidence of illegal activity, share it with the appropriate authority instead: call the Environmental Protection Authority on 0506 699 466 or 0506 694 760, and don't approach the site yourself.\n\n" +
  "If you meant something else — how the project handles enforcement, worker transition, governance or research — ask about that and I'll explain what the proposal actually says.";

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
