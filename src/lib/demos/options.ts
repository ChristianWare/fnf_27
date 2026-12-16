// Previews (the demo sites made for a prospect): the markets to pick from
// when making one, and the photos each starts with. Safe anywhere.
//
// The markets match the demo platform's (fnf-demos, src/markets/): each
// brings its airports, areas, wording and home page video. A preview only
// chooses the market and whether to swap in the prospect's own two photos.

export type DemoAirport = {
  code: string;
  name: string;
  kind: "commercial" | "private" | "tours";
};

export type DemoMarket = {
  /** The demo platform's market id (its DEMO_MARKET). */
  id: string;
  city: string;
  state: string;
  timeZone: string;
  airports: DemoAirport[];
  /** The neighborhoods and suburbs the site names. */
  areas: string[];
  /** Other states whose prospects this market fits (DC's suburbs). */
  alsoStates?: string[];
  /** How it's named, when "<city>, <state>" doesn't read right. */
  label?: string;
};

/** The site designs a preview can use. The ids match the demo platform's
 *  (fnf-demos, src/designs/). */
export const DEMO_DESIGNS = [
  {
    id: "classic",
    label: "Classic",
    text: "The original look: dark navy and red, bold sans-serif headings.",
  },
  {
    id: "rose",
    label: "Rosé",
    text: "Soft and elegant: cream, plum and blush, serif headings. Only the home page hero is new so far; the rest of the site follows.",
  },
] as const;

export type DemoDesignId = (typeof DEMO_DESIGNS)[number]["id"];

/** "Phoenix, AZ", or the label when there is one. */
export const marketLabel = (m: DemoMarket) => m.label ?? `${m.city}, ${m.state}`;

