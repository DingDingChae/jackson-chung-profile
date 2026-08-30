# Documentation

This directory contains the public documentation for the Jackson Chung profile. Each article names behavior, configuration, failure states, privacy boundaries, and verification. The built page bundles these articles for offline reading.

The typed `src/docsContent.ts` catalog imports these Markdown files directly at build time. It exposes each article's title, stable slug, raw body, and validated internal-link targets so the documentation browser can resolve links without a second copy of the content.

## Articles

- [Version provenance](core/version-provenance.md)
- [Language and tone](core/language-and-tone.md)
- [Narration](core/narration.md)
- [Dim sum](core/dim-sum.md)
- [Changelog](core/changelog.md)
- [Offline documentation](core/offline-docs.md)
- [Status](core/status.md)
- [Scheduled settings](settings/scheduled-settings.md)
- [Material appearance](appearance/material-appearance.md)
- [Logo customization](appearance/logo-customization.md)
- [Color picker](appearance/color-picker.md)
- [Element editor](appearance/element-editor.md)
- [Tabs and groups](navigation/tabs-and-groups.md)
- [Search and regular expressions](navigation/search-and-regex.md)
- [Command palette](navigation/command-palette.md)
- [Menus and overlays](navigation/menus-and-overlays.md)
- [Toy locks](security/toy-locks.md)
- [Support Tickets](security/support-tickets.md)
- [Unlock ladder](security/unlock-ladder.md)
- [Destructive confirmation](security/destructive-confirmation.md)
- [Authenticator](security/authenticator.md)
- [Local history](data/local-history.md)
- [Notifications](data/notifications.md)
- [Exports](data/exports.md)
- [External editor](data/external-editor.md)
- [Bulk actions](data/bulk-actions.md)
- [Personal vocabulary](privacy/personal-vocabulary.md)
- [Responsive accessibility](accessibility/responsive-accessibility.md)
- [Attention modes](accessibility/attention-modes.md)
- [File converter](tools/file-converter.md)
- [Local AI manager](tools/local-ai-manager.md)
- [Social embed](publication/social-embed.md)
- [Release process](publication/release.md)

## Review rule

The hand-written `feature-completeness.json` is the source list for this article index. Run `npm run check:features` after changing either list. A missing article, implementation link, localization state, evidence state, or verification list fails the check. Rows distinguish implemented, equivalent, and unavailable capabilities from their independent pending or verified evidence state.

