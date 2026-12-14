# Stephen Wright’s website

[Live site](https://wrightstephen.github.io/sw_proj/) · [Source on GitHub](https://github.com/wrightstephen/sw_proj)

For a routine update, edit the Markdown file in this table. The header, navigation, page layout and footer are generated automatically.

| To update | Edit |
| --- | --- |
| Biography, appointments below the name, email, photo path and profile links | [index.md](index.md) |
| Research and publication links | [_sections/10-research.md](_sections/10-research.md) |
| Books, corrections and programs | [_sections/20-books.md](_sections/20-books.md) |
| Courses and office hours | [_sections/30-teaching.md](_sections/30-teaching.md) |
| Talks, resources and software | [_sections/40-talks.md](_sections/40-talks.md) |
| Appointment dates, honors and service | [_sections/50-positions.md](_sections/50-positions.md) |
| Office locations and maps | [_sections/60-contact.md](_sections/60-contact.md) |
| Selected papers and PDF links | [sample_publications.md](sample_publications.md) |

## At the beginning of a semester

Open [30-teaching.md](_sections/30-teaching.md). Leave the settings between the two `---` lines in place. Move the previous course to the top of “Earlier courses” and replace the term, course and office hours at the top. Include a course link only when you have a public URL.

```markdown
### Fall 2026

**CS 726 · Nonlinear Optimization I**

Office hours are Tuesdays and Thursdays, 3–4 p.m. in [6508 Morgridge Hall](#office).

### Earlier courses

- **Spring 2026** CS 730 · Nonlinear Optimization II
```

Leave a blank line between paragraphs. Use `[link text](https://example.org)` for a link, `**bold**` for bold and `*italics*` for italics. A single newline creates a line break, useful for an address or a book's second line. Let your editor wrap long paragraphs on screen.

## Add a paper

In [sample_publications.md](sample_publications.md), copy an entry in the appropriate list and replace the citation and link. Use a public URL for a preprint, or put a PDF in `wright_20publications/` and link it as `[PDF](./wright_20publications/filename.pdf)`. Keep existing filenames for old links. The paper list retains its original address, [sample_publications.html](https://wrightstephen.github.io/sw_proj/sample_publications.html).

## Add or reorder a home page section

Create a file such as `_sections/35-students.md` with the following contents.

```markdown
---
title: Students and collaborators
nav: Students
anchor: students
---

Write the text here.
```

The number at the beginning of the filename sets the order, so 35 falls between Teaching and Talks. The optional `nav` line supplies a short menu label. Give each section a unique `anchor` using lowercase letters and hyphens. Keep existing anchors when renaming sections so bookmarks continue to work. The headings “Software” and “Office” are also linked directly.

## Preview and publish

**On GitHub** — Open the Markdown file, select the pencil, edit the text and use Preview to check the Markdown. The preview in the editor shows the file in isolation. Commit to a separate branch for review, or commit to the publishing branch when ready to update the live site.

**On your Mac** — Edit the source files in `sw_proj`. To see the full design locally, use Ruby 3.3 and Bundler. Open Terminal in the repository and run `bundle install` once, then start the preview with

```sh
bundle exec jekyll serve --destination _preview --livereload
```

Open [the local preview](http://localhost:4000/sw_proj/) and save changes to see them appear. Stop the preview with Control-C. Restart if you change `_config.yml`.

To publish local edits, review the changed files in Git, commit the intended changes and push to the GitHub Pages publishing branch. Check the Pages build under [Actions](https://github.com/wrightstephen/sw_proj/actions) and then open the live site.

The `_site` folder is an older generated copy. Leave it and `_preview` alone. Keep files ending in `~` out of commits. The active templates live in `_layouts/` and `_includes/`, the styles in `css/main.css`, and the mobile menu behavior in `assets/nav.js`. The site works with JavaScript disabled.
