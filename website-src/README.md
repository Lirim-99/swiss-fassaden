# Swiss Fassaden – website

The finished site is the `website/` folder: plain HTML, CSS and images, so it runs on any web host.

- Serbian (default): `/`, `/usluge/`, `/reference/`, `/o-nama/`, `/kontakt/`, `/impresum/`
- German: `/de/`, `/de/leistungen/`, `/de/referenzen/`, `/de/ueber-uns/`, `/de/kontakt/`, `/de/impressum/`
- One page per reference project in each language, for example `/reference/buelach/` and `/de/referenzen/buelach/`

## Change texts or projects
1. Edit `website-src/data.js`. Every text appears there in Serbian (`sr`) and German (`de`).
2. Rebuild the pages:
   ```
   node website-src/build.js
   ```

## Still to fill in (shown as [brackets] on the site)
- Company address, UID number, managing director, and the canton of the commercial register (Impressum page)
- The location of the projects "Neubau Einfamilienhaus" and "Neubau Wohnhaus"
- Confirm that the site visit and the quote are really free (the site says "0 CHF")
- Serbian company details are in `companyRS` in data.js (taken from the APR decision of 25.09.2026)
- Logo: `website/assets/logo.png` is cropped from `reallogo.jpg`. A vector (SVG) version would look sharper.
