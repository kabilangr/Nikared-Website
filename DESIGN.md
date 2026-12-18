---
name: Nika Red
description: Chennai studio for industrial software, edge AI, XR, apps, branding, and marketing.
colors:
  flame-red: "#ff4433"
  flame-red-deep: "#e4362a"
  ember-fill: "#d62b1e"
  ember-fill-hover: "#b8261a"
  signal-blue: "#4c8dff"
  night: "#131417"
  night-low: "#1b1c20"
  night-raised: "#222327"
  night-highest: "#2b2c31"
  ash-strong: "#f5f6f7"
  ash-muted: "#a4a9b1"
  ash-placeholder: "#6b7078"
  light-red: "#d62b1e"
  light-blue: "#1d4ed8"
  paper: "#ffffff"
  paper-low: "#f4f5f6"
  paper-highest: "#ecedf0"
  ink-strong: "#14161a"
  ink-muted: "#565b63"
typography:
  display:
    fontFamily: "Fraunces, serif"
    fontSize: "4.75rem"
    fontWeight: 560
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Fraunces, serif"
    fontSize: "2.75rem"
    fontWeight: 560
    lineHeight: 1.1
  title:
    fontFamily: "Inter, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.06em"
  label-small:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.06em"
rounded:
  sm: "10px"
  md: "18px"
  lg: "32px"
  pill: "999px"
spacing:
  "10": "2.25rem"
  "12": "3rem"
  "20": "5rem"
components:
  button-primary:
    backgroundColor: "{colors.ember-fill}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "1rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.ember-fill-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ash-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "1rem 2rem"
  button-compact:
    backgroundColor: "{colors.ember-fill}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.625rem 1.25rem"
  card:
    backgroundColor: "{colors.night-raised}"
    rounded: "{rounded.md}"
    padding: "3rem"
  card-low:
    backgroundColor: "{colors.night-low}"
    rounded: "{rounded.md}"
    padding: "3rem"
  chip:
    backgroundColor: "rgba(76, 141, 255, 0.12)"
    textColor: "{colors.signal-blue}"
    typography: "{typography.label-small}"
    rounded: "{rounded.pill}"
---

# Design System: Nika Red

## Overview

**Creative North Star: "The Struck Flame"**

The brand mark is a red and violet swirl that arrives once on load, like a match being struck (the `mark-signature` animation). Everything else on the site follows from that moment: a single warm flame against a calm night or paper surface. Red is the heat, used for action and emphasis. Blue is the signal, used for links and anything interactive. The rest is a strict neutral scale that lets real product screens, engineering numbers, and plain sentences do the persuading.

The system is warm editorial engineering. A soft, optical-size serif (Fraunces) carries headlines and gives the studio a voice. A precise sans (Inter) carries everything you read or press. Surfaces are separated by tone, not by lines, and lift gently with a red ambient glow when you hover them. Both light and dark themes are first-class; every color is a variable on `<html data-theme>`, and the dark theme is the default.

Motion is reserved. The mark strikes once, sections rise into view once, and the home page carries one interactive particle field. Nothing loops for decoration elsewhere, and every motion has a reduced-motion fallback that shows the finished state.

**Key Characteristics:**
- One flame: red for action and emphasis, blue for interaction, neutrals for everything else.
- Serif voice over sans precision: Fraunces headlines, Inter body and labels.
- Tonal surfaces with soft red glow on hover; no hard drop shadows.
- Rounded, never sharp: 10, 18, and 32px radii and full pills, echoing the curved mark.
- Real proof over decoration: phone screenshots, numbers, and product names.

## Colors

Two accents over a strict white and near-black neutral scale; each theme defines its own shade of every role.

