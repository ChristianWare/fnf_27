// The shape of everything the dashboard shows for one client, put together
// from the database by src/lib/data/clients.ts. Dates are ISO strings and
// money is in dollars.

import type { CustomQuestions } from "./customQuestions";
import type { AgreementBody } from "@/lib/agreements/types";

/** The three website plans. WEBSITE_ONLY shows as "Website": the id is
 *  kept because it's saved against clients. */
export type PlanId = "FULL_PLATFORM" | "WEBSITE_BOOKING" | "WEBSITE_ONLY";

/** The Leads Tool on its own. Full Platform clients have it included. */
export type LeadsStatus = "NONE" | "TRIAL" | "ACTIVE";

/** The build, as a list of things that have happened. */
export type ProjectFacts = {
  agreementSignedAt?: string;
  setupFeePaidAt?: string;
  /** The setup fee was waived: set with setupFeePaidAt when they add their card. */
  setupFeeWaivedAt?: string;
  questionnaireSubmittedAt?: string;
  assetsCompleteAt?: string;
  blueprintApprovedAt?: string;
  designChosenAt?: string;
  /** Website: the link riders use to book today. */
  bookingLinkAddedAt?: string;
  /** Website + Booking and Full Platform: payments and rates. */
  stripeConnectedAt?: string;
  ratesSetAt?: string;
  /** Full Platform: drivers. */
  driversAddedAt?: string;
  previewReadyAt?: string;
  previewApprovedAt?: string;
  launchedAt?: string;
  /** They asked to move up a plan, and which one (the Full Platform when
   *  it isn't recorded: requests from before there were three plans). */
  upgradeRequestedAt?: string;
  upgradeRequestedTo?: PlanId;
};

export type Website = {
  plan: PlanId;
  /** PAST_DUE: the last monthly charge failed. CANCELLED: it has ended. */
  status: "ACTIVE" | "PAST_DUE" | "CANCELLING" | "CANCELLED";
  monthly: number;
  setupFee: number;
  domain: string;
  startedAt: string;
  targetLaunch?: string;
  liveUrl?: string;
  previewUrl?: string;
  /** Website + Booking and Full Platform: the booking software's admin. */
  bookingAdminUrl?: string;
  /** The next 1st. Monthly billing starts the 1st after the setup fee. */
  nextBillingAt?: string;
  facts: ProjectFacts;
};

export type DocBlock = { heading: string; text: string };

export type Doc = {
  id: string;
  title: string;
  summary: string;
  /** The agreement is a build step; anything else is extra. */
  kind: "AGREEMENT" | "OTHER";
  /** INFO: for their records, nothing to sign. */
  status: "SIGNED" | "AWAITING" | "INFO";
  sentAt: string;
  signedAt?: string;
  signedBy?: string;
  /** The address it was signed from, for the e-signature record. */
  signedIp?: string;
  body: DocBlock[];
  /** A service agreement in the proposal's layout (newer agreements). */
  agreement?: AgreementBody;
  /** A PDF, for documents sent as a file. */
  fileUrl?: string;
  fileName?: string;
};

export type Answers = Record<string, string | string[]>;

export type AssetLabel =
  "Logo" | "Fleet photo" | "Team photo" | "Brand guide" | "Other";

export type Asset = {
  id: string;
  name: string;
  label: AssetLabel;
  size: string;
  addedAt: string;
  /** A picture to show. Files without one show their type. */
  src?: string;
  /** The file itself, to download. */
  url?: string;
};

export type Comment = {
  id: string;
  from: "you" | "us";
  name: string;
  at: string;
  text: string;
};

/** CHANGES: the client asked for changes; we rewrite, then send it back. */
export type SectionStatus = "DRAFT" | "REVIEW" | "APPROVED" | "CHANGES";

export type BlueprintSection = {
  id: string;
  title: string;
  status: SectionStatus;
  copy: string[];
  comments: Comment[];
};

export type BlueprintPage = {
  id: string;
  name: string;
  path: string;
  /** What the page is for, in a line. */
  purpose: string;
  /** The search it's written to rank for. */
  keyword?: string;
  sections: BlueprintSection[];
};

export type DesignId = string;

export type DesignOption = {
  id: DesignId;
  name: string;
  mood: string;
  palette: { name: string; hex: string }[];
  type: string;
  notes: string[];
  /** Screenshots of the design. */
  images?: string[];
};

