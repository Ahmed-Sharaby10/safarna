---
name: Safarna
description: A bilingual bus and tour booking demo for Egypt.
colors:
  coral: "#cc2140"
  navy: "#14213d"
  muted: "#566277"
  line: "#dce1e8"
  white: "#ffffff"
  cream: "#fff8ef"
  mint: "#73e2c4"
  red: "#e6324c"
  sweep: "#ffd166"
  focus: "#0968be"
  blush: "#ffedf0"
  coral-hover: "#ad1731"
typography:
  display:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(3rem, 5.6vw, 5.6rem)"
    fontWeight: 850
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  section:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  title:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1.24rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  arabic:
    fontFamily: "Cairo, DM Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 550
  value:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 750
rounded:
  input: "10px"
  control: "12px"
  listing: "16px"
  panel: "18px"
  finder: "22px"
  mode: "30px"
spacing:
  row: "12px"
  fields: "14px"
  listing: "16px"
  inset: "24px"
components:
  action:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "13px 21px"
  action-hover:
    backgroundColor: "{colors.coral-hover}"
  outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "13px 21px"
  navigation:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
  mode-selected:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.coral}"
    rounded: "{rounded.mode}"
    padding: "10px 18px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.input}"
    padding: "12px"
  finder:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.finder}"
    padding: "24px 28px 28px"
  swap:
    backgroundColor: "{colors.white}"
    rounded: "50%"
    size: "36px"
  listing:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.listing}"
    padding: "{spacing.inset}"
---

# Design System: Safarna

## Overview

**Creative North Star: "Bright daylight"**

The Giza panorama fills the top of the page. A yellow curve underlines the last word of the question. The white search form overlaps the lower edge of the photograph.

On results and booking pages, navy text on white keeps the journey, time and price easy to compare. Coral marks the next action in both languages.

**Key Characteristics**

- Daylight photographs of Egyptian destinations
- Visible field labels above bold values
- Equal-width digits for fares and times

## Colors

The shared colors start at `:root` in `assets/css/styles.css`.

### Primary

Coral highlights actions and city markers. Filled buttons darken on hover.

### Secondary

Red underlines the current page. Blush marks the selected search mode. Yellow accents the question, mint highlights selected text and blue shows keyboard focus.

### Neutral

Navy carries the main text, slate labels the fields and cool gray divides rows. White forms stand out against the pale page background. Cream sets apart the booking guide.

## Typography

DM Sans covers English. Cairo gives Arabic a taller line height. Both fall back to sans-serif.

- The home question is the largest type. At phone widths it scales between 35px and 54px.
- Page and section headings share a weight of 800. Listing titles use the same weight at a smaller size.
- Search values appear larger and bolder than their labels. On phones the pair shrinks to 14px and 12px respectively.

## Layout

The centered container uses 90% of the window up to 1220px. Between 992px and 1150px it widens to 93% to fit the search fields.

At 991px and below, navigation collapses, routes go from four columns to two and the search button spans the row. At 650px and below, each departure stacks into one column. The space above each home section heading drops from 58px to 36px.

## Elevation & Depth

The search form casts the broadest shadow (`0 10px 34px #00000018`). Booking panels use a softer shadow (`0 7px 25px #14213d0b`). Result rows sit flat on the page.

## Shapes

The white form has the roundest panel corners. Smaller curves distinguish fields and buttons. The circular swap button sits between the two city fields.

## Components

- **Navigation** keeps the language switch visible when the menu closes. The current link has a 3px underline.
- **Search** shows the selected travel mode in coral on blush. Hovering previews that style. The arrows turn half a circle when the cities change places.
- **Actions** use solid coral for the main step and a thin outline for details. The outline turns coral on hover. Disabled buttons fade to 65% opacity.
- **Forms** keep labels above the inputs. Errors appear in dark red. A dashed line separates the total from other booking details.
- **Routes and tours** use rounded photographs. Route names and starting fares sit over a dark gradient that deepens on hover. Tour details appear below the image.
- **Departure rows** group the route, time, fare and details link with 16px gaps.

## Do's and Don'ts

### Do:

- **Do** keep a 3px blue focus outline with a 3px gap around the focused control or field.
- **Do** mirror the direction arrow and align the form with the Arabic reading direction.

### Don't:

- **Don't** remove the dark shading behind white route names.
- **Don't** animate the 180° city swap when reduced motion is on.
