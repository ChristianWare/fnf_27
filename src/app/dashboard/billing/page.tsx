import type { Metadata } from "next";
import Billing from "@/components/Dashboard/Billing/Billing";
import { Notice, PageHead } from "@/components/Dashboard/ui/ui";
import { requireApproved, isLive, leadsAccess } from "@/lib/dashboard";
import { LEADS, PLANS, upgradesFrom } from "@/lib/dashboard/plans";
import NextStepOnLoad from "@/components/Dashboard/NextStep/NextStepOnLoad";

export const metadata: Metadata = { title: "Billing" };

const BACK: Record<string, { tone: "good" | "info"; text: string }> = {
  setup: {
    tone: "good",
    text: "Setup fee paid. Thank you! Your receipt is on its way by email, and monthly billing starts on the 1st.",
  },
  card: { tone: "good", text: "Card saved. We'll use it from now on." },
  waived: {
    tone: "good",
    text: "Card saved, and your setup fee is waived. Monthly billing starts on the 1st.",
  },
  leads: {
    tone: "good",
    text: "Card saved. Your Leads Tool is all set to keep going.",
  },
  pending: {
    tone: "info",
    text: "Stripe is confirming your payment. This page catches up in a minute.",
  },
};

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ done?: string; error?: string }>;
}) {
  const { client, now, viewingAs } = await requireApproved();
  const website = client.website;
  const { done, error } = await searchParams;
  const back = done ? BACK[done] : undefined;

  return (
    <>
      <PageHead
        crumb='Account'
        title='Billing'
        text='Your plan, your card and your invoices. Month to month, no contracts, no per-booking fees.'
      />
      {back && <Notice tone={back.tone}>{back.text}</Notice>}
      {/* Billing set up during the build: on to Project status. */}
      {(done === "setup" || done === "waived") &&
        website &&
        !isLive(client) && (
          <NextStepOnLoad
            step={{
              done: done === "waived" ? "Card added" : "Setup fee paid",
              title: "You're all set",
              text: "Your questionnaire, brand assets, blueprint and design are unlocked. We'll take you to Project status, where you can see every step and what comes next.",
              label: "Go to Project status",
              href: "/dashboard/website",
            }}
          />
        )}
      {error && (
        <Notice tone='bad'>
          {error === "view-as"
            ? "You're viewing as this client, so billing can't be changed here."
            : error}
        </Notice>
      )}
      <Billing
        plan={
          website && {
            id: website.plan,
            name: PLANS[website.plan].name,
            monthly: website.monthly,
            setupFee: website.setupFee,
            setupPaidAt: website.facts.setupFeePaidAt,
            listSetupFee: PLANS[website.plan].setup,
            nextBillingAt: website.nextBillingAt,
            live: isLive(client),
            status: website.status,
            agreementSigned: Boolean(website.facts.agreementSignedAt),
            // A request from before there were three plans was for the
            // Full Platform.
            upgradeRequestedTo: website.facts.upgradeRequestedAt
              ? (website.facts.upgradeRequestedTo ?? "FULL_PLATFORM")
              : undefined,
          }
        }
        upgrades={(website ? upgradesFrom(website.plan) : []).map((id) => ({
          id,
          name: PLANS[id].name,
          monthly: PLANS[id].monthly,
        }))}
        leads={{
          access: leadsAccess(client),
          raw: client.leads.raw,
          monthly: LEADS.monthly,
          trialDays: LEADS.trialDays,
          trialEndsAt: client.leads.trialEndsAt,
          nextBillingAt: client.leads.nextBillingAt,
          subscribed: client.leads.subscribed,
          hadIt: Boolean(client.leads.startedAt),
          viewing: viewingAs,
        }}
        card={client.card}
        invoices={client.invoices}
        now={now}
      />
    </>
  );
}
