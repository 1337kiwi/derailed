import type { PDate } from '../content.config';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Human date at the precision the source supports. `approx` prefixes "~". */
export function fmtDate(d: PDate | undefined, approx = false): string {
  if (!d) return '';
  const x = d.date;
  const y = x.getUTCFullYear();
  const mon = MONTHS[x.getUTCMonth()];
  const day = x.getUTCDate();
  let s: string;
  switch (d.precision) {
    case 'year':
      s = `${y}`;
      break;
    case 'month':
      s = `${mon} ${y}`;
      break;
    case 'day':
      s = `${day} ${mon} ${y}`;
      break;
    case 'time':
      s = `${day} ${mon} ${y} ${d.iso.slice(11, 16)} UTC`;
      break;
  }
  return approx ? `~${s}` : s;
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export type GlossaryTerm = { id: string; term: string; aliases: string[]; definition: string };

/**
 * Per-page rendering context. Technique cross-references ([[id]]) must resolve
 * or the build fails. Glossary terms link on their first occurrence per page.
 */
export type RichCtx = {
  techniques: Record<string, string>;
  byTerm: Map<string, GlossaryTerm>;
  re: RegExp | null;
  seen: Set<string>;
};

export function richCtx(techniques: Record<string, string>, glossary: GlossaryTerm[]): RichCtx {
  const byTerm = new Map<string, GlossaryTerm>();
  for (const g of glossary) for (const t of [g.term, ...g.aliases]) byTerm.set(t, g);
  const terms = [...byTerm.keys()].sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = terms.length ? new RegExp(`(?<![\\w-])(${terms.join('|')})(?![\\w-])`, 'g') : null;
  return { techniques, byTerm, re, seen: new Set() };
}

/**
 * Inline renderer for YAML text: `backticks` become <code>, [[technique-id]]
 * becomes a technique link, glossary terms link to their definition.
 * Everything else is escaped, so entries can't inject HTML.
 */
export function rich(text: string | undefined, ctx: RichCtx): string {
  if (!text) return '';
  return text
    .split(/(`[^`]+`)/g)
    .map((part) => {
      if (part.length > 1 && part.startsWith('`') && part.endsWith('`')) return `<code>${escape(part.slice(1, -1))}</code>`;
      let h = escape(part);
      if (ctx.re) {
        h = h.replace(ctx.re, (m) => {
          const g = ctx.byTerm.get(m)!;
          if (ctx.seen.has(g.id)) return m;
          ctx.seen.add(g.id);
          return `<a class="gl" href="/taxonomy/#g-${g.id}" title="${escape(g.definition)}">${m}</a>`;
        });
      }
      return h.replace(/\[\[([a-z0-9-]+)\]\]/g, (_, id: string) => {
        const name = ctx.techniques[id];
        if (!name) throw new Error(`Unknown technique reference [[${id}]]`);
        return `<a href="/techniques/${id}/">${escape(name.toLowerCase())}</a>`;
      });
    })
    .join('');
}

/** Paragraphs (blank-line separated) rendered with rich(). */
export function prose(text: string | undefined, ctx: RichCtx): string {
  if (!text) return '';
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((p) => `<p>${rich(p.trim(), ctx)}</p>`)
    .join('\n');
}
