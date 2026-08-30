# Handoff

## Current state

The documentation lane owns the public inventory, categorized feature articles, root build helpers, publication workflow, roadmap, handoff, and privacy checks. The initial source surface is a placeholder, so implementation rows remain unticked until the production build proves them.

## Verification

- `npm run check:features` validates the hand-written inventory and every linked article and implementation path.
- `npm run check:vocabulary` validates the public boundary when a private source is explicitly available, and otherwise reports an outsider skip.
- `npm run count:lines` is the only supported line-count route.
- The GitHub workflow builds and deploys, but does not run test or lint jobs.

## Remaining work

The UI lane must implement the profile and the declared surfaces under `src/`. After it lands, update inventory checks, capture records, deployment evidence, and roadmap ticks from the built output. The social-preview repository setting remains a manual step.

## Privacy boundary

The public repository must not contain the phone number, original résumé, credential values, private vocabulary values, or unapproved profile claims. Static browser storage is not equivalent to an operating-system credential vault, and the page must say so where relevant.

