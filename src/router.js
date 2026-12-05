import { useSyncExternalStore } from 'react';
import { divisions } from './data/solutions';
import { products } from './data/products';
import { plumbingCategories } from './data/plumbingCategories';

/**
 * Tiny hierarchical router.
 *
 * The URL hash is the single source of truth. Every screen has a canonical
 * hash and a well-defined parent, so "back" always follows the hierarchy:
 *
 *   #solutions                              Level 1  divisions (home section)
 *   #product/<division>                     Level 2  product / category listing
 *   #product/<division>/services            Level 3  (Royal Bird Net services)
 *   #product/royal-birdnet/<productId>      Level 3  product description
 *   #product/royal-birdnet/<productId>/<s>  Level 4  sub-product description
 *   #product/plumbing-sanitary/<categoryId> Level 3  category product gallery
 *
 * Back arrows call `goBack()`. If the previous history entry is the parent we
 * simply call history.back() (no duplicate entries); otherwise (deep link,
 * reload, navbar jump) the current entry is *replaced* with the parent, so the
 * history never fills with stale detail pages.
 */

const SECTIONS = ['home', 'about', 'mission', 'solutions', 'inquiry', 'contact'];

// ---------------------------------------------------------------- parsing --

export function parseHash(hash) {
  const raw = (hash || '').replace(/^#/, '');

  if (raw.startsWith('product/')) {
    const [divisionId, a, b] = raw
      .slice('product/'.length)
      .split('/')
      .map((s) => decodeURIComponent(s));

    if (!divisions.some((d) => d.id === divisionId)) {
      return { type: 'home', section: 'solutions' };
    }

    const base = { type: 'division', divisionId, view: 'list' };
    if (!a) return base;

    if (divisionId === 'plumbing-sanitary') {
      return plumbingCategories.some((c) => c.id === a)
        ? { ...base, view: 'category', categoryId: a }
        : base;
    }

    if (a === 'services') return { ...base, view: 'services' };

    const product = products.find(
      (p) => p.divisionId === divisionId && p.id === a
    );
    if (!product) return base;

    const detail = { ...base, view: 'product', productId: a };
    if (b && product.id !== 'sports-net' && product.subcategories?.some((s) => s.id === b)) {
      return { ...detail, view: 'sub', subId: b };
    }
    return detail;
  }

  return { type: 'home', section: SECTIONS.includes(raw) ? raw : null };
}

const enc = encodeURIComponent;

export function buildHash(route) {
  if (route.type === 'home') return route.section ? `#${route.section}` : '#home';
  const base = `#product/${enc(route.divisionId)}`;
  switch (route.view) {
    case 'services': return `${base}/services`;
    case 'category': return `${base}/${enc(route.categoryId)}`;
    case 'product':  return `${base}/${enc(route.productId)}`;
    case 'sub':      return `${base}/${enc(route.productId)}/${enc(route.subId)}`;
    default:         return base;
  }
}

/** The screen one level up in the hierarchy. */
export function parentOf(route) {
  if (route.type === 'home') return null;
  switch (route.view) {
    case 'sub':
      return { type: 'division', divisionId: route.divisionId, view: 'product', productId: route.productId };
    case 'product':
    case 'services':
    case 'category':
      return { type: 'division', divisionId: route.divisionId, view: 'list' };
    default:
      return { type: 'home', section: 'solutions' };
  }
}

// ---------------------------------------------------------------- history --

// `stack[i]` mirrors the hash of history entry i (for entries created in this
// page session). It lets us know whether the previous entry is the parent.
let idx = 0;
const stack = [];
let initialised = false;
const listeners = new Set();

const currentHash = () => window.location.hash || '#home';

// Rewrite malformed / unknown product URLs to the nearest valid screen
// (in place, no new history entry) so URL, UI and back target always agree.
function canonicalize() {
  const hash = window.location.hash;
  if (!hash.startsWith('#product/')) return;
  const fixed = buildHash(parseHash(hash));
  if (fixed !== hash) window.history.replaceState(window.history.state, '', fixed);
}

function ensureInit() {
  if (initialised || typeof window === 'undefined') return;
  initialised = true;
  window.history.scrollRestoration = 'manual';

  canonicalize();
  const state = window.history.state;
  idx = Number.isInteger(state?.idx) ? state.idx : 0;
  stack[idx] = currentHash();
  window.history.replaceState({ idx }, '', currentHash());

  window.addEventListener('popstate', () => {
    canonicalize();
    const s = window.history.state;
    if (Number.isInteger(s?.idx)) {
      idx = s.idx;
    } else {
      // Entry created by the browser (manually edited hash): treat as new.
      idx += 1;
      window.history.replaceState({ idx }, '', currentHash());
    }
    stack[idx] = currentHash();
    stack.length = idx + 1;
    listeners.forEach((l) => l());
  });
}

const subscribe = (cb) => {
  ensureInit();
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => currentHash();
const getServerSnapshot = () => '#home';

function emit() {
  listeners.forEach((l) => l());
}

/** Navigate to a hash. Never creates a duplicate entry for the same screen. */
export function navigate(target, { replace = false } = {}) {
  ensureInit();
  const hash = typeof target === 'string' ? target : buildHash(target);
  if (hash === currentHash()) return;

  if (replace) {
    window.history.replaceState({ idx }, '', hash);
    stack[idx] = hash;
  } else {
    idx += 1;
    stack.length = idx; // drop any forward entries
    stack[idx] = hash;
    window.history.pushState({ idx }, '', hash);
  }
  emit();
}

/**
 * Open a division from the Level-1 cards. The current entry is first pinned
 * to #solutions (that is what the user is looking at), so the Level-2 back
 * arrow can use a real history.back() and land exactly on the cards.
 */
export function openDivision(divisionId) {
  ensureInit();
  if (parseHash(currentHash()).type === 'home') {
    window.history.replaceState({ idx }, '', '#solutions');
    stack[idx] = '#solutions';
  }
  navigate({ type: 'division', divisionId, view: 'list' });
}

/** Go one level up following the hierarchy (used by every back arrow). */
export function goBack() {
  ensureInit();
  const parent = parentOf(parseHash(currentHash()));
  if (!parent) return;
  const parentHash = buildHash(parent);

  if (idx > 0 && stack[idx - 1] === parentHash) {
    window.history.back();
  } else {
    navigate(parentHash, { replace: true });
  }
}

/** Hook: current route object (re-renders on any navigation). */
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { hash, route: parseHash(hash) };
}
