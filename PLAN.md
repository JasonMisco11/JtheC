# Janelle the Creative: build plan

**Design reference:** https://drshabri.com (layout, design style, page templates, motion)
**Content source:** `public/JC Website.docx` (brand brief) plus photos in `public/`
**Rule:** reuse the *design system and page patterns* only. No Dr Shabri text, photos, logo or brand name end up in the build.

---

## 1. What the reference site is

- Built with WordPress and Elementor 4.4. About 6,100px tall on desktop. Uses a sticky header, a mega menu, scroll-reveal fades, and a Google-reviews carousel.
- Three page templates do almost all the work:
  1. **Home**: long editorial scroll
  2. **Treatment page**: hero, then an icon list of steps, then an FAQ accordion with a photo, then the footer
  3. **Archive**: "Insights" blog grid of cards
- Other things seen: a 404 page with location cards. The `/prices/` address returns a 404, so their Prices menu item links somewhere else.

### Design tokens (measured with computed styles)

| Token | Value | Used for |
|---|---|---|
| `--cream` | `#F4EFE9` | Header, hero band, CTA band, footer |
| `--ink` | `#1A1A1A` | Headings, button fill |
| `--text` | `#333333` | Body copy |
| `--muted` | `#4A4A4A` / `#6B6B6B` | Secondary copy |
| `--line` | `#EFEFEF` | Dividers, input underlines |
| `--white` | `#FFFFFF` | Main section background |
| Display font | **Cormorant Garamond** 400–600 | H1–H3. One word in each headline is set in *italic* ("look *inevitable*") |
| UI/body font | **DM Sans** | Body at 16px. Labels at 10–11px, UPPERCASE, letter-spacing 1–1.4px |
| Button | Square corners, `--ink` fill, cream text, `15px 20px` padding, uppercase and tracked | Every CTA |
| Inputs | Label in a left column, input with only a bottom line | Enquiry and newsletter forms |
| Motion | Sections fade up on scroll. Mega menu fades in on hover. | Site-wide |

### Home page, section by section (reference → Janelle)

| # | drshabri.com | Janelle version (from the brief) |
|---|---|---|
| 0 | Cream sticky header: spaced-letter wordmark, centred uppercase nav with 3 mega-menu dropdowns, black ENQUIRE button | Wordmark **JANELLE THE CREATIVE**. Nav: *Ventures ▾ · About · Mentorship · Journal · Contact*, plus a **WORK WITH ME** button |
| 1 | Split hero: big serif headline with one italic word, subline, CTA on the left; portrait on the right; on cream | "Creativity *Without* Limits." Intro line from the brief. Buttons **Explore My World / Work With Me**. Photo: `janelle.jpeg` |
| 2 | "Three Disciplines. One way of looking." Intro, then 3 columns (image, numbered label `01 · DENTISTRY`, serif lede, paragraph, READ MORE) | "Meet Janelle" intro, then **Explore My World**: 8 cards labelled `A · ARTS`, `B · BEAUTY`, `C · CHRIST`, `D · DESIGN` … Layout: 4×2 grid on desktop, 2 columns on tablet, 1 on mobile |
| 3 | "Some of Dr Shabri's Work" gallery (it renders empty on their site) | **Featured Work**: a filterable gallery (Art / Design / Beauty / Banova), with the venture credited on each item |
| 4 | Feature band: photo on the left, "Dr Shabri's *Signature* Harmonisation" + FIND OUT MORE on the right | Two of these: **Books by JC** ("Knowledge. Creativity. *Transformation.*") and **BTF Mentorship** (Head of Mentorship, Download the BTF App). Image side alternates. |
| 5 | "What Patients Think": Google-review carousel + SHARE YOUR EXPERIENCE | **Latest Updates**: cards for episodes, events, publications and articles. A testimonials carousel can come later, once real reviews exist. |
| 6 | Cream CTA band: small label, big serif line, button, portrait overlapping the right edge | "CONSIDERING A COLLABORATION?" / "Begin a conversation about your *next* project." |
| 7 | Footer, 2 columns: enquiry form on the left; newsletter + 3 link columns + socials on the right; legal bar at the bottom | Same layout. Link columns: Ventures / Explore / Contact. Socials: Instagram, YouTube (Conversations That Build), Banova Instagram |

### Mega menu (reference: Dentistry → 4 serif-headed columns)

