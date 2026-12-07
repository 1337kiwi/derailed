# derailed.ai

Counter-Agent Techniques: a database of techniques used against AI agents (tarpits, decoys, canaries, booby-trapped artifacts, injected instructions) and dated sightings of them in the wild.

Static site built with [Astro](https://astro.build). Every entry is a YAML file validated against a schema at build time.

```
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # validates all entries, outputs dist/
pnpm check      # type-check + build
```

## Layout

| Path | What |
|---|---|
| `data/techniques/<id>.yaml` | One technique: mechanism, variants, implementations, countermeasures (`responses`), references with findings |
| `data/sightings/<id>.yaml` | One in-the-wild deployment: date seen, who deployed it, trigger, intent, timeline |
| `data/glossary.yaml` | Named projects, papers and terms; linked automatically wherever they appear |
| `src/lib/taxonomy.ts` | Controlled vocabularies (families, goals, delivery, targets, intents) |
| `src/content.config.ts` | The schema |
| `scripts/og.html`, `scripts/render-og.sh` | Source and renderer for `public/og.png` (share image: the cat on black). Re-run after changing `public/mascot.webp`. |

## Outputs

- `/`, `/sightings/`, `/taxonomy/`, `/about/`, `/contribute/`, `/api/`
- `/api/techniques.json`, `/api/sightings.json`: the full dataset
- `/llms.txt`: Markdown index of every technique and sighting for agents, generated from the data
- `/techniques/<id>.yaml`, `/sightings/<id>.yaml`: source entries

## Deploy

`.github/workflows/deploy.yml` runs `pnpm check` on every push and pull request, then deploys `dist/` to Cloudflare Pages (project `derailed`) with Wrangler: `main` to production at https://derailed.ai, pull requests to a preview URL. It needs the repo secrets `CLOUDFLARE_API_TOKEN` (Account → Cloudflare Pages → Edit) and `CLOUDFLARE_ACCOUNT_ID`.

## Local previews

To preview through a tunnel, create a gitignored `.env.local`:

```
SITE_URL=https://<tunnel-host>         # canonical and og:image URLs
ALLOWED_HOSTS=<tunnel-host>            # comma-separated; for dev/preview servers
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for adding entries and [AGENTS.md](AGENTS.md) for the editorial rules.

## License

Code is [MIT](LICENSE). The dataset in `data/` (techniques, sightings, glossary) is [CC BY 4.0](data/LICENSE): reuse it freely with credit to derailed.ai. Quoted text and linked sources belong to their owners.
