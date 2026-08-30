# Roadmap

## Professional profile

- [ ] Complete the profile surface and verify all résumé-backed claims. (Profile implementation exists, verification pending.)
- [ ] Add built-output captures for every profile destination and supported theme.
- [ ] Verify LinkedIn and email actions from the deployed page.

## Shared surface contract

- [ ] Implement and verify every row in `feature-completeness.json`. (42 rows: 14 implemented, 13 equivalent, 15 unavailable, all verification pending.)
- [ ] Exercise settings, search, navigation, accessibility, privacy, and local tools in the production build.
- [x] Run the deliberate missing-row and false-evidence regression locally. (Missing article and built-output evidence remain covered by the checker schema.)

## Publication

- [ ] Verify the GitHub Pages deployment at the project base path.
- [ ] Verify Open Graph tags and the anonymous image fetch. (Metadata is present; deployed fetch remains pending.)
- [ ] Publish a unique release with generated line counts, timing, provenance, and downloadable page archive. (Workflow is wired; external run remains pending.)
- [x] Generate and locally verify product-specific `social-preview.png` and byte-identical `public/social-preview.png` at 1200x630.
- [ ] Upload `social-preview.png` through the GitHub repository settings after the root asset is verified.

Items remain unticked until implementation, local verification, and built-output evidence exist.

