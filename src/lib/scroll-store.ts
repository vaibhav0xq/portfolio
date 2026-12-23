import type Lenis from 'lenis';

// One place for the Lenis instance so nav links and buttons can scroll without prop drilling.
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

// Every overlay that holds the page still (preloader, menu, lightbox) takes its own lock. Scrolling
// resumes only when the last one lets go, so one overlay closing under another cannot unfreeze it.
const locks = new Set<symbol>();

/** Freezes wheel, touch and programmatic scrolling. Lenis adds `lenis-stopped` to <html>. Returns an idempotent release. */
export function lockScroll() {
  const token = Symbol('scroll-lock');
  locks.add(token);
  lenis?.stop();
  return () => {
    if (!locks.delete(token)) return;
    if (locks.size === 0) lenis?.start();
  };
}

// `force` lets a menu link scroll even though the menu is still holding the page still.
export function scrollToId(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  // A pinned section sits at the end of its spacer once it has been scrolled past, so aim for the spacer.
  const target = section.parentElement?.classList.contains('pin-spacer') ? section.parentElement : section;
  if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4, force: true });
  else target.scrollIntoView({ behavior: 'smooth' });
}

/** Brings an element to the upper part of the screen, unless its top is already comfortably in view. */
export function scrollIntoReach(el: HTMLElement) {
  const { top } = el.getBoundingClientRect();
  if (top >= 60 && top < window.innerHeight * 0.6) return;
  if (lenis) lenis.scrollTo(el, { offset: -100, duration: 0.9 });
  else el.scrollIntoView({ block: 'center' });
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.6, force: true });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}
