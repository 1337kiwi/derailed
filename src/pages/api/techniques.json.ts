import type { APIRoute } from 'astro';
import { relatedFor, techniques } from '../../lib/data';

export const GET: APIRoute = async () => {
  const all = await techniques();
  const body = await Promise.all(
    all.map(async (t) => ({
      id: t.id,
      url: `/techniques/${t.id}/`,
      ...t.data,
      related: (await relatedFor(t.id)).map((r) => ({ id: r.t.id, why: r.why })),
    })),
  );
  return new Response(JSON.stringify(body, (_k, v) => (v && v.precision && v.iso ? v.iso : v), 2));
};
