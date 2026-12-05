# Looking Up — my life & faith journey

A small static website showing two journeys side by side: **Life** (stargazing → science → software) and **Faith** (seeking → doors opening → following Jesus).
It works as a browsable webpage **and** as presentation slides for a small group.

- No build step, no dependencies — just HTML, CSS and JavaScript.
- Works by simply opening `index.html` (even offline), or hosted on GitHub Pages.
- English / 繁體中文 toggle.

## Project structure

```
index.html            Page shell (rarely needs editing)
content/journey.js    ← ALL the words, timeline entries, connections & questions
images/               ← put photos here
css/style.css         Night-sky theme
js/app.js             Renders the dual timeline, filters, connections, language
js/present.js         Presentation mode
js/stars.js           Twinkling star background
```

## Editing content

Everything you'll normally change is in **`content/journey.js`**.

Text can be a plain string, or bilingual:

```js
title: { en: "Baptism", zh: "受洗" }
```

If `zh` is missing or empty, the English text is shown instead. Use `\n\n` in a `body` to start a new paragraph.

### Add a new timeline entry

Copy an existing entry inside `entries: [ ... ]` and edit it:

```js
{
  id: "my-new-entry",                 // unique, no spaces
  year: "2026",                       // or { en: "Today", zh: "現在" }
  sortKey: 2026,                      // controls order (decimals are fine: 2026.1)
  track: "faith",                     // "life" or "faith"
  title: { en: "...", zh: "..." },
  body:  { en: "...", zh: "..." },
  quote: { en: "...", zh: "..." },    // optional
  threads: ["doors"],                 // optional — see `threads` list
  images: [],                         // optional — see below
  present: true,                      // optional — false = hide from slides
  draft: false                        // optional — true = hide everywhere
}
```

**Entries with the same `year` label share a row**, with Life on the left and Faith on the right. That's how the two journeys line up.

### Add photos

1. Put the file in `images/`, e.g. `images/ijso-2012.jpg` (ideally under about 500 KB, around 1600px wide).
2. Add it to the entry:

```js
images: [
  { src: "images/ijso-2012.jpg",
    alt: { en: "Hong Kong team at IJSO 2012", zh: "2012年IJSO香港隊" },
    caption: { en: "IJSO 2012", zh: "2012年 IJSO" } }   // caption optional
]
```

If an entry has several images, they're shown as a small grid.

### Connections (threads)

`threads` are recurring themes that link the two journeys, e.g. *Doors that open*. Each has an `id`, `icon`, `color`, `label` and `desc`.
Tag entries with thread ids to connect them:

- Clicking a connection highlights its entries and draws a "constellation" line through them.
- If a Life entry and a Faith entry in the **same row** share a thread, the year marker shows a glowing icon.

You can add new threads the same way.

### Work in progress

Set `draft: true` to hide an entry while you work on it. The wrist-injury entries are marked with `// TODO` comments for adding details later.

## Presentation mode

Click **Present** (or press `P`).

| Key | Action |
|---|---|
| → / Space / PageDown | Next slide |
| ← / PageUp | Previous slide |
| Home / End | First / last slide |
| F | Full screen |
| Esc | Exit |

The slides are built from the same content: a title slide, one slide per timeline row (Life and Faith side by side), then Connections, Reflections and the closing discussion questions. You can link directly to a slide with `index.html#slide-5`. The language button also works while presenting.

## Running locally

Double-click `index.html`, or serve the folder:

```bash
npx serve .        # or: python -m http.server
```

## Deploying

The site is published with GitHub Pages from the `main` branch root. Push your changes and they go live in about a minute.
