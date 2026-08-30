# Notifications

Current state: implemented.

Informational, success, progress, and non-decision error states use corner notifications. Warnings and errors remain until dismissed. The notification center makes dismissed items reviewable and supports selection, bulk dismiss, bulk deletion through destructive confirmation, and filtered export.

Long operations show real progress where started, disable the submitting control, refuse re-entry in the handler, and expose cancellation or partial outcomes.

Suggested articles: [Bulk actions](bulk-actions.md), [Destructive confirmation](../security/destructive-confirmation.md).