### Primary
- **Flame Red** (#ff4433 dark, #d62b1e light): accent words in headlines, labels, icons, bullets, focus underlines on inputs. Text and accents only in dark mode.
- **Ember Fill** (#d62b1e, hover #b8261a; light hover #a32116): the fill behind white text on primary buttons, in both themes.

### Secondary
- **Signal Blue** (#4c8dff dark, #1d4ed8 light): links, active navigation, small labels, status chips, keyboard focus rings.

### Neutral
- **Night** (#131417), **Night Low** (#1b1c20), **Night Raised** (#222327), **Night Highest** (#2b2c31): dark surfaces from page to raised card.
- **Paper** (#ffffff), **Paper Low** (#f4f5f6), **Paper Highest** (#ecedf0): light surfaces.
- **Ash Strong / Ink Strong** (#f5f6f7 / #14161a): headings and strong text.
- **Ash Muted / Ink Muted** (#a4a9b1 / #565b63): body copy.
- **Placeholder** (#6b7078, both themes).

### Named Rules
**The Two Accents Rule.** Red and blue are the only hues in the interface. Product accent colors live inside product marks and screenshots, and the green and amber availability pills are the one functional exception (live and coming soon).

**The Fill Is Not the Flame Rule.** White text never sits on #ff4433. Filled buttons use Ember Fill (#d62b1e) so labels clear 4.5:1; the bright red stays for text, icons, and glow.

## Typography

**Display Font:** Fraunces (variable, optical size and SOFT axes, roman and italic), with serif fallback. Warm, slightly soft, editorial.
**Body and Label Font:** Inter, with sans-serif fallback. Neutral and exact.

### Hierarchy
- **Display** (560, 4.75rem, line-height 0.98, -0.01em): page H1s and the largest section headings.
- **Headline** (560, about 2.75rem, line-height 1.1): section H2s and large card titles.
- **Title** (Inter 600, 1.25rem, line-height 1.3): card titles and FAQ questions, sentence case.
- **Body** (Inter 400, 1rem, line-height 1.6): all running text; long passages cap at about 68 to 72ch. Blog prose runs at 17px with 1.75 line-height.
- **Label** (Inter 600, 0.8125rem, uppercase, +0.06em): buttons, navigation, card kickers.
- **Label Small** (Inter 600, 0.6875rem, uppercase, +0.06em): chips, footer headings, metadata.

### Named Rules
**The Italic Ember Rule.** A headline may set one closing phrase in Flame Red italic (`TitleText` accent). It is emphasis, so it stays filled and legible, never outlined.

**The Labels Shout, Sentences Don't Rule.** Uppercase tracking belongs to short labels only. Questions, sentences, and anything over one line stay in sentence case with normal tracking.

## Layout

- **Container:** max 1440px, centered, with 3rem side padding.
- **Rhythm:** sections breathe at 5rem vertical padding (`py-20`); cards use 3rem internal padding and 3rem gaps.
- **Asymmetry:** key sections use uneven two-column splits (`grid-asymmetric-left` and `-right`) and service rows at 1.6fr to 1fr, with headings left-aligned.
- **Breakpoints:** 1024px (grids drop to two columns or stack), 900px (desktop nav becomes the drawer), 700px, 560px (single column, compact type), 400px.
- **Wrapping:** headings use `text-wrap: balance`; body copy uses `text-wrap: pretty`.

## Elevation & Depth

Depth comes from tone first: page surface, then low, raised, and highest containers. Light theme adds a 1px hairline border to cards because white on white has no tonal step.

### Shadow Vocabulary
- **Ambient glow** (`0 0 48px rgba(255, 68, 51, 0.16)`, `electric-glow`): one feature card per section may rest with this glow.
- **Hover lift** (`0 0 56px var(--glow-color)` plus `translateY(-2px)`): hoverable cards on pointer hover.
- **Button ring** (`0 0 0 4px var(--glow-color)`): primary button hover.

### Named Rules
**The Warm Air Rule.** Shadows are zero-offset, soft, red-tinted glows. No hard offset shadows and no grey drop shadows.

## Shapes

Gently curved everything, borrowed from the mark: 10px for small boxes and callouts, 18px for cards, 32px for large panels, full pills for buttons, chips, and the theme toggle. Phone frames use their own device radius.

**The Whole Outline Rule.** An accent outline goes all the way round. A colored bar down one side of a rounded box is never used; accent cards (`tech-accent`) and callouts carry a full 1px tinted border and a light wash instead.

## Components

### Buttons
Confident pills. **Primary:** Ember Fill, white uppercase label, 1rem by 2rem padding; hover deepens and adds a 4px glow ring. **Secondary:** transparent with a hairline border; hover turns border and text Signal Blue. **Compact:** primary at 0.8125rem with 0.625rem by 1.25rem padding, used for the header "Start a project". Disabled drops to 50% opacity. Keyboard focus shows a 2px Signal Blue ring, offset 3px.

### Chips
Small, quiet status. Signal Blue text on a 12% blue tint, pill shape, Label Small type, led by a 6px red dot. Availability pills on products use green (live) and amber (coming soon) with a per-theme shade that clears 4.5:1.

### Cards
Soft lifted surfaces. Raised (`kinetic-card`) or low (`kinetic-card-low`) tone, 18px radius, 3rem padding, hover lift. Cards never nest; secondary content inside a card is a divided column (hairline rule), not another card.

### Inputs
Underline fields on transparent ground: 1px hairline underline that turns Flame Red on focus, plus a 2px Signal Blue ring for keyboard focus. Labels sit above in Label Small. Selects keep the same underline and draw their own chevron. Every field carries a `name` and `autocomplete`.

### Navigation
A sticky glass header (72% surface tint, 20px blur, hairline bottom border) with the mark, uppercase nav links (active page in Signal Blue with `aria-current`), the theme toggle, and the compact primary button. Below 900px the links move into a full-screen drawer that behaves as a modal dialog: focus moves in, Tab is trapped, Esc closes, and focus returns to the menu button.

### Signature: The Struck Mark
The logo arrives once on load (`mark-strike`: 1.1s, `cubic-bezier(0.16, 1, 0.3, 1)`, from 94% scale and 10px down), with a soft red drop-shadow glow. Reduced motion shows it in place.

### Signature: The Particle Field
The home page's fixed background: up to 140 red and blue particles joined by faint lines, pulled into a small "black hole" that follows a fine pointer. The system cursor always stays visible, the effect steps aside over cards and controls, it pauses when the tab is hidden, and reduced motion gets one still frame. Light theme runs it at 50% opacity so it never competes with text.

## Do's and Don'ts

### Do:
- **Do** use Ember Fill (#d62b1e) behind white button labels and keep #ff4433 for text, icons, and glow.
- **Do** set one accent phrase per headline in Flame Red italic, filled.
- **Do** separate surfaces by tone and lift on hover with a soft red glow.
- **Do** round every container (10, 18, 32px) and use full pills for buttons and chips.
- **Do** keep body copy at a readable measure (about 68 to 72ch) and labels short.
- **Do** give every motion a reduced-motion state that shows the finished result.
- **Do** show real product screens and real numbers as the visual proof.

### Don't:
- **Don't** put white text on #ff4433.
- **Don't** add a colored bar down one side of a rounded box; use a full outline or a tint.
- **Don't** nest a card inside a card.
- **Don't** set sentences or questions in uppercase tracked labels.
- **Don't** hide or replace the system cursor.
- **Don't** introduce hues beyond red and blue in interface chrome.
- **Don't** use hard offset or grey drop shadows.
- **Don't** outline headline text; accents stay filled.
