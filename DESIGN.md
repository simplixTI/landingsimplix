---
name: Simplix — Painel de Partidas
description: A Solari split-flap departures board on a slate hull, where every row is a product already in the air.
colors:
  hull: "#0A1319"
  hull-2: "#0E1A22"
  hull-3: "#122530"
  slate: "#263A47"
  slate-2: "#35505F"
  flap: "#E9E4D8"
  flap-2: "#D4CDBD"
  ink: "#0D1217"
  amber: "#FF9E1B"
  jade: "#4FC08D"
  text: "#DDE6EB"
  muted: "#8EA5B2"
  placeholder: "#76909E"
  alert-border: "#E8705A"
  alert-text: "#F08E79"
  grain: "rgba(0,0,0,.26)"
  sweep: "rgba(255,255,255,.55)"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5vw, 4.3rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5.2vw, 4.2rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  metric:
    fontFamily: "Barlow Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.5vw, 3.8rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tabular-nums"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.32rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "0.03em"
  lede:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.05rem, 1.6vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  body:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "normal"
  action:
    fontFamily: "Barlow Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.09em"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.2em"
  flap:
    fontFamily: "Barlow Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "calc(var(--cw) * 1.12)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0"
rounded:
  hairline: "1px"
  chip: "2px"
  flap: "3px"
  pill: "99px"
spacing:
  s-1: "0.5rem"
  s-2: "1rem"
  s-3: "1.5rem"
  s-4: "2.5rem"
  s-5: "4rem"
  s-6: "6rem"
  s-7: "9rem"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.chip}"
    padding: "0.85rem 1.6rem"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.action}"
    rounded: "{rounded.chip}"
    padding: "0.85rem 1.6rem"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "transparent"
    textColor: "{colors.flap}"
  button-sm:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.chip}"
    padding: "0.5rem 1.1rem"
    height: "40px"
  flap-cell:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.ink}"
    typography: "{typography.flap}"
    rounded: "{rounded.flap}"
  flap-cell-lower:
    backgroundColor: "{colors.flap-2}"
    textColor: "{colors.ink}"
  flap-cell-blank:
    backgroundColor: "{colors.hull-3}"
  departure-row:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    padding: "1.05rem 0.75rem"
  departure-row-hover:
    backgroundColor: "rgba(53,80,95,.26)"
  departure-code:
    backgroundColor: "{colors.flap-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0.22rem 0.45rem"
  input-field:
    backgroundColor: "rgba(14,26,34,.75)"
    textColor: "{colors.text}"
    rounded: "{rounded.chip}"
    padding: "0.85rem 0.9rem"
    height: "50px"
  input-field-focus:
    backgroundColor: "rgba(18,37,48,.9)"
    textColor: "{colors.text}"
  gate-panel:
    backgroundColor: "linear-gradient(180deg, rgba(18,37,48,.5), rgba(10,19,25,.4))"
    textColor: "{colors.muted}"
    padding: "0.75rem"
  pending-value:
    backgroundColor: "{colors.hull}"
    textColor: "{colors.muted}"
    rounded: "{rounded.chip}"
    padding: "0.25rem 0.6rem"
---

# Design System: Simplix — Painel de Partidas

## Overview

**Creative North Star: "The Departures Board"**

This is not a dark theme with an airport motif bolted on. The page *is* a Solari board: a cold slate hull, a lit frame bolted to it, and bone-coloured flaps that clatter through real characters on their own hinges. The material is the product shelf — every row on the board is a thing that is already in the air, at a real address. The hull is tinted blue, never pure black (hull `#0A1319`), and it carries a fixed cold glow at the top of the viewport plus a fine horizontal scan grain over everything, so the surface reads as a physical panel under a terminal light rather than a web page.

Density is generous at the page scale (sections breathe at 9rem/6rem) and tight at the instrument scale (board chrome, column heads and status cells are small, wide-tracked, and uppercase). The split-flap engine is load-bearing, not ornamental: it renders the hero word, the SITUAÇÃO column of the proof table, the gate label and the manifest figures. Because the board is the proof table, motion never has to justify itself — but it also never obstructs reading, and the whole thing degrades to a genuinely static board under `prefers-reduced-motion`.

