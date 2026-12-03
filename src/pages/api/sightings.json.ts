import type { APIRoute } from 'astro';
import { sightings } from '../../lib/data';

export const GET: APIRoute = async () => {
  const all = await sightings();
  const body = all.map((s) => ({
    id: s.id,
    url: `/sightings/${s.id}/`,
    ...s.data,
    techniques: s.data.techniques.map((t) => t.id),
  }));
  // Dates serialize at the precision the source supports.
  return new Response(JSON.stringify(body, (_k, v) => (v && v.precision && v.iso ? v.iso : v), 2));
};
