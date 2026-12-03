# Contributing entries

One file per entry. The filename is the ID: lowercase, hyphenated. Run `pnpm check` before you commit. It fails on:

- an unknown field
- a vocabulary value that isn't in `src/lib/taxonomy.ts`
- a missing required field or source
- a reference to a technique that doesn't exist
- a bad date

## Criteria

| | |
|---|---|
| **Technique** | Aimed at AI agents specifically, not humans or generic bots. Deployable by a site, service or target. At least one public source. |
| **Sighting** | A real deployment observed outside a lab. Dated. At least one source. |
| **Out of scope** | Attacks on users through their agents, jailbreaks, and attacks on models. |

## Ground rules

1. **Every claim has a source.** What a deployment did to its visitors goes in the sighting's `timeline`. A test, survey or vendor claim goes in `findings` on the reference that reports it: the subject, then the result, attributed to the vendor where it is the vendor's own claim. There is no score.
2. **Dates at the precision the source supports.** Use `2026-11-30`, `'2026-11'` or `'2026'`, and quote partial dates. Use `seen_approximate` / `approximate` for "on or before".
3. **Deployer is who the sources name.** Where no source names one, use `unknown`.
4. **Redact small sites.** Only set `location.host` when the deployer is a large organization or has already been publicly identified. Describe the surface instead.
5. **Intent is about the deployer, not the mechanism.** The same injection can be `deterrent` on a blog and `defensive` on a bounty target.
6. **Terminology.** The site, service or researcher that deploys a technique is the *deployer*. "Operator" means whoever runs the agent.

## Checking document canaries

Separate the test input (probe) from the check on the output (detector), as in [Derczynski et al., *garak: A Framework for Security Probing Large Language Models*](https://arxiv.org/abs/2406.11036). For a document canary, record what counts as a hit and check whether the agent followed the instruction or only quoted the marker. Varying the surrounding text while checking for the same marker tests one mechanism, not several. A lab result belongs in the reference’s findings, not in sightings.

## Technique template — `data/techniques/<id>.yaml`

```yaml
name:                  # Title Case
code:                  # CAT-###: the next free number; permanent, never reused
summary: >-            # ≤ 240 chars
family:                # tarpit | rabbit-hole | harness-friction | canary | injection | booby-trap
goals: []              # detect deter delay divert degrade attribute counterstrike
delivery: []           # html-comment js-comment hidden-text hidden-link http-response http-header robots-txt interstitial generated-content network-service file-artifact
targets: []            # crawler browsing-agent coding-agent pentest-agent any-llm-agent
description: |-
  Paragraphs separated by blank lines. `code` and [[technique-id]] links are allowed; HTML is escaped.
variants:              # optional
  - name:
    description:
implementations:       # optional
  - { name: , url: , kind: open-source }   # open-source | commercial | research
responses:             # optional: how agents or their builders respond (bypasses, mitigations)
  - { description: , source: }
references:
  - title:
    url:
    publisher:
    date:
    findings: []       # optional: "<subject>: <result>", as the source reports it
added:
```

## Sighting template — `data/sightings/<id>.yaml`

```yaml
title:
summary: >-            # ≤ 400 chars
techniques: []         # technique IDs
seen:                  # earliest dated evidence it was live; never updated
seen_approximate: false
deployed_by:
  name:
  kind: unknown        # cloud-provider | site-owner | security-vendor | researcher | unknown
location:
  surface:
  host:                # optional; see rule 4
trigger:               # optional
delivery: []
targets: []
intent: unknown        # defensive | deterrent | hack-back | research | malicious | unknown
collateral:            # optional
detection: []
timeline:
  - { date: , event: , source: }
responses: []          # dated responses: { date, by, description, source }
sources:
  - { title: , url: , publisher: , date: }
added:
```
