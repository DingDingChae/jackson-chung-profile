# Version and build provenance

The opening view shows the running version and the updated-at date and local time, including seconds and timezone. Both values come from build or release provenance bound to the running output. Launch time and file timestamps are never used as substitutes.

If provenance is absent or invalid, the interface says that it is unavailable. It does not invent a date. The display name can change locally without changing package identity, storage keys, deployment path, or release metadata.

Verification covers a valid provenance record, an unavailable record, narrow layouts, large text, screen-reader output, and a deliberate removal of each provenance boundary.

Suggested articles: [Release process](../publication/release.md), [Responsive accessibility](../accessibility/responsive-accessibility.md).

