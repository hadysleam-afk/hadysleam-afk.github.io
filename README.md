# hady-portfolio (v6)

Source for https://hady-portfolio.pages.dev/ (Cloudflare Pages project `hady-portfolio`).

The v5 source of the live site was not available anywhere, so this tree was rebuilt from the
live site itself: the mirrored HTML, the live CSS chunk and the live behaviour chunk.

## Structure

- `src/app/layout.tsx` — html shell, fonts, metadata, JSON-LD, the inline init script that
  restores the saved language and motion setting before first paint.
- `src/app/page.tsx` — section order.
- `src/app/globals.css` — the live stylesheet, copied verbatim (same variables
  `--ink/--fg/--acc/--ff-mono`, same class names).
- `src/components/*` — one component per section, generated from the live DOM
  (Nav, Menu, Hero, Ticker, About, Work, More, Video, Stack, Services, Contact, Footer).
- `src/components/Behavior.tsx` — language toggle, motion toggle, burger menu, copy buttons,
  nav state and scroll progress, ported from the live behaviour chunk.
- `src/components/Scramble.tsx` — the hero role line scramble.
- `public/images` — the site images and the CV, taken from the live site.

## Build

```
npm install
npm run build      # static export to out/
```

## Verification against the live site

Captured with headless Chrome at 1440x900 and 390x844, full page, compared pixel by pixel:

| state | desktop 1440 | mobile 390 |
| --- | --- | --- |
| English, motion off | 0.003% | 0.001% |
| Arabic (RTL), motion off | 0.001% | 0.000% |
| English, motion on, after the reveals settle | 0.019% | 0.011% |

Page height matches exactly in every state (16351 / 16273 EN, 16362 / 15442 AR, 16922 / 16571 settled).
The remaining pixels are sub-pixel antialiasing on the hero role line and animation frame timing.

Behaviour compared side by side against the live site: same 28 outbound links, no 4xx or failed
requests, language toggle switches `lang`/`dir` and survives reload, motion toggle sets
`data-motion` and `no-anim` and survives reload, copy-email shows the same confirmation,
burger menu opens and closes the same way.
