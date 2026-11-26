// Mutable, persisted layer over the seed data in data.js and layout.js.
// The rest of the app keeps importing `terms` / `termById` from data.js; this
// module mutates those same objects in place and notifies subscribers so the
// graph and panel can refresh.
import { terms, sections, termById } from './data.js';
import { layoutByTerm } from './layout.js';

const STORAGE_KEY = 'ivf-dictionary:data:v1';
const listeners = new Set();

const sectionIds = new Set(sections.map((s) => s.id));

function emit() {
  for (const fn of listeners) {
    try { fn(); } catch (err) { console.error('store listener failed', err); }
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1,
      savedAt: new Date().toISOString(),
      terms: terms.map((t) => ({ ...t, related: [...t.related] })),
      positions: Object.fromEntries([...layoutByTerm].map(([id, entry]) => [id, entry.coordinates]))
    }));
  } catch (err) {
    console.warn('Could not save dictionary data:', err);
  }
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'term';
}

function uniqueId(base) {
  if (!termById[base]) return base;
  let n = 2;
  while (termById[`${base}-${n}`]) n += 1;
  return `${base}-${n}`;
}

function syncTermById() {
  for (const key of Object.keys(termById)) delete termById[key];
  for (const term of terms) termById[term.id] = term;
}

function hashString(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function ensurePosition(term) {
  if (layoutByTerm.get(term.id)?.coordinates) return;
  const points = term.related
    .map((id) => layoutByTerm.get(id)?.coordinates)
    .filter(Boolean);
  const pool = points.length
    ? points
    : terms
      .filter((t) => t.section === term.section && t.id !== term.id)
      .map((t) => layoutByTerm.get(t.id)?.coordinates)
      .filter(Boolean);
  const centre = pool.length
    ? pool.reduce((acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]], [0, 0, 0]).map((v) => v / pool.length)
    : [0, 0, 0];
  const jitter = (axis) => (hashString(`${term.id}:${axis}`) - 0.5) * 70;
  layoutByTerm.set(term.id, {
    coordinates: [centre[0] + jitter(1), centre[1] + jitter(2), centre[2] + jitter(3)],
    inDegree: term.related.length
  });
}

// A connection may be stored on only one side in the seed data, so treat the
// union of both sides as the term's real relationships for editing purposes.
function relatedIds(term) {
  const ids = new Set(term.related);
  for (const other of terms) {
    if (other !== term && other.related.includes(term.id)) ids.add(other.id);
  }
  ids.delete(term.id);
  return [...ids];
}

export function relationshipsOf(id) {
  const term = termById[id];
  return term ? relatedIds(term) : [];
}

// Keep `related` symmetric for everything CRUD touches. `inDegree` is the
// reference graph's connectivity weight, not the length of `related`, so it
// must never be recalculated here — doing that shrinks established nodes.
function setRelated(term, nextIds) {
  const next = [...new Set(nextIds)].filter((id) => id !== term.id && termById[id]);
  for (const oldId of relatedIds(term)) {
    if (next.includes(oldId)) continue;
    const other = termById[oldId];
    if (other) other.related = other.related.filter((id) => id !== term.id);
  }
  for (const id of next) {
    const other = termById[id];
    if (other && !other.related.includes(term.id)) other.related.push(term.id);
  }
  term.related = next;
  ensurePosition(term);
}

function normaliseInput(input, current = null) {
  const name = String(input.term ?? current?.term ?? '').trim();
  const def = String(input.def ?? current?.def ?? '').trim();
  if (!name) throw new Error('A term name is required.');
  if (!def) throw new Error('A short definition is required.');
  const section = sectionIds.has(input.section) ? input.section : (current?.section || 'basics');
  const usage = Array.isArray(input.usage)
    ? input.usage.map((u) => String(u ?? '').trim()).filter(Boolean)
    : [...(current?.usage || [])];
  return {
    term: name,
    section,
    def,
    prose: String(input.prose ?? current?.prose ?? def).trim() || def,
    usage,
    source: String(input.source ?? current?.source ?? '').trim(),
    related: Array.isArray(input.related) ? input.related : [...(current?.related || [])]
  };
}