One rule governs the composition above all: **content is visible by default**. Nothing is hidden for a scroll reveal unless the `js` class is on `<html>`, set by an inline script in `<head>` before the stylesheet applies. A visitor with a failed script gets the whole board, plain.

**Key Characteristics:**
- Slate hull, bone flaps, one amber signal — material commitment, not accent-on-neutral.
- A real per-character split-flap engine (`Cell` / `Board` / `flapline`) with per-type character drums.
- State is a lamp shape plus a word, legible without colour.
- One continuous rail runs the full height of the page, unbroken.
- Hairline structure: 1px borders at low-alpha slate, almost no radius, no hard shadows.
- Uppercase condensed instrument chrome against sentence-case Barlow prose.

## Colors

A cold slate hull carrying one warm signal (amber) and one live signal (jade), with bone-white flap stock as the only bright material.

### Primary
- **Signal Amber** (`{colors.amber}`): the single action and attention colour. Primary button fill, the rail's progress fill and active tick, the board clock, the frame's two corner brackets, the focus ring, the current year in the SAP strip, link underlines, and the `::selection` background. Never used for large fields.

### Secondary
- **Flap Bone** (`{colors.flap}`): the flap stock itself, and therefore all display and headline type. The upper half of every flap cell, the masthead wordmark mask, the flight-code chip on the fixed row, and emphasis `<b>` inside prose.
- **Flap Bone Shadowed** (`{colors.flap-2}`): the lower half of every flap cell — a half-step darker so the hinge reads as a fold, not a seam. Also the departure-code chip in the table.

### Tertiary
- **Live Jade** (`{colors.jade}`): operational status only. The lamp lens gradient, the SITUAÇÃO column text, and the form's success message. It reports state; it never decorates.

### Neutral
- **Hull** (`{colors.hull}`), **Hull Lifted** (`{colors.hull-2}`), **Hull Open** (`{colors.hull-3}`): the three steps of the slate body, darkest to lightest. Hull is the page and the manifest cells; Hull Lifted is the gate screen, the input well and the SAP strip; Hull Open is the hovered manifest cell and the *blank* flap face.
- **Slate** (`{colors.slate}`) / **Slate Light** (`{colors.slate-2}`): the structural metal. Slate Light is the resting ghost-button border and the scrollbar thumb hover; its RGB (`53,80,95`) is the source of every hairline and every panel wash in the build, applied at alpha .26–.7.
- **Panel Ink** (`{colors.ink}`): the printed character on a flap, and the text on any amber or bone fill. Always ink on light, never hull on light.
- **Board Text** (`{colors.text}`): body copy and destination addresses on hull.
- **Board Muted** (`{colors.muted}`): all labels, column heads, column metadata, notes, and the rail's resting ticks.
- **Placeholder** (`{colors.placeholder}`), **Alert Border** (`{colors.alert-border}`), **Alert Text** (`{colors.alert-text}`): form-field placeholder, invalid-field border, and error/failure message. These three are the only colours in the build that are not declared in `:root`.

### Named Rules
**The Hairline Slate Rule.** Every border, divider, panel wash and column rule in this system is `rgba(53,80,95, α)` — Slate Light at alpha, never a new grey. Structure is one material seen through different amounts of air.

**The One Signal Rule.** Amber is the only call. If a surface has two amber elements competing for the same decision, one of them is wrong. Jade reports; amber asks.

**The Never-Black Rule.** No pure black anywhere in a field or a type colour. The hull is blue-tinted (`#0A1319`) and printed characters are Panel Ink (`#0D1217`). Pure black appears only inside shadow rgba.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, system-ui)
**Body Font:** Barlow (with system-ui, -apple-system)
**Flap Font:** Barlow Condensed 700 — the flap stock carries its own ink and cannot be repainted or resized by any section selector.

