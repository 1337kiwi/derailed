import type { APIRoute } from 'astro';
import { sightings, techniques } from '../lib/data';

// llms.txt (https://llmstxt.org/): a Markdown index of the catalog for agents, built from the data.
export const GET: APIRoute = async ({ site }) => {
  const ts = (await techniques()).sort((a, b) => a.data.code.localeCompare(b.data.code));
  const ss = await sightings();
  const names = new Map(ts.map((t) => [t.id, t.data.name]));
  const url = (path: string) => new URL(path, site).href;
  // One line per entry: technique links become names, whitespace collapses.
  const plain = (s: string) => s.replace(/\[\[([\w-]+)\]\]/g, (_m, id) => names.get(id) ?? id).replace(/\s+/g, ' ').trim();

  const body = [
    '# derailed.ai',
    '',
    '> An open catalog of counter-agent techniques (CATs): techniques that sites, services and defenders use against visiting AI agents, with dated, sourced sightings of them deployed in the wild. Maintained by RunSybil.',
    '',
    'Each technique has a permanent CAT number. Sightings link to their sources. The full dataset is available as JSON.',
    '',
    '## Data',
    '',
    `- [techniques.json](${url('/api/techniques.json')}): every technique with variants, implementations, countermeasures and references`,
    `- [sightings.json](${url('/api/sightings.json')}): every sighting with deployer, location, intent, timeline and sources`,
    '',
    '## Techniques',
    '',
    ...ts.map((t) => `- [${t.data.code} ${t.data.name}](${url(`/techniques/${t.id}/`)}): ${plain(t.data.summary)}`),
    '',
    '## Sightings',
    '',
    ...ss.map((s) => `- [${plain(s.data.title)}](${url(`/sightings/${s.id}/`)}) (${s.data.seen.iso}): ${plain(s.data.summary)}`),
    '',
    '## Optional',
    '',
    `- [About](${url('/about/')}): what the catalog is and who maintains it`,
    `- [Contributing](${url('/contribute/')}): what counts as an entry, and the templates`,
    `- [Taxonomy](${url('/taxonomy/')}): the families, goals, delivery methods, targets and intents used to classify entries`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
