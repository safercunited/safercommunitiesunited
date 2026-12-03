// Growth, Infrastructure & Daily Life copy — verbatim from approved images G1, G2, G4, G5
// (IMG blocks in docs/sections/growth.md; TXT:1742-1856). Checked by `npm run check:copy`.
// Rich text is split into parts; `em` parts are the coloured/bold phrases shown in the images.
import type { AssetId } from "@/lib/assets";

const img = (id: AssetId) => id;
export type Part = string | { em: string };

export const label = "GROWTH & DAILY LIFE";
export const crumbs = { issues: "ISSUES", growth: "GROWTH, INFRASTRUCTURE & DAILY LIFE" } as const;
export const planPage17 = "https://planhillsborough.org/wp-content/uploads/2025/12/LIVABLE-COMMUNITIES.pdf#page=17";
export const planPage20 = "https://planhillsborough.org/wp-content/uploads/2025/12/LIVABLE-COMMUNITIES.pdf#page=20";

export const hero = {
  title: "The community has changed. Planning needs to keep up.",
  intro: "The Keystone–Odessa Community Plan maintains a very-low-density development pattern and limits where many commercial activities can be located and how large they can be. These rules affect housing, distance to services, travel needs, and the ability to provide infrastructure efficiently.",
  // G1 is a PRIVATE PLACEHOLDER (TXT:1767-1769, D-015 OQ-09): keep the red note and all ten sample cells.
  notice: { label: "PRIVATE PLACEHOLDER · OFFICIAL DATA PENDING", text: "Fake data. Official data request pending. I will implement before publication." },
  then: { image: img("growth-then"), alt: "Conceptual aerial illustration of Keystone–Odessa when the Community Plan was created, early 2000s (title and legend are part of the artwork)" },
  today: { image: img("growth-today"), alt: "Conceptual aerial illustration of Keystone–Odessa today, 2026, with newer subdivisions and commercial areas (title and legend are part of the artwork)" },
  thenCells: [
    { icon: "users", value: "~ 4,000", label: "Population" },
    { icon: "house", value: "~ 1,100", label: "Housing units" },
    { icon: "road", value: "Limited", label: "Road network" },
    { icon: "store", value: "Few", label: "Commercial areas" },
    { icon: "tree", value: "Rural character", label: "Mostly large lots and open space" },
  ],
  todayCells: [
    { icon: "users", value: "~ 7,000+", label: "Population" },
    { icon: "house", value: "~ 2,500+", label: "Housing units", up: true },
    { icon: "road", value: "More", label: "Road network", up: true },
    { icon: "store", value: "More", label: "Commercial areas", up: true },
    { icon: "tree", value: "Continued low-density pattern", label: "Growing subdivisions and more development" },
  ],
};

export const density = {
  crumb: "LOW-DENSITY DEVELOPMENT",
  kicker: { number: "03", text: "LOW-DENSITY DEVELOPMENT" },
  title: ["Are we protecting nature,", "or protecting one way of building?"],
  plan: {
    label: "WHAT THE PLAN SAYS",
    text: "The Plan favors a density of one home per five gross acres and discourages amendments to higher density.",
    source: { before: "Policy summary:", link: "Keystone–Odessa Community Plan, Residential provisions." },
  },
  panels: [
    { id: "five", title: "FIVE ACRES. ONE HOME.", subtitle: "A density preference worth challenging.", badge: { small: "ILLUSTRATIVE", text: "10 homes on 50 acres" },
      image: img("growth-density-five-acre"), alt: "Conceptual aerial illustration of ten homes on fifty acres in a five-acre lot pattern",
      view: "OUR VIEW", opinion: ["Calling a pattern “rural” does not settle whether it serves today’s community.", { em: "The five-acre preference deserves scrutiny, not automatic deference." }] },
    { id: "choice", title: "RURAL CHARACTER. MORE CHOICE.", subtitle: "Give alternatives a fair hearing.", badge: { small: null, text: "Same amount of land" },
      image: img("growth-density-moderate"), alt: "Conceptual aerial illustration of the same amount of land with a moderate low-density pattern and narrow rural lanes",
      view: "OUR VIEW", opinion: ["Protect rural character. Demand a fair test of alternatives.", { em: "Conservation, infrastructure and residents’ needs should drive the decision." }] },
  ],
  qualification: "Conceptual illustration, not a measured or engineered site plan. Actual development yield depends on applicable rules and site conditions.",
  questionsTitle: "Five questions the five-acre preference should have to answer",
  questions: [
    { id: "land", title: "Land use", text: "Is this the best use of land?" },
    { id: "housing", title: "Housing choice", text: "Which options should residents have?" },
    { id: "infrastructure", title: "Infrastructure", text: "What are the real service costs?" },
    { id: "services", title: "Daily services", text: "Can daily needs be closer to home?" },
    { id: "travel", title: "Travel choices", text: "Can trips be shorter or less car-dependent?" },
  ],
  note: "Changes to permitted density would still require the applicable policy and zoning approvals.",
};

