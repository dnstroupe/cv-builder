import { writable } from 'svelte/store';
import { persisted } from './persisted.js';

// Editor-only UI state (never saved with the CV).

/** False until the visitor has picked a starting point on the start screen. */
export const started = persisted('cv-generator:started', false, (v) => typeof v === 'boolean');

/** The start screen (template gallery) is showing. */
export const startOpen = writable(false);

/** The "Check and download" sheet is showing. */
export const finishOpen = writable(false);

/** Which panel the phone bottom bar has open: 'content' | 'design' | 'check' | null. */
export const mobilePanel = writable(null);

/** How much of the paper the CV fills: ratio 1 = exactly one page. */
export const pageFit = writable({ ratio: 0, pages: 1 });

/** A short message at the bottom of the screen: `{ message, action?: { label, run } }` or null. */
export const toast = writable(null);

let toastTimer;
export function showToast(message, action) {
  clearTimeout(toastTimer);
  toast.set({ message, action });
  toastTimer = setTimeout(() => toast.set(null), action ? 9000 : 5000);
}
