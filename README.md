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

The marketing site gets its own folder once the brand is approved.

## Preview

```bash
python3 -m http.server -d brand 8000   # then open http://localhost:8000
```

## Rebuild assets

```bash
brand/logo/build.sh   # SVGs, plus PNGs if ImageMagick is installed
chromium --headless --hide-scrollbars --window-size=1200,630 \
  --screenshot=brand/social/og.png brand/social/og.html
```
