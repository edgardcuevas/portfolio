# Edgard Cuevas — Portfolio

Personal portfolio for Edgard Cuevas, Software Developer and Systems Engineering student.

The site is a static, bilingual (Spanish/English) portfolio built with vanilla HTML, CSS, and JavaScript. It is designed to be published directly with GitHub Pages.

## Pages

- Spanish: `/portfolio/` (`index.html`)
- English: `/portfolio/en/` (`en/index.html`)
- Case study, Spanish: `/portfolio/proyectos/nacatamales-de-dona-antonia/` (`proyectos/nacatamales-de-dona-antonia/index.html`)
- Case study, English: `/portfolio/en/projects/nacatamales-de-dona-antonia/` (`en/projects/nacatamales-de-dona-antonia/index.html`)
- 404: `/portfolio/404.html` (bilingual, not indexed)

All pages share `styles.css`, `script.js`, and the assets in `img/`. The case study pages also use `case-study.js` for reading progress and the screenshot lightbox.

## Local preview

From the repository root, start any static file server. For example:

```bash
python -m http.server 8000
```

Then open:

- Spanish: <http://localhost:8000/>
- English: <http://localhost:8000/en/>
- Case study, Spanish: <http://localhost:8000/proyectos/nacatamales-de-dona-antonia/>
- Case study, English: <http://localhost:8000/en/projects/nacatamales-de-dona-antonia/>

You can also open `index.html` directly to preview the portfolio and switch languages. Use the server to test the directory URLs used on GitHub Pages.

## Structure

```text
.
├── index.html            # Spanish home page
├── en/
│   ├── index.html        # English home page
│   └── projects/
│       └── nacatamales-de-dona-antonia/
│           └── index.html   # English case study
├── proyectos/
│   └── nacatamales-de-dona-antonia/
│       └── index.html       # Spanish case study
├── 404.html              # Bilingual not-found page
├── _config.yml           # GitHub Pages / Jekyll build settings
├── styles.css            # Shared styles
├── script.js             # Shared behavior
├── case-study.js         # Reading progress and lightbox
├── img/                  # Project covers, social card, case study assets, favicons
├── favicon.ico
├── robots.txt
└── sitemap.xml
```

## Notes

- No build step and no runtime dependencies.
- Nacatamales de Doña Antonia is the featured project. ACTIVATE, El Buen Sabor, and ServerHub follow it. ServerHub is listed as in development.
- The Nacatamales de Doña Antonia entry links to its bilingual case study, the live site, and the public repository (`github.com/edgardcuevas/nacatamales-dona-antonia`). Both case study routes are included in `sitemap.xml`.
- The language selector links directly to each relative `index.html` so it works from a local file and on GitHub Pages.
- Case study screenshots have optimized WebP variants in `img/projects/nacatamales/`; the original PNGs are kept in `img/projects/nacatamales/originales/`.
- The home page social card is `img/og-portfolio.jpg` (1200×630 JPEG).
- GitHub Actions checks internal pages, fragments, image variants, and social assets. Run `python .github/check_links.py` locally to run the same check.
- `404.html` loads shared styles from `styles.css` and page-specific styles from `404.css`. It uses absolute `/portfolio/...` paths because GitHub Pages serves it for arbitrary missing URLs; both stylesheets fall back to their root paths for local previews and deployments without the `/portfolio` base path.
- `_config.yml` excludes `img/projects/nacatamales/originales/` and the README from the published site. This relies on GitHub Pages' Jekyll build; if you deploy through a custom Actions workflow, exclude the folder in that workflow instead.
