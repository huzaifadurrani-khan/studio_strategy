# QA report 3.0 – 2026-12-29

Tested in Chromium on Windows, with the site served locally.

## Results

| Check | Result |
|---|---|
| Links, pictures, ids and titles (`qa/links.js`) | 55 pages, 3,967 links and files, 0 problems |
| Menus, forms, filters, questions, photos, reduced motion (`qa/check.js`) | 20 of 20 passed |
| Layout of every page at 320, 360, 390, 640, 768, 999, 1000, 1280, 1440 and 1920 px (`qa/layout.js`) | 550 views, 0 problems |
| Accessibility: axe-core 4.10.2, WCAG 2.2 AA and best practices, every page at 390 and 1440 px | 0 findings |

The layout test looks for pages wider than the screen, text that spills out, sections that do not share the same left edge, uneven cards in a row, missing photos and small tap targets.

## Found and fixed

- Text on blog posts touched the photo above it and did not line up with the title.
- White gap between a tinted section and the footer.
- Several text sizes that were almost, but not quite, the same. They now come from one scale.
- A photo in which somebody else's article could be read on a phone screen was removed.
- Wrong capitals in a few headings.

## Known issues

- The contact address `hello@huzaifakhan.example` is a stand-in and cannot receive mail. Change it in `src/site.js`.
- The forms open the visitor's own email app. People without one set up need another way to write.
- Python's built-in web server refuses connections when several browsers load pages at the same moment, which shows up as missing photos or styles. It is fine for looking at the site, but use a real host for visitors.
- There is no `sitemap.xml` yet, because it needs the final web address.
- An automatic scan finds only part of all accessibility problems.

## Not tested

Firefox, Safari, real phones, screen readers, and sending a form through a real email app.

## To decide

- Do the services, standards and promises in the text describe what the studio really does?
- The privacy policy and terms should be read by somebody qualified.
