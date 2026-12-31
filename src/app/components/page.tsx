// /components: every component in src/components on one page, grouped by
// the folder it's in, each under a label with its name, its file and the
// pages that use it. It's for finding what's there and what's gone unused.
//
// Not for visitors. On the live site only a signed-in admin can open it
// (anyone else goes to the login page); on your own computer and on
// previews it just opens. Search engines are told to skip it, it's left
// out of the sitemap and nothing links to it.
//
// The list and "used on" come from _showcase/index.json. After adding,
// removing or switching off a component, refresh it: npm run components

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Nav from "@/components/shared/Nav/Nav";
import { requireAdmin } from "@/lib/auth/dal";
import { IS_LIVE } from "@/lib/server/email";
import Boundary from "./_showcase/Boundary";
import { demos, type Demo } from "./_showcase/demos";
import { icons } from "./_showcase/icons";
import index from "./_showcase/index.json";
import styles from "./_showcase/showcase.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Components",
  robots: { index: false, follow: false },
};

type Item = {
  file: string;
  folder: string;
  name: string;
  parts: string[];
  client: boolean;
  usedOn: string[];
  inside: string[];
};

const items = index.components as Item[];

// Section names, in the order they're shown. A folder that isn't listed
// goes after these, under its own name.
const SECTIONS: [key: string, title: string][] = [
  ["HomePage", "Home"],
  ["AboutPage", "About"],
  ["ServicesPage", "Services"],
  ["WebsitesPage", "Websites"],
  ["BookingPage", "Booking software"],
  ["LeadsPage", "Leads"],
  ["PricingPage", "Pricing"],
  ["AuditPage", "Audit"],
  ["ProjectsPage", "Projects"],
  ["ProjectPage", "Project"],
  ["JournalPage", "Journal"],
  ["ContactPage", "Contact"],
  ["LegalPage", "Legal"],
  ["LoginPage", "Login"],
  ["shared", "Shared"],
  ["icons", "Icons"],
  ["Admin", "Admin"],
  ["Dashboard", "Dashboard"],
];

const APP_FOLDERS = new Set(["Admin", "Dashboard"]);

const isIcon = (item: Item) => item.file.includes("/shared/icons/");
const sectionOf = (item: Item) => (isIcon(item) ? "icons" : item.folder);
const keyOf = (item: Item) => item.file.replace("src/components/", "");
const unused = (item: Item) => item.usedOn.length === 0;

function sections() {
  const known = new Set(SECTIONS.map(([key]) => key));
  const extra = [...new Set(items.map(sectionOf))]
    .filter((key) => !known.has(key))
    .sort()
    .map((key): [string, string] => [key, key]);
  return [...SECTIONS, ...extra]
    .map(([key, title]) => ({
      key,
      title,
      all: items.filter((item) => sectionOf(item) === key),
    }))
    .filter((section) => section.all.length > 0);
}

// Why a component with nothing to draw has nothing to draw.
function reason(item: Item, demo: Demo | undefined) {
  if (demo?.note) return demo.note;
  if (APP_FOLDERS.has(item.folder))
    return "An app screen. It needs a signed-in account's data, so it isn't drawn here.";
  if (item.inside.length > 0)
    return `A part of ${item.inside.join(", ")}. See it there.`;
  return "Not drawn yet. Add a line for it in src/app/components/_showcase/demos.tsx.";
}

async function Draw({ draw }: { draw: NonNullable<Demo["draw"]> }) {
  return <>{await draw()}</>;
}

function UsedOn({ item }: { item: Item }) {
  if (unused(item))
    return <span className={styles.unused}>Not used on any page</span>;
  if (item.usedOn.length <= 3)
    return (
      <span className={styles.used}>Used on: {item.usedOn.join(", ")}</span>
    );
  return (
    <details className={styles.used}>
      <summary>Used in {item.usedOn.length} places</summary>
      <span className={styles.places}>{item.usedOn.join(", ")}</span>
    </details>
  );
}

