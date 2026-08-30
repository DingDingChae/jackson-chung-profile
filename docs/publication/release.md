# Release process

The root build helpers obtain declared dependencies, build the production page, verify the output, and report timing, commit, and SHA-256. The installer helper creates an offline distributable archive for this static page. It does not pretend that a native installer exists.

The GitHub Pages workflow builds and deploys on every push and manual dispatch. It performs no test or lint job in Actions. Local validation remains the source of quality verdicts, while the workflow is responsible for building, publishing, and collecting safe failure output. Releases are unique, non-draft records tied to the intended commit and include line-count and timing evidence.

Suggested articles: [Version provenance](../core/version-provenance.md), [Social embed](social-embed.md).

