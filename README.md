# E&C Studio — Digital Experiences

A responsive, single-page creative studio website built with semantic HTML, modern CSS and vanilla JavaScript.

![E&C Studio](assets/og-cover.svg)

## Overview

E&C Studio is an agency-style landing page concept. It combines an editorial layout, a restrained dark palette, mint accents and custom CSS artwork to present digital design and development services.

## Features

- Responsive desktop, tablet and mobile layouts
- Accessible navigation with a mobile menu
- Semantic HTML landmarks and skip link
- Reduced-motion preference support
- Custom CSS illustrations and project mockups
- Services, selected concepts, process, about and contact sections
- SEO metadata and social sharing artwork
- No framework or runtime dependencies

## Tech stack

- HTML5
- CSS3: Grid, Flexbox, custom properties and media queries
- Vanilla JavaScript
- Google Fonts: DM Sans and Manrope

## Getting started

No build step is required.

1. Clone the repository.
2. Open index.html in your browser, or run a local static server:

    python -m http.server 8000

3. Visit http://localhost:8000.

## Project structure

    .
    ├── assets/
    │   ├── favicon.svg
    │   └── og-cover.svg
    ├── app.js
    ├── index.html
    ├── style.css
    └── README.md

## Customization

- Update brand copy and contact details in index.html.
- Change the color system in the :root block in style.css.
- Add real, permission-cleared project imagery to replace the CSS concept mockups.
- Replace the example contact address before production.

## Deployment

The project is static and can be hosted on GitHub Pages, Netlify, Vercel or any static hosting provider.

## Accessibility and quality

The page includes a skip link, labelled navigation, keyboard-operable menu, semantic section headings and reduced-motion support. Verify the final deployment with Lighthouse and a manual keyboard/mobile pass.

## License

Released under the MIT License. See LICENSE.

---

Designed and built as an independent frontend portfolio concept by E&C Studio.
