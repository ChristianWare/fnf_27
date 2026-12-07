// A proposal, as a PDF: the cover and the plan on the first page, then
// the investment, the proof, the terms and the next step. With a second
// option, the two plans sit side by side under the cover, each one's list
// follows, and the investment shows a column for each. The same fonts,
// colors and footer as the invoices. Server only: it reads the fonts and
// the logo from /public.

import { readFileSync } from "node:fs";
import path from "node:path";
import {
  Document,
  Font,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import { SUPPORT_EMAIL } from "@/lib/dashboard/plans";
import {
  firstChargeDate,
  lines,
  type Proposal,
  type ProposalOption,
} from "./types";

const publicDir = path.join(process.cwd(), "public");
const font = (file: string) => path.join(publicDir, "fonts", file);

// The invoice's two faces, under the invoice's own names, so each font file
// is only ever registered under one name (react-pdf drops letters when one
// file is used under two). Registered here too in case no invoice has been
// drawn yet.
const families = new Set(Font.getRegisteredFontFamilies());
if (!families.has("Creato"))
  Font.register({
    family: "Creato",
    fonts: [
      { src: font("CreatoDisplay-Medium.otf") },
      { src: font("CreatoDisplay-Bold.otf"), fontWeight: 700 },
    ],
  });
if (!families.has("Plex"))
  Font.register({ family: "Plex", src: font("pdf/IBMPlexMono-Medium.ttf") });
Font.registerHyphenationCallback((word) => [word]);

/** Creato's characters; anything typed outside them is swapped or dropped. */
const NOT_IN_FONT =
  /[^\n -~¡-ÿıŁłŒœŠšŸŽžƒˆˇ˘-˝π–—‘-‚“-„†-•…‰‹›⁄€™Ω∂∆∏∑−√∞∫≈≠≤≥◊]/g;

const fit = (text: string) =>
  text
    .normalize("NFC")
    .replace(/→/g, "›")
    .replace(/[✓✔]/g, "•")
    .replace(/[   ]/g, " ")
    .replace(/[‐‑]/g, "-")
    .replace(NOT_IN_FONT, "");

const BLACK = "#0d0d0e";
const TEXT = "#6d7885";
const LIGHT = "#f1f2f4";
const LIGHT2 = "#e0e2e5";
const LIME = "#d1ff93";
const PURPLE = "#c1b7ff";

const styles = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingBottom: 72,
    paddingHorizontal: 48,
    fontFamily: "Creato",
    fontSize: 10,
    lineHeight: 1.45,
    color: BLACK,
  },
  mono: {
    fontFamily: "Plex",
    fontSize: 8,
    letterSpacing: 0.4,
    textTransform: "uppercase",
    color: TEXT,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: { width: 30, height: 19 },
  brandName: { fontSize: 12.5, color: BLACK },
  from: { alignItems: "flex-end", gap: 1 },
  fromLine: { fontSize: 9.5, color: TEXT },
  titleBlock: { marginTop: 40, gap: 10 },
  // A fixed-height box with the word centered in it; padding on the text
  // itself sat the word high in the pill.
  pill: {
    alignSelf: "flex-start",
    height: 20,
    paddingHorizontal: 10,
    // Plex sits low in its line box; this lifts the caps to the middle.
    paddingBottom: 2,
    borderRadius: 10,
    backgroundColor: PURPLE,
    justifyContent: "center",
    alignItems: "center",
  },
  pillText: {
    fontFamily: "Plex",
    fontSize: 8,
    lineHeight: 1,
    letterSpacing: 0.4,
    textTransform: "uppercase",
    color: BLACK,
  },
  title: { fontSize: 32, letterSpacing: -1, lineHeight: 1.05, color: BLACK },
  rule: { height: 1, backgroundColor: LIGHT2, marginVertical: 20 },
  facts: { flexDirection: "row", gap: 24 },
  fact: { flex: 1, gap: 3 },
  factValue: { fontSize: 10.5, color: BLACK },
  note: {
    marginTop: 4,
    padding: 18,
    borderRadius: 10,
    backgroundColor: LIGHT,
    gap: 6,
  },
  noteText: { fontSize: 10.5, lineHeight: 1.55, color: BLACK },
  section: { marginTop: 26, gap: 10 },
  h2: { fontSize: 18, letterSpacing: -0.4, lineHeight: 1.15, color: BLACK },
  body: { fontSize: 10.5, lineHeight: 1.55, color: TEXT },
  list: { gap: 7, marginTop: 2 },
  item: { flexDirection: "row", gap: 10 },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: BLACK,
    marginTop: 5,
  },
  itemText: { flex: 1, fontSize: 10.5, lineHeight: 1.5, color: BLACK },
  num: { width: 18, fontFamily: "Plex", fontSize: 9, color: TEXT },
  table: { marginTop: 4 },
  thead: {
    flexDirection: "row",
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: BLACK,
  },
  trow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: LIGHT2,
  },
  cDesc: { flex: 1, paddingRight: 16 },
  cAmount: { width: 150, alignItems: "flex-end" },
  lineTitle: { fontSize: 11.5, color: BLACK },
  lineDetail: { fontSize: 9.5, color: TEXT, marginTop: 3 },
  amount: { fontSize: 11.5, color: BLACK, textAlign: "right" },
  struck: {
    fontSize: 9.5,
    color: TEXT,
    textDecoration: "line-through",
    textAlign: "right",
  },
  // Centered the same way as the Proposal pill.
  waived: {
    marginTop: 4,
    height: 16,
    paddingHorizontal: 8,
    paddingBottom: 2,
    borderRadius: 8,
    backgroundColor: LIME,
    justifyContent: "center",
    alignItems: "center",
  },
  waivedText: {
    fontFamily: "Plex",
    fontSize: 7.5,
    lineHeight: 1,
    letterSpacing: 0.4,
    textTransform: "uppercase",
    color: BLACK,
  },
  // Two options: the cards under the cover.
  options: { flexDirection: "row", gap: 12, marginTop: 4 },
  option: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: LIGHT2,
    gap: 8,
  },
  optionPicked: { borderColor: BLACK, backgroundColor: LIGHT },
  optionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 16,
  },
  optionName: { fontSize: 15, letterSpacing: -0.3, lineHeight: 1.15 },
  priceRow: { flexDirection: "row", alignItems: "flex-end", gap: 4 },
  price: { fontSize: 30, lineHeight: 1, letterSpacing: -0.8, color: BLACK },
  per: { fontSize: 10.5, color: TEXT, marginBottom: 3 },
  optionFee: { fontSize: 9.5, lineHeight: 1.4, color: BLACK },
  // Two options: a column of amounts for each in the investment table.
  cOption: { width: 118, alignItems: "flex-end" },
  // Room on the left, so two long names wrap instead of touching.
  optionHeadCell: { width: 118, paddingLeft: 12, textAlign: "right" },
  cellNote: { fontSize: 8.5, color: TEXT, marginTop: 2, textAlign: "right" },
  grandWide: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: BLACK,
  },
  grandWideLabel: {
    flex: 1,
    paddingLeft: 14,
    fontFamily: "Plex",
    fontSize: 8,
    color: "#ffffff",
  },
  grandWideValue: {
    width: 118,
    fontSize: 16,
    lineHeight: 1,
    color: "#ffffff",
    textAlign: "right",
  },
  totals: { alignItems: "flex-end", marginTop: 14 },
  grand: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: 260,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: BLACK,
  },
  grandLabel: { fontFamily: "Plex", fontSize: 8, color: "#ffffff" },
  grandValue: { fontSize: 16, lineHeight: 1, color: "#ffffff" },
  then: { fontSize: 9.5, color: TEXT, marginTop: 8, textAlign: "right" },
  proof: {
    marginTop: 4,
    padding: 18,
    borderRadius: 10,
    backgroundColor: BLACK,
    gap: 14,
  },
  proofQuote: { fontSize: 15, lineHeight: 1.3, color: "#ffffff" },
  proofBy: { fontSize: 9.5, color: "rgba(255,255,255,0.7)" },
  stats: { flexDirection: "row", gap: 8 },
  stat: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#1d1e20",
    gap: 4,
  },
  statValue: { fontSize: 16, lineHeight: 1, color: LIME },
  statLabel: {
    fontFamily: "Plex",
    fontSize: 7,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.7)",
  },
  next: {
    marginTop: 26,
    padding: 18,
    borderRadius: 10,
    backgroundColor: LIME,
    gap: 6,
  },
  nextTitle: { fontSize: 14, color: BLACK },
  nextText: { fontSize: 10.5, lineHeight: 1.55, color: BLACK },
  footer: {
    position: "absolute",
    left: 48,
    right: 48,
    bottom: 32,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: LIGHT2,
    paddingTop: 10,
  },
  footerText: { fontSize: 8.5, color: TEXT },
});

