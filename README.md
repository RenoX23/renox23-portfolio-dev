# Renold Stephen R — Applied AI Engineering

The portfolio opens with an interactive architecture study of routing, retrieval and guarded actions and presents six systems across evaluation, document intelligence and agent workflows. Each case study includes the architecture, engineering decisions, recorded benchmark, limitations and source links. Open a shared case study with a URL such as `?work=evalgate`.

On wide desktop screens, document scrolling moves six panels through a pinned window. Project buttons jump directly to a panel, and Skip showcase continues to research. Compact screens and reduced-motion browsers use the regular card layout.

Browse the project archive or filter the flagship systems by category or stack. Press Ctrl+K or Cmd+K to search the project evidence. Night Console uses illuminated circuit layers. Paper Studio uses textured paper and ink. Both editions share the same case studies and respect reduced-motion preferences.

Run `npm ci` followed by `npm run dev` on Node 22.12+. Before release, run `npm test` and `npm run build`. For the browser checks, run `npm run preview -- --port 4183` and then `node tests/browser.mjs` with Edge installed. Set `PORTFOLIO_URL` to test a deployment.

The six capability cards cross-filter the flagship projects. The foundations panel links five synthetic benchmarks to their respective source directories. Night Console accepts route, retrieve, act and help at its workflow prompt. The contact composer opens a draft in the visitor's email app.

The public content is in `src/content.json`. Benchmark values reflect the linked project reports. Research records distinguish journal publication, conference presentation, registered IP and completed research. Private intake lives in `context/`.

The site uses React, Vite, Framer Motion, and native browser transitions. The current production build is published with `npx vercel --prod`. Automatic deployment requires connecting the GitHub integration to this repository.

[Open the public portfolio](https://renox23-portfolio-dev.vercel.app/)
