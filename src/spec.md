# Specification

## Summary
**Goal:** Replace the site-wide company logo with the newly uploaded logo image.

**Planned changes:**
- Generate square-cropped, transparent-background PNG logo assets (512x512 and 128x128) from `IMG_20260210_165136.jpg` and store them under `frontend/public/assets/generated`.
- Update `frontend/src/content/brandAssets.ts` to reference the new logo asset paths under `/assets/generated/`.
- Ensure the header logo in `frontend/src/components/layout/HeaderNav.tsx` renders the new logo and keeps English alt text including the company name from `frontend/src/content/companyContent.ts`.
- Remove/replace any remaining references to the previous logo asset paths across the project.

**User-visible outcome:** The website displays the new company logo consistently (including in the header) using optimized PNG assets.
