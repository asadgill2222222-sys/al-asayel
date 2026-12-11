# Al Asayel Beauty Lounge

Warm linen and rose petal form the main surfaces. Wild honey marks the closing band and deep honey picks out links and actions.

## Palette: Wild Honey, Linen & Rose Petal
| Token | Hex | Use |
|---|---|---|
| linen | #FFFAF2 | main page background, solid hero panel |
| rose petal | #F9E3E4 | alternating section bands, cards |
| honey milk | #FBEBC8 | soft accent bands, image mats |
| wild honey | #F1CB84 | closing band and small honey panels (dark text only) |
| amber line | #BF8420 | DECORATIVE only: honeycomb outlines, chamfer lines, dividers (3.09:1 on linen, never text) |
| deep honey | #6B4208 | links, primary button fill, floating WhatsApp icon, step numerals |
| deep amber-rose | #7A3A44 | small eyebrow labels, secondary accents |
| ink | #2E2118 | headings and body text |
| soft ink | #5B4838 | secondary text, descriptions |

### Contrast (WCAG, calculated)
| Text colour | linen #FFFAF2 | rose petal #F9E3E4 | honey milk #FBEBC8 | wild honey #F1CB84 |
|---|---:|---:|---:|---:|
| deep honey #6B4208 | 8.39 | 7.12 | 7.40 | 5.65 |
| deep amber-rose #7A3A44 | 8.03 | 6.81 | 7.08 | 5.41 |
| ink #2E2118 | 15.00 | 12.72 | 13.23 | 10.11 |
| soft ink #5B4838 | 8.32 | 7.06 | 7.34 | 5.61 |

- Light label linen on deep-honey button / floating WhatsApp icon (#FFFAF2 on #6B4208): 8.39:1
All text pairs above are at least 5.41:1 (AA needs 4.5:1). Decorative lines are never used for text.
Note: deep honey, deep amber-rose, ink and soft ink are the only text colours on the wild-honey band; they all pass (see the last column).

## Typography

Sorts Mill Goudy sets the wordmark and headings. Onest sets body text and controls, with a 16px minimum on phones.

## Layout signature: "Honeycomb cells"
- **Section edges:** a thin row of small hexagon cells (CSS clip-path or SVG, amber line) that tessellates across the join between linen and rose-petal bands. Not scallops, not waves, not arches.
- **Image frames:** rectangles with chamfered (cut) corners via clip-path polygon (about 28px on two opposite corners) and a thin amber outline offset 8px, plus a tiny hexagon marker in one corner. Not rounded arches, not ovals.
- **Home hero:** 100svh bright salon image. The name panel is a SOLID linen panel with chamfered corners, centred in the lower third on phones and lower-right on wide screens, with the Sorts Mill Goudy name, one short line and a quiet "Our story" link, a small honeycomb cluster ornament on its edge. No WhatsApp, no rating, no pills.
- **Menu:** a bottom sheet that slides UP from the bottom (thumb-reachable), rounded top, a single-column list with a small hexagon bullet beside each page; focus trap, Esc, focus return; reduced motion = simple fade.
- **Services index and home grid:** a HONEYCOMB of six tiles: on phones two columns where the right column is offset down by half a tile height (staggered hex rhythm); each tile is a chamfered image card with the service name on a honey-milk strip (at least 44px tap area, text 16px+); three offset columns on desktop.
- **Process:** zig-zag 4:5 chamfered images (stacked image-first on phones) with hexagonal honey numerals.
- **Closing:** wild-honey band under a hexagon edge: WhatsApp (primary), Call, Book online (secondary), the Google rating in plain text (no count) with "Read our reviews on Google", address and "Open in Google Maps". Footer: honey-milk band with a hex line, modest wordmark, links, address, phone.

## Section sources

See [the page and image map](SECTIONS.md) for component references and section assignments.
