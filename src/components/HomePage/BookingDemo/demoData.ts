// Everything the booking demo on the home page shows: sample services,
// places, vehicles, add-ons and prices. All of it is made up for the demo.
// Nothing here is a real business, address or rate, and the demo never
// looks anything up or charges anyone.

export type ServiceKind = "toAirport" | "fromAirport" | "point" | "hourly";

export type DemoService = { id: string; name: string; kind: ServiceKind };

export const SERVICES: DemoService[] = [
  { id: "airport-dropoff", name: "Airport drop-off", kind: "toAirport" },
  { id: "airport-pickup", name: "Airport pickup", kind: "fromAirport" },
  { id: "point", name: "Point to point", kind: "point" },
  { id: "hourly", name: "Hourly chauffeur", kind: "hourly" },
];

// A spot on a made-up map, in miles east (x) and north (y) of downtown.
export type DemoPlace = { id: string; name: string; x: number; y: number };

export const PLACES: DemoPlace[] = [
  { id: "hotel", name: "Grand Hotel, Downtown", x: 0, y: 0 },
  { id: "convention", name: "Convention Center", x: 1.2, y: 0.8 },
  { id: "restaurant", name: "Riverside Restaurant", x: 3, y: -2 },
  { id: "home", name: "Home address, North Hills", x: -4, y: 9 },
  { id: "stadium", name: "Stadium, Gate A", x: 6, y: 3 },
];

export const AIRPORTS: DemoPlace[] = [
  { id: "t1", name: "City Airport, Terminal 1", x: 8, y: -6 },
  { id: "t2", name: "City Airport, Terminal 2", x: 8.4, y: -6.3 },
  { id: "private", name: "Private aviation terminal", x: 9, y: -5 },
];

/** For an hourly ride with no set destination. */
export const AS_DIRECTED = "as-directed";

export type DemoVehicle = {
  id: string;
  name: string;
  desc: string;
  capacity: number;
  luggage: number;
  baseCents: number;
  perMileCents: number;
  perHourCents: number;
  minHours: number;
};

export const VEHICLES: DemoVehicle[] = [
  {
    id: "sedan",
    name: "Luxury Sedan",
    desc: "A quiet ride for one to three.",
    capacity: 3,
    luggage: 3,
    baseCents: 3500,
    perMileCents: 300,
    perHourCents: 8500,
    minHours: 2,
  },
  {
    id: "suv",
    name: "Luxury SUV",
    desc: "Room for six and their bags.",
    capacity: 6,
    luggage: 6,
    baseCents: 5000,
    perMileCents: 375,
    perHourCents: 11000,
    minHours: 2,
  },
  {
    id: "van",
    name: "Executive Van",
    desc: "For groups of up to twelve.",
    capacity: 12,
    luggage: 12,
    baseCents: 9000,
    perMileCents: 500,
    perHourCents: 16000,
    minHours: 3,
  },
];

export type DemoAddon = {
  id: string;
  name: string;
  cents: number;
  /** Only offered on these kinds of ride (every kind if left out). */
  only?: ServiceKind[];
};

export const ADDONS: DemoAddon[] = [
  {
    id: "meet",
    name: "Meet & Greet inside the terminal",
    cents: 2500,
    only: ["fromAirport"],
  },
  { id: "seat", name: "Child seat", cents: 1500 },
];

/** The share of the total paid when booking, in the demo. */
export const DEPOSIT_SHARE = 0.25;

export const HOURS = [2, 3, 4, 5, 6, 8];

// Half-hour pickup times from 5:00 AM to 11:30 PM.
export const TIMES: string[] = Array.from({ length: 38 }, (_, i) => {
  const minutes = 5 * 60 + i * 30;
  const hour24 = Math.floor(minutes / 60);
  const hour = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const half = minutes % 60 === 0 ? "00" : "30";
  return `${hour}:${half} ${hour24 < 12 ? "AM" : "PM"}`;
});

export const placeById = (id: string) =>
  [...PLACES, ...AIRPORTS].find((place) => place.id === id) ?? null;

/** Road miles between two spots: the straight line, plus a quarter. */
export function milesBetween(a: DemoPlace, b: DemoPlace) {
  const straight = Math.hypot(a.x - b.x, a.y - b.y);
  return Math.max(1, Math.round(straight * 1.25 * 10) / 10);
}

export const minutesFor = (miles: number) => Math.round(miles * 2.1 + 4);

/** The fare for a vehicle, in cents, rounded to the dollar. */
export function fareCents(
  vehicle: DemoVehicle,
  ride: { kind: ServiceKind; miles: number; hours: number },
) {
  const raw =
    ride.kind === "hourly"
      ? vehicle.perHourCents * Math.max(ride.hours, vehicle.minHours)
      : vehicle.baseCents + vehicle.perMileCents * ride.miles;
  return Math.round(raw / 100) * 100;
}

export const usd = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

/** "2027-01-04" as "Mon, Jan 4". */
export function dayLabel(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** Today, or a number of days from today, as "2027-01-04" in local time. */
export function isoDay(daysFromToday = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
