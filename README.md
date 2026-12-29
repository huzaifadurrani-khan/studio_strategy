# Huzaifa Khan – studio website

The website of Huzaifa Khan, an independent studio for websites, apps and brands. Dark, cinematic design: black and orange, large headlines, photos that fade into the page. 55 pages in plain HTML, CSS and a little JavaScript. No framework, no cookies, no tracking.

## See it

From this folder:

```
node serve.js
```

Then open http://127.0.0.1:8940/.

## Change it

The HTML pages are generated. **Edit the files in `src/`, not the HTML pages**, then run:

```
node build.js
```

It needs Node.js and nothing else.

| What | Where |
|---|---|
| Contact email, menu, footer links, list of services | `src/site.js` |
| Home page | `src/home.js`, `css/home.css`, `js/home.js` |
| Audience, service, workshop, studio and legal pages | `src/pages.js` |
| Projects, blog posts and guides | `src/articles.js` |
| Page sections (openings, cards, forms …) | `src/blocks.js` |
| Icons and logo | `src/symbols.html` |
| Header, footer text and page frame | `build.js` |
| Colours, fonts, text sizes and spaces | the variables at the top of `css/style.css` (the heading font file is also named in `src/site.js`) |
| Styles of the inner pages | `css/pages.css` |

To add a blog post, copy an entry in the `posts` list in `src/articles.js`, change its `id` and text, and build again. The list page and the topic filters update themselves.

## Photos

Photos are in `images/photos/`, each in two sizes: `name.webp` (960 x 640) and `name-s.webp` (480 x 320). To add one, save both sizes, describe the picture in `src/photos.json`, and use its name in a page. All current photos are public domain (CC0); see `PHOTOS.md`.

## Check it

```
node qa/links.js
```

checks every link, picture, id and title. With the site being served, these test the menus and forms, and the layout of every page at ten screen widths, in a browser:

```
playwright-cli open
playwright-cli run-code --filename=qa/check.js
playwright-cli run-code --filename=qa/layout.js
```

The latest report is `qa/QA-4.0.md`.

## Put it online

Upload everything except `src/`, `qa/`, `build.js`, `serve.js` and the `.md` files to any web host. No server software is needed. The site is published with GitHub Pages from the `main` branch, at https://huzaifadurrani-khan.github.io/studio_strategy/. Every push to `main` updates it.

Addresses are shown without `.html`: `services/apps`, not `services/apps.html`. GitHub Pages does this by itself; another host may need a setting for it (often called "clean URLs"). Because of this, open the site with `node serve.js` and not by double-clicking a page.

## Search and link previews

`node build.js` also writes `sitemap.xml` and adds a public address, title, description and picture for link previews to every page. The picture is `images/preview.jpg` (1200 x 630).

If the site moves to a domain of its own, change `origin` and `base` in `src/site.js` and build again.
