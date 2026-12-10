import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'entries'>;

/**
 * Five-step nav ((a) Prepare … (e) Recover) on the home, search and word pages, and in the
 * phone menu. Hidden for now (12-09). Change to `true` to bring it all back.
 */
export const SHOW_STEP_NAV = false;

/** The Breakfall paragraph in the yellow top bar (site pages and the /gallery/ page share it). */
export const DEFINITION =
  'minimizing injuries when falling by distributing impact across the body. It’s not about preventing the fall; it’s about knowing how to respond when you’re inevitably already falling. About developing a method for responding to situations in which I lose control. Graphic design is one of the ways I have learned to respond to uncertainty: collecting information, creating systems, researching, organizing, categorizing, and constructing visual structures to make sense of the world. But what happens when those methods aren’t enough? When something unexpected enters my process? When another person changes my perspective? When I encounter something I cannot categorize? When I have to let go of the structure I carefully built?';

export const STEPS = [
  { key: 'prepare', label: 'Prepare' },
  { key: 'equip', label: 'Equip' },
  { key: 'inspect', label: 'Inspect' },
  { key: 'disrupt', label: 'Disrupt' },
  { key: 'recover', label: 'Recover' },
] as const;

/** All entries in book order (by page). `index` is the number shown in the yellow box. */
export async function getEntries() {
  const all = await getCollection('entries');
  return all
    .sort((a, b) => a.data.page - b.data.page)
    .map((e, i) => ({ ...e, index: i + 1 }));
}

type PageData = { page: number; pageEnd?: number };
/** Page label as printed: "20–21" for an insert between two pages (en dash), or "26". */
export function pageLabel(d: PageData) {
  return d.pageEnd ? `${d.page}–${d.pageEnd}` : String(d.page);
}
/** Address part: "20-21" (plain hyphen, safe in links), so the entry lives at /p/20-21/. */
export function pageSlug(d: PageData) {
  return d.pageEnd ? `${d.page}-${d.pageEnd}` : String(d.page);
}

/** "archive 보관소" -> "archive". Used for addresses (/lexicon/archive/) and matching tags. */
export function wordSlug(word: string) {
  return word.trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9\-가-힣]/g, '');
}

export type LexiconWord = { slug: string; label: string };

// Each step's word list is a plain text file in src/data/lexicon/.
const lists = import.meta.glob('../data/lexicon/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function getLexicon(): Record<string, LexiconWord[]> {
  const out: Record<string, LexiconWord[]> = {};
  for (const step of STEPS) {
    const file = Object.keys(lists).find((k) => k.includes(`-${step.key}.txt`));
    const text = file ? lists[file] : '';
    out[step.key] = text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'))
      .map((label) => ({ slug: wordSlug(label), label }));
  }
  return out;
}

/** Every lexicon word (from the lists and from entry tags), one per slug. */
export async function getAllWords(): Promise<LexiconWord[]> {
  const map = new Map<string, LexiconWord>();
  for (const words of Object.values(getLexicon())) for (const w of words) if (!map.has(w.slug)) map.set(w.slug, w);
  for (const e of await getEntries()) for (const t of e.data.tags) {
    const slug = wordSlug(t);
    if (slug && !map.has(slug)) map.set(slug, { slug, label: t });
  }
  return [...map.values()];
}

/** Label to show for a tag: the full "english 한국어" from the lists when available. */
export function tagLabel(tag: string, words: LexiconWord[]) {
  const slug = wordSlug(tag);
  return words.find((w) => w.slug === slug)?.label ?? tag;
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** "p10.mp4" -> "/media/p10.mp4"; full links are left as they are. */
export function mediaUrl(value?: string) {
  if (!value) return '';
  if (/^https?:\/\//.test(value)) return value;
  return `${base}/media/${value.replace(/^\/+/, '')}`;
}

export function url(path: string) {
  return `${base}${path}`;
}
