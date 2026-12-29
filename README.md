# AEM-EDS

My learning project for [Adobe Edge Delivery Services](https://www.aem.live/docs/) (EDS). I'm using it to learn how to build fast AEM websites with Document Authoring and plain JavaScript and CSS.

The site is Ekant Café, a concept café in the hills of Rajgir, Bihar. The town is real, the café is not.

It's based on Adobe's [AEM boilerplate](https://github.com/adobe/aem-boilerplate).

## Links

- **Live site:** https://main--aem-eds--asapaman.aem.live/
- **Preview site:** https://main--aem-eds--asapaman.aem.page/
- **Content:** https://da.live/#/asapaman/aem-eds (sign-in needed)

## How it works

- **Content** is written as documents in [da.live](https://da.live/).
- **Code** lives in this repo. There is no framework and no build step.
- **EDS** turns each document into HTML, and the code in this repo styles it in the browser.

## Run it locally

You need [Node.js](https://nodejs.org/) and Git.

```sh
git clone https://github.com/asapaman/AEM-EDS.git
cd AEM-EDS
npx -y @adobe/aem-cli up
```

Then open http://localhost:3000. You'll see your local code with the content from the preview site.

To check the code style:

```sh
npm install
npm run lint
```

## Project structure

| Path | What's inside |
|---|---|
| `blocks/` | Page components, one folder each. From the boilerplate: cards, columns, footer, fragment, header, hero, widget. Added here: accordion, form, gallery, journal-list, menu-filter, notes, price-list, quiet-finder, quiet-minute, quote |
| `helix-query.yaml` | Lists published journal stories in `/query-index.json`, which the journal-list block reads |
| `scripts/scripts.js` | Page loading for this site, including the day and evening colours |
| `scripts/article-schema.js` | Describes journal stories to machines (schema.org) |
| `scripts/aem.js` | Adobe's core library, not edited here |
| `styles/` | Global styles and fonts |
| `fonts/` | Eczar, Mukta and Kalam, with their SIL Open Font License files |
| `icons/` | SVG icons |
| `head.html` | Tags added to the head of every page |

## Learn more

- [Developer tutorial](https://www.aem.live/developer/tutorial)
- [Anatomy of a project](https://www.aem.live/developer/anatomy-of-a-project)
- [Markup, sections and blocks](https://www.aem.live/developer/markup-sections-blocks)
- [Web performance](https://www.aem.live/developer/keeping-it-100)

## License

[Apache License 2.0](LICENSE)
