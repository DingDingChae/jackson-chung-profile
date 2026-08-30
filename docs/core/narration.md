# Narration

Narration is available but off by default. The user selects English, Cantonese, or both in serialized order. Each language has its own runtime voice picker, automatic selection, rate, pitch, and fallback status. Voice identities are stored by stable platform identity when available, not display name.

The queue is serialized, debounced, and bounded. It yields to assistive technology and reduced-sound preferences. Network-backed voices are identified as such and may be unavailable offline.

Suggested articles: [Language and tone](language-and-tone.md), [Responsive accessibility](../accessibility/responsive-accessibility.md).

