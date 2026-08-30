# Social embed

Current state: implemented.

The published page serves product-specific Open Graph metadata, including an absolute HTTPS image URL, dimensions, alternative text, site name, and `twitter:card=summary_large_image`. The social image is generated from the project mark and real profile design by `scripts/generate-social-preview.py`, committed at the repository root, and copied byte-for-byte into the served output when a subdirectory is required. `scripts/check-social-preview.mjs` verifies the PNG signature, exact 1200x630 dimensions, and byte identity.

Publication checks fetch the deployed HTML and image anonymously. The GitHub social-preview setting remains a manual upload surface because the public CLI does not expose it.

Suggested articles: [Release process](release.md), [Logo customization](../appearance/logo-customization.md).

