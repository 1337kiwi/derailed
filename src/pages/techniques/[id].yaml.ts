import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';

export const getStaticPaths = (async () =>
  (await getCollection('techniques')).map((t) => ({ params: { id: t.id }, props: { file: t.filePath! } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => new Response(readFileSync(props.file, 'utf8'));