export function createTerm(input) {
  const data = normaliseInput(input);
  const id = uniqueId(slugify(data.term));
  const term = {
    id,
    term: data.term,
    section: data.section,
    def: data.def,
    prose: data.prose,
    usage: data.usage,
    related: [],
    source: data.source
  };
  terms.push(term);
  termById[id] = term;
  setRelated(term, data.related);
  ensurePosition(term);
  persist();
  emit();
  return term;
}

export function updateTerm(id, input) {
  const term = termById[id];
  if (!term) throw new Error('That term no longer exists.');
  const data = normaliseInput(input, term);
  term.term = data.term;
  term.section = data.section;
  term.def = data.def;
  term.prose = data.prose;
  term.usage = data.usage;
  term.source = data.source;
  setRelated(term, data.related);
  persist();
  emit();
  return term;
}

export function deleteTerm(id) {
  const term = termById[id];
  if (!term) return false;
  const index = terms.indexOf(term);
  if (index >= 0) terms.splice(index, 1);
  delete termById[id];
  for (const other of terms) {
    if (other.related.includes(id)) {
      other.related = other.related.filter((relatedId) => relatedId !== id);
    }
  }
  layoutByTerm.delete(id);
  persist();
  emit();
  return true;
}

export function addRelationship(a, b) {
  if (a === b) return false;
  const one = termById[a];
  const two = termById[b];
  if (!one || !two) return false;
  let changed = false;
  if (!one.related.includes(b)) { one.related.push(b); changed = true; }
  if (!two.related.includes(a)) { two.related.push(a); changed = true; }
  if (!changed) return false;
  persist();
  emit();
  return true;
}

export function removeRelationship(a, b) {
  const one = termById[a];
  const two = termById[b];
  if (!one || !two) return false;
  const before = one.related.length + two.related.length;
  one.related = one.related.filter((id) => id !== b);
  two.related = two.related.filter((id) => id !== a);
  if (one.related.length + two.related.length === before) return false;
  persist();
  emit();
  return true;
}

export function load() {
  let raw = null;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch { /* storage unavailable */ }
  if (!raw) return false;

  let data;
  try { data = JSON.parse(raw); } catch { return false; }
  if (!data || !Array.isArray(data.terms) || !data.terms.length) return false;

  const cleaned = data.terms
    .filter((t) => t && typeof t.id === 'string' && t.id && typeof t.term === 'string' && typeof t.def === 'string')
    .map((t) => ({
      id: t.id,
      term: t.term,
      section: sectionIds.has(t.section) ? t.section : 'basics',
      def: t.def,
      prose: typeof t.prose === 'string' && t.prose ? t.prose : t.def,
      usage: Array.isArray(t.usage) ? t.usage.map(String) : [],
      related: Array.isArray(t.related) ? t.related.map(String) : [],
      source: typeof t.source === 'string' ? t.source : ''
    }));
  if (!cleaned.length) return false;

  const seen = new Set();
  const unique = cleaned.filter((t) => !seen.has(t.id) && seen.add(t.id));
  const ids = new Set(unique.map((t) => t.id));
  for (const t of unique) t.related = [...new Set(t.related)].filter((id) => id !== t.id && ids.has(id));

  terms.length = 0;
  terms.push(...unique);
  syncTermById();

  // Drop positions belonging to terms that no longer exist, so a later term
  // with the same id starts from a fresh generated position.
  for (const id of [...layoutByTerm.keys()]) {
    if (!termById[id]) layoutByTerm.delete(id);
  }

  if (data.positions && typeof data.positions === 'object') {
    for (const [id, coordinates] of Object.entries(data.positions)) {
      if (!termById[id] || !Array.isArray(coordinates) || coordinates.length !== 3) continue;
      if (!coordinates.every((n) => Number.isFinite(n))) continue;
      const existing = layoutByTerm.get(id);
      layoutByTerm.set(id, {
        coordinates: coordinates.map(Number),
        inDegree: existing?.inDegree ?? termById[id].related.length
      });
    }
  }
  for (const term of terms) ensurePosition(term);
  return true;
}

export function reset() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* noop */ }
  window.location.reload();
}

export const storageKey = STORAGE_KEY;
