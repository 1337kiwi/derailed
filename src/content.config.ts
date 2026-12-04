import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  DELIVERY_IDS,
  FAMILY_IDS,
  GOAL_IDS,
  INTENT_IDS,
  DEPLOYER_KINDS,
  TARGET_IDS,
} from './lib/taxonomy';

// Dates carry their precision so we never imply more than the source supports.
// Accepts YAML dates/timestamps (2026-11-30, 2026-11-30T15:41:00Z) and quoted
// partial dates ('2026-04', '2025').
export type PDate = { date: Date; precision: 'year' | 'month' | 'day' | 'time'; iso: string };

const date = z.union([z.date(), z.string()]).transform((v, ctx): PDate => {
  if (typeof v === 'string') {
    const m = /^(\d{4})(?:-(\d{2}))?$/.exec(v);
    if (m) {
      return {
        date: new Date(Date.UTC(+m[1], m[2] ? +m[2] - 1 : 0, 1)),
        precision: m[2] ? 'month' : 'year',
        iso: v,
      };
    }
    v = new Date(v);
  }
  if (Number.isNaN(v.getTime())) {
    ctx.addIssue({ code: 'custom', message: 'invalid date; use YYYY, YYYY-MM, YYYY-MM-DD or an ISO timestamp' });
    return z.NEVER;
  }
  const iso = v.toISOString();
  return iso.endsWith('T00:00:00.000Z')
    ? { date: v, precision: 'day', iso: iso.slice(0, 10) }
    : { date: v, precision: 'time', iso: `${iso.slice(0, 16)}Z` };
});

const sourceShape = {
  title: z.string(),
  lang: z.string().optional(), // Language of the title when it differs from the page.
  url: z.url(),
  publisher: z.string().optional(),
  date: date.optional(),
};

const source = z.object(sourceShape).strict();

// A technique reference may carry what the source itself reports observing:
// a test, survey or measurement, stated with its subject and attributed to the source.
const techniqueRef = z
  .object({ ...sourceShape, findings: z.array(z.string()).default([]) })
  .strict();

const techniques = defineCollection({
  loader: glob({ base: './data/techniques', pattern: '*.yaml' }),
  schema: z
    .object({
      name: z.string(),
      // Permanent catalog number: the next free one when added, never reused.
      code: z.string().regex(/^CAT-\d{3}$/, 'code is CAT- and three digits, e.g. CAT-032'),
      summary: z.string().max(240),
      family: z.enum(FAMILY_IDS),
      goals: z.array(z.enum(GOAL_IDS)).min(1),
      delivery: z.array(z.enum(DELIVERY_IDS)).min(1),
      targets: z.array(z.enum(TARGET_IDS)).min(1),
      description: z.string(),
      variants: z
        .array(z.object({ name: z.string(), description: z.string() }).strict())
        .default([]),
      implementations: z
        .array(
          z
            .object({
              name: z.string(),
              url: z.url(),
              kind: z.enum(['open-source', 'commercial', 'research']),
            })
            .strict(),
        )
        .default([]),
      // How agents, their builders or others have responded: bypasses, mitigations.
      responses: z
        .array(z.object({ description: z.string(), source: z.url().optional() }).strict())
        .default([]),
            // Other techniques a reader should compare, each with what connects them.
      // List a pair once; both pages show it.
      related: z
        .array(z.object({ id: z.string(), why: z.string().max(60) }).strict())
        .default([]),
      references: z.array(techniqueRef).min(1),
      added: date,
      updated: date.optional(),
    })
    .strict(),
});

const sightings = defineCollection({
  loader: glob({ base: './data/sightings', pattern: '*.yaml' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string().max(400),
      techniques: z.array(reference('techniques')).min(1),
      // Earliest dated evidence the deployment was live. Fixed; never updated.
      seen: date,
      seen_approximate: z.boolean().default(false),
      // Who deployed it: a site, service, vendor or researcher. Not the agent's owner.
      deployed_by: z
        .object({
          name: z.string(),
          kind: z.enum(DEPLOYER_KINDS),
        })
        .strict(),
      location: z
        .object({
          surface: z.string(),
          // Hosts are redacted by default. Only name a host when the deployer is a
          // large organization or has already been publicly identified.
          host: z.string().optional(),
        })
        .strict(),
      trigger: z.string().optional(),
      delivery: z.array(z.enum(DELIVERY_IDS)).min(1),
      targets: z.array(z.enum(TARGET_IDS)).min(1),
      intent: z.enum(INTENT_IDS),
      collateral: z.string().optional(),
      detection: z.array(z.string()).default([]),
      timeline: z
        .array(
          z
            .object({
              date,
              approximate: z.boolean().default(false),
              event: z.string(),
              source: z.url().optional(),
            })
            .strict(),
        )
        .min(1),
      // Dated responses by agents, their builders or others.
      responses: z
        .array(
          z
            .object({ date, by: z.string(), description: z.string(), source: z.url() })
            .strict(),
        )
        .default([]),
      sources: z.array(source).min(1),
      added: date,
      updated: date.optional(),
    })
    .strict(),
});

const glossary = defineCollection({
  loader: file('data/glossary.yaml'),
  schema: z
    .object({
      term: z.string(),
      aliases: z.array(z.string()).default([]),
      definition: z.string(),
      url: z.url().optional(),
    }),
});

export const collections = { techniques, sightings, glossary };
