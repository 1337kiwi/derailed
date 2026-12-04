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

## Review

A new or changed entry is merged when it is:

- **Complete.** Every claim has a source, and each finding reports the result that bears on agents, not only a side figure.
- **Researched.** Every source exists and says what the entry says it does, with a matching date. The best-known real deployments of the mechanism are covered, and known bypasses are recorded as `responses`.
- **Deduplicated.** No technique, variant, reference, finding or glossary term repeats one already in the catalog. Overlapping techniques are linked with `[[technique-id]]`.
- **Worth including.** It adds a mechanism, deployment or result the catalog lacks. Toolkits, methods and background that no deployer uses stay out.
- **In scope.** It meets the definitions above and "What counts" in CONTRIBUTING.md. An attack on users or models stays out even when described as a defence, unless a source shows it deployed against visiting agents.
- **Transferable.** A CTF or other competition counts only for techniques that would work the same way on a real site, service or file. Puzzle mechanics, such as decoy flags inside a challenge's own logic, stay out.
- **Framed as above.** The deployer defends its own systems, agents and their builders are neutral, and no named party is cast as an attacker beyond what its sources show.

## Site

- Pages lead with what they show, then the data. A technique page opens with its summary and tags, then the mechanism; index pages open with their tables. Data is sortable, filterable tables, key/value blocks, and tags that act as filters.
- Copy is short. Titles are noun phrases. Guidance for contributors lives in CONTRIBUTING.md.
- A description explains its own technique to a reader who has seen no other page: what is deployed and where, what the agent does when it meets it, and what the deployer learns or gains. Concrete nouns (the file, the header, the agent), one idea per sentence with full stops between ideas (no semicolons in prose), and plain statements of what happens; no contrast framing ("not X but Y", "rather than", "unlike") and no abstractions such as "signal" or "inverts".
- Comparisons between techniques go in `related`, each with a few words on what connects them ("same bot classification", "both plant false leads"). A pair is listed once and shown on both pages. A description links another technique only when the mechanism itself uses it, e.g. a hidden link that leads into a maze.
- Theme: black `#000`, lime `#daf902`, lavender `#b9b6fe`, hack-back orange `#ff3600`, borders `#262626` / `#404040`; Clash Display headings, IBM Plex Mono and IBM Plex Sans text.
- In Astro templates, inline links sit mid-line so the spaces around them survive the build.

## Workflow

- `pnpm check` passes before a change is done; the build validates every entry.
- New material extends an existing technique where it fits (variant, reference, finding) and becomes a new technique where it is a new mechanism.
- After changing `public/mascot.webp`, run `scripts/render-og.sh` to refresh the share image.
- Commit messages are a subject line and, when useful, a body.
