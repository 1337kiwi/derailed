import { getCollection } from 'astro:content';
import { richCtx, type RichCtx } from './format';

export async function techniques() {
  const all = await getCollection('techniques');
  const byCode = new Map<string, string>();
  for (const t of all) {
    const clash = byCode.get(t.data.code);
    if (clash) throw new Error(`${t.data.code} is used by both ${clash} and ${t.id}`);
    byCode.set(t.data.code, t.id);
  }
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/** Most recently seen first. */
export async function sightings() {
  const all = await getCollection('sightings');
  return all.sort((a, b) => b.data.seen.date.getTime() - a.data.seen.date.getTime());
}

export async function sightingsForTechnique(id: string) {
  return (await sightings()).filter((s) => s.data.techniques.some((t) => t.id === id));
}

export async function glossary() {
  return (await getCollection('glossary')).sort((a, b) => a.data.term.localeCompare(b.data.term));
}

/** Fresh rendering context for one page. */
export async function pageCtx(): Promise<RichCtx> {
  const names = Object.fromEntries((await techniques()).map((t) => [t.id, t.data.name]));
  const terms = (await glossary()).map((g) => ({ id: g.id, ...g.data }));
  return richCtx(names, terms);
}
