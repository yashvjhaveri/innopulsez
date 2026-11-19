# Innopulsez website

Seven static pages built with HTML, CSS, and JavaScript. GSAP and ScrollTrigger provide progressive animation. All production assets are local.

## Project structure

```text
assets/
  brand/       Original logo crops and favicon
  css/         Shared responsive styles
  fonts/       Instrument Sans and its license
  images/      Licensed photography
  js/          Loader and shared interactions
  vendor/      GSAP and ScrollTrigger
src/
  content.mjs  Service, solution, and FAQ copy
scripts/
  build.mjs    Shared HTML templates and page generation
  check.mjs    Static output validation
  serve.mjs    Local development preview
dist/          Generated upload-ready website
```

## Local development

Node.js is used only for development. No npm installation is needed.

```sh
npm run build
npm run check
npm run dev
```

Open http://127.0.0.1:4173. Rebuild and refresh after edits. Edit source assets in `assets/`, content in `src/content.mjs`, and page templates in `scripts/build.mjs`.

## Hosting

Upload the contents of `dist/` to your host's public directory. `index.html` should sit at its root. All seven pages have explicit `.html` URLs and work without rewrite rules. No application server, PHP runtime, database, or build system is required on the host.

The contact form validates input and prepares a mailto draft. Sending occurs in the visitor's email app. The site also provides a copyable draft. No submissions are stored by this website.

## Content review

The services, US location, 35+ years of combined experience, address, and leadership name were supplied by the owner. Vision statements and service descriptions are proposed editorial copy for review. Solution diagrams show illustrative workflows. No client results or portfolio claims are included.

## Assets and licenses

The full logo, loader mark, and favicon are cropped from the owner-supplied `innopulsez-logo-cobalt.png`.

Architecture photo by Rahul Bhogal, used under the Unsplash License for free commercial use.

- Source https://unsplash.com/photos/architectural-photography-of-glass-building-Ub9LkIWxyec
- License https://unsplash.com/license
- Local file `assets/images/architecture.jpg`

Instrument Sans is distributed under the SIL Open Font License. See `assets/fonts/OFL.txt`.

GSAP 3.14.2 and ScrollTrigger retain their license headers. License terms https://gsap.com/standard-license/.

Motion respects reduced-motion preferences. Essential content and page links remain available if animation libraries fail to load. The first-visit loader has a timeout fallback and uses the actual IP artwork.
