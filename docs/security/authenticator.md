# Authenticator

The local authenticator accepts an `otpauth://totp/` URI, QR image, clipboard image, camera input where supported, or manual parameters. Registration displays a local QR and grouped manual secret, then requires a current code before arming the entry.

Codes follow RFC 6238 and RFC 4226 with SHA-1, SHA-256, and SHA-512, six to eight digits, configurable periods, countdown, next-code preview, clock-skew reporting, search, grouping, reordering, and bulk actions. Ordinary exports omit usable secrets and say so. A separate secret export requires destructive confirmation.

Static pages cannot use an operating-system credential vault. Browser-local protection is therefore described as weaker, and no stronger claim is made.

Suggested articles: [Toy locks](toy-locks.md), [Exports](../data/exports.md), [Local history](../data/local-history.md).

