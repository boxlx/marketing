# Fonts

| Role | Font | Licence |
|---|---|---|
| Display, headlines, quotes | **Tiempos Headline Light** (Klim) | paid, needs a web licence for box.ommishra.in |
| Fallback for display | Newsreader 330, opsz 24 (Google Fonts) | free (OFL) |
| Body, UI | Inter (Google Fonts) | free (OFL) |
| Labels, numbers, code | Geist Mono (Google Fonts) | free (OFL) |

`fonts.css` declares Tiempos Headline. It loads the first of these that exists:

1. `tiempos-headline-light.woff2`: the licensed web font. Drop it in here once it's bought.
2. `local-test/test-tiempos-headline-light.woff2`: Klim's **test** font, linked from
   `~/Downloads/KlimTestFonts`, for evaluation on this machine only.

Both paths are gitignored. With neither present, headlines render in Newsreader.

**Don't deploy `local-test/`.** Klim's test licence allows internal evaluation only:
no public or commercial use, and no distribution outside the organisation. The test
font also has no `? ' " & $` glyphs; those fall back to Newsreader.
