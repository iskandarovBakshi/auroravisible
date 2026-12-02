# Apple iPhone 18 Pro page: style reference

Source: https://www.apple.com/iphone-18-pro/, read from `/v/iphone-18-pro/c/built/styles/overview.built.css` (~1.6 MB) on 2026-10-16.
The counts show how often a value appears in that stylesheet. Values marked *inferred* are my reading of the page; they don't appear verbatim in the CSS.

## Color

| Role | Value | Count |
|---|---|---|
| Primary text on dark | `#f5f5f7` | 33 |
| Primary text on light | `#1d1d1f` | 21 |
| Secondary text (light) | `#6e6e73` | 36 |
| Secondary text (dark) | `#86868b` | 14 |
| Light tile / section bg | `rgb(245,245,247)` | 17 |
| Light tile, pressed/alt | `rgb(232,232,237)` | 17 |
| Dark section bg | `#000` | 15 |
| Dark tile bg | `rgb(29,29,31)` / `#161617` (battery stats tile) | 16 |
| Dark raised control | `rgb(51,51,54)` | 11 |
| Glass control (light) | `rgba(210,210,215,0.64)` | 13 |
| Glass control (dark) | `rgba(66,66,69,0.72)` | 10 |
| Action blue (buttons) | `#0071e3` | 23 |
| Link blue on dark | `#2997ff` | 7 |
| Link blue on light | `#06c` | 4 |

The palette is almost entirely neutral. Blue appears only on things you can click, and product finishes (Burgundy, Glacier, Silver, Black) come in through photography, not CSS.

**Mapped to Aurora Visible:** we keep the night-blue neutrals (`--night-*`, `--ice-*`) and the aurora green as the single meaning-carrying color, so it plays the role Apple gives to blue. Tiles sit one step above the page background, the way `#161617` sits on `#000`.

## Typography

- Families: `SF Pro Display` (≥ ~20px) and `SF Pro Text` (body), falling back to `Helvetica Neue, Helvetica, Arial`. These fonts are licensed, so don't ship them.
- Weights: `600` (234 uses) and `400` (138). Effectively a two-weight system.
- Sizes, by use count: 17px (84), 14px (73), 12px (48), 21px (33), 19px (32), 28px (22), 32px, 40px (15 each), 24px, 48px, 56px, 64px.
- Letter-spacing gets tighter as size grows: `-0.022em` at 17px body, `-0.016em` / `-0.01em` on headings, and positive `.011–.012em` on 12–14px captions.

**Mapped to Aurora Visible:** keep `--font-display`. Use 600 for headings and names, 400 for everything else, and `--tracking-tight` (`-0.016em`) on display text.

## Radius and spacing

| Element | Radius |
|---|---|
| Content tiles, media blocks, compare panels | `28px` |
| Close / paddle buttons (44×44) | `22px` (circle) |
| Pill buttons | `980px` / `999px` |
| Small chips | `5–12px` |

- Tile inner padding: `48px` (`--inline-compare-padding`) on desktop. *Inferred:* it drops to ~24px on mobile.
- Big vertical rhythm between sections. The stats tile uses `margin-top: 120px`.

**Mapped to Aurora Visible:** `--radius-tile: 1.75rem`, with tile padding `clamp(1.25rem, 3vw, 2rem)` (smaller than Apple's because our tiles hold data, not hero copy).

## Motion

- Card background: `background-color 0.344s ease`
- Card transform: `transform 0.3s cubic-bezier(0, 0, 0.5, 1)`
- Fades: `opacity 400ms ease-in-out`, `opacity .2s ease-out`
- Buttons: `background-color 100ms linear`

Hover motion is small: a soft scale or a color step, never a bounce.

**Mapped to Aurora Visible:** `--duration-tile: 300ms` and `--ease-tile: cubic-bezier(0, 0, 0.5, 1)`. Turn the scale off under `prefers-reduced-motion`.

## Components

- **Tile:** rounded 28px, flat surface, no border and no shadow, with content stacked eyebrow → headline → detail. One tile leads, sized larger than the rest (bento).
- **Pill button:** `#0071e3` fill, white 17px/400 text, radius 980px.
- **Paddle / close button:** 44px circle, glass fill (`rgba(66,66,69,0.72)` on dark) with a `blur(20px)` backdrop.
- **Local nav (glass bar):** `backdrop-filter: saturate(180%) blur(20px)` over a translucent background, sticky.
