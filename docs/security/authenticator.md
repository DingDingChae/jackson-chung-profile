# Authenticator

Current state: unavailable.

Current limitation: Static hosting cannot provide the operating-system credential vault required for an authenticator destination.

Current limitation: No authenticator registration flow is exposed on the current static profile.

The current profile does not expose an authenticator destination or registration flow.

The intended authenticator contract covers RFC 6238 and RFC 4226, QR registration, countdown, search, grouping, and redacted export. None of those controls is available in the current static profile.

Static pages cannot use an operating-system credential vault. Browser-local protection is therefore described as weaker, and no stronger claim is made.

Suggested articles: [Toy locks](toy-locks.md), [Exports](../data/exports.md), [Local history](../data/local-history.md).

