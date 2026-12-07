import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthFrame from "@/components/LoginPage/Login/Login";
import RegisterForm, {
  type PlanCard,
} from "@/components/LoginPage/Login/RegisterForm";
import { getSessionUser } from "@/lib/auth/dal";
import { homeFor } from "@/lib/auth/users";
import { money } from "@/lib/dashboard/format";
import { LEADS, PLANS } from "@/lib/dashboard/plans";
import { formStamp } from "@/lib/server/spam";
import { invitePrefill } from "@/lib/prospects/store";
import Photo from "../../../public/images/heroiv.png";

export const metadata: Metadata = {
  title: "Create your account",
  description:
    "Sign up for Fonts & Footers: a website built to rank, booking software with no per-booking fees, and the Leads Tool.",
  robots: { index: false, follow: false },
};

// From the smallest up, the same order as the pricing page.
const plans: PlanCard[] = [
  {
    id: "LEADS",
    name: LEADS.name,
    price: `${LEADS.trialDays} days free`,
    note: `Then ${money(LEADS.monthly)}/mo`,
    blurb: "Companies near you that book rides, every morning.",
  },
  {
    id: "WEBSITE_ONLY",
    name: PLANS.WEBSITE_ONLY.name,
    price: `${money(PLANS.WEBSITE_ONLY.monthly)}/mo`,
    note: `${money(PLANS.WEBSITE_ONLY.setup)} setup`,
    blurb:
      "A custom website built to rank. Works with the booking software you already use.",
  },
  {
    id: "WEBSITE_BOOKING",
    name: PLANS.WEBSITE_BOOKING.name,
    price: `${money(PLANS.WEBSITE_BOOKING.monthly)}/mo`,
    note: `${money(PLANS.WEBSITE_BOOKING.setup)} setup`,
    blurb:
      "Your website with online booking and card payments, for an owner who drives.",
  },
  {
    id: "FULL_PLATFORM",
    name: PLANS.FULL_PLATFORM.name,
    price: `${money(PLANS.FULL_PLATFORM.monthly)}/mo`,
    note: `${money(PLANS.FULL_PLATFORM.setup)} setup`,
    blurb: "Your website, booking and dispatch, and the Leads Tool.",
  },
];

// ?plan= on a link from the site picks the plan.
const PICK: Record<string, PlanCard["id"]> = {
  full: "FULL_PLATFORM",
  platform: "FULL_PLATFORM",
  booking: "WEBSITE_BOOKING",
  website: "WEBSITE_ONLY",
  leads: "LEADS",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string | string[]; p?: string | string[] }>;
}) {
  const user = await getSessionUser();
  if (user) redirect(homeFor(user));
  const { plan, p } = await searchParams;
  // A link from a call: what we already know about them is filled in.
  const invite = await invitePrefill(typeof p === "string" ? p : null);

  return (
    <AuthFrame
      eyebrow='Create your account'
      title='Get started'
      intro='Tell us about your business. It takes two minutes.'
      photo={Photo}
      wide
      note={{
        mono: "What happens next",
        title: "From sign-up to your own dashboard, the same day.",
        numbered: true,
        items: [
          "Confirm your email with the link we send",
          "Website plans: we confirm your plan within one business day",
          "Leads Tool: your free trial starts straight away",
        ],
      }}
    >
      <RegisterForm
        plans={plans}
        initialPlan={typeof plan === "string" ? PICK[plan] : undefined}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
        stamp={formStamp()}
        invite={invite ?? undefined}
      />
    </AuthFrame>
  );
}
