---
title: 'ADR-0042: Compact scale'
description: One scale of sizes and spaces for the three roles. The width of the screen decides how dense it is, what is pressed keeps 44 px and the accessibility target stays WCAG 2.2 AA.
---

- **Status**: Accepted
- **Date**: 2027-01-02
- **Engram**: latinpro/design
- **Log**: L107

## Context

The owner finds everything very big, with too much padding. Measured on 32 screens of the three roles at five widths, 35 % of
the height that can be seen was content. The same row had two sizes, the radius of a card had three, and a desktop used more
space than a phone to show the same.

## Decision

- **One measure, one name.** The measures live in the theme (`globals.css`), and the screens, their skeletons and the forms use the name. A test fails when a screen writes one by hand.
- **The width decides the density, never the role.** Admin, coach and athlete share every measure.
- **From 768 px the title shares its line with the bell and the avatar.** On a phone it stays under them.
- **The colors, the letters, the glass and the pill buttons stay.** The identity of ADR-0030 and ADR-0031 does not change, its measures do.

| Measure | Before | Phone | Tablet | Desktop |
| --- | --- | --- | --- | --- |
| Sides of the screen | 16, 24, 32 | 16 | 20 | 24 |
| Between the parts of a screen | 24 to 32 | 16 | 20 | 16 |
| Between cards | 16 to 24 | 12 | 16 | 12 |
| Inside a card | 24 to 28 | 16 | 20 | 20 |
| Above and below a row | 16 | 12 | 12 | 8 with a mouse |
| Buttons and fields | 52 to 56 | 48 | 48 | 44 with a mouse |
| Corner of a card, of what is inside | 24 to 28, 16 | 20, 12 | 20, 12 | 20, 12 |
| Title of a page | 28, 36 | 24 | 28 | 28 |
| Title of a card, body, secondary, label | 18 to 20, 16, 14, 12 | 17, 15, 13, 12 | the same | the same |
| Side rail open | 272 | | | 240 |

In px, at the normal size of the letter. They are relative, so they grow with the letter the person chose.

## What it never gives up

The target is still WCAG 2.2 AA (ADR-0026). Checked by tests, in the three roles:

- **What is pressed answers in 44 x 44 px,** also when it looks smaller, and the area of one never covers another. There are two exceptions, both over the 24 px of the standard: the names inside the cards of the week, which only a desktop shows, and the days of the month on a phone narrower than 390 px, 44 px high and as wide as a seventh of the screen.
- **The fields keep letters of 16 px** up to 1280 px. Under that an iPhone zooms in when a field is pressed.
- **Nothing sticks out at 320 px,** which is also a zoom of 400 % on a screen of 1280 px.
- The focus is seen, and no color changed, so neither did the contrast.

## Result

The built app in a real WebKit (the engine of Safari), with invented data, on the same 32 screens:

| | Phone, 390 px | Desktop, 1280 px |
| --- | --- | --- |
| Height of the pages | 12 % less | 16 % less |
| Where the first row or card starts | 18 % higher | 34 % higher |
| Rows and cards seen without scrolling | 96 to 117 | 135 to 169 |
| "Deportistas" of the admin, height | 2,537 to 1,989 px | 2,530 to 1,767 px |

## Where the criteria come from

Of the design guides the owner installed: the 44 px, the relative letter and the zoom of Apple's, the rhythm of 4 px and the closeness of Fluent 2, and
the named measures that go down one step with the width of Carbon. Ant Design's was left out: it advises against itself in a
project with Tailwind. The list with its detail beside it, of Material 3, is a proposal (see [Open topics](/project/open-topics/)).

## Consequences

- It replaces the measures of the artboards of ADR-0030 and the radius of ADR-0031. Everything else of them stands.
- The landing keeps its own measures, and the login only takes the height of its fields and buttons: they are the face of the brand, not a tool of every day.
- Not seen on a real phone yet.
