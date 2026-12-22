## Decisions
- Portfolio is a single page in src/routes/index.tsx with content arrays at the top; why: easy to edit.
- Design tokens and fonts live in src/styles.css; why: one design system.
- The resume is served from public/Sejla_Ali_Resume.pdf through a same-origin download link without a new-tab target; why: avoid preview popup restrictions, and replacing the file updates the site.
- Visual style is plain and editorial: white ground, one typeface (Schibsted Grotesk), small radii, solid colour fields behind straight previews. No italic accent words, uppercase eyebrows, pills, tilted mockups, numbered labels or scroll reveals; why: the earlier look read as AI-generated.
- The homepage has one still illustration, src/components/home/StudioIllustration.tsx: Sejla at a desk in New York with their interests around the room. It has a wide layout for phones and tablets and a tall one for desktop, built from the same parts. It is not interactive; why: an earlier interactive skyline with a time slider was confusing and felt less like an illustration.
