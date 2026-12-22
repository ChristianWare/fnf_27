// The list you opened a prospect from (Today's calls, or Everyone as you'd
// filtered and searched it), in order, so the prospect's page knows who's
// next: Save goes on to them, and back to Prospects after the last one.
// Kept for the browser tab only (sessionStorage).

const ORDER_KEY = "fnf:prospects:order";

export function writeListOrder(ids: string[]) {
  try {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(ids));
  } catch {
    // Storage off: the page falls back to today's list.
  }
}

/** Who comes after `id` in that list: their id, null at the end of it, or
 *  undefined when `id` isn't in it (opened some other way). */
export function nextInList(id: string): string | null | undefined {
  try {
    const raw = sessionStorage.getItem(ORDER_KEY);
    const ids: unknown = raw ? JSON.parse(raw) : null;
    if (!Array.isArray(ids)) return undefined;
    const at = ids.indexOf(id);
    if (at < 0) return undefined;
    const next = ids[at + 1];
    return typeof next === "string" ? next : null;
  } catch {
    return undefined;
  }
}
