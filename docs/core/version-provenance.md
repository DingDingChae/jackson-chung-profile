# Version and build provenance

Current state: implemented

The build command runs `scripts/build-provenance.mjs` before Vite. The script reads the version from `package.json`, records a UTC ISO-8601 build timestamp, records `GITHUB_SHA` when the build runs in GitHub Actions, writes `public/build-provenance.json`, and injects the same values as `VITE_BUILD_VERSION` and `VITE_BUILD_UPDATED_AT` for the bundle. Local builds use the current build time and identify their commit as `local-uncommitted-build` unless the caller supplies `SOURCE_COMMIT`.

The opening view shows the injected version and the updated-at date and local time, including seconds and timezone. The Status view also reads the deployed static `build-provenance.json` record and displays its version, timestamp, and commit when the record is valid. Launch time and file timestamps are never used as substitutes.

If either the injected values or the static record is absent or invalid, the interface says that provenance is unavailable. It does not invent a date or report a pending publication as a successful deployment. The display name can change locally without changing package identity, storage keys, deployment path, or release metadata.

Verification covers generation before Vite, matching injected and static values, a valid record, an unavailable record, stale-fallback rejection, narrow layouts, large text, and screen-reader output.

Suggested articles: [Release process](../publication/release.md), [Responsive accessibility](../accessibility/responsive-accessibility.md).