export type CompareRow = { id: string; title: string; text: Part[] };

export const comparison = {
  crumb: "PLAN COMPARISON",
  kicker: { number: "07", text: "PLAN COMPARISON" },
  title: "Two Approaches to Growth and Development",
  intro: "The Keystone–Odessa Community Plan and the Hillsborough County Comprehensive Plan take different approaches to growth, land use, and development.",
  community: {
    title: ["KEYSTONE–ODESSA", "COMMUNITY PLAN"], subtitle: "Emphasizes a very-low-density rural pattern.",
    rows: [
      { id: "land", title: "LAND USE PATTERN", text: ["Emphasizes a", { em: "very-low-density rural pattern." }] },
      { id: "density", title: "DENSITY POLICIES", text: ["Policies of approximately", { em: "1 dwelling unit per 5 acres" }, "in the relevant areas."] },
      { id: "commercial", title: "COMMERCIAL DEVELOPMENT", text: [{ em: "Limits commercial development" }, "by location, scale, and rural character."] },
      { id: "flex", title: "FLEXIBILITY", text: [{ em: "Limits the ability of the development pattern" }, "to adapt as community conditions change."] },
    ] satisfies CompareRow[],
  },
  county: {
    title: ["HILLSBOROUGH COUNTY", "COMPREHENSIVE PLAN"], subtitle: "Plans land use within a countywide framework.",
    rows: [
      { id: "framework", title: "COUNTYWIDE LAND USE FRAMEWORK", text: ["Plans land use through a", { em: "countywide framework that considers growth, development, and infrastructure together." }] },
      { id: "tools", title: "LAND-USE AND DEVELOPMENT TOOLS", text: ["Provides", { em: "additional land-use and development tools" }, "for evaluating how and where development can occur."] },
      { id: "services", title: "SERVICES AND DEVELOPMENT", text: ["Allows", { em: "service and development needs" }, "to be evaluated together with land use and infrastructure."] },
      { id: "growth", title: "GROWTH AND INFRASTRUCTURE", text: ["Allows", { em: "growth to be evaluated together with infrastructure capacity" }, "and countywide planning standards."] },
    ] satisfies CompareRow[],
  },
  detail: {
    title: "See the Detailed Policy Comparison",
    text: "This section provides a summary comparison. For the full side-by-side analysis of policies, standards, and their impacts, please visit the Complete Growth & Development Comparison page.",
    cta: { label: "View the Growth & Development Comparison →", href: "/comparison#growth-housing" },
  },
};

export const evidence = {
  crumb: "EVIDENCE",
  kicker: { number: "09", text: "EVIDENCE" },
  title: "See the Evidence Behind the Issue",
  intro: "These documents, data, and maps show how the Community Plan affects growth, development, and daily life in Keystone–Odessa.",
  // Only the Community Plan card has a public destination (page 17); the others open the "Not available yet" notice.
  cards: [
    { id: "plan", title: "Community Plan", text: "Density, rural character, commercial policies", action: "View Document →", image: img("growth-evidence-plan") },
    { id: "landuse", title: "Land-Use Maps", text: "Residential pattern & development", action: "View Map →", image: img("growth-evidence-landuse") },
    { id: "housing", title: "Housing Data", text: "Lots, housing units & development", action: "View Data →", image: img("growth-evidence-housing") },
    { id: "service", title: "Service Map", text: "Grocery, healthcare, childcare & employment", action: "View Map →", image: img("growth-evidence-service") },
    { id: "travel", title: "Travel Data", text: "Distances, drive times & traffic", action: "View Data →", image: img("growth-evidence-travel") },
    { id: "infrastructure", title: "Infrastructure Records", text: "Roads, utilities, drainage & development", action: "View Records →", image: img("growth-evidence-infrastructure") },
  ],
};

