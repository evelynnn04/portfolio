/**
 * Remembers, for this browser tab, how far the project list was expanded and which project
 * was opened, so coming back from a project page lands on the same card in the same list.
 */
const COUNT_KEY = "projects:visible-count";
const LAST_KEY = "projects:last-opened";

function read(key: string) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null; // storage blocked (e.g. some private modes): just don't remember
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {
    /* see read() */
  }
}

export function savedVisibleCount(): number | null {
  const n = Number(read(COUNT_KEY));
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function saveVisibleCount(count: number) {
  write(COUNT_KEY, String(count));
}

export function rememberOpenedProject(id: string) {
  write(LAST_KEY, id);
}

/** Returns the project opened last and forgets it, so it is only used for one return trip. */
export function takeOpenedProject(): string | null {
  const id = read(LAST_KEY);
  write(LAST_KEY, null);
  return id;
}
