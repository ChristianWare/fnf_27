"use client";

// The booking demo itself: a stand-in for the booking tool, with the same
// three steps as the real one (trip details, vehicle, confirm), a checklist
// beside it that fills in as you go, and, once the sample ride is booked,
// what the owner sees on their side.
//
// It's a demo through and through. The places, vehicles and prices are
// samples (demoData.ts), nothing is looked up, nothing is sent anywhere,
// and there's no card field to type into: the "card" is a sample one.

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import styles from "./DemoTool.module.css";
import Button from "@/components/shared/Button/Button";
import { celebrate } from "@/lib/celebrate";
import { useToast } from "@/components/Dashboard/Toast/Toast";
import DatePicker from "./DatePicker";
import {
  ADDONS,
  AIRPORTS,
  AS_DIRECTED,
  DEPOSIT_SHARE,
  HOURS,
  PLACES,
  SERVICES,
  TIMES,
  VEHICLES,
  dayLabel,
  fareCents,
  isoDay,
  milesBetween,
  minutesFor,
  placeById,
  usd,
  type ServiceKind,
} from "./demoData";

type Step = 1 | 2 | 3;

// Moving between steps: the old step fades out for this long, then the
// new one fades in while the box eases to its new height.
const LEAVE_MS = 200;
const SETTLE_MS = 550;

const TABS: { n: Step; label: string }[] = [
  { n: 1, label: "Trip details" },
  { n: 2, label: "Vehicle" },
  { n: 3, label: "Confirm" },
];

// Where a ride of each kind starts and ends until the visitor changes it.
const ROUTE_FOR: Record<ServiceKind, { pickup: string; dropoff: string }> = {
  toAirport: { pickup: "hotel", dropoff: "t1" },
  fromAirport: { pickup: "t1", dropoff: "hotel" },
  point: { pickup: "hotel", dropoff: "stadium" },
  hourly: { pickup: "hotel", dropoff: AS_DIRECTED },
};

const SAMPLE_RIDER = {
  name: "Jordan Sample",
  email: "rider@example.com",
  phone: "(555) 010-0199",
};

const noop = () => () => {};

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox='0 0 16 16' className={className} aria-hidden='true'>
      <path
        d='M3.5 8.5l3 3 6-7'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

// A number with a minus and a plus, for passengers and bags.
function Counter({
  id,
  value,
  min,
  max,
  onChange,
  what,
}: {
  id: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  what: string;
}) {
  return (
    <div className={styles.counter}>
      <button
        type='button'
        className={styles.counterBtn}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`One fewer ${what}`}
      >
        −
      </button>
      <output id={id} className={styles.counterValue} aria-live='polite'>
        {value}
      </output>
      <button
        type='button'
        className={styles.counterBtn}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`One more ${what}`}
      >
        +
      </button>
    </div>
  );
}

// Let the steps' box size itself again once a step change has finished.
function release(stage: HTMLElement) {
  stage.style.height = "";
  delete stage.dataset.moving;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.row}>
      <dt className={styles.rowLabel}>{label}</dt>
      <dd className={styles.rowValue}>{value}</dd>
    </div>
  );
}

