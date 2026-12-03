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
| Profile photo | Replace the `.avatar` div with `<img class="avatar" src="assets/your-photo.jpg" alt="Gubicza Márk">` |
| Logo | `.logo-text` in `src/index.html` (currently the initials **MG.**) |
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
