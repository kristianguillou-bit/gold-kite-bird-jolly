export const practiceName = "Astral";

export const officeEmail = "enquiries@astral.gg";

export const nav = [
  { to: "/practice", label: "Practice" },
  { to: "/guernsey", label: "Guernsey" },
  { to: "/enquire", label: "Enquire" },
] as const;

export const disciplines = [
  {
    index: "01",
    title: "Automation",
    lede: "The work that repeats, decided once.",
    summary:
      "Intake, reconciliation, drafting, routing, and the chase between desks. We name the exceptions and leave a person in charge of the rest.",
    work: [
      "A workflow drawn with the people who actually do it, not a diagram imposed from outside.",
      "Agents and document flows that stop at a named exception, rather than improvising past it.",
      "Handoffs between systems that leave a record a colleague can read six months later.",
    ],
    remains:
      "The automation runs in your perimeter. The prompts, the rules, and the exceptions stay yours.",
  },
  {
    index: "02",
    title: "Data estates",
    lede: "A record that can still be trusted.",
    summary:
      "Where the information lives, who may read it, and whether it will still be sound when someone asks. Models come after the estate can bear them.",
    work: [
      "Structure, lineage, and quality — so a figure in a report can be walked back to its source.",
      "Access that matches the duty you already owe: to a client, a beneficiary, a board, a regulator.",
      "The unglamorous repair of estates that have grown by accretion.",
    ],
    remains:
      "You keep the estate. We do not warehouse a copy for ourselves, and we do not pool it with anyone else’s.",
  },
  {
    index: "03",
    title: "Judgment",
    lede: "A model beside the person who decides.",
    summary:
      "A model can prepare a view. It should not be left alone with a client, a beneficiary, or a regulator. We place it next to the decision, and we keep the reason.",
    work: [
      "Review, exception handling, and the preparation of a view a human still signs.",
      "A record of what the model saw, what it proposed, and what the person changed.",
      "Limits written down before the system is allowed near a live decision.",
    ],
    remains:
      "The decision stays with your people. The record of how it was reached stays with you.",
  },
  {
    index: "04",
    title: "Stewardship",
    lede: "After the build, someone still owns it.",
    summary:
      "Systems decay when the project ends and the room empties. Where we are asked to stay, we watch, amend, and explain.",
    work: [
      "A named person at the practice, not a queue.",
      "Change that is written down before it is made.",
      "A periodic account of what the system did, and what it refused to do.",
    ],
    remains:
      "Stewardship is a retainer you can end. The system does not leave with us.",
  },
] as const;

export const refusals = [
  {
    title: "No costume intelligence",
    body: "We do not install a public chatbot and call it a transformation of the firm.",
  },
  {
    title: "No shared training",
    body: "We do not train a model for anyone else on your corpus, and we do not quietly retain it.",
  },
  {
    title: "No orphaned systems",
    body: "We do not leave a system in production without a named owner on your side and on ours.",
  },
  {
    title: "No client money",
    body: "We are not a bank, a trustee, or a law firm. We do not hold client money, and we do not give financial or legal advice.",
  },
] as const;

export const steps = [
  {
    index: "01",
    title: "A conversation",
    body: "By appointment in St Peter Port, or on a private call. We will say plainly if we are the wrong practice.",
  },
  {
    index: "02",
    title: "A written scope",
    body: "One problem. A named owner on each side. A definition of done that a board can read.",
  },
  {
    index: "03",
    title: "A build you can inspect",
    body: "Code, configuration, and the record of decisions remain yours. Nothing material is left unexplained.",
  },
  {
    index: "04",
    title: "Stewardship, if you want it",
    body: "A retainer with a person attached to it. Or a clean handover, and we step back.",
  },
] as const;

export const islandFacts = [
  {
    term: "Law",
    detail:
      "The Data Protection (Bailiwick of Guernsey) Law, 2017, supervised by the Office of the Data Protection Authority.",
  },
  {
    term: "Europe",
    detail:
      "The European Commission has found the Bailiwick adequate for transfers of personal data, and confirmed that finding in its 2024 review.",
  },
  {
    term: "United Kingdom",
    detail:
      "The United Kingdom likewise treats the Bailiwick as adequate for transfers of personal data.",
  },
  {
    term: "Seat",
    detail:
      "St Peter Port. The same hour as London. A Crown Dependency, with its own parliament, outside both the United Kingdom and the European Union.",
  },
] as const;

export const interests = [
  { id: "automation", label: "Automation of a workflow" },
  { id: "estate", label: "A data estate" },
  { id: "judgment", label: "A model beside a decision" },
  { id: "stewardship", label: "Stewardship of a system already running" },
  { id: "unsure", label: "I am not yet sure" },
] as const;

export type InterestId = (typeof interests)[number]["id"];
