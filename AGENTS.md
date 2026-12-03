# AGENTS.md

How entries, copy and UI are written here. [CONTRIBUTING.md](CONTRIBUTING.md) has the schema and templates.

## Purpose

derailed.ai records **techniques** used against visiting AI agents and dated **sightings** of those techniques deployed in the wild. Its value is what is deployed, by whom, when, with what intent, and with what measured effect.

## Framing

- The site, service or researcher that deploys a technique is the **deployer**, and is described as a defender of its own systems. "Operator" means whoever runs the agent.
- Agents and their builders appear as neutral parties. Their reactions are recorded in `responses`, shown as "countermeasures": who, what, and a source.
- Claims about any named organization are limited to what a source directly shows.
- Intent describes the deployer's purpose, labelled at the most conservative level the evidence supports. `hack-back` is acting on the machine that runs the agent, which corresponds to the goal `counterstrike`.
- Attribution states what the sources show.
- Wording is plain and descriptive: "agent", "pentest agent", "deployer".
- Hosts are named for large organizations and for deployers that have already been publicly identified; other sites are described by surface.

## Data

- Every claim has a source URL, and every date has the precision its source supports.
- `seen` is the earliest dated evidence that a deployment was live.
- What a deployment did to real visitors belongs in its sighting's `timeline`. Tests, surveys and vendor claims are `findings` on the reference that reports them, each with its subject. Nothing is scored.
- Every technique mentioned in prose is a `[[technique-id]]` link, and every named tool, paper or acronym has a `data/glossary.yaml` entry with a verified URL.
- A technique is a distinct mechanism. Related forms are `variants` of it.
- A technique has a Title Case `name` and a permanent `code` (`CAT-###`, the next free number, never reused). Its file slug is the internal key used in URLs and `[[technique-id]]` links.
- A technique is aimed at AI agents and deployable by the site, service or target the agent visits.
- A sighting is a real deployment with real visitors.
- A sighting describes the deployment and links to where the original content is public.

## Site

- Pages lead with what they show, then the data. A technique page opens with its summary and tags, then the mechanism; index pages open with their tables. Data is sortable, filterable tables, key/value blocks, and tags that act as filters.
- Copy is short. Titles are noun phrases. Guidance for contributors lives in CONTRIBUTING.md.
- Theme: black `#000`, lime `#daf902`, lavender `#b9b6fe`, hack-back orange `#ff3600`, borders `#262626` / `#404040`; Clash Display headings, IBM Plex Mono and IBM Plex Sans text.
- In Astro templates, inline links sit mid-line so the spaces around them survive the build.

## Workflow

- `pnpm check` passes before a change is done; the build validates every entry.
- New material extends an existing technique where it fits (variant, reference, finding) and becomes a new technique where it is a new mechanism.
- After changing `public/mascot.webp`, run `scripts/render-og.sh` to refresh the share image.
- Commit messages are a subject line and, when useful, a body.
