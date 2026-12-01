# Janelle the Creative — Design System

Mode: **inspired-by** https://drshabri.com (editorial layout, typography rhythm, square buttons, restraint) + **Janelle's own retro warm palette** (from her brand palette cards). It is her brand, not a copy: no Dr Shabri content, imagery or naming.

## Product context
- Personal-brand hub for Janelle Owusu, a multidisciplinary creative: artist, designer, writer, entrepreneur, mentor, Christian. Tagline: **Creativity Without Limits.**
- It brings together separate ventures. Each keeps its own identity and links to its own platform:
  - **A · Arts**: Arts by Janelle (paintings, abstract art, commissions)
  - **B · Beauty**: Hadassa Beauty (grooming and makeup education, fashion); Books by JC ("Knowledge. Creativity. Transformation.")
  - **C · Christ**: The Complete Woman Network (Christ-centred women's community, the seven Cs); Conversations That Build (YouTube podcast)
  - **D · Design**: Graphic Design (Janelle's portfolio); Banova (a separate architecture, interior and design-and-build company, with its own Instagram)
  - **BTF Mentorship**: Janelle is Head of Mentorship; download the BTF App
- Jobs to be done: understand who Janelle is → pick a venture → act (buy a book, join the community, watch an episode, commission art, enquire about a project).
- Brand qualities: creative, faith-centred, educational, professional, community-minded, warm, confident, contemporary.

## Colour (hex is the source of truth)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FBF4EA` | Default page background (warm off-white) |
| `--beige` | `#ECD8B6` | Tinted bands: hero band, CTA band, footer, FAQ panel |
| `--cocoa` | `#3F2416` | Primary ink: headings, body text, primary button fill, header text |
| `--chocolate` | `#743306` | Secondary text, hover state for cocoa buttons |
| `--rust` | `#A44809` | Small labels, eyebrows, links |
| `--red-orange` | `#C23D0C` | Strong accent: italic headline word, active nav, key highlights |
| `--orange` | `#E85E00` | Accent fills: hero shape, card hover bar |
| `--sunshine` | `#FFA309` | Sparing highlight: badges, small graphic accents |
| `--mustard` | `#DB9217` | Divider rules, numbers |
| `--line` | `rgba(63,36,22,0.15)` | Hairlines, input underlines |

Rules: backgrounds are only `--paper`, `--beige`, or (one band per page at most) `--cocoa` with paper text. Accents are for small areas: one italic word, one shape, labels, rules. Never use gradients, neon, purple, cool greys or pure black. Keep enough contrast: body text is always cocoa on paper/beige.

## Typography
- **Display: Cormorant Garamond** (300–500). H1 64–80px with line-height 1.0 and normal tracking; H2 44–56px; H3 26–30px. In each headline, one key word is set in *italic* in `--red-orange` (e.g. "Creativity *Without* Limits.").
- **UI and body: DM Sans**. Body 16px, weight 300–400, line-height 1.6, cocoa. Lede 20px.
- **Eyebrow / label**: DM Sans 11–12px, weight 500, UPPERCASE, letter-spacing 2px, colour `--rust`. Numbered format: `A · ARTS`, `01 · ABOUT`.
- Nav links: DM Sans 12px uppercase, letter-spacing 1.4px.
- Use no other fonts.

## Components
- **Button (primary)**: square corners (radius 0), `--cocoa` fill, `--paper` text, DM Sans 12px / 500 / uppercase / 1.4px tracking, padding 15px 24px. Hover: `--chocolate` fill. Transition 0.3s.
- **Button (secondary)**: transparent, 1px cocoa border, cocoa text, same type. Hover: fill cocoa.
- **Text link**: uppercase label style with a thin underline that grows on hover, then an arrow →.
- **Header**: sticky, `--paper` with a bottom hairline, 72px tall. Left: wordmark **JANELLE THE CREATIVE** in DM Sans 13px with 6px letter-spacing (type only, no logo image). Centre: nav `VENTURES ▾ · ABOUT · MENTORSHIP · JOURNAL · CONTACT`. Right: primary button **WORK WITH ME**.
- **Mega menu (Ventures)**: full-width paper panel that fades in. 4 columns, each headed in Cormorant 26px (Arts / Beauty / Christ / Design), with DM Sans 15px links underneath. External links get ↗.
- **Venture card**: image (4:5) on top, eyebrow `B · BEAUTY`, Cormorant title 28px, 2 lines of DM Sans body, then the text link. No card border or shadow; the image does the work. Hover: image scales to 1.03 and a 3px `--orange` bar appears under the image.
- **Feature band**: 2 columns at 50/50, image on one side (alternating), eyebrow + H2 + paragraph + button on the other.
- **CTA band**: `--beige` block, eyebrow, Cormorant H2 with an italic accent word, button. A portrait overlaps the right edge.
- **FAQ accordion**: rows with a hairline top border, a `+`/`–` icon, and the question in Cormorant 24px.
- **Forms**: label in a left column (DM Sans 15px), input with only a bottom line (`--line`), placeholder in chocolate at 50% opacity.
- **Footer**: `--beige`. Left: enquiry form. Right: newsletter ("Considered notes straight to your inbox") + 3 link columns (Ventures / Explore / Contact) + round social icons (cocoa fill, paper glyph). Bottom legal bar with a hairline.
- Shadows: none. Radii: 0, except avatars and social icons (50%) and decorative arch shapes.

## Layout & spacing
- Max content width 1200px, side gutter 50px on desktop / 20px on mobile.
- Section padding: 120px vertical on desktop, 72px on mobile. Base spacing unit 5px (common steps: 10/20/40/75/120).
- Generous whitespace. Content is asymmetric and editorial, not a dense SaaS grid.
- Signature graphic motif: an **arch** shape (from the rounded palette cards) in `--orange` or `--beige` behind portrait cut-outs and as image masks.

## Motion
- Sections fade up on scroll: 24px translate, 0.8s ease-out, staggered 80ms between children.
- Mega menu fades in over 0.3s. Image hover zoom 0.4s.
- Honour `prefers-reduced-motion` (no translate, instant appearance).

## Key pages
Home · About · 8 venture pages (one shared Venture template) · Journal (archive) · Contact · 404.
The Venture template: split hero, "What's here" icon list, gallery/products, FAQ with a portrait, CTA band, footer.
