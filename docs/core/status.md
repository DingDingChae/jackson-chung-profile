# Status

Current state: browser equivalent

Current limitation: The static build reads its served build-provenance.json record and reports it independently. It is not registered with an authenticated shared status service.

The status view reads the build-bound static `build-provenance.json` record from the same base path as the running page. It shows the record's version, updated-at time, and commit when those fields validate. It reports whether the static record was served or is still being read, and it keeps unavailable provenance visibly unavailable.

The page does not infer a deployment or release result from a hard-coded value. A check that has not run remains unrun, and the local Chuts are identified as separate from publication. When a shared status service is unavailable, the page remains a local status view and explains that it was not synchronized.

Suggested articles: [Version provenance](version-provenance.md), [Release process](../publication/release.md).

