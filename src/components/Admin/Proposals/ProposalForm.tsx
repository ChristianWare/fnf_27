"use client";

// The proposal form: pick a plan to fill in its price and what it
// includes, edit anything, then download the PDF. A second option puts
// two plans side by side in one PDF, with one marked as recommended.
// Nothing is saved; the fields go to /admin/proposals/pdf and the file
// comes back.

import { useState, type ReactNode } from "react";
import { Pill, ui } from "@/components/Dashboard/ui/ui";
import { useToast } from "@/components/Dashboard/Toast/Toast";
import {
  NEXT_STEPS,
  NEXT_STEPS_TWO,
  PLAN_LABELS,
  SECOND_PLAN,
  firstChargeDate,
  type Proposal,
  type ProposalOption,
  type ProposalPlan,
  type Recommend,
} from "@/lib/proposals/types";
import styles from "./ProposalForm.module.css";

const PLAN_ORDER: ProposalPlan[] = [
  "FULL_PLATFORM",
  "WEBSITE_BOOKING",
  "WEBSITE_ONLY",
  "LEADS",
  "CUSTOM",
];

type Presets = Record<
  ProposalPlan,
  Pick<
    Proposal,
    | "service"
    | "summary"
    | "setup"
    | "monthly"
    | "trialDays"
    | "included"
    | "timeline"
    | "caseStudy"
    | "terms"
  >
>;

