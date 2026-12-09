# Resumes

This folder holds one LaTeX resume per target role, all built from a single data file.

- `resumes.json` holds the bullet library, skill lines and versions (`frontend`, `product`, `backend`, plus any made per company). Wrinsy, Odem and client website bullets fill the `<<WRINSY>>`, `<<ODEM>>` and `<<WEB_BLOCK>>` slots; PractaLuma and client websites are dropped from a version that picks no bullets for them.
- `template.tex` holds the layout and the shared sections.
- A version can set `"portfolio": true` to add chandresh.dev to the contact line, and `"skillsAfterExperience": true` to move Skills below Experience. `product-v2` uses both.
- `facts.md` lists every claim with its source.
- `latex/<id>.tex` is generated output. Don't edit it by hand.

Rebuild after any change:

```sh
node scripts/build-resumes.mjs          # every version
node scripts/build-resumes.mjs backend  # one version
```

To publish a version on the site, compile `latex/<id>.tex` in Overleaf with pdfLaTeX, or locally with `tectonic -X compile resumes/latex/<id>.tex` (the template works on both engines). Keep each version to one page. Save the PDF as `public/resumes/<id>.pdf`; it is then served at `chandresh.dev/resume?role=<id>`. Plain `/resume` still serves `public/resume.pdf`.

For a new role, ask Claude to make a resume for it, for example "resume for this posting: …". The `role-resume` skill in `.claude/skills/` picks the bullets, mirrors the posting's keywords and adds the version.
