import { writable } from "svelte/store";
import { browser } from "$app/environment";

/**
 * A writable store that persists to localStorage with debounced writes and
 * guarded hydration. On load, malformed or out-of-date stored data falls back
 * to `initial` rather than throwing. SSR-safe: on the server it behaves as a
 * plain writable seeded with `initial`.
 *
 * @template T
 * @param {string} key localStorage key
 * @param {T} initial default value
 * @param {(value: unknown) => boolean} [validate] optional shape guard; if it
 *   returns false for stored data, the data is discarded
 * @param {number} [debounceMs] write debounce in milliseconds
 */
export function persisted(key, initial, validate, debounceMs = 300) {
  let start = initial;

  if (browser) {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (!validate || validate(parsed)) {
          // Merge onto initial so newly-added default fields aren't lost when
          // hydrating data saved by an older version of the app.
          start =
            parsed && typeof parsed === "object" && !Array.isArray(parsed)
              ? { ...initial, ...parsed }
              : parsed;
        }
      }
    } catch {
      start = initial;
    }
  }

  const store = writable(start);

  if (browser) {
    let timer;
    store.subscribe((value) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch {
          /* quota or serialization failure — ignore, keep app running */
        }
      }, debounceMs);
    });
  }

  return store;
}

/** Remove a persisted key from localStorage (used by "Reset to defaults"). */
export function clearPersisted(key) {
  if (browser) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }
}
