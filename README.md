# Innopulsez website

Next.js 16, React 19, TypeScript, Tailwind CSS 4, React Three Fiber, GSAP and Lenis.

## Run it

Needs Node 20.9 or newer.

    npm install
    npm run dev

Then open http://localhost:3000.

## Where things are

- `lib/services.ts`: all service copy, used on the home page and the service pages
- `lib/content.ts`, `lib/concepts.ts`, `lib/articles.ts`: menu, process, work and article copy
- `app/globals.css`: colour schemes, type and layout. Set the scheme with `data-palette` in `app/layout.tsx`
- `components/views`: one file per page
- `components/demos`: the working demos
- `components/scene`: the 3D blocks. `formations.ts` holds the shapes, `Blocks.tsx` the shader

`components/PaletteSwitch.tsx` is only there while the colours are being chosen.
