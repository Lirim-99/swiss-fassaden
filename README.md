# Swiss Fassaden – website

Static website for Swiss Fassaden Systeme GmbH (Switzerland) and Swiss Fassade d.o.o. (Belgrade), in Serbian (default) and German.

- `website-src/` – texts (`data.js`) and the page generator (`build.js`)
- `website/` – the built site: HTML, CSS, JS and images

Live: https://lirim-99.github.io/swiss-fassaden/

Every push to `main` rebuilds the site and publishes it on GitHub Pages (see `.github/workflows/pages.yml`). To preview locally, run `node website-src/build.js` and serve the `website` folder.
