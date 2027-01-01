# Content system

Novelgrasp uses plain Markdown files with YAML frontmatter for research updates
and publications. Files are read at build time by `src/lib/content.ts` and
rendered into HTML by `remark` + `remark-html`. No database or CMS is required.

## Research updates

Place files in `content/updates/` as `slug.md`. The filename becomes the URL
slug (for example `introducing-novelgrasp.md` becomes `/research/introducing-novelgrasp`).

```md
---
title: "Title of the update"
date: "2027-01-01"
description: "A short summary shown in listings."
---

Markdown content goes here.
```

## Publications

Place files in `content/publications/` as `slug.md`. Each file becomes
`/publications/slug`.

```md
---
title: "Title of the paper"
date: "2027-01-01"
authors:
  - "First Author"
  - "Second Author"
abstract: "A short abstract shown in listings and on the detail page."
venue: "Conference or workshop (optional)"
status: "preprint"
links:
  - label: "arXiv"
    href: "https://arxiv.org/abs/..."
---

Optional extended Markdown content.
```

The `status` field is free-form (for example `preprint`, `published`, or
`accepted`). The `venue` field is optional. The `links` field accepts any number
of `label` / `href` pairs.

Do not add files for work that does not exist yet: the Publications page shows
an appropriate empty state until the laboratory publishes original research.
