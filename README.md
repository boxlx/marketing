# box · marketing

Brand and marketing site for [box](https://github.com/boxlx/box), which turns any
Linux machine into a remote AI-coding box in one command.

The site will live at **box.ommishra.in**.

## What's here

| Path | What |
|---|---|
| `brand/index.html` | the brand book: open it in a browser |
| `brand/BRAND.md` | the same rules in plain text |
| `brand/tokens.css` | design tokens (color, type, radius, space) shared by everything |
| `brand/logo/` | logo files; `build.sh` regenerates them |
| `brand/social/` | social card (`og.html` is the source, `og.png` the render) |
| `site/` | the marketing site: Astro, built to static files, served by Cloudflare Workers |

## Site

A one-page static site. [Astro](https://astro.build) renders it at build time,
and the only scripts on the page handle the copy buttons and the small
dither canvases (`site/src/components/Dither.astro`, no dependencies). Fonts are
self-hosted. The colors and type come from `brand/tokens.css`, and the logo
and social card are copied from `brand/` on every build.

```bash
cd site
npm install
npm run dev       # http://localhost:4321
npm run preview   # build, then serve dist/ the way Cloudflare will (wrangler dev)
npm run deploy    # build, then wrangler deploy
```

The GitHub button shows the repo's star count, read once at build time. To
avoid GitHub's rate limit, build with a token, e.g.
`GITHUB_TOKEN=$(gh auth token) npm run deploy`. If GitHub can't be reached, or
there are no stars yet, the button just says "Star".

It deploys as a Worker with static assets only (`site/wrangler.jsonc`): no
Worker script, no bindings. It's served only on the custom domain
box.ommishra.in, and Cloudflare manages its DNS record and certificate. There's
no workers.dev copy. `404.astro` becomes the not-found page, and
`public/_headers` sets the security and cache headers. `npm run deploy`
publishes straight to the live site.

Sections live in `site/src/components/`. Copy and links to the box repo are in
the components and `site/src/lib/site.ts`.

## Brand book

```bash
python3 -m http.server -d brand 8000   # then open http://localhost:8000
```

## Rebuild assets

```bash
brand/logo/build.sh   # SVGs, plus PNGs if ImageMagick is installed
chromium --headless --hide-scrollbars --window-size=1200,630 \
  --screenshot=brand/social/og.png brand/social/og.html
```