**Character:** One superfamily, two widths. Condensed is the instrument voice — board chrome, headlines, codes, status, figures, buttons, labels — always uppercase and wide-tracked when small, tightly tracked and enormous when large. Barlow regular is the human voice and appears only in running prose, the lede, destination addresses and the one explanatory note in the fixed row.

### Hierarchy
- **Display** (700, `clamp(2.1rem, 5vw, 4.3rem)`, lh 1.02, `-0.022em`): the single hero headline, capped at `max-width: 19ch` with `text-wrap: balance`. Sentence case, Flap Bone.
- **Headline** (700, `clamp(2.1rem, 5.2vw, 4.2rem)`, lh 1.02, `-0.02em`): every section `h2`. Same material as Display; the hero earns its place by position, not by a bigger ramp step.
- **Metric** (700, `clamp(2.4rem, 5.5vw, 3.8rem)`, lh 1, tabular): manifest figures, rendered as flaps.
- **Title** (700, `clamp(1.1rem, 1.5vw, 1.32rem)`, lh 1.12, `0.03em`, uppercase): product names in the departures table.
- **Lede** (400, `clamp(1.05rem, 1.6vw, 1.3rem)`, lh 1.55): the hero paragraph, `max-width: 72ch`, `text-wrap: pretty`.
- **Body** (400, 1.08rem, lh 1.65–1.72): section prose, `max-width: 60–64ch`.
- **Action** (600, 1.05rem, `0.09em`, uppercase): all buttons; 0.92rem in the small variant.
- **Label** (600, 0.72–0.82rem, `0.16em`–`0.24em`, uppercase, Board Muted): board header, column heads, field labels, rail ticks, strip labels. The widest tracking (`0.24em`) is reserved for the board header and the live label.

### Named Rules
**The Two-Width Rule.** Condensed for anything the board itself would print; regular Barlow for anything a person wrote. A paragraph never goes condensed; a status never goes regular.

**The Tabular Figures Rule.** Any number that can change or be compared — clock, flight codes, metrics, destinations — is `font-variant-numeric: tabular-nums`. Digits must not shift the layout when they flip.

**The Board Chrome Rule.** The small uppercase condensed label is instrument chrome: it belongs to a lamp, a clock, a column head, a form field or a rail tick. It is not a decorative kicker; it never sits above a headline as a standalone eyebrow.

## Layout

A single centred shell of `min(100% - 2.5rem, 1200px)`, narrowing to 760px for the boarding form. The page is a vertical sequence of full-width sections on one hull; there is no card grid.

Vertical rhythm comes from the 7-step spacing scale (`0.5 / 1 / 1.5 / 2.5 / 4 / 6 / 9rem`). Sections run `padding-block: 9rem 6rem`; the hero overrides to `7.5rem 4rem` and fills `100svh`. A section head is followed by its content at 4rem.

The hero frame is a `container-type: inline-size` box, which is what lets the flap row size itself from the real frame width rather than the viewport: each cell is `min(6.4rem, (100cqi - gaps) / 10)` with a height of `1.4 × width`. The board can never burst its own frame on a narrow screen.

**Signature structures.** A fixed rail occupies the left edge for the full page height (`--rail-w: 132px`), carrying a 1px slate line, a 3px amber fill driven by scroll progress, and five section ticks. The masthead is fixed and transparent at rest, acquiring a blurred hull background and a slate hairline past 40px of scroll.