function Frame({ item }: { item: Item }) {
  const demo = demos[keyOf(item)];
  return (
    <article className={styles.frame}>
      <header className={styles.label}>
        <span className={styles.name}>{item.name}</span>
        <UsedOn item={item} />
        {demo?.sample && <span className={styles.sample}>Sample data</span>}
        <code className={styles.file}>{item.file}</code>
      </header>
      {demo?.draw ? (
        <div
          className={[
            styles.stage,
            demo.pad ? styles.pad : "",
            demo.dark ? styles.onDark : "",
          ].join(" ")}
        >
          <Boundary className={styles.missing}>
            <Suspense fallback={<p className={styles.missing}>Loading…</p>}>
              <Draw draw={demo.draw} />
            </Suspense>
          </Boundary>
        </div>
      ) : (
        <p className={styles.reason}>{reason(item, demo)}</p>
      )}
    </article>
  );
}

function IconGrid({ list }: { list: Item[] }) {
  return (
    <ul className={styles.icons}>
      {list.map((item) => {
        const Icon = icons[keyOf(item)];
        return (
          <li
            key={item.file}
            className={styles.icon}
            title={
              unused(item)
                ? item.file
                : `${item.file}\n${item.usedOn.join(", ")}`
            }
          >
            {Icon ? (
              <Icon className={styles.iconArt} />
            ) : (
              <span className={styles.iconArt} />
            )}
            <span className={styles.iconName}>{item.name}</span>
            <span className={unused(item) ? styles.unused : styles.used}>
              {unused(item)
                ? "Not used"
                : item.usedOn.length === 1
                  ? "1 place"
                  : `${item.usedOn.length} places`}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default async function ComponentsPage({
  searchParams,
}: {
  searchParams: Promise<{ show?: string; folder?: string }>;
}) {
  if (IS_LIVE) await requireAdmin();

  const { show, folder } = await searchParams;
  const onlyUnused = show === "unused";
  const groups = sections();
  const one = groups.find((group) => group.key === folder);
  const shown = (one ? [one] : groups)
    .map((group) => ({
      ...group,
      list: onlyUnused ? group.all.filter(unused) : group.all,
    }))
    .filter((group) => group.list.length > 0);

  const href = (next: { show?: string; folder?: string }) => {
    const query = new URLSearchParams();
    if (next.show) query.set("show", next.show);
    if (next.folder) query.set("folder", next.folder);
    const text = query.toString();
    return text ? `/components?${text}` : "/components";
  };

  const notUsed = items.filter(unused).length;

  return (
    <main className={styles.page}>
      <Nav />

      <section className={styles.intro}>
        <h1 className={styles.title}>Components</h1>
        <p className={styles.lead}>
          {items.length} components in src/components, grouped by folder.{" "}
          {notUsed} aren&apos;t used on any page. Each one has a black label
          above it with its name, the pages that use it and its file.
        </p>

        <nav className={styles.filters} aria-label='Show'>
          <Link
            href={href({ folder: one?.key })}
            className={onlyUnused ? styles.chip : styles.chipOn}
          >
            All
          </Link>
          <Link
            href={href({ show: "unused", folder: one?.key })}
            className={onlyUnused ? styles.chipOn : styles.chip}
          >
            Not used ({notUsed})
          </Link>
        </nav>

        <nav className={styles.jump} aria-label='Folders'>
          <Link
            href={href({ show: show })}
            className={one ? styles.chip : styles.chipOn}
          >
            Every folder
          </Link>
          {groups.map((group) => {
            const idle = group.all.filter(unused).length;
            return (
              <Link
                key={group.key}
                href={href({ show, folder: group.key })}
                className={one?.key === group.key ? styles.chipOn : styles.chip}
              >
                {group.title} ({group.all.length}
                {idle > 0 ? `, ${idle} not used` : ""})
              </Link>
            );
          })}
        </nav>
      </section>

      {shown.length === 0 && (
        <p className={styles.reason}>Nothing to show here.</p>
      )}

      {shown.map((group) => (
        <section key={group.key} id={group.key} className={styles.section}>
          <header className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>{group.title}</h2>
            <p className={styles.sectionNote}>
              src/components/
              {group.key === "icons" ? "shared/icons" : group.key} ·{" "}
              {group.list.length}{" "}
              {group.list.length === 1 ? "component" : "components"}
              {APP_FOLDERS.has(group.key)
                ? " · app screens, listed but not drawn"
                : ""}
            </p>
          </header>
          {group.key === "icons" ? (
            <IconGrid list={group.list} />
          ) : (
            group.list.map((item) => <Frame key={item.file} item={item} />)
          )}
        </section>
      ))}
    </main>
  );
}