export const DEMO_MARKETS: DemoMarket[] = [
  {
    id: "phoenix",
    city: "Phoenix",
    state: "AZ",
    timeZone: "Arizona",
    airports: [
      { code: "PHX", name: "Sky Harbor", kind: "commercial" },
      { code: "AZA", name: "Mesa Gateway", kind: "commercial" },
      { code: "SDL", name: "Scottsdale", kind: "private" },
      { code: "DVT", name: "Deer Valley", kind: "private" },
    ],
    areas: [
      "Downtown Phoenix",
      "Scottsdale",
      "Tempe",
      "Mesa",
      "Chandler",
      "Paradise Valley",
      "Glendale",
    ],
  },
  {
    id: "las-vegas",
    city: "Las Vegas",
    state: "NV",
    timeZone: "Pacific",
    airports: [
      { code: "LAS", name: "Harry Reid International", kind: "commercial" },
      { code: "HND", name: "Henderson Executive", kind: "private" },
      { code: "VGT", name: "North Las Vegas", kind: "private" },
      { code: "BLD", name: "Boulder City", kind: "tours" },
    ],
    areas: [
      "The Strip",
      "Downtown",
      "Henderson",
      "Summerlin",
      "North Las Vegas",
      "Boulder City",
      "Lake Las Vegas",
    ],
  },
  {
    id: "los-angeles",
    city: "Los Angeles",
    state: "CA",
    timeZone: "Pacific",
    airports: [
      { code: "LAX", name: "Los Angeles International", kind: "commercial" },
      { code: "BUR", name: "Hollywood Burbank", kind: "commercial" },
      { code: "LGB", name: "Long Beach", kind: "commercial" },
      { code: "VNY", name: "Van Nuys", kind: "private" },
    ],
    areas: [
      "Beverly Hills",
      "Santa Monica",
      "Hollywood",
      "Downtown",
      "Pasadena",
      "Burbank",
      "Malibu",
    ],
  },
  {
    id: "atlanta",
    city: "Atlanta",
    state: "GA",
    timeZone: "Eastern",
    airports: [
      { code: "ATL", name: "Hartsfield-Jackson", kind: "commercial" },
      { code: "PDK", name: "Peachtree-DeKalb", kind: "private" },
      { code: "FTY", name: "Fulton County", kind: "private" },
    ],
    areas: ["Buckhead", "Midtown", "Downtown", "Alpharetta", "Sandy Springs", "Decatur", "The Battery Atlanta"],
  },
  {
    id: "new-york",
    city: "New York",
    state: "NY",
    timeZone: "Eastern",
    airports: [
      { code: "JFK", name: "JFK", kind: "commercial" },
      { code: "LGA", name: "LaGuardia", kind: "commercial" },
      { code: "EWR", name: "Newark", kind: "commercial" },
      { code: "TEB", name: "Teterboro", kind: "private" },
    ],
    areas: [
      "Midtown",
      "Upper East Side",
      "Downtown Manhattan",
      "Brooklyn",
      "Queens",
      "Westchester",
      "Jersey City & Hoboken",
    ],
    alsoStates: ["NJ", "CT"],
  },
  {
    id: "chicago",
    city: "Chicago",
    state: "IL",
    timeZone: "Central",
    airports: [
      { code: "ORD", name: "O'Hare", kind: "commercial" },
      { code: "MDW", name: "Midway", kind: "commercial" },
      { code: "PWK", name: "Chicago Executive", kind: "private" },
    ],
    areas: [
      "Magnificent Mile",
      "The Loop",
      "Gold Coast",
      "West Loop",
      "Lincoln Park",
      "Evanston",
      "Oak Brook",
    ],
  },
  {
    id: "miami",
    city: "Miami",
    state: "FL",
    timeZone: "Eastern",
    airports: [
      { code: "MIA", name: "Miami International", kind: "commercial" },
      { code: "FLL", name: "Fort Lauderdale", kind: "commercial" },
      { code: "OPF", name: "Opa-locka Executive", kind: "private" },
      { code: "TMB", name: "Miami Executive", kind: "private" },
    ],
    areas: [
      "South Beach",
      "Brickell",
      "Wynwood",
      "Coral Gables",
      "Bal Harbour",
      "Fort Lauderdale",
      "Palm Beach",
    ],
  },
  {
    id: "houston",
    city: "Houston",
    state: "TX",
    timeZone: "Central",
    airports: [
      { code: "IAH", name: "Bush Intercontinental", kind: "commercial" },
      { code: "HOU", name: "Hobby", kind: "commercial" },
      { code: "SGR", name: "Sugar Land", kind: "private" },
    ],
    areas: [
      "The Galleria",
      "Downtown",
      "River Oaks",
      "Texas Medical Center",
      "The Woodlands",
      "Sugar Land",
      "Katy",
    ],
  },
  {
    id: "detroit",
    city: "Detroit",
    state: "MI",
    timeZone: "Eastern",
    airports: [
      { code: "DTW", name: "Detroit Metro", kind: "commercial" },
      { code: "PTK", name: "Oakland County", kind: "private" },
      { code: "YIP", name: "Willow Run", kind: "private" },
    ],
    areas: [
      "Downtown",
      "Birmingham",
      "Bloomfield Hills",
      "West Bloomfield",
      "Troy",
      "Ann Arbor",
      "Grosse Pointe",
    ],
  },
];

/** Small copies of the two photos every preview starts with: the round
 *  photo in the home page's about section, under the hero, and the photo
 *  beside the numbers in the About page's Our Story. */
export const DEMO_HOME_THUMB = "/demos/home-photo.jpg";
export const DEMO_ABOUT_THUMB = "/demos/about-photo.jpg";

/** The market that fits a prospect's state, else Phoenix. */
export function marketFor(state: string): DemoMarket {
  const st = state.trim().toUpperCase();
  return DEMO_MARKETS.find((m) => m.state === st || m.alsoStates?.includes(st)) ?? DEMO_MARKETS[0];
}

export const DEMO_DAYS = [14, 30, 45] as const;

export const DEMO_DOMAIN = "demo.fontsandfooters.com";

/** "Desert Star Limousine" → "desert-star-limousine" */
export function demoSlug(business: string) {
  return (
    business
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40)
      .replace(/-+$/, "") || "preview"
  );
}

export const demoUrl = (slug: string) => `https://${slug}.${DEMO_DOMAIN}`;