export type Designs = {
  readyAt?: string;
  options: DesignOption[];
  /** Their #1 pick: the direction the build starts from. */
  chosen?: DesignId;
  /** When they last sent their picks. */
  chosenAt?: string;
  /** Their favorites in order, #1 first: up to TOP_PICKS of them. */
  picks?: DesignId[];
};

export type ChangeStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "DECLINED";

export type ChangeRequest = {
  id: string;
  number: number;
  title: string;
  area: string;
  details: string;
  status: ChangeStatus;
  submittedAt: string;
  updatedAt?: string;
  reply?: string;
};

export type GrowthMonth = {
  /** The first day of the month. */
  month: string;
  /** Visitors from Google search the plan aims for that month. */
  target: number;
};

/**
 * The Growth page's plan, notes and habits, as set in the admin. The
 * numbers themselves come from Google every night (src/lib/growth).
 */
export type Growth = {
  months: GrowthMonth[];
  notes: string[];
  habits: { id: string; text: string; detail: string }[];
  /** The habits ticked off, for the week that starts on `week`. */
  habitsDone?: { week: string; ids: string[] };
};

/** How the nightly Growth pulls last went, for the admin. */
export type GrowthSync = {
  traffic?: {
    /** When it last ran. */
    at: string;
    /** The last day with Google's final numbers. */
    through?: string;
    error?: string;
  };
  /** Plausible: all their visitors. */
  visits?: {
    at: string;
    /** The last whole day read (yesterday, usually). */
    through?: string;
    error?: string;
  };
  reviews?: { at: string; error?: string };
};

export type Invoice = {
  id: string;
  /** Sequential and never reused, e.g. "FNF-1004". */
  number: string;
  date: string;
  description: string;
  /** For a monthly plan: the month it covers. */
  period?: { from: string; to: string };
  amount: number;
  status: "PAID" | "DUE";
  paidAt?: string;
  /** How it was paid, e.g. "Visa ending 4242". */
  method?: string;
};

export type Card = {
  brand: string;
  last4: string;
  exp: string;
  expired?: boolean;
};

export type Message = {
  id: string;
  from: "you" | "us";
  name: string;
  at: string;
  text: string;
};

export type Thread = {
  id: string;
  subject: string;
  status: "OPEN" | "ANSWERED" | "CLOSED";
  unread?: boolean;
  messages: Message[];
};

export type ActivityKind =
  "build" | "change" | "document" | "growth" | "invoice" | "leads" | "support";

export type Activity = {
  id: string;
  at: string;
  kind: ActivityKind;
  text: string;
  href?: string;
};

export type Client = {
  id: string;
  business: string;
  city: string;
  contact: {
    name: string;
    email: string;
    phone: string;
    role: string;
    /** They've clicked the link we emailed when they signed up. */
    verified?: boolean;
  };
  /** Clients sign themselves up; website plans then wait for approval. */
  signedUpAt: string;
  /** When an admin approved them and set their plan and prices. */
  approvedAt?: string;
  /** What they asked for when they signed up. */
  request?: { plan?: PlanId | "LEADS"; message?: string };
  /** Admin-only notes. Clients never see these. */
  notes?: string;
  /** Archived: hidden, signed out, billing stopped. In the future: scheduled. */
  archivedAt?: string;
  website?: Website;
  leads: {
    /** On a trial, on (paid), or off. A trial past its end is off. */
    status: LeadsStatus;
    /** Exactly where billing is. */
    raw: "NONE" | "TRIAL" | "ACTIVE" | "CANCELLING" | "PAST_DUE" | "ENDED";
    startedAt?: string;
    trialEndsAt?: string;
    /** The next bill, or when it stops if cancelling. */
    nextBillingAt?: string;
    endedAt?: string;
    /** A card is set up to keep it after the trial. */
    subscribed: boolean;
    /** The studio's switch: off shows "being set up". */
    enabled: boolean;
  };
  documents: Doc[];
  answers: Answers;
  /** Their own questions, uploaded by an admin, if any. */
  customQuestions?: CustomQuestions;
  assets: Asset[];
  blueprint: BlueprintPage[];
  designs: Designs;
  changes: ChangeRequest[];
  growth?: Growth;
  invoices: Invoice[];
  card?: Card;
  /** They have a customer in Stripe. */
  stripeLinked?: boolean;
  threads: Thread[];
  activity: Activity[];
};
