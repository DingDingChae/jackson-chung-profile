# Handoff

## Current state

The publication lane owns the public inventory, categorized feature articles, root build helpers, publication workflow, social image, and privacy checks. The inventory has 42 hand-written rows: 14 implemented, 13 browser equivalents, and 15 currently unavailable. All 42 verification states remain pending until focused tests, built-output interactions, and real captures are recorded.

## Verification

- `npm run check:features` validates the hand-written inventory, linked articles and implementation paths, implementation states, localization states, and independent test, interaction, and capture evidence fields. `npm run check:features -- --self-test` proves missing-row and false-evidence regressions turn red.
- `npm run check:vocabulary` scans tracked text files for phone-number-shaped values, machine-specific absolute paths, résumé source names, and attachment paths. When a private source and its `PRIVATE_VOCABULARY_LOCK` are explicitly available, it also compares the source SHA-256 to that lock.
- `node scripts/check-social-preview.mjs` validates the 1200x630 PNG signature and byte identity between `social-preview.png` and `public/social-preview.png`.
- `npm run count:lines` is the only supported line-count route.
- The GitHub workflow builds and deploys, then creates one unique non-draft release on successful publication with the static archive, line-count evidence, provenance, and final measured workflow timing. It does not run test or lint jobs.

## Remaining work

The UI lane must implement the remaining equivalent and unavailable surfaces under `src/`. After each verified surface lands, update its inventory evidence fields, capture records, deployment evidence, and roadmap ticks from the built output. The GitHub social-preview repository setting remains a manual step after `social-preview.png` is uploaded in Settings.

## Privacy boundary

The public repository must not contain the phone number, original résumé, credential values, private vocabulary values, or unapproved profile claims. Static browser storage is not equivalent to an operating-system credential vault, and the page must say so where relevant.