export default function DemoTool() {
  const ids = useId();
  const toast = useToast();
  // The tool is drawn in the browser only: it opens on tomorrow's date,
  // and the server doesn't know what day it is where the visitor is.
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  const [step, setStep] = useState<Step>(1);
  const [phase, setPhase] = useState<"form" | "paying" | "booked">("form");
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [date, setDate] = useState(() => isoDay(1));
  const [time, setTime] = useState("9:00 AM");
  const [pickup, setPickup] = useState(ROUTE_FOR.toAirport.pickup);
  const [dropoff, setDropoff] = useState(ROUTE_FOR.toAirport.dropoff);
  const [hours, setHours] = useState(3);
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [vehicleId, setVehicleId] = useState("");
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [name, setName] = useState(SAMPLE_RIDER.name);
  const [email, setEmail] = useState(SAMPLE_RIDER.email);
  const [phone, setPhone] = useState(SAMPLE_RIDER.phone);
  const [notes, setNotes] = useState("");
  // The step whose "next" was pressed with something missing.
  const [tried, setTried] = useState<0 | Step>(0);

  // True for a moment while the step on show fades out.
  const [leaving, setLeaving] = useState(false);

  const toolRef = useRef<HTMLDivElement>(null);
  // The box the steps sit in, and the step inside it.
  const stageRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const payTimer = useRef<number | undefined>(undefined);
  const leaveTimer = useRef<number | undefined>(undefined);
  const settleTimer = useRef<number | undefined>(undefined);
  useEffect(
    () => () => {
      window.clearTimeout(payTimer.current);
      window.clearTimeout(leaveTimer.current);
      window.clearTimeout(settleTimer.current);
    },
    [],
  );

  // Swap what's on show without a hard cut: hold the box at its height,
  // fade the old step out, make the change, then (in the layout effect
  // below) ease the box to the new step's height as it fades in.
  const change = (apply: () => void, after?: () => void) => {
    const stage = stageRef.current;
    const inner = innerRef.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(leaveTimer.current);
    window.clearTimeout(settleTimer.current);
    if (!stage || !inner || calm) {
      if (stage) release(stage);
      setLeaving(false);
      apply();
      backToTop();
      after?.();
      return;
    }
    stage.style.height = `${inner.offsetHeight}px`;
    stage.dataset.moving = "true";
    setLeaving(true);
    leaveTimer.current = window.setTimeout(() => {
      apply();
      setLeaving(false);
      backToTop();
      after?.();
      // A backstop: the layout effect below normally takes this over.
      settleTimer.current = window.setTimeout(() => release(stage), SETTLE_MS);
    }, LEAVE_MS);
  };

  // After a step changes, bring the top of the tool back into view if it
  // has scrolled off the top (the buttons are at the bottom of each step).
  const backToTop = () => {
    requestAnimationFrame(() => {
      const tool = toolRef.current;
      if (!tool || tool.getBoundingClientRect().top >= 0) return;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
      tool.scrollIntoView({
        block: "start",
        behavior: calm.matches ? "auto" : "smooth",
      });
    });
  };

  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  const kind = service.kind;
  const hourly = kind === "hourly";
  const pickupList = kind === "fromAirport" ? AIRPORTS : PLACES;
  const dropoffList = kind === "toAirport" ? AIRPORTS : PLACES;
  const pickupPlace = placeById(pickup);
  const dropoffPlace = placeById(dropoff);
  const asDirected = hourly && dropoff === AS_DIRECTED;

  const miles =
    !hourly && pickupPlace && dropoffPlace
      ? milesBetween(pickupPlace, dropoffPlace)
      : 0;

  const fits = VEHICLES.filter((v) => v.capacity >= passengers);
  const vehicle = fits.find((v) => v.id === vehicleId) ?? null;
  const offered = ADDONS.filter((a) => !a.only || a.only.includes(kind));
  const chosenAddons = offered.filter((a) => addonIds.includes(a.id));

  const rideCents = vehicle ? fareCents(vehicle, { kind, miles, hours }) : 0;
  const addonsCents = chosenAddons.reduce((sum, a) => sum + a.cents, 0);
  const totalCents = rideCents + addonsCents;
  const depositCents = Math.round(totalCents * DEPOSIT_SHARE);
  const balanceCents = totalCents - depositCents;

  const when = date ? `${dayLabel(date)}, ${time}` : "";
  const dropoffName = asDirected ? "As directed" : (dropoffPlace?.name ?? "");

  // What's missing, step by step.
  const tripError = !date
    ? "Choose a pickup date."
    : date < isoDay(0)
      ? "Choose a date from today on."
      : pickup === dropoff
        ? "Pickup and dropoff can't be the same place."
        : "";
  const contactError = !name.trim()
    ? "Add the rider's name."
    : !/^\S+@\S+\.\S+$/.test(email.trim())
      ? "Add a valid email address."
      : phone.replace(/\D/g, "").length < 10
        ? "Add a 10-digit phone number."
        : "";

  const chooseService = (id: string) => {
    const next = SERVICES.find((s) => s.id === id) ?? SERVICES[0];
    setServiceId(next.id);
    setPickup(ROUTE_FOR[next.kind].pickup);
    setDropoff(ROUTE_FOR[next.kind].dropoff);
    setVehicleId("");
    setTried(0);
  };

  const goTo = (next: Step) => {
    if (leaving) return;
    setTried(0);
    change(() => setStep(next));
  };

  const nextFromTrip = () => (tripError ? setTried(1) : goTo(2));
  const nextFromVehicle = () => (vehicle ? goTo(3) : setTried(2));

  const pay = () => {
    if (contactError) {
      setTried(3);
      return;
    }
    setTried(0);
    setPhase("paying");
    payTimer.current = window.setTimeout(() => {
      change(
        () => setPhase("booked"),
        () => {
          void celebrate();
          // The same toast the dashboard uses, bottom right. It only shows
          // where a ToastProvider is around the tool (BookingDemo has one).
          toast("Sample ride booked!", {
            detail: "This is a demo. Nothing was booked or charged.",
          });
        },
      );
    }, 1400);
  };

  const resetAll = () => {
    setStep(1);
    setPhase("form");
    setServiceId(SERVICES[0].id);
    setDate(isoDay(1));
    setTime("9:00 AM");
    setPickup(ROUTE_FOR.toAirport.pickup);
    setDropoff(ROUTE_FOR.toAirport.dropoff);
    setHours(3);
    setPassengers(2);
    setLuggage(2);
    setVehicleId("");
    setAddonIds([]);
    setName(SAMPLE_RIDER.name);
    setEmail(SAMPLE_RIDER.email);
    setPhone(SAMPLE_RIDER.phone);
    setNotes("");
    setTried(0);
  };

  const startOver = () => {
    if (leaving) return;
    change(resetAll);
  };

  // The checklist beside the wizard, grouped by step like the real tool's.
  const checklist = [
    {
      n: 1 as Step,
      items: [
        { label: "Service type", value: service.name, done: true },
        { label: "Date & time", value: when, done: Boolean(date) },
        {
          label: "Passengers & luggage",
          value: `${passengers} ${passengers === 1 ? "passenger" : "passengers"}, ${luggage} ${luggage === 1 ? "bag" : "bags"}`,
          done: true,
        },
        {
          label: "Pickup location",
          value: pickupPlace?.name ?? "",
          done: Boolean(pickupPlace),
        },
        {
          label: "Dropoff location",
          value: dropoffName,
          done: Boolean(dropoffName) && pickup !== dropoff,
        },
      ],
    },
    {
      n: 2 as Step,
      items: [
        {
          label: "Vehicle",
          value: vehicle ? `${vehicle.name}, ${usd(rideCents)}` : "",
          hint: "Choose a vehicle category",
          done: Boolean(vehicle),
        },
      ],
    },
    {
      n: 3 as Step,
      items: [
        {
          label: "Contact info",
          value: step === 3 && !contactError ? name.trim() : "",
          hint: "Provide your contact details",
          done: step === 3 && !contactError,
        },
      ],
    },
  ];
  const all = checklist.flatMap((group) => group.items);
  const doneCount = all.filter((item) => item.done).length;

  // Once a new step is in, ease the box from the old step's height to the
  // new one's, then let it size itself again.
  const onShow = phase === "booked" ? "booked" : step;
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const inner = innerRef.current;
    if (!stage || !inner || !stage.style.height) return;
    stage.style.height = `${inner.offsetHeight}px`;
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => release(stage), SETTLE_MS);
  }, [onShow]);

  if (!mounted) {
    return (
      <div className={styles.tool} aria-hidden='true'>
        <div className={`${styles.wizard} ${styles.waiting}`} />
        <div className={`${styles.side} ${styles.waiting}`} />
      </div>
    );
  }

  const booked = phase === "booked";

  return (
    <div ref={toolRef} className={styles.tool}>
      {/* ── The rider's side: the wizard ── */}
      <div className={styles.wizard}>
        <div className={styles.wizardHead}>
          <p className={styles.wizardTitle}>Book a ride</p>
          <span className={styles.tag}>Demo</span>
        </div>

        <ol className={styles.tabs}>
          {TABS.map((tab) => {
            const current = !booked && tab.n === step;
            const done = booked || tab.n < step;
            const clickable = done && phase === "form";
            return (
              <li key={tab.n}>
                <button
                  type='button'
                  className={`${styles.tab} ${current ? styles.tabOn : ""} ${done ? styles.tabDone : ""}`}
                  aria-current={current ? "step" : undefined}
                  disabled={!clickable}
                  onClick={() => goTo(tab.n)}
                >
                  <span className={styles.tabNum}>
                    {done ? <Check className={styles.tabCheck} /> : tab.n}
                  </span>
                  <span className={styles.tabLabel}>{tab.label}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div ref={stageRef} className={styles.stage}>
          <div
            ref={innerRef}
            className={`${styles.stageInner} ${leaving ? styles.leaving : ""}`}
          >
            {/* STEP 1 */}
            {!booked && step === 1 && (
              <div className={styles.pane}>
                <div className={styles.paneHead}>
                  <h3 className={`${styles.paneTitle} h5`}>1. Trip details</h3>
                  <p className={styles.paneNote}>
                    Please provide the details for your trip below
                  </p>
                </div>

                <div className={styles.group}>
                  <label className={styles.label} htmlFor={`${ids}-service`}>
                    Service
                  </label>
                  <div className={styles.field}>
                    <select
                      id={`${ids}-service`}
                      className={styles.input}
                      value={serviceId}
                      onChange={(e) => chooseService(e.target.value)}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {hourly && (
                  <div className={styles.group}>
                    <label className={styles.label} htmlFor={`${ids}-hours`}>
                      Hours
                    </label>
                    <div className={styles.field}>
                      <select
                        id={`${ids}-hours`}
                        className={styles.input}
                        value={hours}
                        onChange={(e) => setHours(Number(e.target.value))}
                      >
                        {HOURS.map((h) => (
                          <option key={h} value={h}>
                            {h} hours
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className={styles.hint}>
                      Vehicle minimum applies after you choose a vehicle
                    </p>
                  </div>
                )}

                <div className={styles.group}>
                  <span className={styles.label} id={`${ids}-when`}>
                    Pickup date &amp; time
                  </span>
                  <div
                    className={`${styles.pair} ${styles.when}`}
                    aria-labelledby={`${ids}-when`}
                  >
                    <div className={styles.field}>
                      <DatePicker
                        label='Pickup date'
                        value={date}
                        min={isoDay(0)}
                        max={isoDay(365)}
                        onChange={setDate}
                      />
                    </div>
                    <div className={styles.field}>
                      <select
                        className={styles.input}
                        aria-label='Pickup time'
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                      >
                        {TIMES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className={styles.group}>
                  <label className={styles.label} htmlFor={`${ids}-pickup`}>
                    {kind === "fromAirport" ? "Pickup airport" : "Pickup"}
                  </label>
                  <div className={styles.field}>
                    <select
                      id={`${ids}-pickup`}
                      className={styles.input}
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                    >
                      {pickupList.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.group}>
                  <label className={styles.label} htmlFor={`${ids}-dropoff`}>
                    {kind === "toAirport" ? "Dropoff airport" : "Dropoff"}
                  </label>
                  <div className={styles.field}>
                    <select
                      id={`${ids}-dropoff`}
                      className={styles.input}
                      value={dropoff}
                      onChange={(e) => setDropoff(e.target.value)}
                    >
                      {hourly && (
                        <option value={AS_DIRECTED}>As directed</option>
                      )}
                      {dropoffList.map((place) => (
                        <option key={place.id} value={place.id}>
                          {place.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {miles > 0 && !tripError && (
                    <p className={styles.hint}>
                      About {miles} miles, {minutesFor(miles)} minutes (sample
                      route)
                    </p>
                  )}
                </div>

                <div className={styles.pair}>
                  <div className={styles.group}>
                    <label className={styles.label} htmlFor={`${ids}-pax`}>
                      Passengers
                    </label>
                    <Counter
                      id={`${ids}-pax`}
                      value={passengers}
                      min={1}
                      max={12}
                      onChange={setPassengers}
                      what='passenger'
                    />
                  </div>
                  <div className={styles.group}>
                    <label className={styles.label} htmlFor={`${ids}-bags`}>
                      Luggage
                    </label>
                    <Counter
                      id={`${ids}-bags`}
                      value={luggage}
                      min={0}
                      max={12}
                      onChange={setLuggage}
                      what='bag'
                    />
                  </div>
                </div>

                {tried === 1 && tripError && (
                  <p className={styles.error} role='alert'>
                    {tripError}
                  </p>
                )}

                <div className={styles.actions}>
                  <Button
                    btnType='black'
                    text='Next: Choose vehicle'
                    arrow
                    onClick={nextFromTrip}
                  />
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {!booked && step === 2 && (
              <div className={styles.pane}>
                <div className={styles.paneHead}>
                  <h3 className={`${styles.paneTitle} h5`}>
                    2. Choose a vehicle
                  </h3>
                  <p className={styles.paneNote}>Choose a vehicle category</p>
                </div>

                <div className={styles.group}>
                  <span className={styles.label}>Vehicle category</span>
                  <div className={styles.vehicles}>
                    {fits.map((v) => {
                      const selected = v.id === vehicleId;
                      return (
                        <button
                          type='button'
                          key={v.id}
                          className={`${styles.vehicle} ${selected ? styles.vehicleOn : ""}`}
                          aria-pressed={selected}
                          onClick={() => {
                            setVehicleId(v.id);
                            setTried(0);
                          }}
                        >
                          <span className={styles.vehicleTop}>
                            <span className={styles.vehicleName}>{v.name}</span>
                            <span className={styles.vehiclePrice}>
                              {usd(fareCents(v, { kind, miles, hours }))}
                            </span>
                          </span>
                          <span className={styles.vehicleFacts}>
                            Capacity: {v.capacity} • Luggage: {v.luggage}
                            {hourly ? ` • Min hours: ${v.minHours}` : ""}
                            {hourly
                              ? ` • Billable hours: ${Math.max(hours, v.minHours)}`
                              : ""}
                          </span>
                          <span className={styles.vehicleDesc}>{v.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {tried === 2 && !vehicle && (
                  <p className={styles.error} role='alert'>
                    Choose a vehicle to continue.
                  </p>
                )}

                <div className={styles.actions}>
                  <Button btnType='gray' text='Back' onClick={() => goTo(1)} />
                  <Button
                    btnType='black'
                    text='Next: Confirm'
                    arrow
                    onClick={nextFromVehicle}
                  />
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {!booked && step === 3 && vehicle && (
              <div className={styles.pane}>
                <div className={styles.paneHead}>
                  <h3 className={`${styles.paneTitle} h5`}>3. Confirm</h3>
                  <p className={styles.paneNote}>Overview</p>
                </div>

                <dl className={styles.rows}>
                  <Row label='Service' value={service.name} />
                  <Row label='Pickup time' value={when} />
                  <Row label='Passengers' value={String(passengers)} />
                  <Row label='Luggage' value={String(luggage)} />
                  <Row label='Pickup' value={pickupPlace?.name ?? ""} />
                  <Row label='Dropoff' value={dropoffName} />
                  {hourly && (
                    <Row
                      label='Billable hours (min applied)'
                      value={String(Math.max(hours, vehicle.minHours))}
                    />
                  )}
                  <Row label='Vehicle' value={vehicle.name} />
                </dl>

                {offered.length > 0 && (
                  <div className={styles.group}>
                    <span className={styles.label}>Add to your ride</span>
                    <div className={styles.addons}>
                      {offered.map((addon) => (
                        <label className={styles.addon} key={addon.id}>
                          <input
                            type='checkbox'
                            className={styles.addonBox}
                            checked={addonIds.includes(addon.id)}
                            onChange={(e) =>
                              setAddonIds((list) =>
                                e.target.checked
                                  ? [...list, addon.id]
                                  : list.filter((id) => id !== addon.id),
                              )
                            }
                          />
                          <span className={styles.addonName}>{addon.name}</span>
                          <span className={styles.addonPrice}>
                            + {usd(addon.cents)}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className={styles.group}>
                  <label className={styles.label} htmlFor={`${ids}-name`}>
                    Full name
                  </label>
                  <div className={styles.field}>
                    <input
                      id={`${ids}-name`}
                      className={styles.input}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder='Your name'
                      autoComplete='off'
                    />
                  </div>
                </div>

                <div className={styles.pair}>
                  <div className={styles.group}>
                    <label className={styles.label} htmlFor={`${ids}-email`}>
                      Email
                    </label>
                    <div className={styles.field}>
                      <input
                        id={`${ids}-email`}
                        type='email'
                        className={styles.input}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder='you@email.com'
                        autoComplete='off'
                      />
                    </div>
                  </div>
                  <div className={styles.group}>
                    <label className={styles.label} htmlFor={`${ids}-phone`}>
                      Phone
                    </label>
                    <div className={styles.field}>
                      <input
                        id={`${ids}-phone`}
                        type='tel'
                        className={styles.input}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder='(555) 010-0199'
                        autoComplete='off'
                      />
                    </div>
                  </div>
                </div>
                <p className={styles.hint}>
                  A sample rider is filled in. Nothing you type here is sent
                  anywhere.
                </p>

                <div className={styles.group}>
                  <label className={styles.label} htmlFor={`${ids}-notes`}>
                    Special requests (optional)
                  </label>
                  <div className={styles.field}>
                    <textarea
                      id={`${ids}-notes`}
                      className={`${styles.input} ${styles.textarea}`}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder='Wheelchair needs, notes for your chauffeur, anything we should know...'
                    />
                  </div>
                </div>

                <dl className={`${styles.rows} ${styles.totals}`}>
                  <Row label='Ride' value={usd(rideCents)} />
                  {chosenAddons.map((addon) => (
                    <Row
                      key={addon.id}
                      label={addon.name}
                      value={usd(addon.cents)}
                    />
                  ))}
                  <Row label='Total' value={usd(totalCents)} />
                  <Row label='Deposit due now' value={usd(depositCents)} />
                  <Row
                    label='Balance after the ride'
                    value={usd(balanceCents)}
                  />
                </dl>

                {/* Not a card field: nobody should type a real card into a demo. */}
                <div className={styles.card}>
                  <span className={styles.cardChip} aria-hidden='true' />
                  <span className={styles.cardText}>
                    <span className={styles.cardName}>
                      Sample card ending 4242
                    </span>
                    <span className={styles.cardNote}>
                      No card is needed or charged in this demo
                    </span>
                  </span>
                </div>

                {tried === 3 && contactError && (
                  <p className={styles.error} role='alert'>
                    {contactError}
                  </p>
                )}

                <div className={styles.actions}>
                  <Button
                    btnType='gray'
                    text='Back'
                    disabled={phase === "paying"}
                    onClick={() => goTo(2)}
                  />
                  <Button
                    btnType='green'
                    text={
                      phase === "paying"
                        ? "Booking…"
                        : `Pay ${usd(depositCents)} deposit and book`
                    }
                    disabled={phase === "paying"}
                    onClick={pay}
                  />
                </div>
              </div>
            )}

            {/* BOOKED: what the rider sees */}
            {booked && vehicle && (
              <div className={styles.pane} role='status'>
                <div className={styles.doneHead}>
                  <span className={styles.doneMark}>
                    <Check className={styles.doneCheck} />
                  </span>
                  <h3 className={`${styles.paneTitle} h5`}>
                    You&apos;re booked
                  </h3>
                  <p className={styles.paneNote}>
                    In the real tool, a confirmation goes to {email.trim()} and
                    a reminder follows before the ride.
                  </p>
                </div>

                <dl className={styles.rows}>
                  <Row label='Pickup time' value={when} />
                  <Row label='Pickup' value={pickupPlace?.name ?? ""} />
                  <Row label='Dropoff' value={dropoffName} />
                  <Row label='Vehicle' value={vehicle.name} />
                  <Row label='Deposit paid' value={usd(depositCents)} />
                  <Row
                    label='Balance after the ride'
                    value={usd(balanceCents)}
                  />
                </dl>

                <p className={styles.below}>
                  Scroll down to see what lands on your side.
                </p>

                <div className={styles.actions}>
                  <Button
                    btnType='gray'
                    text='Book another sample ride'
                    onClick={startOver}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Beside it: the checklist, then the owner's side ── */}
      {!booked ? (
        <aside className={styles.side} aria-label='Your trip so far'>
          <div className={styles.sideHead}>
            <p className={styles.sideTitle}>Your trip</p>
            <p className={styles.sideCount}>
              {doneCount} of {all.length} complete
            </p>
          </div>
          <div className={styles.bar} aria-hidden='true'>
            <span
              className={styles.barFill}
              style={{ width: `${(doneCount / all.length) * 100}%` }}
            />
          </div>

          {checklist.map((group) => (
            <div className={styles.checkGroup} key={group.n}>
              <p className={styles.checkStep}>
                {group.n}. {TABS[group.n - 1].label}
                {group.n === step && (
                  <span className={styles.current}>Current</span>
                )}
              </p>
              <ul className={styles.checks}>
                {group.items.map((item) => (
                  <li className={styles.check} key={item.label}>
                    <span
                      className={`${styles.checkMark} ${item.done ? styles.checkMarkOn : ""}`}
                    >
                      <Check className={styles.checkIcon} />
                    </span>
                    <span className={styles.checkWords}>
                      <span className={styles.checkLabel}>{item.label}</span>
                      <span className={styles.checkValue}>
                        {item.done && item.value
                          ? item.value
                          : "hint" in item
                            ? item.hint
                            : "Not set yet"}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      ) : (
        vehicle && (
          <aside className={`${styles.side} ${styles.owner}`} role='status'>
            <div className={styles.sideHead}>
              <p className={styles.sideTitle}>On your side</p>
              <p className={styles.sideCount}>What the owner sees</p>
            </div>

            {/* The alert. */}
            <div className={styles.alert}>
              <p className={styles.alertTag}>
                <span className={styles.alertDot} aria-hidden='true' />
                New booking
              </p>
              <p className={styles.alertTitle}>
                {name.trim()} booked {service.name.toLowerCase()}
              </p>
              <dl className={styles.alertRows}>
                <Row label='When' value={when} />
                <Row
                  label='Route'
                  value={`${pickupPlace?.name ?? ""} to ${dropoffName}`}
                />
                <Row
                  label='Ride'
                  value={`${vehicle.name}, ${passengers} ${passengers === 1 ? "passenger" : "passengers"}`}
                />
                <Row label='Phone' value={phone.trim()} />
                {notes.trim() && <Row label='Requests' value={notes.trim()} />}
              </dl>
            </div>

            {/* The money. */}
            <div className={styles.money}>
              <div className={styles.moneyCell}>
                <span className={styles.moneyLabel}>Deposit paid</span>
                <span className={styles.moneyValue}>{usd(depositCents)}</span>
              </div>
              <div className={styles.moneyCell}>
                <span className={styles.moneyLabel}>Balance due</span>
                <span className={styles.moneyValue}>{usd(balanceCents)}</span>
              </div>
            </div>
            <p className={styles.ownerNote}>
              Card payments go to your own Stripe account. We take nothing per
              ride.
            </p>

            {/* The calendar. */}
            <div className={styles.calendar}>
              <span className={styles.calendarDay}>{dayLabel(date)}</span>
              <span className={styles.calendarRide}>
                {time} · {service.name}
              </span>
              <span className={styles.calendarNew}>New</span>
            </div>
          </aside>
        )
      )}
    </div>
  );
}
