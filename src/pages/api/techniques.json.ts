import type { APIRoute } from 'astro';
import { techniques } from '../../lib/data';

export const GET: APIRoute = async () => {
  const all = await techniques();
  const body = all.map((t) => ({ id: t.id, url: `/techniques/${t.id}/`, ...t.data }));
  return new Response(JSON.stringify(body, (_k, v) => (v && v.precision && v.iso ? v.iso : v), 2));
};
