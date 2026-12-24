// Content source: supplied NYRIX website brief, 18 November 2026, pp.6-11,15-19.
// Outcome statements describe intended benefits; no measured client results are claimed.
const media = (id) => `/media/enterprise/${id}.webp`;
const product = (label, slug) => ({ label, href: `/products/${slug}` });
const solution = (label, id) => ({ label, href: `/solutions#${id}` });
const governance = { label: "Governance & operating model", href: "/what-we-do#governance" };

export const industryIntroduction = {
  headline: "Intelligence for the decisions your industry cannot afford to get wrong.",
  description: "Every sector has different signals, constraints and operating rhythms. Nyrix combines decision sciences, machine learning and enterprise engineering to turn those realities into dependable intelligence.",
};

export const kinluSimulators = [
  {
    sector: "Aviation",
    scenario: "Follow passenger reports across routes and spot recurring baggage, refund and service issues while teams can still act.",
    href: "https://sarim-nyrix.github.io/kinlu-pia-demo/",
  },
  {
    sector: "Cargo",
    scenario: "Trace enquiries across cargo stations, spot recurring issues on a flight and investigate what could cause delays.",
    href: "https://sarim-nyrix.github.io/kinlu-cargo-demo/",
  },
  {
    sector: "Group",
    scenario: "Connect signals across a group of companies to surface shared inventory, collections and service risks for leadership.",
    href: "https://sarim-nyrix.github.io/kinlu-demo-group/",
  },
];

