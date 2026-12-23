# Vaibhav Gangani, portfolio

Source of my personal site: the community work I did at Talus Labs, the products I have built and how to reach me. One page, static, built with React and Vite.

Live: [vaibhav0xq.com](https://vaibhav0xq.com)

## What is on the page

- Work: Kyro, the Arc India chapter and the Discord moderation role at Talus Labs, with a board of screenshots from the community.
- Projects: Kyro, Turnstile, Clearbook, LumenMarc and Suho, each with a screenshot, the stack and links. Three have a demo video.
- Try Kyro here: a live wallet check against the public Kyro API.
- About: a short introduction and the tools I work with.
- Hire me: two paths, developer or community moderator, each with proof on the page, plus the resume.
- Contact: email, GitHub, LinkedIn and X, plus the resume as a PDF.

## Stack

- React 19 and TypeScript
- Vite 7
- Tailwind CSS 4
- GSAP (ScrollTrigger, MotionPathPlugin) and Lenis for scroll and motion
- three.js with React Three Fiber for the three paper prints in the hero
- Fraunces, Caveat and Courier Prime through Fontsource

## Notes on the implementation

- The preloader strokes my name as SVG paths generated from the Caveat font (`scripts/gen-name-path.mjs`).
- The hero prints are painted on a canvas (`src/scene/faces.ts`) and used both as WebGL textures and as a plain DOM fallback. Phones and browsers without WebGL get the DOM version.
- The projects shelf is pinned and scrolls sideways on wide screens. Below 900px or with reduced motion the cards stack vertically.
- Every raster image goes through `src/components/Img.tsx`, which retries failed loads and draws a placeholder at the right aspect ratio if a file never arrives.
- The phone menu and the lightbox trap focus, close on Escape and return focus to the element that opened them. Scrolling is locked with a counted lock so one overlay closing under another cannot unfreeze the page.
- The live check calls `/kyro/decision/:wallet`, which `vercel.json` rewrites to the public Kyro API (Vite proxies the same path in development). Nothing is sent until the visitor presses the button.
- The build writes the site copy into a `noscript` block and adds JSON-LD (`plainCopy` in `vite.config.ts`), so readers without JavaScript still get the content.
- Sumi (`src/lib/sumi.ts`) is a small ronin with a red pen for a sword. He walks along the top edges of cards, prints and pen lines. He can be poked, dragged and thrown. He reacts to the Kyro verdict. Hide him from the hero or the footer. Visitors who ask for reduced motion do not get him unless they turn him on.
- Copy lives in `src/content/`, not in components. `scripts/check-copy.mjs` enforces the house style: no em or en dashes, no comma before and/or, no emojis, no filler words and few articles.
- The social card (`public/og.png`) is rendered from the same fonts, colours and hero copy by `scripts/og-card.mjs`, so it stays in step with the page. Run it again after changing the hero and bump the `?v=` on the image URLs in `index.html` so link previews refetch it.

## Development

Requires Node.js 22.12 or newer and pnpm 10.

```sh
pnpm install
pnpm dev          # serves the site on http://localhost:5173
pnpm build        # writes the production build to dist/public
pnpm preview      # serves the production build
pnpm typecheck
pnpm check:copy
```

`PORT` changes the dev and preview port. `BASE_PATH` sets the public base path when the site is served under a prefix.

Two optional checks drive a headless Chromium (the first `chromium` on PATH or the binary named in `CHROME`) against a running dev server: `pnpm snap` takes screenshots with software WebGL and `pnpm audit:clicks` hit tests every link and button at each section.

## Layout

```
index.html
public/           screenshots, doodles, social card, resume
src/
  components/     page sections and shared pieces
  content/        profile facts, site copy and the name path for the preloader
  lib/            GSAP and Lenis wiring, scroll lock, focus trap
  scene/          the WebGL prints and the canvas painter for their faces
  index.css       theme tokens and component classes
scripts/          copy check, screenshot and click audit helpers, name path generator, social card
```

## Deployment

The build is static. `vercel.json` selects the Vite preset, points at `dist/public` and sets long lived caching for hashed assets, so importing the repository on Vercel needs no further settings. Every push to `main` deploys. The site URL is written into `index.html` (canonical link, `og:url` and the social card image), so a change of domain means updating those three lines.

## Contact

- Email: hello@vaibhav0xq.com
- GitHub: [vaibhav0xq](https://github.com/vaibhav0xq)
- LinkedIn: [vaibhav0xq](https://www.linkedin.com/in/vaibhav0xq)
- X: [vaibhav_0xq](https://x.com/vaibhav_0xq)
