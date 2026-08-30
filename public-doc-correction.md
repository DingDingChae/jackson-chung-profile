# Public correction draft

This file is a correction draft for three earlier project updates that were truncated or incomplete. It is intentionally not posted to GitHub.

## Correction 1: implementation status

The profile implementation is present in the `main` branch at commit `61bd0d97f4856d227cc09064951c7d172b1515c9`. The public profile is available at [https://dingdingchae.github.io/jackson-chung-profile/](https://dingdingchae.github.io/jackson-chung-profile/). The profile content remains limited to claims supported by the supplied résumé and the approved LinkedIn URL. The phone number and original résumé PDF are not published.

## Correction 2: verification status

The exact local verification paths are:

- `tests/app-rendering.test.tsx`
- `tests/runtime-contracts.test.ts`
- `tests/docs-browser.test.ts`
- `scripts/check-feature-completeness.mjs`
- `scripts/check-docs-consistency.mjs`
- `scripts/check-social-preview.mjs`

The published workflow run is [33283945677](https://github.com/DingDingChae/jackson-chung-profile/actions/runs/33283945677). Its measured workflow duration was `00:00:32`, from workflow start through release publication update. The capture files in `docs/captures/` were taken from commit `22838938874c714df7d2981b577436da43770cfb`. The rendered source files photographed by those captures are byte-equivalent between that capture commit and release commit `61bd0d97f4856d227cc09064951c7d172b1515c9`; the captures are therefore evidence for their listed states, not captures taken from the final release commit.

## Correction 3: release and repository preview

The verified release is [v1.0.0-build.7.1](https://github.com/DingDingChae/jackson-chung-profile/releases/tag/v1.0.0-build.7.1). The page-level Open Graph image is served and verified by the deployed page. GitHub's repository Social preview still requires a manual action because the supported command-line route does not expose that upload.

Manual action: open the repository's **Settings**, choose **General**, find **Social preview**, select **Upload an image**, and upload the root file `social-preview.png`. This draft must not be posted until that manual setting is completed or intentionally left outstanding in the public record.
