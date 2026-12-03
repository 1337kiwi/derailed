import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';

export const getStaticPaths = (async () =>
  (await getCollection('sightings')).map((s) => ({ params: { id: s.id }, props: { file: s.filePath! } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => new Response(readFileSync(props.file, 'utf8'));