const money = (n: number) =>
  `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

function Field({
  label,
  help,
  wide,
  children,
}: {
  label: string;
  help?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <label className={`${ui.field} ${wide ? styles.wide : ""}`}>
      <span className={ui.label}>{label}</span>
      {children}
      {help && <span className={styles.help}>{help}</span>}
    </label>
  );
}

function Switch({
  on,
  label,
  text,
  onChange,
}: {
  on: boolean;
  label: string;
  text?: string;
  onChange: (on: boolean) => void;
}) {
  return (
    <div className={styles.switchRow}>
      <div className={styles.switchText}>
        <span className={styles.switchLabel}>{label}</span>
        {text && <span className={styles.help}>{text}</span>}
      </div>
      <button
        type='button'
        role='switch'
        aria-checked={on}
        aria-label={label}
        className={ui.switch}
        onClick={() => onChange(!on)}
      />
    </div>
  );
}

/** One plan's numbers in the summary card. */
function SumRows({
  setup,
  monthly,
  trialDays,
  waived,
  firstCharge,
}: {
  setup: number;
  monthly: number;
  trialDays: number;
  waived: boolean;
  firstCharge: string;
}) {
  // Only the one-time fee is due to start; the monthly plan begins on the
  // next 1st.
  const dueToStart = waived ? 0 : setup;
  return (
    <dl className={styles.sumRows}>
      {(setup > 0 || waived) && (
        <div className={styles.sumRow}>
          <dt>{monthly > 0 ? "Setup" : "One-time"}</dt>
          <dd>
            {waived ? (
              <>
                {setup > 0 && <s className={styles.struck}>{money(setup)}</s>}{" "}
                Waived
              </>
            ) : (
              money(setup)
            )}
          </dd>
        </div>
      )}
      {monthly > 0 && (
        <div className={styles.sumRow}>
          <dt>Monthly</dt>
          <dd>
            {money(monthly)}/mo
            {trialDays > 0 ? ` after ${trialDays} free days` : ""}
          </dd>
        </div>
      )}
      {monthly > 0 && firstCharge && (
        <div className={styles.sumRow}>
          <dt>First monthly charge</dt>
          <dd>{firstCharge}</dd>
        </div>
      )}
      <div className={`${styles.sumRow} ${styles.sumTotal}`}>
        <dt>Due to start</dt>
        <dd>{money(dueToStart)}</dd>
      </div>
    </dl>
  );
}

export default function ProposalForm({
  initial,
  presets,
}: {
  initial: Proposal;
  presets: Presets;
}) {
  const toast = useToast();
  const [p, setP] = useState<Proposal>(initial);
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof Proposal>(key: K, value: Proposal[K]) =>
    setP((prev) => ({ ...prev, [key]: value }));

  const text =
    (key: keyof Proposal) =>
    (e: { target: { value: string } }) =>
      set(key, e.target.value as never);

  const amount =
    (key: "setup" | "monthly" | "trialDays" | "validDays") =>
    (e: { target: { value: string } }) => {
      const n = Number(e.target.value);
      set(key, Number.isFinite(n) && n >= 0 ? n : 0);
    };

  // The second option, when there is one.
  const two = p.second;

  const optionOf = (plan: ProposalPlan): ProposalOption => {
    const { service, summary, setup, monthly, trialDays, included, timeline } =
      presets[plan];
    return { plan, service, summary, setup, monthly, trialDays, included, timeline };
  };

  // Turning it on starts from the plan beside the first one. The next
  // step's wording follows, unless it's been rewritten.
  const toggleSecond = (on: boolean) =>
    setP((prev) => ({
      ...prev,
      second: on ? optionOf(SECOND_PLAN[prev.plan]) : null,
      nextSteps:
        on && prev.nextSteps === NEXT_STEPS
          ? NEXT_STEPS_TWO
          : !on && prev.nextSteps === NEXT_STEPS_TWO
            ? NEXT_STEPS
            : prev.nextSteps,
    }));

  const setSecond = <K extends keyof ProposalOption>(
    key: K,
    value: ProposalOption[K],
  ) =>
    setP((prev) =>
      prev.second ? { ...prev, second: { ...prev.second, [key]: value } } : prev,
    );

  const text2 =
    (key: "service" | "summary" | "included" | "timeline") =>
    (e: { target: { value: string } }) =>
      setSecond(key, e.target.value);

  const amount2 =
    (key: "setup" | "monthly" | "trialDays") =>
    (e: { target: { value: string } }) => {
      const n = Number(e.target.value);
      setSecond(key, Number.isFinite(n) && n >= 0 ? n : 0);
    };

  const RECOMMEND: { id: Recommend; label: string }[] = [
    { id: "first", label: p.service || "Option 1" },
    { id: "second", label: two?.service || "Option 2" },
    { id: "none", label: "Neither" },
  ];

  // A new plan refills the price, the list and the terms; the client's
  // details and the note stay.
  const pickPlan = (plan: ProposalPlan) =>
    setP((prev) => ({
      ...prev,
      plan,
      ...presets[plan],
      waiveSetup: prev.waiveSetup,
    }));

  const chargeDate = (trialDays: number) =>
    /^\d{4}-\d{2}-\d{2}$/.test(p.date)
      ? new Intl.DateTimeFormat("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(`${firstChargeDate(p.date, trialDays)}T00:00:00Z`))
      : "";
  const firstCharge = chargeDate(p.trialDays);

  async function generate() {
    if (busy) return;
    if (!p.business.trim() && !p.contactName.trim()) {
      toast("Add the client's name or business first.", { tone: "error" });
      return;
    }
    if (!p.service.trim()) {
      toast("Add the name of the service first.", { tone: "error" });
      return;
    }
    if (two && !two.service.trim()) {
      toast("Add the name of the second option first.", { tone: "error" });
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/admin/proposals/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p),
      });
      // A signed-out session is sent to the login page instead of the PDF.
      if (
        res.ok &&
        !res.headers.get("Content-Type")?.includes("application/pdf")
      ) {
        toast("Your session ended. Sign in again, then generate the PDF.", {
          tone: "error",
        });
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        toast(data?.error ?? "The PDF didn't generate. Try again.", {
          tone: "error",
        });
        return;
      }
      const blob = await res.blob();
      const name =
        /filename="([^"]+)"/.exec(
          res.headers.get("Content-Disposition") ?? "",
        )?.[1] ?? "Fonts-and-Footers-Proposal.pdf";
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Proposal downloaded.", { tone: "success", detail: name });
    } catch {
      toast("The PDF didn't generate. Check your connection and try again.", {
        tone: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.layout}>
      <div className={styles.main}>
        {/* Who it's for. */}
        <section className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.heading}>Prepared for</h2>
          </div>
          <div className={styles.grid}>
            <Field label='Contact name'>
              <input
                className={ui.input}
                value={p.contactName}
                onChange={text("contactName")}
                placeholder='Barry LaNier'
              />
            </Field>
            <Field label='Business'>
              <input
                className={ui.input}
                value={p.business}
                onChange={text("business")}
                placeholder='Nier Transportation'
              />
            </Field>
            <Field label='Email'>
              <input
                className={ui.input}
                type='email'
                value={p.email}
                onChange={text("email")}
                placeholder='Optional'
              />
            </Field>
            <Field label='City'>
              <input
                className={ui.input}
                value={p.city}
                onChange={text("city")}
                placeholder='Optional'
              />
            </Field>
            <Field
              label='Personal note'
              help='The opening paragraph, signed from you. Leave it blank to skip it.'
              wide
            >
              <textarea
                className={ui.textarea}
                value={p.note}
                onChange={text("note")}
                placeholder='Great talking on Tuesday. Here is everything we covered, in one place…'
              />
            </Field>
          </div>
        </section>

        {/* The plan. */}
        <section className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.heading}>
              {two ? "Option 1" : "The plan"}
            </h2>
            <p className={styles.help}>
              Picking a plan fills in its price, what it includes and the
              terms. Custom starts blank, for other industries and one-off
              projects.
            </p>
          </div>
          <div className={ui.chips} role='radiogroup' aria-label='Plan'>
            {PLAN_ORDER.map((plan) => (
              <button
                key={plan}
                type='button'
                role='radio'
                aria-checked={p.plan === plan}
                className={ui.chip}
                onClick={() => pickPlan(plan)}
              >
                {PLAN_LABELS[plan]}
              </button>
            ))}
          </div>
          <div className={styles.grid}>
            <Field label='Service name' wide>
              <input
                className={ui.input}
                value={p.service}
                onChange={text("service")}
                placeholder='Website redesign'
              />
            </Field>
            <Field
              label='Summary'
              help='One or two sentences under the service name.'
              wide
            >
              <textarea
                className={`${ui.textarea} ${styles.short}`}
                value={p.summary}
                onChange={text("summary")}
              />
            </Field>
            <Field
              label="What's included"
              help='One item per line.'
              wide
            >
              <textarea
                className={`${ui.textarea} ${styles.tall}`}
                value={p.included}
                onChange={text("included")}
              />
            </Field>
            <Field label='Timeline' wide>
              <input
                className={ui.input}
                value={p.timeline}
                onChange={text("timeline")}
                placeholder='About 3 weeks from kickoff to launch.'
              />
            </Field>
          </div>
        </section>

        {/* The money. */}
        <section className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.heading}>
              {two ? "Option 1 investment" : "Investment"}
            </h2>
          </div>
          <div className={styles.grid}>
            <Field
              label='Setup or one-time fee ($)'
              help='For a one-off project with no monthly plan, put the whole price here.'
            >
              <input
                className={ui.input}
                type='number'
                inputMode='decimal'
                min={0}
                value={p.setup}
                onChange={amount("setup")}
              />
            </Field>
            <Field label='Monthly ($)' help='0 for no monthly charge.'>
              <input
                className={ui.input}
                type='number'
                inputMode='decimal'
                min={0}
                value={p.monthly}
                onChange={amount("monthly")}
              />
            </Field>
            <Field
              label='Free days before billing'
              help='0 unless there is a free period first.'
            >
              <input
                className={ui.input}
                type='number'
                inputMode='numeric'
                min={0}
                value={p.trialDays}
                onChange={amount("trialDays")}
              />
            </Field>
          </div>

          {/* Always shown, so a waived fee is never lost by a 0 in the
              fee field. */}
          {(p.monthly > 0 || p.setup > 0) && (
            <div className={styles.waive}>
              <Switch
                on={p.waiveSetup}
                label='Waive the setup fee'
                text={
                  two
                    ? "Covers both options. Keep each fee amount in its field. The PDF shows them crossed out, with $0 due to start."
                    : "Keep the fee amount in the field above. The PDF shows it crossed out, with $0 due to start."
                }
                onChange={(on) => set("waiveSetup", on)}
              />
              {p.waiveSetup && (
                <Field
                  label='Reason shown (optional)'
                  help='For example: Friends and family. Leave blank to just say waived.'
                >
                  <input
                    className={ui.input}
                    value={p.waiveReason}
                    onChange={text("waiveReason")}
                    placeholder='Friends and family'
                  />
                </Field>
              )}
            </div>
          )}
        </section>

        {/* A second plan beside the first. */}
        <section className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.heading}>
              {two ? "Option 2" : "A second option"}
            </h2>
          </div>
          <Switch
            on={Boolean(two)}
            label='Offer a second option'
            text='One PDF with both plans side by side, each with its price and what it includes. The note, the terms and the next step cover both.'
            onChange={toggleSecond}
          />
          {two && (
            <>
              <div
                className={ui.chips}
                role='radiogroup'
                aria-label='Second plan'
              >
                {PLAN_ORDER.map((plan) => (
                  <button
                    key={plan}
                    type='button'
                    role='radio'
                    aria-checked={two.plan === plan}
                    className={ui.chip}
                    onClick={() =>
                      setP((prev) => ({ ...prev, second: optionOf(plan) }))
                    }
                  >
                    {PLAN_LABELS[plan]}
                  </button>
                ))}
              </div>
              <div className={styles.grid}>
                <Field label='Service name' wide>
                  <input
                    className={ui.input}
                    value={two.service}
                    onChange={text2("service")}
                    placeholder='Website redesign'
                  />
                </Field>
                <Field
                  label='Summary'
                  help='One or two sentences under the service name.'
                  wide
                >
                  <textarea
                    className={`${ui.textarea} ${styles.short}`}
                    value={two.summary}
                    onChange={text2("summary")}
                  />
                </Field>
                <Field label="What's included" help='One item per line.' wide>
                  <textarea
                    className={`${ui.textarea} ${styles.tall}`}
                    value={two.included}
                    onChange={text2("included")}
                  />
                </Field>
                <Field label='Timeline' wide>
                  <input
                    className={ui.input}
                    value={two.timeline}
                    onChange={text2("timeline")}
                    placeholder='About 3 weeks from kickoff to launch.'
                  />
                </Field>
                <Field label='Setup or one-time fee ($)'>
                  <input
                    className={ui.input}
                    type='number'
                    inputMode='decimal'
                    min={0}
                    value={two.setup}
                    onChange={amount2("setup")}
                  />
                </Field>
                <Field label='Monthly ($)' help='0 for no monthly charge.'>
                  <input
                    className={ui.input}
                    type='number'
                    inputMode='decimal'
                    min={0}
                    value={two.monthly}
                    onChange={amount2("monthly")}
                  />
                </Field>
                <Field
                  label='Free days before billing'
                  help='0 unless there is a free period first.'
                >
                  <input
                    className={ui.input}
                    type='number'
                    inputMode='numeric'
                    min={0}
                    value={two.trialDays}
                    onChange={amount2("trialDays")}
                  />
                </Field>
              </div>

              <div className={styles.waive}>
                <div className={styles.switchText}>
                  <span className={styles.switchLabel}>
                    Which one do you recommend?
                  </span>
                  <span className={styles.help}>
                    It gets a Recommended mark in the PDF.
                  </span>
                </div>
                <div
                  className={ui.chips}
                  role='radiogroup'
                  aria-label='Recommended option'
                >
                  {RECOMMEND.map((choice) => (
                    <button
                      key={choice.id}
                      type='button'
                      role='radio'
                      aria-checked={p.recommend === choice.id}
                      className={ui.chip}
                      onClick={() => set("recommend", choice.id)}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
                {p.recommend !== "none" && (
                  <Field
                    label='Why (optional)'
                    help='A sentence shown under the two options, after "My recommendation".'
                  >
                    <textarea
                      className={`${ui.textarea} ${styles.short}`}
                      value={p.recommendReason}
                      onChange={text("recommendReason")}
                      placeholder='You keep the booking software you already know, and the site starts bringing in searches.'
                    />
                  </Field>
                )}
              </div>
            </>
          )}
        </section>

        {/* The fine print. */}
        <section className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.heading}>Terms and next step</h2>
          </div>
          <div className={styles.grid}>
            <Field
              label='Key terms'
              help='One per line, in plain words. The signed agreement still governs.'
              wide
            >
              <textarea
                className={`${ui.textarea} ${styles.tall}`}
                value={p.terms}
                onChange={text("terms")}
              />
            </Field>
            <Field label='Next step' wide>
              <textarea
                className={`${ui.textarea} ${styles.short}`}
                value={p.nextSteps}
                onChange={text("nextSteps")}
              />
            </Field>
            <Field label='Proposal date'>
              <input
                className={ui.input}
                type='date'
                value={p.date}
                onChange={text("date")}
              />
            </Field>
            <Field label='Valid for (days)'>
              <input
                className={ui.input}
                type='number'
                inputMode='numeric'
                min={1}
                value={p.validDays}
                onChange={amount("validDays")}
              />
            </Field>
          </div>
          <Switch
            on={p.caseStudy}
            label='Include the Nier Transportation results'
            text="Barry's quote and the numbers. Best for limo and black car clients."
            onChange={(on) => set("caseStudy", on)}
          />
        </section>
      </div>

      {/* The summary and the button, kept in view. */}
      <aside className={styles.side}>
        <div className={styles.summary}>
          <span className={ui.label}>Summary</span>
          <p className={styles.sumTitle}>
            {two ? "Two options" : p.service || "Service"} for{" "}
            {p.business || p.contactName || "your client"}
          </p>
          {two ? (
            <div className={styles.sumOptions}>
              {(
                [
                  { option: p as ProposalOption, id: "first" },
                  { option: two, id: "second" },
                ] as const
              ).map(({ option, id }, i) => (
                <div className={styles.sumOption} key={id}>
                  <div className={styles.sumOptionHead}>
                    <span className={styles.sumOptionName}>
                      {option.service || `Option ${i + 1}`}
                    </span>
                    {p.recommend === id && (
                      <Pill tone='lime'>Recommended</Pill>
                    )}
                  </div>
                  <SumRows
                    setup={option.setup}
                    monthly={option.monthly}
                    trialDays={option.trialDays}
                    waived={p.waiveSetup}
                    firstCharge={chargeDate(option.trialDays)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <SumRows
              setup={p.setup}
              monthly={p.monthly}
              trialDays={p.trialDays}
              waived={p.waiveSetup}
              firstCharge={firstCharge}
            />
          )}
          <button
            type='button'
            className={`${ui.btn} ${ui.btn_black} ${styles.generate}`}
            onClick={generate}
            disabled={busy}
          >
            {busy ? "Generating…" : "Generate PDF"}
          </button>
          <p className={styles.help}>
            Downloads straight away. Attach it to your email.
          </p>
        </div>
      </aside>
    </div>
  );
}
