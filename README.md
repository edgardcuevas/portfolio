# Edgard Cuevas — Portfolio

Personal portfolio for Edgard Cuevas, Software Developer and Systems Engineering student.

The site is a static, bilingual (Spanish/English) portfolio built with vanilla HTML, CSS, and JavaScript. It is designed to be published directly with GitHub Pages.

## Pages

- Spanish: `/portfolio/` (`index.html`)
- English: `/portfolio/en/` (`en/index.html`)

Both pages share `styles.css`, `script.js`, and the assets in `img/`.

## Local preview

From the repository root, start any static file server. For example:

```bash
python -m http.server 8000
```

Then open:

- Spanish: <http://localhost:8000/>
- English: <http://localhost:8000/en/>

Do not open the HTML files directly with `file://` if you want to test the language routes exactly as they work on GitHub Pages.

## Structure

```text
.
├── index.html            # Spanish page
├── en/
│   └── index.html        # English page
├── styles.css            # Shared styles
├── script.js             # Shared behavior
├── img/                  # Project covers, WebP variants, favicons
├── favicon.ico
├── robots.txt
└── sitemap.xml
```

## Notes

- No build step and no runtime dependencies.
- Project data is intentionally limited to the three existing projects: ServerHub, ACTIVATE, and El Buen Sabor.
- The language selector uses relative links so the same deployment works at `/portfolio/` and `/portfolio/en/`.
