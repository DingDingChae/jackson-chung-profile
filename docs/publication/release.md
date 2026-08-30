# Release process

Current state: implemented.

The root build helpers obtain declared dependencies, build the production page, verify the output, and report timing, commit, and SHA-256. The installer helper creates an offline distributable archive for this static page. It does not pretend that a native installer exists.

The GitHub Pages workflow builds and deploys on every push and manual dispatch. It performs no test or lint job in Actions. Local validation remains the source of quality verdicts, while the workflow is responsible for building, publishing, and collecting safe failure output. Each successful run creates one unique non-draft release tag tied to the triggering commit, attaches the static Pages archive, `line-count.txt`, and `provenance.json`, then updates the release notes with the measured workflow start, completion, and duration timestamps. A failed build or publication leaves safe output collection available without claiming a release.

The workflow intentionally does not run the feature inventory check because the inventory records honest pending, equivalent, and unavailable states while the profile surface continues to mature. The local command remains available for contributors and is the authoritative schema check. It must not be described as release verification until every row has real tests, built-output interactions, and capture evidence.

Suggested articles: [Version provenance](../core/version-provenance.md), [Social embed](social-embed.md).