const money = (amount: number) =>
  `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

const fmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
/** A YYYY-MM-DD date, plus some days, as "October 22, 2026". */
function fmtDate(iso: string, plusDays = 0) {
  const [y, m, d] = iso.split("-").map(Number);
  return fmt.format(new Date(Date.UTC(y, m - 1, d + plusDays)));
}

// Nier Transportation's results, the same as the site's proof band.
const NIER = [
  { value: "$0", label: "Per-booking fees" },
  { value: "53", label: "Pages built for search" },
  { value: "+105%", label: "Organic traffic" },
  { value: "0", label: "Days offline at the switch" },
];

function Bullets({ items }: { items: string[] }) {
  return (
    <View style={styles.list}>
      {items.map((item, i) => (
        <View style={styles.item} key={i} wrap={false}>
          <View style={styles.dot} />
          <Text style={styles.itemText}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

/** The lime mark on the option that's recommended. */
function Recommended() {
  return (
    <View style={[styles.waived, { marginTop: 0 }]}>
      <Text style={styles.waivedText}>Recommended</Text>
    </View>
  );
}

/** One option's card: its name and its price. */
function OptionCard({
  option,
  label,
  picked,
  waived,
}: {
  option: ProposalOption;
  label: string;
  picked: boolean;
  waived: boolean;
}) {
  const monthly = option.monthly > 0;
  const fees: string[] = [];
  if (monthly && option.setup > 0 && !waived)
    fees.push(`${money(option.setup)} setup, one time`);
  if (monthly && option.trialDays > 0)
    fees.push(`Free for the first ${option.trialDays} days`);

  return (
    <View style={[styles.option, picked ? styles.optionPicked : {}]}>
      <View style={styles.optionHead}>
        <Text style={styles.mono}>{label}</Text>
        {picked && <Recommended />}
      </View>
      <Text style={styles.optionName}>{option.service}</Text>
      <View style={{ gap: 5 }}>
        <View style={styles.priceRow}>
          <Text style={styles.price}>
            {money(monthly ? option.monthly : waived ? 0 : option.setup)}
          </Text>
          <Text style={styles.per}>{monthly ? "a month" : "one time"}</Text>
        </View>
        {monthly && waived && (
          <Text style={styles.optionFee}>
            {option.setup > 0 && (
              <Text style={{ color: TEXT, textDecoration: "line-through" }}>
                {money(option.setup)}
              </Text>
            )}
            {option.setup > 0 ? " " : ""}$0 setup, waived
          </Text>
        )}
        {fees.map((fee) => (
          <Text style={styles.optionFee} key={fee}>
            {fee}
          </Text>
        ))}
      </View>
    </View>
  );
}

/** Both options' amounts, a column each, and what's due to start. */
function InvestmentForTwo({
  p,
  options,
}: {
  p: Proposal;
  options: [ProposalOption, ProposalOption];
}) {
  const anySetup = p.waiveSetup || options.some((o) => o.setup > 0);
  const anyMonthly = options.some((o) => o.monthly > 0);
  const allMonthly = options.every((o) => o.monthly > 0);
  const anyTrial = options.some((o) => o.monthly > 0 && o.trialDays > 0);
  const charges = options.map((o) =>
    o.monthly > 0 ? fmtDate(firstChargeDate(p.date, o.trialDays)) : "",
  );
  const starts = [...new Set(charges.filter(Boolean))];
  // One date in the sentence when it's the same for both; otherwise each
  // column carries its own.
  const oneStart = starts.length === 1 ? starts[0] : "";

  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.mono}>Investment</Text>
      <View style={styles.table}>
        <View style={styles.thead}>
          <Text style={[styles.mono, styles.cDesc]}>Item</Text>
          {options.map((o, i) => (
            <Text style={[styles.mono, styles.optionHeadCell]} key={i}>
              {o.service}
            </Text>
          ))}
        </View>

        {anySetup && (
          <View style={styles.trow}>
            <View style={styles.cDesc}>
              <Text style={styles.lineTitle}>
                {allMonthly ? "Setup" : anyMonthly ? "One-time fee" : "Project"}
              </Text>
              <Text style={styles.lineDetail}>
                {p.waiveSetup && p.waiveReason
                  ? `One time. Waived: ${p.waiveReason}.`
                  : allMonthly
                    ? "One time: the design, build and launch."
                    : anyMonthly
                      ? "One time, paid to start."
                      : "One time, for the project."}
              </Text>
            </View>
            {options.map((o, i) => (
              <View style={styles.cOption} key={i}>
                {p.waiveSetup ? (
                  <>
                    {o.setup > 0 && (
                      <Text style={styles.struck}>{money(o.setup)}</Text>
                    )}
                    <Text style={styles.amount}>$0</Text>
                    <View style={styles.waived}>
                      <Text style={styles.waivedText}>Waived</Text>
                    </View>
                  </>
                ) : (
                  <Text style={styles.amount}>{money(o.setup)}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {anyMonthly && (
          <View style={styles.trow}>
            <View style={styles.cDesc}>
              <Text style={styles.lineTitle}>Monthly plan</Text>
              <Text style={styles.lineDetail}>
                Charged automatically to your card on the 1st of every month.
                {anyTrial ? "" : " Month to month, no long-term contract."}
                {oneStart
                  ? ` For example, if we start today, your first monthly payment won't be due until ${oneStart}${allMonthly ? ", whichever option you choose" : ""}.`
                  : ""}
              </Text>
            </View>
            {options.map((o, i) => (
              <View style={styles.cOption} key={i}>
                <Text style={styles.amount}>
                  {o.monthly > 0 ? `${money(o.monthly)}/mo` : "None"}
                </Text>
                {o.monthly > 0 && o.trialDays > 0 && (
                  <Text style={styles.cellNote}>
                    after {o.trialDays} free days
                  </Text>
                )}
                {o.monthly > 0 && !oneStart && (
                  <Text style={styles.cellNote}>from {charges[i]}</Text>
                )}
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.grandWide}>
        <Text style={styles.grandWideLabel}>DUE TO START</Text>
        {options.map((o, i) => (
          <Text
            style={[
              styles.grandWideValue,
              i === options.length - 1 ? { paddingRight: 14, width: 132 } : {},
            ]}
            key={i}
          >
            {money(p.waiveSetup ? 0 : o.setup)}
          </Text>
        ))}
      </View>
    </View>
  );
}