Breakpoints as actually used: 380px and 720px (masthead compression — navigation shrinks and sheds items rather than collapsing into a menu), 560px (manifest to two columns, last cell spans full width), 640px (form to one column), 760px (departures row reflows to a two-column grid-template-areas layout, dropping the line column), 980px (SAP route becomes two columns), 1059/1060px (departures becomes table + sticky gate), 1360px (the rail's tick labels appear; below it the rail shrinks to a 6px line that still runs the full height).

### Named Rules
**The Unbroken Rail Rule.** The rail line exists at every width. Below 1360px its labels disappear and it narrows to 6px, but the stroke itself never breaks or vanishes.

**The No-Hidden-Content Rule.** `overflow-x: hidden` is never set on `body` (it kills the gate's `position: sticky`), and nothing is allowed to exceed the shell width in the first place.

## Elevation & Depth

Depth here is tonal and physical, not stacked cards. Three hull steps plus low-alpha slate washes create the sense of panels bolted onto a body; the only literal lift comes from large, very soft, downward shadows under interactive elements and the board frame. There are no hard offset shadows, no borders-as-shadows, and no radius-heavy floating cards.

The flap cell is where depth is actually made: a 2px dark hinge bar across the centre with a 1px bone highlight under it, a `perspective: 340px` container, and `backface-visibility: hidden` halves. The fold reads as a real sheet, not a CSS gradient.

### Shadow Vocabulary
- **Board frame** (`box-shadow: 0 28px 56px -38px #000, inset 0 1px 0 rgba(233,228,216,.07)`): the hero frame only — a deep diffuse drop plus a hairline of light on the top edge.
- **Button lift** (`box-shadow: 0 12px 24px -10px rgba(0,0,0,.85)`): primary button hover, paired with `translateY(-2px)`. Ghost variant uses `0 10px 24px -12px rgba(0,0,0,.9)`.
- **Field focus** (`box-shadow: 0 0 0 1px var(--amber), 0 10px 22px -14px rgba(0,0,0,.9)`): doubles the amber border into a 2px ring and lifts the well.
- **Lamp lens** (`box-shadow: inset 0 0 0 1px rgba(191,245,220,.55)`): the glass rim of a status lamp. Inset only — a lamp is a lit lens, never a coloured halo.
- **Hinge highlight** (`box-shadow: 0 1px 0 rgba(233,228,216,.18)`): the light line under the flap hinge.

### Named Rules
**The Diffuse-Only Rule.** Shadows are wide, soft and negative-spread (`-10px` to `-38px`), always straight down. A hard offset shadow does not belong to this world.

**The Grain Rule.** The whole page carries a fixed 1px/3px horizontal repeating-linear-gradient at 40% opacity in `multiply`, plus a fixed cold radial glow at the top. Both are `pointer-events: none`, sit at z-index 0–1 with content at 2, and the grain is removed entirely under reduced motion.

## Shapes

Hard geometry. Radii are near-zero by design: 2px on chips, buttons and fields (`{rounded.chip}`), 3px on the outer corners of a flap sheet and 2px on its small variants, 1px on year bars and lamps, 99px only on the scrollbar thumb. Nothing in this system is "rounded".

Containment is by 1px hairline, not by fill: the hero frame, the gate, the SAP strip and the manifest band are all transparent-ish washes inside a slate hairline. The manifest band fakes its internal rules with a 1px grid gap over a slate background, so the dividers are the background showing through.

Two recurring silhouettes: the **bracket** (the hero frame's 14px amber corner marks at top-left and bottom-right, drawn with two borders each) and the **sheet** (a 1.4:1 portrait rectangle split at the midline — the flap cell, which is the module the whole world is built from). Unsupplied values are marked with a 1px *dashed* slate border — the only dashed stroke in the system, and its meaning is "not yet supplied".

## Components

### Buttons
- **Shape:** effectively square (2px radius), 1px border, `min-height: 48px`, uppercase condensed at `0.09em`.
- **Primary:** amber fill, ink text, amber border. On hover it lifts 2px with a diffuse shadow and a single light sweep runs across it (`linear-gradient(100deg, …rgba(255,255,255,.55) 50%…)` translated from -120% to 120% over 0.7s) — the same gesture as a board turning.
- **Ghost:** transparent with a Slate Light border; on hover the border goes Flap Bone and the button lifts 2px. No fill change.
- **Small:** 40px tall, `0.5rem 1.1rem`, 0.92rem; used only in the masthead, compressing further below 720px.
- **Active / Disabled:** `:active` drops the lift to zero; `[disabled]` is 0.5 opacity with no transform or shadow.

### Status Lamps
- **Live lamp** (`.lamp`): a 9px near-square lens, 1px radius, filled with an off-centre radial gradient (`#BFF5DC → jade → #27754F`) and rimmed by an inset bone highlight. `.lamp--live` blinks on a 2.6s `steps(1,end)` cycle.
- **Route lamp** (`.lamp--route`): a 10px hollow amber circle, no fill, no shadow. The one permanent route is distinguished by *shape* — round and hollow versus square and lit — not by hue.
- Every lamp is accompanied by a word ("No ar", "Em rota", "ATIVO"). Colour is never the only carrier.

### Departures Table
- **Row:** a full-width grid (`4.7rem | 1fr | 5rem | 12rem | 7rem`) with a 1px bottom hairline, rendered as `<a>` when the product has a public URL and `<button>` when it does not. Hover, `:focus-visible` and `.is-active` share one treatment: a slate wash, a 2px amber bar scaling in from the left edge, and the row's *children* translating 7px right while the status cell holds still — the bar stays pinned to the border, the content moves.
- **Code chip:** bone-shadowed fill, ink text, 2px radius, tabular.
- **Status cell:** jade condensed text rendered as a `flapline` of extra-small flap cells on the ALPHA drum, with the real word in a `.sr-only` sibling.
- **Mobile (≤760px):** column heads vanish, the row becomes `"code name" / ". dest" / ". status"` and the line column is dropped.
- **Entry:** rows start at `opacity: 0; translateY(14px) rotateX(-22deg)` inside a `perspective: 900px` list and settle in a cascade of 6 — they arrive like flaps.

### Gate Panel
- A sticky 16:10 screen at `top: 6.5rem` (static and below the table under 1060px, where it instead follows whichever row is crossing the middle of the viewport). Hull Lifted screen inside a slate hairline, with a 135° slate hatch fallback carrying the product name in condensed bone-muted type and the note "imagem ainda não embarcada" whenever no print exists. Its label is a `cell--sm` flapline rebuilt to the exact character count of each product name. Selecting an address-less product strikes the panel once (`translateY(-4px) → 1px → 0` over 0.45s), disabled under reduced motion.

### Inputs / Fields
- **Style:** 50px minimum, Hull Lifted well at 75% alpha inside a slate hairline, 2px radius, Barlow 1rem. Labels are condensed uppercase at `0.17em` above the field; an "opcional" tag is a muted inline span.
- **Select:** native arrow suppressed and replaced by two CSS gradient triangles — no glyph font, no icon image.
- **Focus:** border goes amber and the box-shadow doubles it to a 2px ring while the well lightens.
- **Error:** border `{colors.alert-border}`, message in `{colors.alert-text}` fading down-to-up under the field, `aria-invalid` toggled, with per-field human messages.
- **Status line:** a single `role="status"` line, jade on success and alert-text on failure.

### Navigation
- Fixed masthead: masked wordmark (the logo is monochrome and painted via `mask` so it can take Flap Bone at rest and amber on hover), condensed uppercase links at `0.1em` in Board Muted, each with a 1px amber underline that scales from the left on hover, and one primary action. Past 40px the bar gains `rgba(10,19,25,.86)` with `blur(14px) saturate(140%)` and a slate hairline. On mobile it compresses and drops the least load-bearing links rather than hiding behind a hamburger.
- Rail ticks: condensed `0.7rem` at `0.16em`, 45% opacity with a half-length leader line; the active tick goes amber at full opacity and its leader extends to full length.

### Split-Flap Engine (signature)
The system's defining component. Contract as shipped in `js/simplix.js`:
- **`Cell(el, charset)`** builds two `.cell__half` sheets (top = Flap Bone, bottom = Flap Bone Shadowed) inside a `.cell`. `paint(ch)` sets both halves and toggles `.cell--blank` when the character is a space. `step(next)` appends two throwaway `.cell__flip` sheets that rotate on the hinge (`flipTop` 0 → -90°, `flipBot` 90° → 0) for 110ms, with the resting top half already showing the next character behind the falling leaf. `to(target)` advances one character at a time through the drum at 42–56ms per step until it lands.
- **`Board(host, size, cls, charset)`** is a fixed row of cells. `show(text, stepDelay)` left-aligns the text and staggers the cells by `stepDelay` (default 48ms) — real boards are left-aligned and settle column by column.
- **`flapline(host, text, cls, charset)`** builds a board sized to the exact length of the text, defaulting to `cell--xs`, and tracks a `played` flag so a line flips in once and only once.
- **Character drums:** `CHARS = " A–Z0–9.-/"` (default), `ALPHA = " A–Z"` (status words), `NUMS = " 0–9"` (manifest figures). Per-type drums keep the settle short. A target outside the cell's drum silently promotes the cell to `CHARS`; still unknown, it paints a space. No accented characters are in any drum, which is why board labels are unaccented.
- **Sizes:** default (hero, container-sized), `cell--sm` (`clamp(1.15rem, 2.4vw, 1.9rem)` — gate label, manifest figures), `cell--xs` (`0.86rem` — status column). Small sizes drop to 2px corners and a 1px hinge.
- **Reduced motion:** `reduced` is read once from `matchMedia`; every `to()` paints the target instantly, the hero stops cycling, and the stagger collapses to zero. The board is complete and readable, never half-animated.
- **Accessibility:** flap hosts are always `aria-hidden="true"` and the real string is carried by an `.sr-only` sibling. The cells are scenery; the text is elsewhere.

### Pending Value
A deliberately unresolved figure: muted condensed type at 75% opacity inside a 1px dashed slate border, with an explanatory note under the band. It exists so a missing number stays visibly missing instead of becoming an estimate.

## Do's and Don'ts

### Do:
- **Do** build new surfaces out of the existing modules: the hull, the hairline-framed panel, the departures row, the status lamp and the flap cell. The board is a system, not one page's decoration.
- **Do** keep content visible by default and gate every reveal behind the `js` class set inline in `<head>` (`.js .reveal { opacity: 0 }`). A surface with no script still shows everything.
- **Do** give every status a shape and a word alongside its colour — square lit lens for live, hollow amber circle for the permanent route.
- **Do** draw structure with `rgba(53,80,95, α)` hairlines at 2px radius or less.
- **Do** size flap rows from their container (`100cqi`), not the viewport, so a board never overflows its frame.
- **Do** pick the narrowest character drum that fits the content (`NUMS` for figures, `ALPHA` for words) and keep new board labels unaccented.
- **Do** honour `prefers-reduced-motion` with a genuinely finished static state: flaps painted, rows and years at full opacity, grain removed, no blink.
- **Do** keep prose in Barlow regular at 60–72ch and instrument chrome in Barlow Condensed uppercase.

### Don't:
- **Don't** introduce a second accent. Amber asks, jade reports; a third signal colour has no role here.
- **Don't** use pure black for a field or a type colour — the hull is blue-tinted and printed characters are Panel Ink.
- **Don't** add hard offset shadows or raise the radius: shadows are wide, soft, negative-spread and straight down, and corners stay at 1–3px.
- **Don't** repaint or resize the character printed on a flap from a section selector; `.cell span` owns its ink, family, weight and tracking.
- **Don't** let a flapline be the only carrier of its text — always ship the `.sr-only` sibling and mark the host `aria-hidden`.
- **Don't** set `overflow-x: hidden` on `body`; it breaks the gate's sticky behaviour.
- **Don't** use the small uppercase condensed label as a decorative kicker above a heading. It belongs to a lamp, a clock, a column or a field.
- **Don't** use glyph-icon fonts or `<img>` icons; this build draws its arrow, lamps and brackets in CSS and masks the logo.
- **Don't** invent a number to fill a pending slot — use the dashed pending-value treatment instead.
