# Contributing

Seen a technique used against AI agents, or a site deploying one? Open a [pull request](https://github.com/RunSybil/derailed/pulls) that adds it as a YAML file. If you would rather not write the entry, open an [issue](https://github.com/RunSybil/derailed/issues/new) with a link to the source.

## What counts

<table>
<thead><tr><th scope="col">Entry</th><th scope="col">Criteria</th></tr></thead>
<tbody>
<tr><th scope="row">Technique</th><td>Aimed at AI agents. Deployable by the site, service or target the agent visits. At least one public source.</td></tr>
<tr><th scope="row">Sighting</th><td>A real deployment with real visitors. Dated. At least one source.</td></tr>
<tr><th scope="row">Out of scope</th><td>Attacks on users through their agents, jailbreaks and attacks on models.</td></tr>
</tbody>
</table>

## Writing an entry

- Link a source for every claim.
- Give dates as precisely as the source does: `2026-11-30`, `'2026-11'` or `'2026'`.
- Name the deployer only where a source names it. Otherwise use `unknown`.
- Name the host only for large organizations or deployers already identified in public. Otherwise describe the surface.
- Intent is the deployer's purpose. The same injection can be `deterrent` on a blog and `defensive` on a bug bounty target.
- What a deployment did to its visitors goes in the sighting's `timeline`. Test results and vendor claims go in `findings` on the reference that reports them.

## Adding the file

Each entry is one file in `data/techniques/` or `data/sightings/`, named by its ID in lowercase with hyphens. Start from a template below. Run `pnpm check` before you open the pull request.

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
related:               # optional: techniques to compare; list a pair once, both pages show it
  - { id: , why: }     # why: what connects them, e.g. "same bot classification"
responses:             # optional, shown as countermeasures: how agents or their builders respond (bypasses, mitigations)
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
responses: []          # shown as countermeasures; dated: { date, by, description, source }
sources:
  - { title: , url: , publisher: , date: }
added:
```
