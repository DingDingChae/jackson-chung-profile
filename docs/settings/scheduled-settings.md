# Scheduled settings

Current state: browser equivalent.

Current limitation: Local date, time, and weekday controls are available. Privileged external sources and shared credential storage are unavailable on static hosting.

Scheduled settings can temporarily change language, theme, density, accent, fonts, motion, display name, and other exposed appearance values. Rules have stable identifiers, labels, enabled state, optional date and time bounds, a daily or selected-weekday pattern, local timezone disclosure, and deterministic precedence.

Local values are preferred. Validated HTTPS sources and Home Assistant boolean sources are bounded, allowlisted, and fail safe. Redirects, embedded credentials, oversized responses, stale generations, and invalid fields are refused. A failed refresh keeps the last valid local state and shows a recoverable notification.

Suggested articles: [Language and tone](../core/language-and-tone.md), [Material appearance](../appearance/material-appearance.md).

