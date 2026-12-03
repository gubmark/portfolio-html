# Gubicza Márk — Portfolio

A clean, static portfolio for **Gubicza Márk**, a programmer student from Budapest, Hungary, studying backend and frontend development.

Built with plain HTML, CSS and JavaScript — no build step, no dependencies.

## Live preview

Open `src/index.html` in a browser, or serve the folder locally:

```bash
cd src
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project structure

```text
src
├── index.html            # Page content and meta tags
├── menuflix.html         # Menuflix project detail page
├── css
│   ├── style.css         # Layout, colors and components
│   └── utilities.css     # Reusable helpers, buttons, theme switch
├── js
│   └── script.js         # Mobile menu, dark mode, footer year
└── assets
    ├── gubicza-mark-cv.pdf
    ├── logo.svg            # Site logo / favicon
    ├── menuflix-logo.svg   # Menuflix app logo
    ├── profile.png         # Profile photo
    ├── favicon
    └── project
        └── menuflix.png
```

## What's on the page

- **Hero** — name, tagline, short bio and a contact button
- **Projects** — Menuflix, an online menu app built with Python, Django, HTML, CSS, SQLite and Git
- **Project details** — clicking a project card opens its own page (e.g. `menuflix.html`)
- **Footer** — email, GitHub and copyright
- **Dark mode** — follows the system theme on first visit, remembered afterwards

## Making changes

| What | Where |
| --- | --- |
| Name, tagline, bio | `src/index.html` — hero section |
| Resume | Replace `src/assets/gubicza-mark-cv.pdf` |
| Projects | `.project` section in `src/index.html`; card image in `src/css/style.css` |
| Project detail copy | `src/menuflix.html` |
| Accent color | `--primary-color` and `--secondary-color` in `src/css/style.css` |
| Profile photo | Replace `src/assets/profile.png` (avatar is cropped to a circle) |
| Logo | Replace `src/assets/logo.svg` (used in the navbar and as the SVG favicon) |
| Menuflix logo | Replace `src/assets/menuflix-logo.svg` |
| Social links | Footer in `src/index.html` |
| Title, description, sharing image | `<head>` in `src/index.html` |
| Favicon | `src/assets/favicon/` |

After deploying, update `og:url`, `og:image` and `twitter:image` in `src/index.html` to absolute URLs so link previews work.

## Deploying

Any static host works:

- **GitHub Pages** — publish the `src` folder (or move its contents to `docs/` and enable Pages)
- **Netlify / Vercel** — drag and drop `src`, or point the project at the `src` directory

## Credits

Layout based on the open-source [CommunityPro portfolio-html](https://github.com/CommunityPro/portfolio-html) template, released under the MIT License. See `LICENSE`.
