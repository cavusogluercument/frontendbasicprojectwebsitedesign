# E&C Studio — Digital Experiences

A responsive, single-page creative studio website built with semantic HTML, modern CSS and vanilla JavaScript.

![E&C Studio](assets/og-cover.svg)

**Live website:** https://cavusogluercument.github.io/frontendbasicprojectwebsitedesign/

## Website previews

### Desktop

![Desktop website screenshot](assets/screenshots/desktop.png)

### Mobile

![Mobile website screenshot](assets/screenshots/mobile.png)

## Module screenshots

### Hero
![Hero section](assets/screenshots/modules/01-hero.png)

### Services
![Services section](assets/screenshots/modules/02-services.png)

### Selected projects
![Projects section](assets/screenshots/modules/03-projects.png)

### Our process
![Process section](assets/screenshots/modules/04-process.png)

### About
![About section](assets/screenshots/modules/05-about.png)

### Contact
![Contact section](assets/screenshots/modules/06-contact.png)

### Footer
![Footer section](assets/screenshots/modules/07-footer.png)

## Website previews

### Desktop
![Desktop website screenshot](assets/screenshots/desktop.png)

### Tablet
![Tablet website screenshot](assets/screenshots/tablet.png)

### Mobile
![Mobile website screenshot](assets/screenshots/mobile.png)

### Small mobile
![Small mobile website screenshot](assets/screenshots/small-mobile.png)

## Overview

E&C Studio is an agency-style landing page concept. It combines an editorial layout, a restrained dark palette, mint accents and custom CSS artwork to present digital design and development services.

## Features

- Responsive desktop, tablet and mobile layouts
- Accessible mobile navigation with Escape-key and outside-click support
- Semantic HTML landmarks, skip link and visible keyboard focus
- Reduced-motion preference support
- Custom CSS illustrations and project mockups
- Services, selected concepts, process, about and contact sections
- Canonical URL, Open Graph metadata and JSON-LD structured data
- XML sitemap, robots.txt and branded 404 page
- Automated quality checks and GitHub Pages deployment
- No framework or runtime dependencies

## Tech stack

- HTML5
- CSS3: Grid, Flexbox, custom properties and media queries
- Vanilla JavaScript
- Google Fonts: DM Sans and Manrope
- GitHub Actions

## Getting started

No build step is required.

1. Clone the repository.
2. Open index.html in your browser, or run a local static server:

    python -m http.server 8000

3. Visit http://localhost:8000.

## Project structure

    .
    ├── .github/
    │   └── workflows/
    │       ├── browser.yml
    │       ├── deploy.yml
    │       ├── lighthouse.yml
    │       ├── portfolio.yml
    │       └── quality.yml
    ├── assets/
    │   ├── screenshots/
    │   │   ├── desktop.png
    │   │   ├── mobile.png
    │   │   ├── small-mobile.png
    │   │   └── tablet.png
    │   ├── favicon.svg
    │   └── og-cover.svg
    ├── scripts/
    │   ├── browser-check.mjs
    │   └── validate.mjs
    ├── 404.html
    ├── CHANGELOG.md
    ├── LICENSE
    ├── app.js
    ├── index.html
    ├── package.json
    ├── robots.txt
    ├── sitemap.xml
    ├── style.css
    └── README.md

## Quality checks

Run locally with Node.js 20 or newer:

    npm run check

The validation script checks essential HTML metadata, internal anchor targets, required assets, responsive CSS, keyboard focus styles and mobile navigation behavior.

GitHub Actions runs the same checks on pushes and pull requests targeting main.

## Browser tests and screenshots

The browser workflow runs Chromium checks at 1440, 768, 390 and 320 pixels, including mobile menu interaction, JavaScript runtime errors and horizontal overflow. Full-page PNG screenshots are available as the `website-screenshots` artifact on completed [browser workflow runs](https://github.com/cavusogluercument/frontendbasicprojectwebsitedesign/actions/workflows/browser.yml).

Verified browser test: [successful Chromium run and screenshots](https://github.com/cavusogluercument/frontendbasicprojectwebsitedesign/actions/runs/50518748836). Verified screenshots are committed permanently under `assets/screenshots/` and embedded above.

## Performance audits

The [Lighthouse workflow](https://github.com/cavusogluercument/frontendbasicprojectwebsitedesign/actions/workflows/lighthouse.yml) generates mobile and desktop HTML and JSON reports covering performance, accessibility, best practices and SEO. Reports are available as workflow artifacts. [Verified successful mobile and desktop audit](https://github.com/cavusogluercument/frontendbasicprojectwebsitedesign/actions/runs/50518796572). Individual scores are available in the report; no score threshold is claimed.

## Deployment

The site is deployed to GitHub Pages from the main branch using .github/workflows/deploy.yml.

## Customization

- Update brand copy and contact destinations in index.html.
- Change the color system in the :root block in style.css.
- Replace CSS concept mockups with real, permission-cleared project imagery when available.
- Update canonical, sitemap and structured-data URLs if the deployment domain changes.

## Project notes

The portfolio tiles are illustrative design concepts, not claims of completed client engagements. The contact call-to-action currently links to the project owner's GitHub profile.

## License

MIT — see [LICENSE](LICENSE).
