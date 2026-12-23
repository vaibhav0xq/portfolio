import { useSyncExternalStore } from 'react';
import { reducedMotion } from './motion';

// Sumi is on unless the visitor sent him away or asked for less motion. The choice is remembered.
const KEY = 'sumi';
const listeners = new Set<() => void>();

function read() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved === 'on';
  } catch {
    // Storage is blocked; fall back to the default.
  }
  return !reducedMotion();
}

let on = read();

export function setSumi(next: boolean) {
  on = next;
  try {
    localStorage.setItem(KEY, next ? 'on' : 'off');
  } catch {
    // The choice then lasts until the page is closed.
  }
  listeners.forEach((l) => l());
}

export function useSumi() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => on,
  );
}

export type Verdict = 'allow' | 'caution' | 'block';

/** Lets the Kyro check tell Sumi what it answered, without either knowing the other. Null means that answer is gone. */
export const verdictEvent = 'sumi:verdict';
export function tellSumi(verdict: Verdict | null) {
  window.dispatchEvent(new CustomEvent<Verdict | null>(verdictEvent, { detail: verdict }));
}
