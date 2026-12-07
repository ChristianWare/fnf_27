// The plans, prices and links the dashboard uses. The prices match the
// pricing page (ComparePlans).

import type { PlanId } from "./types";

export const PLANS: Record<
  PlanId,
  { name: string; monthly: number; setup: number; blurb: string }
> = {
  FULL_PLATFORM: {
    name: "Full Platform",
    monthly: 499,
    setup: 500,
    blurb: "Your website with booking, dispatch and the Leads Tool built in.",
  },
  WEBSITE_BOOKING: {
    name: "Website + Booking",
    monthly: 249,
    setup: 500,
    blurb:
      "A custom website with online booking and card payments, for an owner who drives.",
  },
  WEBSITE_ONLY: {
    name: "Website",
    monthly: 199,
    setup: 500,
    blurb:
      "A custom website built to rank, working with the booking software you already use.",
  },
};

/** A plan in the middle of a sentence: "the Full Platform", "the Website
 *  plan", "the Website + Booking plan". */
export const thePlan = (plan: PlanId) =>
  plan === "FULL_PLATFORM"
    ? `the ${PLANS[plan].name}`
    : `the ${PLANS[plan].name} plan`;

/** The website plans from the smallest up: the order of an upgrade. */
export const PLAN_LADDER: PlanId[] = [
  "WEBSITE_ONLY",
  "WEBSITE_BOOKING",
  "FULL_PLATFORM",
];

/** True for an id that is one of the website plans. */
export const isPlanId = (value: unknown): value is PlanId =>
  PLAN_LADDER.includes(value as PlanId);

/** Plans that come with our booking software: riders book and pay on the
 *  site, so there's Stripe to connect and vehicles and rates to set up. */
export const hasBooking = (plan?: PlanId | null) =>
  plan === "FULL_PLATFORM" || plan === "WEBSITE_BOOKING";

/** The plans above this one, smallest first. */
export const upgradesFrom = (plan: PlanId): PlanId[] =>
  PLAN_LADDER.slice(PLAN_LADDER.indexOf(plan) + 1);

export const LEADS = { name: "Leads Tool", monthly: 125, trialDays: 30 };

export const CALENDAR = "https://calendly.com/chris-ware-dev/discovery-call";
export const SUPPORT_EMAIL = "hello@fontsandfooters.com";
