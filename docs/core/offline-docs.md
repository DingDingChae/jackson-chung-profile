# Offline documentation

Current state: implemented.

Feature articles are bundled at build time and rendered through one isolated Markdown renderer. Article links resolve inside the documentation browser. The documentation search covers titles and body text, with plain text as the default and an explicit regular-expression mode.

The build checks that every article in the repository is included in the bundle. An unavailable article is a build failure, not an empty loading state.

Suggested articles: [Release process](../publication/release.md), [Status](status.md).

