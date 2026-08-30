# Language, tone, and School mode

Current state: implemented.

The profile provides English, playful Hong Kong-style Cantonese, and bilingual presentation. English and Cantonese funny levels are independent, persist locally, and default to level 5. The emoji setting applies only to dialog and message-box decoration, never to control labels or accessible names.

School mode is an off-by-default, user-renamable presentation mode. When enabled, it uses English and removes the other language, funny-level, personal-vocabulary, and dim-sum surfaces from discovery. Previous choices remain stored and return when the mode is turned off. The mode is a user-experience setting, not a security boundary. Clearing this page's local storage resets it.

Current state: browser equivalent.

Current limitation: This static profile provides a local focused-profile equivalent. It cannot share a credential or record across unrelated browser origins.

Verification covers all language modes, both slider extremes, persistence, live same-origin updates, keyboard operation, and long bilingual labels.

Suggested articles: [Personal vocabulary](../privacy/personal-vocabulary.md), [Tabs and groups](../navigation/tabs-and-groups.md).

