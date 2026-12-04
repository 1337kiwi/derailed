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
  const ids = new Set(all.map((t) => t.id));
  const pairs = new Set<string>();
  for (const t of all) {
    for (const r of t.data.related) {
      if (!ids.has(r.id)) throw new Error(`${t.id} relates to unknown technique ${r.id}`);
      if (r.id === t.id) throw new Error(`${t.id} relates to itself`);
      const pair = [t.id, r.id].sort().join(' ');
      if (pairs.has(pair)) throw new Error(`${pair} is related twice; list a pair once`);
      pairs.add(pair);
    }
  }
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/** Related techniques in both directions, by name. */
export async function relatedFor(id: string) {
  const all = await techniques();
  const out: { t: (typeof all)[number]; why: string }[] = [];
  for (const t of all) {
    if (t.id === id) for (const r of t.data.related) out.push({ t: all.find((x) => x.id === r.id)!, why: r.why });
    else for (const r of t.data.related) if (r.id === id) out.push({ t, why: r.why });
  }
  return out.sort((a, b) => a.t.data.name.localeCompare(b.t.data.name));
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
