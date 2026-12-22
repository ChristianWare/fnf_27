"use client";

// One prospect, on its own page (it used to be a dialog over the list).
// Tap to call, log how it went, make their preview, run their audit, and
// everything that's happened with them.
//
// The main column follows a call: log it, their preview, their audit, the
// timeline. The side column holds where they are, the trial, their details
// and deleting them. On a phone it's one column, the call first.
//
// Saving the call opens whoever's next in the list you came from (Today's
// calls, or Everyone as you'd filtered it: listOrder.ts), so you can work
// down it without going back. After the last one it goes back to
// Prospects. Opened some other way, "next" is today's list.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/Dashboard/icons";
import { Panel, Pill, btn, ui } from "@/components/Dashboard/ui/ui";
import { useAction } from "@/components/Dashboard/useAction";
import { fmtAgo, fmtDate, fmtTime } from "@/lib/dashboard/format";
import {
  PICK_OUTCOMES,
  OUTCOME_LABELS,
  PROSPECT_STAGES,
  STAGE_LABELS,
  type CallOutcome,
  type ProspectStage,
} from "@/lib/prospects/kinds";
import type { ProspectView } from "@/lib/prospects/view";
import type { PreviewView } from "@/lib/demos/preview";
import {
  addNote,
  deleteProspect,
  logCall,
  saveProspect,
  setFollowUpAt,
  setStage,
  type TimelineItem,
} from "@/app/admin/prospects/actions";
import PreviewPanel from "@/components/Admin/Previews/PreviewPanel";
import ConfirmDialog from "@/components/Dashboard/ConfirmDialog/ConfirmDialog";
import { stageTone } from "./tones";
import { nextInList } from "./listOrder";
import styles from "./ProspectPage.module.css";

/** "2026-10-26T09:00" in Arizona, for a datetime-local input. */
function azLocal(d: Date) {
  const az = new Date(d.getTime() - 7 * 3_600_000);
  return az.toISOString().slice(0, 16);
}

const tomorrowNine = (now: string) => {
  const d = new Date(new Date(now).getTime() + 86_400_000);
  return `${azLocal(d).slice(0, 10)}T09:00`;
};

const KIND_LABEL: Record<string, string> = {
  CALL: "Call",
  NOTE: "Note",
  EMAIL: "Email",
  STAGE: "Stage",
  IMPORT: "Added",
  SIGNUP: "Signed up",
  PREVIEW: "Preview",
};

