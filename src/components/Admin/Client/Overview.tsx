// A client's Overview tab: approval for a new sign-up, the build, their
// Leads Tool, what's been happening, and your notes.

import styles from "./Client.module.css";
import Approve from "./Approve";
import Tracker from "./Tracker";
import { Archive, Notes, SiteLinks } from "./Details";
import Icon, { type IconName } from "@/components/Dashboard/icons";
import { Pill } from "@/components/Dashboard/ui/ui";
import { clientKind, inThirdPerson } from "@/lib/admin/derive";
import { firstOfMonth, lastDayOf, nextFirst } from "@/lib/dashboard/billing";
import { fmtAgo, fmtDate, money } from "@/lib/dashboard/format";
import { projectSteps, trialDaysLeft } from "@/lib/dashboard/helpers";
import { LEADS, hasBooking } from "@/lib/dashboard/plans";
import type { ActivityKind, Client } from "@/lib/dashboard/types";
import type { AgreementTemplate } from "@/lib/agreements/types";

const kindIcon: Record<ActivityKind, IconName> = {
  build: "status",
  change: "pen",
  document: "file",
  growth: "chart",
  invoice: "card",
  leads: "target",
  support: "message",
};

export default function Overview({
  client,
  now,
  templates,
}: {
  client: Client;
  now: string;
  /** Saved agreement templates, for approving a sign-up. */
  templates: AgreementTemplate[];
}) {
  const first = client.contact.name.split(" ")[0];
  const w = client.website;
  const isNew =
    clientKind(client) === "NEW" && !client.approvedAt && !client.archivedAt;

  return (
    <div className={styles.split}>
      <div className={styles.column}>
        {isNew && (
          <Approve
            clientId={client.id}
            business={client.business}
            name={client.contact.name}
            email={client.contact.email}
            request={client.request}
            nextFirst={nextFirst(now)}
            templates={templates}
          />
        )}

        {w && (
          <Tracker
            clientId={client.id}
            steps={projectSteps(client)}
            business={client.business}
            firstName={first}
          />
        )}

        {!w && client.leads.status !== "NONE" && (
          <section className={styles.card}>
            <div className={styles.cardHead}>
              <div className={styles.titles}>
                <h2 className={styles.heading}>Leads Tool</h2>
                <p>
                  {client.leads.status === "TRIAL"
                    ? `Free trial, ${trialDaysLeft(client, now)} days left. ${client.card ? "Card on file, so it carries on after." : "No card yet."}`
                    : `Paying ${money(LEADS.monthly)} a month, billed on the 1st.`}
                </p>
              </div>
              <Pill
                tone={client.leads.status === "TRIAL" ? "purple" : "lime"}
                dot
              >
                {client.leads.status === "TRIAL" ? "Trial" : "Active"}
              </Pill>
            </div>
            <dl className={styles.miniFacts}>
              <div>
                <dt>Started</dt>
                <dd>
                  {client.leads.startedAt
                    ? fmtDate(client.leads.startedAt)
                    : "—"}
                </dd>
              </div>
              <div>
                <dt>
                  Trial {client.leads.status === "TRIAL" ? "ends" : "ended"}
                </dt>
                <dd>
                  {client.leads.trialEndsAt
                    ? fmtDate(client.leads.trialEndsAt)
                    : "—"}
                </dd>
              </div>
              <div>
                <dt>Card</dt>
                <dd>
                  {client.card
                    ? `${client.card.brand} •••• ${client.card.last4} · exp ${client.card.exp}`
                    : "None"}
                </dd>
              </div>
            </dl>
          </section>
        )}

        <section className={styles.card}>
          <div className={styles.titles}>
            <h2 className={styles.heading}>Activity</h2>
            <p>What {first} has seen happen, newest first.</p>
          </div>
          {client.activity.length ? (
            <ol className={styles.feed}>
              {client.activity.map((item) => (
                <li key={item.id} className={styles.feedItem}>
                  <span className={styles.feedIcon}>
                    <Icon name={kindIcon[item.kind]} />
                  </span>
                  <p className={styles.feedText}>{inThirdPerson(item.text)}</p>
                  <span className={styles.when}>{fmtAgo(item.at, now)}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.help}>Nothing yet.</p>
          )}
        </section>
      </div>

      <div className={styles.column}>
        <Notes clientId={client.id} initial={client.notes} />
        {w && (
          <SiteLinks
            clientId={client.id}
            domain={w.domain}
            previewUrl={w.previewUrl}
            liveUrl={w.liveUrl}
            bookingAdminUrl={w.bookingAdminUrl}
            platform={hasBooking(w.plan)}
          />
        )}
        <Archive
          clientId={client.id}
          business={client.business}
          endsOn={lastDayOf(firstOfMonth(now))}
          archivedAt={client.archivedAt}
          paidInvoices={
            client.invoices.filter((i) => i.status === "PAID").length
          }
          now={now}
        />
      </div>
    </div>
  );
}
