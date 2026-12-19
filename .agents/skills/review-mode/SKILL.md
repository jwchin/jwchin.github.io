---
name: review-mode
description: Mark edited copy in red on the live site preview so the user can review changes in place. Use when the user asks to see, highlight, or review changes on the website before committing.
---

# Review mode

Colour the changed text red on the local preview, without touching the real content and without committing anything.

## When to use

Copy or entries on the site have been edited and Nick wants to review them on the page rather than in a table.

## How it works

- Add a temporary script to the end of each changed page's source file. The script runs in the browser and wraps the changed phrases in a red `<mark>`.
- The real text is never wrapped or edited, so removing the review layer is one deletion per file.
- Every block is fenced by `<!-- TEMP-REVIEW-HIGHLIGHT -->` and `<!-- END TEMP-REVIEW-HIGHLIGHT -->`. Those comments are the removal handle.

## Steps

1. Make sure the preview server is running (`bundle exec jekyll serve`) and the edited pages rebuild.
2. Append the highlighter block to each changed page. Templates are in [highlighter.html](highlighter.html).
3. Use the phrase list variant for prose, and the entry outline variant for list items such as bibliography entries.
4. Wait for the rebuild, then verify in a real browser that the marks exist. Count the marks and list their text.
5. Give Nick the preview links and say plainly that the highlighter is temporary and must not be committed.
6. After approval, delete both comment fences and everything between them, on every file. Then grep for `TEMP-REVIEW-HIGHLIGHT` to confirm none is left before any commit.

## Gotchas

- A page with no `<main>` element falls back to `document.body`. Check which one the layout uses.
- Bib code is split across many spans. Match on the entry key alone, then climb with `closest('li')`. Do not climb by text length, which selects the whole list.
- Smart quotes are rendered as the typographic character. Match them with a character class such as `[\u2019\']`.
- The first browser check can run before the script has executed. Wait about a second and count again before concluding it failed.
- A reload can land on the wrong page. Navigate with a cache-busting query instead.
- Backslashes are doubled inside the appended script once markdown has processed it. Use `sed` for small edits to the block, not Python string replacement.
- Prettier has no parser for `.bib` files, so `--check` exits with an error for them even when nothing is wrong.