export const industries = [
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    href: "/industries/banking-finance",
    headline: "Make every customer and risk decision more intelligent.",
    description: "Banks and financial institutions operate across high-volume interactions, complex risk signals and strict data obligations. Nyrix helps teams turn customer, contact-centre and operational data into governed intelligence that supports faster, more confident decisions.",
    summary: "Customer intelligence, contact-centre intelligence and private AI decision support.",
    image: media("deployment-vault"),
    imageAlt: "Dark architectural vault with a restrained violet line, representing private AI infrastructure.",
    imageWidth: 848,
    imageHeight: 1264,
    decisionAreas: [
      { title: "Customer intelligence", description: "Segment customers, forecast lifetime value and identify churn risk." },
      { title: "Contact-centre intelligence", description: "Automate Urdu and English interactions while surfacing next-best actions." },
      { title: "Private AI decision support", description: "Deploy models and workflows in an approved private environment with clear governance." },
    ],
    outcomes: ["More relevant engagement.", "Earlier intervention.", "Stronger control over sensitive data."],
    caseStudyLinks: [{ label: "Private banking voice proof of concept", href: "/case-studies/private-bank-voice-poc" }],
    productLinks: [product("KINLU", "kinlu"), product("KINLU Voice", "kinlu-voice")],
    solutionLinks: [solution("Audience intelligence", "audience"), solution("Contact centre intelligence", "contact-centre"), solution("Decision sciences", "decision-sciences")],
    deliveryLinks: [],
  },
  {
    slug: "food-beverage",
    title: "Food & Beverage",
    href: "/industries/food-beverage",
    headline: "Turn demand signals into better food and beverage decisions.",
    description: "F&B operators balance demand volatility, stock availability, promotion effectiveness and customer preference across locations and channels. Nyrix connects those signals so teams can plan with greater clarity and act before margin or service levels are affected.",
    summary: "Demand, stock, audience and promotion decisions across locations and channels.",
    image: media("food-demand"),
    imageAlt: "Glass inventory modules and violet demand pathways, representing food and beverage planning.",
    imageWidth: 1536,
    imageHeight: 1024,
    decisionAreas: [
      { title: "Demand and inventory planning", description: "Improve replenishment, stock visibility and planning decisions." },
      { title: "Audience intelligence", description: "Understand who to retain, grow and target with relevant offers." },
      { title: "Marketing opportunity intelligence", description: "Identify where campaign and promotion spend can create the strongest response." },
    ],
    outcomes: ["Less waste.", "Better availability.", "More relevant customer growth."],
    productLinks: [product("KINLU", "kinlu")],
    solutionLinks: [solution("Inventory & planning", "inventory-planning"), solution("Audience intelligence", "audience"), solution("Marketing opportunity", "marketing-opportunity")],
    deliveryLinks: [],
  },
  {
    slug: "insurance",
    title: "Insurance",
    href: "/industries/insurance",
    headline: "See the customer journey before risk becomes attrition.",
    description: "Insurance decisions depend on timing, trust and context. Nyrix helps insurers connect customer behaviour, service conversations and portfolio signals to understand who needs attention, what action is most useful and where value is being lost.",
    summary: "Customer segmentation, lifetime value, retention and next-best action.",
    image: media("positioning-glass"),
    imageAlt: "Layered transparent glass with a violet connecting line, representing customer and policy context.",
    imageWidth: 1152,
    imageHeight: 928,
    decisionAreas: [
      { title: "Customer segmentation", description: "Distinguish needs, value and service context across the portfolio." },
      { title: "Churn and lifetime-value forecasting", description: "Prioritise retention and relationship decisions." },
      { title: "Service intelligence", description: "Turn conversations into next-best-action recommendations for frontline teams." },
    ],
    outcomes: ["Earlier retention.", "More consistent service.", "Better portfolio visibility."],
    productLinks: [product("KINLU Voice", "kinlu-voice")],
    solutionLinks: [solution("Audience intelligence", "audience"), solution("Contact centre intelligence", "contact-centre"), solution("Decision sciences", "decision-sciences")],
    deliveryLinks: [],
  },
  {
    slug: "legal",
    title: "Legal",
    href: "/industries/legal",
    headline: "Bring intelligence to high-stakes knowledge work.",
    description: "Legal teams work across documents, precedent, deadlines and decisions where accuracy, traceability and human accountability matter. Nyrix can help structure knowledge workflows and decision support without treating automation as a substitute for professional judgement.",
    summary: "Knowledge workflows, document intelligence and accountable decision support.",
    image: media("model-core"),
    imageAlt: "A violet decision core held within an open geometric structure, representing governed analysis.",
    imageWidth: 1024,
    imageHeight: 1024,
    decisionAreas: [
      { title: "Knowledge workflows", description: "Organise information and surface relevant context faster." },
      { title: "Document intelligence", description: "Extract, classify and route information across governed workflows." },
      { title: "Decision support", description: "Create explainable analysis with ownership and escalation built in." },
    ],
    outcomes: ["Faster research.", "Clearer context.", "Human-led decisions with better evidence."],
    productLinks: [],
    solutionLinks: [solution("Decision sciences", "decision-sciences"), solution("Group office intelligence", "group-office")],
    deliveryLinks: [governance],
  },
  {
    slug: "media-advertising",
    title: "Media & Advertising",
    href: "/industries/media-advertising",
    headline: "Know which audience, message and opportunity to act on next.",
    description: "Media and advertising organisations need to connect audience behaviour, campaign performance and commercial opportunity across fast-moving channels. Nyrix turns fragmented signals into practical intelligence for planning, targeting and optimisation.",
    summary: "Audience signals, campaign performance and marketing opportunity intelligence.",
    image: media("solutions-strip"),
    imageAlt: "A translucent violet signal plane, representing audience and campaign pathways.",
    imageWidth: 512,
    imageHeight: 2064,
    decisionAreas: [
      { title: "Audience intelligence", description: "Identify segments, behaviours and growth opportunities." },
      { title: "Marketing opportunity intelligence", description: "Connect spend, response and commercial potential." },
      { title: "Campaign decision support", description: "Make planning and optimisation more evidence-led." },
    ],
    outcomes: ["Sharper targeting.", "Better allocation.", "Faster learning across campaigns."],
    productLinks: [product("KINLU", "kinlu")],
    solutionLinks: [solution("Audience intelligence", "audience"), solution("Marketing opportunity", "marketing-opportunity"), solution("Decision sciences", "decision-sciences")],
    deliveryLinks: [],
  },
  {
    slug: "travel-hospitality",
    title: "Travel & Hospitality",
    href: "/industries/travel-hospitality",
    headline: "Make every journey, interaction and operational decision count.",
    description: "Travel and hospitality organisations coordinate customer service, pricing, capacity, movement and operational delivery in real time. Nyrix connects those signals to help teams respond with more consistency and foresight.",
    summary: "Customer support, tariff intelligence, demand signals and operational visibility.",
    image: media("case-aviation-glass"),
    imageAlt: "Glass aircraft and violet route motif, representing connected travel and operational decisions.",
    imageWidth: 1024,
    imageHeight: 1024,
    decisionAreas: [
      { title: "Customer support intelligence", description: "Help teams answer questions and route complex cases." },
      { title: "Tariff and commercial intelligence", description: "Make pricing, quotation and rate decisions more accessible." },
      { title: "Demand and operational visibility", description: "Understand movement, capacity and handling signals." },
    ],
    outcomes: ["Faster answers.", "Clearer commercial decisions.", "More visible operations."],
    simulatorLink: { label: "Aviation and cargo simulators", href: "/industries#kinlu-simulators" },
    productLinks: [product("KINLU Voice", "kinlu-voice")],
    solutionLinks: [solution("Contact centre intelligence", "contact-centre"), solution("Cargo intelligence", "cargo"), solution("Inventory & planning", "inventory-planning")],
    deliveryLinks: [],
  },
  {
    slug: "pharmaceutical",
    title: "Pharmaceutical",
    href: "/industries/pharmaceutical",
    headline: "Build governed intelligence for complex life-science operations.",
    description: "Pharmaceutical organisations manage planning, supply, evidence and operational decisions where traceability and control are essential. Nyrix supports applied AI initiatives that fit existing workflows and remain accountable to the people responsible for the outcome.",
    summary: "Planning, operational monitoring and governed applied AI for complex workflows.",
    image: media("rd-research-architecture"),
    imageAlt: "Layered research architecture with violet pathways, representing governed operational intelligence.",
    imageWidth: 1152,
    imageHeight: 928,
    decisionAreas: [
      { title: "Operational monitoring", description: "Bring together signals from complex workflows and systems." },
      { title: "Planning intelligence", description: "Support demand, inventory and replenishment decisions." },
      { title: "Governed applied AI", description: "Establish ownership, explainability and controls around model-supported work." },
    ],
    outcomes: ["Better planning.", "More visible operations.", "Responsible adoption of applied AI."],
    productLinks: [],
    solutionLinks: [solution("Inventory & planning", "inventory-planning"), solution("Decision sciences", "decision-sciences")],
    deliveryLinks: [governance],
  },
];

export const researchThemes = [
  { title: "Applied research", description: "Methods tested against real enterprise constraints." },
  { title: "Model development", description: "Models built for accuracy, latency and explainability." },
  { title: "Talent & academia", description: "A pipeline between university research and industry delivery." },
];

export const researchIntroduction = {
  headline: "Research depth for applied enterprise AI.",
  description: "A dedicated research wing working alongside our engineering teams on applied AI.",
  image: media("rd-research-architecture"),
};