function ProposalPdf({ p, logo }: { p: Proposal; logo: Buffer }) {
  const who = p.business || p.contactName;
  const first: ProposalOption = {
    plan: p.plan,
    service: p.service,
    summary: p.summary,
    setup: p.setup,
    monthly: p.monthly,
    trialDays: p.trialDays,
    included: p.included,
    timeline: p.timeline,
  };
  const options: [ProposalOption, ProposalOption] | null = p.second
    ? [first, p.second]
    : null;
  const picked =
    p.recommend === "first" ? 0 : p.recommend === "second" ? 1 : -1;
  const recommended = options && picked >= 0 ? options[picked as 0 | 1] : null;
  const included = lines(p.included);
  const terms = lines(p.terms);
  const setupDue = p.waiveSetup ? 0 : p.setup;
  // What's paid to start is the one-time fee alone (nothing when it's
  // waived); the first monthly charge comes on the next 1st.
  const dueToStart = setupDue;
  const firstCharge = fmtDate(firstChargeDate(p.date, p.trialDays));
  // A waived fee still gets its row, even when no amount was entered.
  const hasSetupLine = p.setup > 0 || p.waiveSetup;

  return (
    <Document
      title={`Proposal for ${who}`}
      author='Fonts & Footers'
      subject={
        p.second
          ? `${p.service} or ${p.second.service} for ${who}`
          : `${p.service} for ${who}`
      }
    >
      <Page size='LETTER' style={styles.page}>
        <View style={styles.header}>
          <View style={styles.brand}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- a PDF image, not an <img> */}
            <Image style={styles.logo} src={{ data: logo, format: "png" }} />
            <Text style={styles.brandName}>Fonts & Footers</Text>
          </View>
          <View style={styles.from}>
            <Text style={styles.fromLine}>Chris Ware, Founder</Text>
            <Text style={styles.fromLine}>Phoenix, Arizona</Text>
            <Text style={styles.fromLine}>{SUPPORT_EMAIL}</Text>
            <Text style={styles.fromLine}>fontsandfooters.com</Text>
          </View>
        </View>

        {/* A little tighter with two options, so their cards share the
            first page with the cover. */}
        <View style={[styles.titleBlock, options ? { marginTop: 28 } : {}]}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>Proposal</Text>
          </View>
          {/* The service on one line, the client on the next. */}
          <View>
            <Text style={styles.title}>
              {options ? "Two options for" : `${p.service} for`}
            </Text>
            <Text style={styles.title}>{who}</Text>
          </View>
        </View>

        <View style={styles.rule} />

        <View style={styles.facts}>
          <View style={[styles.fact, { flex: 1.4 }]}>
            <Text style={styles.mono}>Prepared for</Text>
            {p.contactName ? (
              <Text style={styles.factValue}>{p.contactName}</Text>
            ) : null}
            {p.business && p.business !== p.contactName ? (
              <Text style={styles.factValue}>{p.business}</Text>
            ) : null}
            {p.email ? <Text style={styles.fromLine}>{p.email}</Text> : null}
            {p.city ? <Text style={styles.fromLine}>{p.city}</Text> : null}
          </View>
          <View style={styles.fact}>
            <Text style={styles.mono}>Date</Text>
            <Text style={styles.factValue}>{fmtDate(p.date)}</Text>
          </View>
          <View style={styles.fact}>
            <Text style={styles.mono}>Valid until</Text>
            <Text style={styles.factValue}>
              {fmtDate(p.date, p.validDays)}
            </Text>
          </View>
        </View>

        <View style={styles.rule} />

        {p.note ? (
          <View style={styles.note}>
            <Text style={styles.noteText}>{p.note}</Text>
            <Text style={[styles.noteText, { color: TEXT }]}>
              Chris Ware, Fonts & Footers
            </Text>
          </View>
        ) : null}

        {/* Two options: side by side first, then each one's list. */}
        {options && (
          <View style={[styles.section, { marginTop: 20 }]} wrap={false}>
            <Text style={styles.mono}>Your options</Text>
            <View style={styles.options}>
              {options.map((option, i) => (
                <OptionCard
                  key={i}
                  option={option}
                  label={`Option ${i + 1}`}
                  picked={picked === i}
                  waived={p.waiveSetup}
                />
              ))}
            </View>
          </View>
        )}
        {recommended && p.recommendReason ? (
          <Text style={[styles.body, { marginTop: 12 }]}>
            <Text style={{ color: BLACK }}>
              My recommendation: {recommended.service}.
            </Text>{" "}
            {p.recommendReason}
          </Text>
        ) : null}

        {options?.map((option, i) => {
          const items = lines(option.included);
          if (items.length === 0 && !option.timeline) return null;
          // The heading stays with the start of its list, so it never
          // sits alone at a page's foot.
          return (
            <View style={styles.section} key={i}>
              <View style={{ gap: 10 }} wrap={false}>
                <View
                  style={[
                    styles.optionHead,
                    { justifyContent: "flex-start", gap: 8 },
                  ]}
                >
                  <Text style={styles.mono}>Option {i + 1}</Text>
                  {picked === i && <Recommended />}
                </View>
                <Text style={styles.h2}>{option.service}</Text>
                {option.summary ? (
                  <Text style={styles.body}>{option.summary}</Text>
                ) : null}
                {items.length > 0 && (
                  <>
                    <Text style={[styles.mono, { marginTop: 6 }]}>
                      What&apos;s included
                    </Text>
                    <Bullets items={items.slice(0, 3)} />
                  </>
                )}
              </View>
              {items.length > 3 && (
                <View style={{ marginTop: -3 }}>
                  <Bullets items={items.slice(3)} />
                </View>
              )}
              {option.timeline ? (
                <View wrap={false}>
                  <Text style={[styles.mono, { marginTop: 6 }]}>Timeline</Text>
                  <Text style={[styles.body, { color: BLACK, marginTop: 4 }]}>
                    {option.timeline}
                  </Text>
                </View>
              ) : null}
            </View>
          );
        })}

        {!options && (p.summary || included.length > 0) && (
          <View style={styles.section}>
            <Text style={styles.mono}>The plan</Text>
            <Text style={styles.h2}>{p.service}</Text>
            {p.summary ? <Text style={styles.body}>{p.summary}</Text> : null}
            {included.length > 0 && (
              <>
                <Text style={[styles.mono, { marginTop: 6 }]}>
                  What&apos;s included
                </Text>
                <Bullets items={included} />
              </>
            )}
          </View>
        )}

        {!options && p.timeline ? (
          <View style={styles.section} wrap={false}>
            <Text style={styles.mono}>Timeline</Text>
            <Text style={[styles.body, { color: BLACK }]}>{p.timeline}</Text>
          </View>
        ) : null}

        {/* The investment. */}
        {options ? (
          <InvestmentForTwo p={p} options={options} />
        ) : (
          <View style={styles.section} wrap={false}>
            <Text style={styles.mono}>Investment</Text>
            <View style={styles.table}>
              <View style={styles.thead}>
                <Text style={[styles.mono, styles.cDesc]}>Item</Text>
                <Text style={[styles.mono, { width: 150, textAlign: "right" }]}>
                  Amount
                </Text>
              </View>

              {hasSetupLine && (
                <View style={styles.trow}>
                  <View style={styles.cDesc}>
                    <Text style={styles.lineTitle}>
                      {p.monthly > 0 ? "Setup" : p.service}
                    </Text>
                    <Text style={styles.lineDetail}>
                      {p.waiveSetup && p.waiveReason
                        ? `One time. Waived: ${p.waiveReason}.`
                        : p.monthly > 0
                          ? "One time: the design, build and launch."
                          : "One time, for the project."}
                    </Text>
                  </View>
                  <View style={styles.cAmount}>
                    {p.waiveSetup ? (
                      <>
                        {p.setup > 0 && (
                          <Text style={styles.struck}>{money(p.setup)}</Text>
                        )}
                        <Text style={styles.amount}>$0</Text>
                        <View style={styles.waived}>
                          <Text style={styles.waivedText}>Waived</Text>
                        </View>
                      </>
                    ) : (
                      <Text style={styles.amount}>{money(p.setup)}</Text>
                    )}
                  </View>
                </View>
              )}

              {p.monthly > 0 && (
                <View style={styles.trow}>
                  <View style={styles.cDesc}>
                    <Text style={styles.lineTitle}>{p.service}, monthly</Text>
                    <Text style={styles.lineDetail}>
                      {p.trialDays > 0
                        ? `Free for the first ${p.trialDays} days, then charged automatically to your card on the 1st of every month. For example, if we start today, your first monthly payment won't be due until ${firstCharge}.`
                        : `Charged automatically to your card on the 1st of every month. Month to month, no long-term contract. For example, if we start today, your first monthly payment won't be due until ${firstCharge}.`}
                    </Text>
                  </View>
                  <View style={styles.cAmount}>
                    <Text style={styles.amount}>{money(p.monthly)}/mo</Text>
                  </View>
                </View>
              )}
            </View>

            <View style={styles.totals}>
              <View style={styles.grand}>
                <Text style={styles.grandLabel}>DUE TO START</Text>
                <Text style={styles.grandValue}>{money(dueToStart)}</Text>
              </View>
              {p.monthly > 0 && (
                <Text style={styles.then}>
                  {p.trialDays > 0
                    ? `Then ${money(p.monthly)} a month after ${p.trialDays} free days, starting ${firstCharge}.`
                    : `Then ${money(p.monthly)} a month, starting ${firstCharge}.`}
                </Text>
              )}
            </View>
          </View>
        )}

        {p.caseStudy && (
          <View style={styles.section} wrap={false}>
            <Text style={styles.mono}>Proof</Text>
            <View style={styles.proof}>
              <Text style={styles.proofQuote}>
                &ldquo;It paid for itself in the first month.&rdquo;
              </Text>
              <Text style={styles.proofBy}>
                Barry LaNier, Owner, Nier Transportation · Phoenix · since 2004
              </Text>
              <View style={styles.stats}>
                {NIER.map((stat) => (
                  <View style={styles.stat} key={stat.label}>
                    <Text style={styles.statValue}>{stat.value}</Text>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.proofBy}>
                The full case study: fontsandfooters.com/projects/nier-transportation
              </Text>
            </View>
          </View>
        )}

        {terms.length > 0 && (
          // Kept whole, so the heading never sits alone at a page's foot.
          <View style={styles.section} wrap={false}>
            <Text style={styles.mono}>Key terms</Text>
            <View style={styles.list}>
              {terms.map((term, i) => (
                <View style={styles.item} key={i} wrap={false}>
                  <Text style={styles.num}>{String(i + 1).padStart(2, "0")}</Text>
                  <Text style={styles.itemText}>{term}</Text>
                </View>
              ))}
            </View>
            <Text style={[styles.body, { fontSize: 9, marginTop: 4 }]}>
              A summary. The signed agreement sets out the full terms.
            </Text>
          </View>
        )}

        {p.nextSteps ? (
          <View style={styles.next} wrap={false}>
            <Text style={styles.nextTitle}>Next step</Text>
            <Text style={styles.nextText}>{p.nextSteps}</Text>
            <Text style={[styles.nextText, { color: TEXT }]}>
              This proposal is valid until {fmtDate(p.date, p.validDays)}.
            </Text>
          </View>
        ) : null}

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            Fonts & Footers · 10105 E Via Linda Ste. 103, Scottsdale, AZ 85268 ·{" "}
            {SUPPORT_EMAIL}
          </Text>
          <Text style={styles.footerText}>Proposal</Text>
        </View>
      </Page>
    </Document>
  );
}

const fitAll = <T extends object>(fields: T): T =>
  Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [
      k,
      typeof v === "string" ? fit(v) : v,
    ]),
  ) as T;

/** Every piece of text, made safe for the fonts. */
function fitProposal(p: Proposal): Proposal {
  return { ...fitAll(p), second: p.second ? fitAll(p.second) : null };
}

/** The finished PDF, ready to download. */
export async function renderProposal(proposal: Proposal) {
  const logo = readFileSync(
    path.join(publicDir, "logos", "fnf_logo_black.png"),
  );
  return renderToBuffer(
    <ProposalPdf p={fitProposal(proposal)} logo={logo} />,
  );
}