The brief proposes 11 top-level nav items, which won't fit in this header. The brief's own **A·B·C·D** grouping fits the mega menu instead:

| Arts | Beauty | Christ | Design |
|---|---|---|---|
| Arts by Janelle | Hadassa Beauty | The Complete Woman Network | Graphic Design |
| | Books by JC | Conversations That Build ↗ | Banova ↗ |

(The brief lists Books by JC after Hadassa without its own letter. It sits under Beauty here; move it if Janelle prefers.)

---

## 2. Pages to build

| Page | Template | Notes |
|---|---|---|
| `/` Home | Home | Sections 0–7 above |
| `/about` | Story page | Split hero, long-form story, faith/values strip, CTA band |
| `/arts` | **Venture page** | Gallery, collections, commissions |
| `/beauty` (Hadassa Beauty) | Venture page | Education, makeup, style |
| `/books` (Books by JC) | Venture page + book grid | External purchase links at first |
| `/complete-woman-network` | Venture page | The seven Cs, programmes, join |
| `/conversations-that-build` | Venture page (short) | Embedded YouTube episodes + channel link |
| `/design` | Venture page | Graphic design portfolio |
| `/banova` | Venture page (short) | Kept clearly separate as its own company. Instagram link + enquiry |
| `/mentorship` (BTF) | Venture page (short) | Role, programme, app download |
| `/journal` | Archive grid | The reference's "Insights" layout |
| `/contact` | Contact | Enquiry form + socials |
| `404` | 404 | Venture cards in place of their location cards |

**Venture page template** (based on the treatment page):
1. Split hero: serif H1, 2–3 paragraphs, image on the right, on cream
2. "What's here" icon list: an image on one side, a list of icon + title + text on the other (their "Treatment Overview")
3. Gallery / product grid (varies by venture)
4. FAQ accordion: native `<details>` with `+`/`–`, plus a portrait on the side, on cream
5. CTA band, then the footer

---

## 3. Tech stack (recommended)

- **Astro + Tailwind CSS v4**, deployed as a static site. Good fit for a content-heavy marketing site: almost no JavaScript, fast, and each venture, book and journal post can live in a Markdown/JSON content collection.
- Fonts: Cormorant Garamond + DM Sans, self-hosted with `@fontsource`.
- Motion: an `IntersectionObserver` fade-up, under 1 KB, that respects `prefers-reduced-motion`. No GSAP needed.
- Mega menu: CSS `:hover`/`:focus-within` plus a small script for keyboard and mobile drawer support.
- Forms: Formspree or Netlify Forms to start. Newsletter: whichever provider Janelle uses (open question).
- Hosting: Netlify, Vercel or Cloudflare Pages.

---

## 4. Superdesign's role

The CLI does a *style-informed rebuild*, not a pixel copy, which is what this project needs.

1. `extract-website --url https://drshabri.com --design-md --tokens`: pulls a portable style guide and tokens into `.superdesign/website/drshabri.com/`.
2. Fold that into `.superdesign/design-system.md` (**inspired-by**), swapping in Janelle's brand. Optionally add one accent colour from her art or photos.
3. `create-project "Janelle the Creative"` → draft the **Home** page and the **Venture page** template from the section map above. Upload `janelle.jpeg` as content.
4. Review on the canvas, iterate, then build the approved drafts in Astro.

Note: steps 1 and 3 use Superdesign credits and need `superdesign login`.

---

## 5. Build order

1. Scaffold Astro + Tailwind. Set up tokens, fonts and base type styles.
2. Build the shared pieces: Header + mega menu + mobile drawer, Button, Label, SectionReveal, CTA band, Footer (with forms).
3. Build Home.
4. Build the Venture page template, then the 8 venture pages from content files.
5. Build About, Journal (archive + post), Contact, 404.
6. Do an accessibility and responsive pass, then performance (image sizes, AVIF/WebP), SEO meta and Open Graph tags, then deploy.

---

## 6. Open questions for Janelle

1. Is there a logo or wordmark, or should it be type-only like the reference's spaced-letter wordmark?
2. Should we keep the reference's palette exactly (cream and black), or add one brand accent colour?
3. Images for each venture: artwork, beauty, books, Banova projects. Only 4 photos are in `public/` so far.
4. Books: sell on the site, or link out (Amazon, Selar, etc.)?
5. Links needed: YouTube channel, Banova Instagram, CWN registration, BTF app store links, newsletter provider.
6. Domain and hosting?
