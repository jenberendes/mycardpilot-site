# How to add a blog post

(Files that start with "_" are ignored, so this note never shows on the site.)

1. Save the approved draft as a new file in this folder, ending in `.md`,
   for example `best-credit-card-for-groceries.md`.
2. Make sure it starts with this block, filled in:

```
---
title: Best credit card for groceries
metaTitle: Best Credit Card for Groceries | GitSuited
description: One or two sentences for Google and the blog list.
date: 2026-12-09
slug: best-credit-card-for-groceries
type: guide
image: /blog/groceries.jpg
---
```

- `title`, `description` and `date` are required. `date` is YYYY-MM-DD.
- `metaTitle` is optional (the title shown in Google); it defaults to `title`.
- `slug` is the web address: gitsuited.com/blog/<slug>. Optional; defaults to the file name.
- `type` is `article` (weekly blog post) or `guide` (search-answer page). Defaults to `article`.
- `image` is optional. Put the picture in `public/blog/` and write `/blog/<file name>`.
- Add `draft: true` to keep a post off the site for now.

3. Write the post in Markdown below the block. Use `##` for section headings.
4. Push it to a branch, check the preview link, then publish.
