# Portfolio software and technical setup

<a id="mohamad-sabbagh--ai-research-portfolio"></a>
<a id="research-dossier--portfolio-website"></a>
<a id="what-this-repository-is"></a>
<a id="tech-stack-website"></a>
<a id="running-locally"></a>
<a id="repository-structure"></a>
<a id="five-external-projects-do-not-modify"></a>
<a id="website-sections"></a>
<a id="design-principles"></a>

The repository combines a six-project research and engineering overview, evidence-linked documentation and a static React18 + TypeScript website built with Vite. The scientific repositories remain separate; this site does not load models, train weights, collect data or offer live inference.

## Runtime and commands

Use **Node 24.23.0 LTS**, recorded in `.nvmrc` and the package engine range. The existing Replit configuration retains static deployment, `npm run build` and `dist/`, with its runtime module updated to `nodejs-24`. The exact provider patch and deployment revision must be checked when publishing; local runtime success does not prove a remote deployment.

```sh
npm ci
npm run check:content
npm run typecheck
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

`npm run build` performs real TypeScript project compilation followed by Vite's production bundling. The preview serves the actual `dist` build for local inspection; it is not an Internet production server. `npm run dev` retains the Replit-friendly development port5000. Use the lockfile; do not replace dependencies with stubs or treat syntax-only checking as compilation. React18, TypeScript, the existing icon/animation dependencies and the static hosting architecture remain. A targeted Vite6/security-transitive correction replaces the vulnerable historical Vite5 toolchain; this is a build/security maintenance change, not a new framework.

## Content and evidence

- `data/projects.json`:single maintained structured project record, including the six stable IDs, order, specific methods, scoped values, source revisions, visuals, original metadata keys and direct evidence links.
- `src/content.ts`:typed JSON boundary and base-aware asset/document URL helpers.
- `src/App.tsx`:semantic Header, Hero, project index, featured research, five selected project entries, methods, evidence, reading guide and footer.
- `src/index.css`:navy/teal tokens, responsive layouts, tested light/dark states, visible focus and reduced-motion rules; system fonts, no external font service.
- `tools/check-content.mjs`:small deterministic source/content consistency check. It validates IDs/order, required fields, brief headings, numerical references, immutable evidence links, exact-case local targets/anchors, visual files and unsafe SVG/URL patterns. It performs no network request or scientific computation.
- `docs/`:research statement, selected overview, observable project matrix, source/evidence availability, capability map, evidence register and discipline-specific reading guide.
- `project_briefs/`:World Models, ECG, Satellite, Aircraft, Waste and Rainfall, each with problem/methods/contributions/findings/access/limitations/future directions.
- `public/`:released World Models schematic, five original project-specific explanatory visuals, favicon and portfolio social card. No patient, game or fabricated model-result imagery is bundled.

The website reads project content directly from JSON. Public claim-level links use exact scientific source revisions; navigation uses the canonical repositories. Method attribution and asset/model/data restrictions remain at the original projects. The portfolio's scoped MIT license does not relicense external scientific material. See [NOTICE](NOTICE).

## Website structure and hosting continuity

The existing public URL remains the intended canonical destination. Its prior deployment is preserved during local work; updating source is distinct from publishing Replit. The prepared canonical/OpenGraph card URL becomes valid for the new image only after authorized deployment and actual asset readback. No new host, custom domain, backend, analytics, database or account integration is introduced. No CV download/contact form is added.

Root and subpath asset handling uses Vite's relative build base and `import.meta.env.BASE_URL`. The page has one route with stable fragment navigation and preserves the old research/projects/evidence/contact entry points. Direct dossier links remain useful if optional badges, images or browser JavaScript fail. No private .env, source map, credential, backup, local log or authorization packet belongs in the released tree or built site.

## Portfolio verification workflow

The prepared `Portfolio Build & Integrity Checks` workflow performs clean Node 24 dependency installation, content integrity, TypeScript and production build with read-only repository permission and reviewed official action pins. Its manual execution, actual hosted result and tested SHA require the separate publication decision. Dynamic badges report actual hosted/release state when available; unavailable status is not a pass. This software check does not independently validate the six projects' scientific experiments.

## Project and reading routes

[World Models](project_briefs/WORLD_MODELS_BRIEF.md) · [ECG](project_briefs/ECG_BRIEF.md) · [Satellite](project_briefs/SATELLITE_BRIEF.md) · [Aircraft](project_briefs/AIRCRAFT_BRIEF.md) · [Waste](project_briefs/WASTE_BRIEF.md) · [Rainfall](project_briefs/RAINFALL_BRIEF.md)

[Overview](docs/ONE_PAGE_RESEARCH_DOSSIER.md) · [Research statement](docs/RESEARCH_STATEMENT.md) · [Evidence register](docs/EVIDENCE_TRACEABILITY_MATRIX.md) · [Reading guide](docs/PROFESSOR_READING_PATH.md) · [Availability](docs/SOURCE_OF_TRUTH.md)
