# QA report 4.0 – 2026-12-29

Tested in Chromium on Windows, with the site served by `serve.js`.

| Check | Result |
|---|---|
| Links, pictures, ids and titles (`qa/links.js`) | 55 pages, 3,841 links and files, 0 problems |
| Menus, form, filters, home page movement, reduced motion (`qa/check.js`) | 23 passed, 0 failed |
| Layout of every page at ten widths, 320 to 1920 px (`qa/layout.js`) | 550 views, 0 problems |
| Accessibility: axe-core 4.10.2, WCAG 2.2 AA and best practices, every page at 390 and 1440 px | 0 findings |

## Found and fixed

- Links on the home page had underlines that were not in the chosen design.
- The topic above an article title was too close to it.

## Known issues

- The forms open the visitor's own email app. People without one can use the address shown on the contact page.
- The photos are 960 pixels wide, so the largest ones look a little soft on big screens.
- The inner pages have the same text as the colour-block site. If both sites go online, search engines may show only one of them.
- Google has not been told about the sitemap yet. That needs a free Google Search Console account.

## Not tested

Firefox, Safari, real phones, screen readers, and sending a form through a real email app.
