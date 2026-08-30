# Personal vocabulary

Current state: browser equivalent.

Current limitation: The browser equivalent validates a bounded local JSON object but does not ship private vocabulary values or a cross-application cache.

The settings surface always includes a local JSON upload control. The loader validates a versioned bounded schema, size, depth, entry count, key safety, string fields, duplicate keys, and unexpected fields before applying anything.

Values stay in browser-local storage and are applied only to private user-facing text. Clearing the cache restores original wording immediately. No network request, source path, payload, or cache metadata enters logs, exports, history, analytics, captures, or public files.

Suggested articles: [Language and tone](../core/language-and-tone.md), [Exports](../data/exports.md).