const href = (site: string) => (/^https?:\/\//i.test(site) ? site : `https://${site}`);

export type QueueInfo = {
  /** On today's list. */
  inQueue: boolean;
  /** Who's after them on today's list. */
  nextId: string | null;
  calledToday: number;
  goal: number;
  /** Still on today's list, this one included. */
  left: number;
};

export default function ProspectPage({
  p,
  now,
  timeline,
  queue,
  preview,
  previewIssue,
}: {
  p: ProspectView;
  now: string;
  timeline: TimelineItem[];
  queue: QueueInfo;
  /** Their newest preview, from the demo platform. */
  preview: PreviewView | null;
  /** Why it couldn't be loaded, if it couldn't. */
  previewIssue?: string | null;
}) {
  const router = useRouter();
  const { run, pending } = useAction();
  const [outcome, setOutcome] = useState<CallOutcome | null>(null);
  const [note, setNote] = useState("");
  const [when, setWhen] = useState(tomorrowNine(now));
  const [editing, setEditing] = useState(false);
  const [jot, setJot] = useState("");
  const dnc = p.stage === "DO_NOT_CALL";
  const needsWhen = outcome === "INTERESTED";
  // Who's next in the list you came from (read after hydration: it's in
  // this tab's storage); undefined when this prospect wasn't in it.
  const [listNext, setListNext] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once, after hydration, from storage the server can't see
    setListNext(nextInList(p.id));
  }, [p.id]);
  const nextId = listNext !== undefined ? listNext : queue.inQueue ? queue.nextId : null;
  const canNext = Boolean(nextId);
  // No one after this one: back to the list.
  const nextHref = nextId ? `/admin/prospects/${nextId}` : "/admin/prospects";

  const saveCall = (next: boolean) => {
    if (!outcome) return;
    run(
      () => logCall(p.id, outcome, note, needsWhen ? when : undefined),
      () => {
        setOutcome(null);
        setNote("");
        if (next) router.push(nextHref);
        else router.refresh();
        return { message: `Logged: ${OUTCOME_LABELS[outcome]}` };
      },
    );
  };

  const [asking, setAsking] = useState(false);
  const remove = () =>
    run(
      () => deleteProspect(p.id),
      () => {
        router.push("/admin/prospects");
        return { message: `Deleted ${p.business}` };
      },
    );

  const goalMet = queue.calledToday >= queue.goal;

  return (
    <div className={styles.page}>
      {/* ── Who they are ── */}
      <header className={styles.header}>
        <div className={styles.topBar}>
          <Link href='/admin/prospects' className={styles.back}>
            <Icon name='arrow' className={styles.backIcon} />
            Prospects
          </Link>
          <div className={styles.queue}>
            <span className={styles.queueMark}>
              {goalMet
                ? `Goal met: ${queue.calledToday} calls today`
                : `Call ${queue.calledToday + 1} of ${queue.goal} today`}
            </span>
            {canNext && (
              <Link href={nextHref} className={btn("light", true)}>
                Skip to next
                <Icon name='arrow' className={styles.btnIcon} />
              </Link>
            )}
          </div>
        </div>

        <div className={styles.identity}>
          <h1 className={`h3 ${styles.business}`}>{p.business}</h1>
          <div className={styles.pills}>
            <Pill tone={stageTone[p.stage]}>{STAGE_LABELS[p.stage]}</Pill>
            <Pill tone={p.coverage.tone}>{p.coverage.label}</Pill>
            {p.rating ? (
              <Pill tone='white'>
                ★ {p.rating.toFixed(1)}
                {p.reviews ? ` · ${p.reviews.toLocaleString("en-US")} reviews` : ""}
              </Pill>
            ) : null}
          </div>
          <p className={styles.sub}>
            {[p.contactName, [p.city, p.state].filter(Boolean).join(", "), p.list]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>

        <div className={styles.reach}>
          {p.phone && !dnc ? (
            <a className={btn("black")} href={`tel:${p.phone.replace(/[^\d+]/g, "")}`}>
              <Icon name='phone' className={styles.btnIcon} />
              {p.phone}
            </a>
          ) : p.phone ? (
            <span className={styles.dnc}>Do not call {p.phone}</span>
          ) : (
            <span className={styles.muted}>No phone yet</span>
          )}
          {p.website && (
            <a className={btn("light")} href={href(p.website)} target='_blank' rel='noopener noreferrer'>
              Website
              <Icon name='arrowUpRight' className={styles.btnIcon} />
            </a>
          )}
          {p.mapsUrl && (
            <a className={btn("light")} href={p.mapsUrl} target='_blank' rel='noopener noreferrer'>
              Google listing
              <Icon name='arrowUpRight' className={styles.btnIcon} />
            </a>
          )}
          {p.email && (
            <a className={btn("light")} href={`mailto:${p.email}`}>
              {p.email}
            </a>
          )}
        </div>

        {(p.notes || p.tags.length > 0) && (
          <div className={styles.about}>
            {p.notes && <p className={styles.notes}>{p.notes}</p>}
            {p.tags.length > 0 && (
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </header>

      <div className={styles.layout}>
        <div className={styles.main}>
          {/* ── Log the call ── */}
          {!dnc && (
            <Panel title='How did the call go?'>
              <div className={ui.chips} role='radiogroup' aria-label='Outcome'>
                {PICK_OUTCOMES.map((o) => (
                  <button
                    key={o}
                    type='button'
                    role='radio'
                    aria-checked={outcome === o}
                    className={ui.chip}
                    onClick={() => setOutcome(o)}
                  >
                    {OUTCOME_LABELS[o]}
                  </button>
                ))}
              </div>
              {outcome && (
                <div className={styles.form}>
                  {needsWhen && (
                    <label className={ui.field}>
                      <span className={ui.label}>Follow up (Arizona time)</span>
                      <input
                        className={ui.input}
                        type='datetime-local'
                        value={when}
                        onChange={(e) => setWhen(e.target.value)}
                      />
                    </label>
                  )}
                  <label className={ui.field}>
                    <span className={ui.label}>Note, optional</span>
                    <textarea
                      className={ui.textarea}
                      rows={3}
                      value={note}
                      placeholder='Who you spoke to, what they said, what to bring up next time'
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </label>
                  <p className={styles.help}>{outcomeHelp(outcome, p.tries)}</p>
                  <div className={styles.row}>
                    <button
                      type='button'
                      className={btn("black")}
                      disabled={pending}
                      onClick={() => saveCall(true)}
                    >
                      {canNext ? "Save and next" : "Save and back to the list"}
                      <Icon name='arrow' className={styles.btnIcon} />
                    </button>
                    <button
                      type='button'
                      className={btn("light")}
                      disabled={pending}
                      onClick={() => saveCall(false)}
                    >
                      Save and stay
                    </button>
                  </div>
                </div>
              )}
            </Panel>
          )}

          {/* ── Their preview ── */}
          <PreviewPanel p={p} preview={preview} issue={previewIssue} now={now} />

          {/* ── What's happened ── */}
          <Panel title='Timeline'>
            <form
              className={styles.jot}
              onSubmit={(e) => {
                e.preventDefault();
                run(
                  () => addNote(p.id, jot),
                  () => {
                    setJot("");
                    router.refresh();
                    return { message: "Note added" };
                  },
                );
              }}
            >
              <input
                className={ui.input}
                value={jot}
                placeholder='Add a note'
                aria-label='Add a note'
                onChange={(e) => setJot(e.target.value)}
              />
              <button type='submit' className={btn("light")} disabled={pending || !jot.trim()}>
                Add
              </button>
            </form>
            {timeline.length ? (
              <ol className={styles.timeline}>
                {timeline.map((t) => (
                  <li key={t.id} className={styles.event}>
                    <span className={styles.eventKind}>{KIND_LABEL[t.kind] ?? t.kind}</span>
                    <span className={styles.eventText}>{t.text}</span>
                    <span className={styles.eventWhen}>
                      {fmtDate(t.at)}, {fmtTime(t.at)}
                      {t.by ? ` · ${t.by.split(" ")[0]}` : ""}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className={styles.muted}>Nothing yet.</p>
            )}
          </Panel>
        </div>

        <aside className={styles.side}>
          {/* ── Where they are ── */}
          <Panel title='Where they are'>
            <label className={ui.field}>
              <span className={ui.label}>Stage</span>
              <select
                className={ui.select}
                value={p.stage}
                disabled={pending}
                onChange={(e) =>
                  run(
                    () => setStage(p.id, e.target.value as ProspectStage),
                    () => {
                      router.refresh();
                      return { message: `Moved to ${STAGE_LABELS[e.target.value as ProspectStage]}` };
                    },
                  )
                }
              >
                {PROSPECT_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {STAGE_LABELS[s]}
                  </option>
                ))}
              </select>
            </label>
            <label className={ui.field}>
              <span className={ui.label}>Next call (Arizona time)</span>
              <input
                key={p.nextAt ?? "none"}
                className={ui.input}
                type='datetime-local'
                defaultValue={p.nextAt ? azLocal(new Date(p.nextAt)) : ""}
                onBlur={(e) => {
                  const v = e.target.value;
                  const had = p.nextAt ? azLocal(new Date(p.nextAt)) : "";
                  if (v !== had)
                    run(
                      () => setFollowUpAt(p.id, v),
                      () => {
                        router.refresh();
                        return { message: v ? "Next call set" : "Taken off the queue" };
                      },
                    );
                }}
              />
            </label>
            <p className={styles.help}>
              {p.calls} call{p.calls === 1 ? "" : "s"}
              {p.lastCalledAt ? `, last ${fmtAgo(p.lastCalledAt, now)}` : ""}
              {p.lastOutcome ? ` (${OUTCOME_LABELS[p.lastOutcome].toLowerCase()})` : ""}.
            </p>
          </Panel>

          {p.clientId && (
            <Panel title='Signed up'>
              <Link className={btn("light")} href={`/admin/clients/${p.clientId}`}>
                Open their account
                <Icon name='arrow' className={styles.btnIcon} />
              </Link>
            </Panel>
          )}

          {/* ── Their details ── */}
          <Panel
            title='Details'
            action={
              <button type='button' className={btn("light", true)} onClick={() => setEditing((e) => !e)}>
                {editing ? "Cancel" : "Edit"}
              </button>
            }
          >
            {editing ? (
              <form
                className={styles.form}
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const v = Object.fromEntries(
                    ["business", "contactName", "phone", "email", "website", "mapsUrl", "city", "state", "tags", "notes"].map(
                      (k) => [k, String(f.get(k) ?? "")],
                    ),
                  ) as Parameters<typeof saveProspect>[1];
                  run(
                    () => saveProspect(p.id, v),
                    () => {
                      setEditing(false);
                      router.refresh();
                      return { message: "Saved" };
                    },
                  );
                }}
              >
                <Input label='Business' name='business' value={p.business} />
                <Input label='Contact' name='contactName' value={p.contactName} />
                <Input label='Phone' name='phone' value={p.phone} />
                <Input label='Email' name='email' value={p.email} />
                <Input label='Website' name='website' value={p.website} />
                <Input label='Google listing link' name='mapsUrl' value={p.mapsUrl} />
                <div className={styles.two}>
                  <Input label='City' name='city' value={p.city} />
                  <Input label='State' name='state' value={p.state} />
                </div>
                <Input label='Tags, separated by commas' name='tags' value={p.tags.join(", ")} />
                <label className={ui.field}>
                  <span className={ui.label}>About them</span>
                  <textarea className={ui.textarea} name='notes' rows={3} defaultValue={p.notes} />
                </label>
                <div className={styles.row}>
                  <button type='submit' className={btn("black")} disabled={pending}>
                    Save details
                  </button>
                </div>
              </form>
            ) : (
              <dl className={styles.facts}>
                {[
                  ["Contact", p.contactName],
                  ["Phone", p.phone],
                  ["Email", p.email],
                  ["Website", p.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")],
                  ["Where", [p.city, p.state].filter(Boolean).join(", ")],
                  ["List", p.list],
                  ["Added", fmtDate(p.createdAt)],
                ].map(([label, value]) => (
                  <div key={label} className={styles.fact}>
                    <dt className={ui.monoMuted}>{label}</dt>
                    <dd className={value ? styles.factValue : styles.factEmpty}>{value || "Not added"}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Panel>

          {/* ── Delete ── */}
          <Panel
            title='Delete prospect'
            text='Takes them and their timeline off your lists for good. An account they signed up for stays.'
          >
            <div className={styles.row}>
              <button type='button' className={`${btn("outline")} ${styles.danger}`} disabled={pending} onClick={() => setAsking(true)}>
                <Icon name='trash' className={styles.btnIcon} />
                Delete {p.business}
              </button>
            </div>
          </Panel>
        </aside>
      </div>

      <ConfirmDialog
        open={asking}
        tone='danger'
        icon='trash'
        title={`Delete ${p.business}?`}
        text="Their timeline and their preview go too, and this can't be undone. An account they signed up for stays."
        confirmLabel='Delete'
        cancelLabel='Keep them'
        pendingLabel='Deleting…'
        pending={pending}
        onConfirm={remove}
        onClose={() => setAsking(false)}
      />
    </div>
  );
}

function Input({ label, name, value }: { label: string; name: string; value: string }) {
  return (
    <label className={ui.field}>
      <span className={ui.label}>{label}</span>
      <input className={ui.input} name={name} defaultValue={value} />
    </label>
  );
}

function outcomeHelp(o: CallOutcome, tries: number) {
  switch (o) {
    case "NO_ANSWER":
      return tries + 1 >= 3
        ? "That's three with no answer, so they'll be parked."
        : "They'll come up again in 2 days.";
    case "VOICEMAIL":
      return "They'll come up again in 3 days.";
    case "CALLBACK":
      return "They'll be at the top of your list then.";
    case "INTERESTED":
      return "Make their preview or send the trial link, and they'll come up again for a follow-up.";
    case "NOT_INTERESTED":
      return "Moved to Not interested. They'll come up again in 90 days.";
    case "WRONG_NUMBER":
      return "Parked until you add the right number.";
    case "DO_NOT_CALL":
      return "They won't come up again, and the call button is turned off.";
  }
}