export const next = {
  kicker: { number: "10", text: "NEXT" },
  title: "Outdated Community Plan",
  text: "A Community Plan created for the conditions of more than two decades ago continues to shape the roads, water, growth, and daily life of Keystone–Odessa today.",
  cta: { label: "Learn About the Community Plan →", href: "/comparison#proposed-change" },
  image: img("growth-next-aerial"),
};

// Version 2 — two approved chapters (walkthrough p. 30–31; docs/sections/v2-walkthrough.md).
export const homes = {
  id: "homes-people-can-afford",
  title: "Where is the plan for homes people can afford?",
  lead: "The County names the barrier. This chapter prioritizes the pattern.",
  kicker: "HOUSING SHOULD NOT BE A LUXURY MEMBERSHIP.",
  intro: "A community cannot call its planning successful simply because it preserves a preferred appearance. People need a realistic chance to find a home within their means. For SCU, protecting that chance is a fundamental public responsibility—not an optional extra after every preservation preference has been satisfied.",
  cost: {
    title: "The human cost is already here",
    value: "ABOUT 70,800",
    label: "Hillsborough County renter households spent at least half their income on rent and utilities.",
    source: "Hillsborough County · 2024 American Community Survey estimate. [1]",
    text: "That means half—or more—of household income was already committed before other living expenses. This is the scale of the housing pressure in the county around us. It deserves more than another description of the development pattern a community wants to keep.",
  },
  county: {
    title: "The County's own analysis names the barrier",
    text: "The County's 2026–2030 Consolidated Plan identifies large minimum lots and low-density zoning as potential barriers to affordable housing. It explains how limiting homes per site and restricting housing types can increase per-home land and infrastructure costs and narrow options for moderate- and lower-income households. [2]",
    quoteLabel: "Its conclusion is blunt:",
    quote: "“restrictive zoning can contribute to higher housing costs, limited housing choice, and slower development activity.” [2]",
    after: "The same County analysis recognizes legitimate health, safety and neighborhood-character purposes. Those purposes matter. So do the housing costs and choices that planning rules can affect.",
  },
  local: {
    title: "Now compare the local priority",
    text: [
      "The Keystone–Odessa chapter favors low-density, scattered development and calls for “discouraging plan amendments to densities higher than 1 du/5ga”. It also recognizes exceptions, previously permitted higher densities and clustering. This is a gross-density preference, not a universal five-acre minimum lot rule. [3]",
      "The contrast is hard to ignore: the County identifies affordability risks associated with restrictive, low-density zoning, while this additional chapter explicitly favors a low-density pattern. Yet the chapter supplies no explicit local affordable-housing delivery strategy with housing-cost or income targets, delivery actions and a check on results. [2,3]",
    ],
    judgment: "SCU's judgment is clear: preserving that pattern is not enough to justify leaving the affordability question unanswered.",
  },
  future: {
    title: "Whose future fits into this plan?",
    cards: [
      "People starting out. Residents whose incomes fall. Older neighbors who need a smaller home. Households whose size, health or circumstances change.",
      "A serious community plan should make room in its priorities for those needs. It should explain which housing choices are feasible, how genuine environmental and infrastructure constraints will be addressed, and how affordability will be judged. “Rural character” is not a household budget.",
    ],
  },
  why: {
    title: "Why SCU supports removing this additional chapter",
    cards: [
      "We reject giving an additional pattern-preservation policy a free pass while housing access remains an unanswered local question. SCU supports removing the Keystone–Odessa Community Plan while retaining applicable County environmental, safety, infrastructure and development safeguards.",
      "County housing policies already apply. County Rural Area policy also generally retains one dwelling per five gross acres, with mapped exceptions. Those County policies and existing zoning would remain applicable. Affordable homes would still require feasible projects and actual delivery. [4]",
    ],
  },
  position: "Our position is about the priorities this additional layer entrenches. The County's recognized housing barriers and residents' real housing needs deserve more weight—not more excuses to leave them for somewhere else.",
  closing: "Affordability is a public responsibility—not an afterthought.",
  sources: [
    "[1] UF Shimberg / U.S. Census Bureau, 2024 ACS: Hillsborough renter housing costs.",
    "[2] Hillsborough County 2026–2030 Consolidated Plan, pp. 124–125.",
    "[3] Keystone–Odessa chapter, pp. 17–27; Residential p. 20.",
    "[4] County Comprehensive Plan: Rural Area 1.2.1, p. 14; Housing pp. 152–159.",
  ],
};

