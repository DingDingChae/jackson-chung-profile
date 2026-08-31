# Local file converter

Current state: browser equivalent

Current state: implemented for local file import.

Current limitation: The static build enables bounded byte inspection, safe text and JSON preview, and JSON-to-Markdown conversion. PDF writing, image conversion, audio, video, archive, and binary adapters remain unavailable until bundled offline adapters are proven.

The converter reads a selected file through `File.arrayBuffer()` and enforces a 2 MB source bound before inspecting bytes. It detects PNG and PDF signatures, valid JSON, and UTF-8 text without trusting a filename extension. JSON and text receive a bounded local preview. JSON can be converted to a UTF-8 Markdown document, and the download action appears only after output encoding and size validation succeed. The source is never uploaded or modified.

The categorized adapter catalog covers documents and PDF, images, audio, video, archives, structured data and spreadsheets, code and text, and binary encodings. Available and unavailable formats are both shown, with exact capability reasons. This static build enables only the verified JSON-to-Markdown adapter and UTF-8 text preview. PDF and PNG detection is informative, while PDF writing, image conversion, audio, video, archive, and binary adapters remain unavailable until a bundled offline adapter can be proven.

Inputs and outputs are bounded, local, validated, and atomic. The queue supports preview, target guidance, batch selection, progress, pause, resume, cancellation, restart recovery, and per-file converted, skipped, cancelled, or failed outcomes. No network service or developer-machine executable makes an adapter appear enabled.

Suggested articles: [Exports](../data/exports.md), [Responsive accessibility](../accessibility/responsive-accessibility.md).