export const inclusion = {
  id: "racial-inclusion",
  title: "Rural character does not outrank racial inclusion.",
  lead: "Keystone already appears in the regional fair-housing record. The question is whose housing choices planning protects.",
  principleLabel: "OUR PRINCIPLE",
  principle: "People should not have to possess a large property budget to deserve a place in a community's future.",
  intro: "SCU rejects the idea that a preferred development pattern is more important than fair access to a home. Race and housing opportunity belong in the planning debate—not at its margins.",
  record: {
    title: "Keystone is already in the fair-housing record",
    cardTitle: "Recorded public/stakeholder concern · 2018–2022 regional analysis",
    card: [
      "The regional Analysis of Impediments to Fair Housing Choice for the 2018–2022 planning period records a specific concern about Keystone in its summary of earlier public and stakeholder meetings: five-acre-per-dwelling restrictions were described as limiting minority and low-income workers' ability to buy or build locally, pushing their affordable-housing search toward the urban core. [1]",
      "The concern is documented participant input, already part of the public record. Dismissing racial access as irrelevant to the local planning discussion is not a serious response.",
    ],
    after: "The report's own policy discussion separately calls for identifying County rules—including minimum lot sizes—that limit the feasibility of lower-cost housing. It explains that affordability and fair housing are distinct but connected: households needing lower-cost housing disproportionately include protected groups. [1]",
  },
  burdens: {
    title: "Unequal housing burdens are documented",
    stats: [{ value: "59%", label: "Black renter households" }, { value: "47%", label: "White renter households" }],
    text: "Paid more than 30% of income for housing costs.",
    source: "Hillsborough County · HUD CHAS 2018–2022 · Rounded SCU calculations among households with computed burdens. Categories are Black/White alone, non-Hispanic. [2]",
    side: "These countywide disparities show why housing access cannot be discussed as though everyone faces the same financial pressure.",
  },
  scrutiny: {
    title: "A preservation preference deserves scrutiny",
    text: [
      "The Keystone–Odessa chapter favors low-density, scattered development and discourages amendments above one dwelling per five gross acres, while recognizing exceptions, previously permitted higher densities and clustering. It does not impose a universal five-acre minimum lot. [3]",
      "The County's newer 2026–2030 housing analysis warns that low-density restrictions and larger minimum lots can narrow housing choices and affordable options in high-opportunity areas. Its analysis identifies a housing-choice risk that deserves serious attention. [4]",
    ],
  },
  questions: "For SCU, these facts make scrutiny unavoidable. How does the preferred pattern account for households with fewer resources? Which attainable housing choices remain feasible? Who is missing if “community character” is defined only around what already exists?",
  quote: {
    label: "THE QUESTION OFFICIALS SHOULD NOT DUCK",
    text: "“If I vote against it, or for it, will my vote be going to further segregation?”",
    attribution: "— A question Al McCray urged County officials to ask, archived article, p. 8 [5]",
    after: "For SCU, that question is a test of public responsibility: whose opportunities count when land-use decisions are made?",
  },
  why: {
    title: "Why SCU supports removing this additional chapter",
    cards: [
      "We do not accept preservation alone as a sufficient defense of an additional plan that supplies no explicit local affordable-housing delivery strategy or assessment of racial disparities in housing access. County commitments to fair housing already apply. They should carry real weight in every discussion of the area's future. [3,6]",
      "SCU supports removing this chapter while retaining applicable County safeguards. County Rural Area policy generally retains one dwelling per five gross acres, with mapped exceptions. County policies and existing zoning would remain applicable; fairer housing outcomes would still require action and delivery. [6]",
    ],
  },
  position: "Our position is a refusal to treat fair access as expendable. Protecting water, safety and the landscape must remain serious priorities. Racial inclusion must be treated with the same seriousness.",
  closing: "A community's future should not belong only to those who can already afford its preferred pattern.",
  sources: [
    "[1] Regional fair-housing analysis, 2018–2022 planning period: pp. 7 and 28–29.",
    "[2] UF Shimberg / HUD CHAS 2018–2022: Hillsborough renter cost burdens by race.",
    "[3] Keystone–Odessa chapter, pp. 17–27; Residential p. 20.",
    "[4] Hillsborough County 2026–2030 Consolidated Plan, pp. 124–125.",
    "[5] Al McCray, archived article, p. 8; file labeled June 2012.",
    "[6] County Comprehensive Plan: Housing 1.6.1–1.6.3, pp. 158–159; Rural Area 1.2.1, p. 14.",
  ],
};
