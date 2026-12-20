# OTHOBA Design System

> Context file for Claude Code. Read this before writing or restyling any UI.
> Companion docs: `architecture.md` (stack, folders, data), `user-flows.md` (journeys, states).

---

## 0. Brand status: READ FIRST

Brand source: the client's Drive folder **"Othoba Logo"** (12 image files, read 14 Dec 2026):
`logo-1-01 … logo-1-07.png`, `icon-01.png`, `cover01-01.jpg`, `cover01-02.jpg`, `cover01-01 (1).jpg`, `othoba cover-01.jpg`.
The folder holds **logos and cover art only**. There is no brand guideline, no font file and no hex list.

- **Brand colors (§3.1 "Brand" block)** were sampled from the logo PNGs: close, but measured from
  screen previews. Marked `≈ SAMPLED`: confirm exact values with the client's designer (ask for the AI/SVG source).
- **Supporting neutrals, feedback colors and all fonts** are proposals chosen to match the logo. Marked `⚠ PLACEHOLDER`.

Do not invent new brand colors or fonts in components. If a value is missing here, add a token here first.
Keep token **names** stable; when exact values arrive, change only the hex values.

---

## 1. Brand principles

OTHOBA is a premium, high-end retail brand devoted to **Jamdani**, the handwoven muslin tradition of
Bengal. The site must feel like walking into a quiet atelier, not a marketplace.

| Principle | What it means on screen |
|---|---|
| **Cloth first** | Photography and the woven pattern carry the page. UI recedes: thin rules, few boxes, no heavy shadows. |
| **Slow luxury** | Generous whitespace, unhurried motion (400–900 ms), no flashing badges, no countdown timers, no "SALE" red. |
| **Craft made visible** | Name the weaver, the village, the weeks on the loom. Show motifs at macro scale. |
| **Ceremony in ordering** | Customizing a saree is a ritual: step-by-step, one decision per screen, a beautiful summary at the end. |
| **Bilingual dignity** | English primary, Bangla (বাংলা) as an equal partner in headings and motif names, never an afterthought. |

**The name:** অথবা (othoba) means "or" in Bangla. It is a brand about choice: this ground or that, buti or jaal. Copy and the customizer can lean on it lightly ("Buti, othoba jaal?"), never as a pun on every page.

**Voice:** calm, assured, specific. "Woven over six weeks in Rupganj" beats "Premium quality saree!".
No exclamation marks in UI copy. No all-caps sentences (all-caps only for short eyebrow labels).

---

## 2. Logo

### 2.1 What the logo is

- **Latin wordmark "othoba"** (all lowercase): custom high-contrast serif lettering with Jamdani details
  built into the letters: the first **o** holds a pixel-woven Jamdani flower (the brand motif), the second
  **o** holds a small four-point star, and the **a** ends in a paisley (kalka) teardrop. Default color: plum with camel-gold details.
- **Bangla wordmark "অথবা"**: calligraphic, with a long sweeping tail on অ and a small Jamdani flower above it.
- **Mark / icon**: a tall plum panel (≈ 2:3) with 14 camel-gold rays fanning from a woven Jamdani flower,
  like light through a loom or the fan of an anchal.
- **Cover art** (`othoba cover-01.jpg`, `cover01-*.jpg`): folk-art illustration (bold black linework, ochre
  and camel on a blush ground) of women weaving, spinning and draping Jamdani, with Old Dhaka architecture and a river boat.
  `cover01-01.jpg` is the wide social/hero version with the white wordmark and a repeated Jamdani-flower pattern on the sides.

### 2.2 Files (copy from Drive, rename into `public/brand/`)

| Drive file | Rename to | Content | Use |
|---|---|---|---|
| `logo-1-01.png` | `othoba-wordmark.png` | Latin wordmark, plum + gold | Header, footer on light, emails |
| `logo-1-04.png` | `othoba-wordmark-gold.png` | Latin wordmark, all camel-gold | On plum or ink surfaces |
| `logo-1-05.png` | `othoba-wordmark-white.png` | Latin wordmark, white | On photos and dark hero |
| `logo-1-03.png` | `othoba-lockup.png` | Mark above Latin wordmark | Loader, about page, packaging, OG image |
| `logo-1-02.png` | `othoba-lockup-bn.png` | Mark above Bangla wordmark | Bangla pages, festive campaigns |
| `logo-1-06.png` / `logo-1-07.png` | `othoba-wordmark-bn-white.png` / `-gold.png` | Bangla wordmark alone | Bangla header, on dark |
| `icon-01.png` | `othoba-mark.png` | Plum panel with rays and flower | Favicon (crop to flower), app icon, social avatar, watermark on customizer previews |
| `othoba cover-01.jpg`, `cover01-01.jpg`, `cover01-02.jpg` | `cover-*.jpg` | Illustration | Home hero alternative, The Craft, social, 404 page |

⚠ Ask the client for **vector (SVG/AI) versions** of every logo. PNGs are fine for now, but the site
should ship SVG wordmarks (sharper, recolorable, smaller). Also extract the **Jamdani flower** alone as an
SVG: it is used as a UI ornament (§7) and in the loader.

### 2.3 Rules

- Clear space on every side = the height of the wordmark's "h" ascender.
- Minimum width: Latin wordmark 110 px (the motifs inside the o and a must stay legible), mark 24 px.
- Allowed colorways only: plum + gold on blush/ivory, gold on plum, gold on ink, white on photo. Never recolor otherwise; no shadows, outlines, gradients.
- The Bangla wordmark is a real alternate, not a translation: use it as the primary logo on `/bn/` pages.

---

## 3. Color tokens

Palette, from the brand files: **plum** (the logo and mark), **camel gold** (zari details, rays, flower),
**blush muslin** (the cover art's ground), **ochre** (the cover art's cloth), and **ink** (the cover art's linework).
Light theme is the default. Plum is the brand's "dark" surface: use it for hero bands, the footer,
the mark and the customizer's final review, where ink would feel cold.

### 3.1 Primitives

```css
:root {
  /* Brand  ≈ SAMPLED from logo-1-01.png, icon-01.png, othoba cover-01.jpg */
  --plum-700:  #711D59;  /* ≈ SAMPLED logo plum: primary brand color */
  --gold-400:  #BB9071;  /* ≈ SAMPLED camel gold: rays, flower, zari details */
  --blush-200: #E6CCBB;  /* ≈ SAMPLED cover-art ground */
  --ochre-600: #A87840;  /* ≈ SAMPLED cover-art cloth: illustration accent only */

  /* Derived from the brand colors  ⚠ PLACEHOLDER: proposals, not from the files */
  --plum-900:  #4A1039;  /* pressed, deep surface */
  --plum-500:  #8E3A75;  /* hover on plum */
  --plum-100:  #F1E3EC;  /* plum tint: selected backgrounds */
  --gold-200:  #E3CDB9;  /* gold tint */
  --gold-700:  #7E5A3C;  /* gold dark enough for text on light (AA) */
  --blush-50:  #FBF6F2;  /* page background: muslin, a lighter step of the cover blush */
  --blush-100: #F4E8DF;  /* raised surface */
  --blush-300: #DDBFAB;  /* rules, dividers */
  --stone-400: #A2928A;  /* disabled */
  --stone-600: #6B5D57;  /* secondary text */
  --ink-800:   #2B2024;  /* body text (warm, slightly plum black) */
  --ink-900:   #170F13;  /* headings; cover-art linework is near-black */

  /* Feedback (muted to sit beside plum and gold)  ⚠ PLACEHOLDER */
  --success-600: #3E6B47;
  --warning-600: #94650F;
  --error-600:   #A12B2B;
}
```

### 3.2 Semantic tokens (components use ONLY these)

```css
:root {
  --color-bg:            var(--blush-50);
  --color-surface:       var(--blush-100);
  --color-surface-brand: var(--plum-700);   /* hero bands, footer, review step */
  --color-surface-dark:  var(--ink-900);
  --color-rule:          var(--blush-300);
  --color-text:          var(--ink-800);
  --color-text-strong:   var(--ink-900);
  --color-text-muted:    var(--stone-600);
  --color-text-disabled: var(--stone-400);
  --color-text-on-brand: var(--blush-50);
  --color-brand:         var(--plum-700);
  --color-brand-hover:   var(--plum-500);
  --color-brand-pressed: var(--plum-900);
  --color-brand-tint:    var(--plum-100);
  --color-zari:          var(--gold-400);   /* decorative gold */
  --color-zari-text:     var(--gold-700);   /* gold when it must be read */
  --color-zari-soft:     var(--gold-200);
  --color-illustration:  var(--ochre-600);
  --color-link:          var(--plum-700);
  --color-focus:         var(--plum-700);
  --color-success:       var(--success-600);
  --color-warning:       var(--warning-600);
  --color-error:         var(--error-600);
}
```

### 3.3 Usage ratio and contrast

- Roughly **65% blush/muslin, 15% plum, 12% ink text, 8% camel gold**. Ochre appears only inside illustrations.
- Plum on `--blush-50` and blush on plum both pass AA for text.
- Camel gold `--gold-400` is **decorative** (rules, icons, ornaments, the flower, gold-on-plum logo). For gold **text** on light use `--gold-700`. Gold text on plum is allowed only at ≥ 24 px.
- Check any new pair for WCAG AA before use.

### 3.4 Saree swatch colors are DATA, not tokens

Thread and ground colors in the customizer come from the product catalog (`architecture.md` §5),
each with its own hex, name in English and Bangla, and dye notes. Never add them to this file.

---

## 4. Typography  ⚠ PLACEHOLDER fonts

The Latin wordmark is custom lettering (high-contrast, thin hairlines, open lowercase), so no font in the
Drive folder needs matching exactly. The pairing below echoes it: a refined high-contrast serif for display,
a quiet sans for text. Ask the client whether the wordmark was drawn from a typeface; if so, consider it for display.

| Role | Family | Why | Fallback |
|---|---|---|---|
| Display (headings, hero) | **Cormorant Garamond** (300, 500, 600 + italic) | High-contrast serif, couture feel | `Georgia, serif` |
| Text (body, UI) | **Jost** (400, 500) | Clean geometric sans, readable at small sizes | `system-ui, sans-serif` |
| Bangla | **Li Alinur Bihongo** (display and text) | Chosen by the client team; web use needs Lipighor's permission | `sans-serif` |

All self-hosted via `@nuxt/fonts` (no runtime Google Fonts call). Subset Latin + Bengali.

### 4.1 Type scale (fluid, 1.25 ratio)

```css
:root {
  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-text:    "Jost", system-ui, sans-serif;
  --font-bangla-display: "Li Alinur Bihongo", serif;
  --font-bangla-text:    "Li Alinur Bihongo", sans-serif;

  --text-xs:   0.75rem;                              /* 12  legal, captions */
  --text-sm:   0.875rem;                             /* 14  UI labels */
  --text-base: 1rem;                                 /* 16  body */
  --text-lg:   clamp(1.125rem, 1rem + 0.4vw, 1.25rem);
  --text-xl:   clamp(1.5rem, 1.2rem + 1vw, 1.95rem);  /* h3 */
  --text-2xl:  clamp(2rem, 1.5rem + 1.8vw, 3rem);     /* h2 */
  --text-3xl:  clamp(2.75rem, 1.8rem + 3.5vw, 4.75rem);/* h1 */
  --text-hero: clamp(3.5rem, 2rem + 6vw, 8rem);       /* hero only */

  --leading-tight: 1.1;   /* display */
  --leading-snug:  1.3;
  --leading-body:  1.65;
  --tracking-eyebrow: 0.24em;  /* uppercase eyebrows, logo text */
  --tracking-display: -0.01em;
}
```

Rules:
- Headings: display font, weight 300 or 500, never bold 700.
- Eyebrow label: `--text-xs`, text font, uppercase, `--tracking-eyebrow`, `--color-text-muted`.
- Body max line length: 65ch.
- Prices: text font, tabular numerals (`font-variant-numeric: tabular-nums`), currency before amount (`৳ 48,500`).
- Bangla text sets `lang="bn"` on its element so the Bangla fonts apply.

---

## 5. Spacing, grid, radius, elevation

```css
:root {
  /* 4px base, luxury pages lean on the large end */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem; --space-4: 1rem;
  --space-6: 1.5rem;   --space-8: 2rem;    --space-12: 3rem;   --space-16: 4rem;
  --space-24: 6rem;    --space-32: 8rem;   --space-48: 12rem;

  --section-y: clamp(4rem, 3rem + 6vw, 10rem);   /* vertical rhythm between sections */
  --gutter:    clamp(1.25rem, 0.5rem + 3vw, 3rem);
  --container: 1440px;
  --container-text: 720px;

  --radius-none: 0;      /* default: cloth and luxury read as square */
  --radius-sm: 2px;      /* inputs, chips */
  --radius-pill: 999px;  /* swatches, toggles only */

  --rule: 1px solid var(--color-rule);
  --shadow-float: 0 12px 40px -12px rgb(22 19 15 / 0.18); /* drawers, popovers only */
}
```

- Grid: 12 columns desktop (≥1024), 8 tablet (≥640), 4 mobile; gap = `--gutter`.
- Breakpoints: `sm 640`, `md 1024`, `lg 1280`, `xl 1600`.
- Cards have **no** border radius and no shadow; separate them with whitespace or a 1px rule.

---

## 6. Motion (GSAP)

| Token | Value | Use |
|---|---|---|
| `--ease-silk` | `cubic-bezier(0.22, 1, 0.36, 1)` / GSAP `"expo.out"` | Default reveal |
| `--ease-drape` | `cubic-bezier(0.65, 0, 0.35, 1)` / `"power3.inOut"` | Page transitions, drawers |
| `--dur-fast` | 200 ms | Hover, focus |
| `--dur-base` | 450 ms | Reveals, swatch change |
| `--dur-slow` | 900 ms | Hero, page transition |

Signature moves:
1. **Thread reveal**: headings rise 24 px and fade in, lines staggered 80 ms.
2. **Weave wipe**: images reveal with a horizontal clip-path wipe, like cloth coming off the loom.
3. **Drape scroll**: on product and story pages, the saree image pans slowly (ScrollTrigger scrub, max 8% translate).
4. **Customizer swap**: when an option changes, the affected layer cross-fades in 450 ms; the rest of the saree stays still.

5. **Smooth scroll**: eased wheel scrolling (GSAP ScrollSmoother). Touch scrolls natively.
6. **Word light**: a long passage brightens word by word as it is scrolled.
7. **Arch opening**: a brand-coloured section opens from an arch to full width.
8. **Motif band**: motif names slide sideways without stopping; hover pauses them.
9. **Pinned steps** (1024 px and up): the three made-to-order steps hold still and light one at a time.
10. **Hero settle** (640 px and up): the home hero narrows and rounds as it leaves.

Moves 5–10 take their scrolling feel from doemedia.com/cymbiotika. Sections opt in with data
attributes (`app/composables/useReveal.js`).

Rules: animate only `transform`, `opacity`, `clip-path`. Respect `prefers-reduced-motion` by
turning every reveal into an instant fade with no movement. No parallax on mobile below 640 px.

---

## 7. Imagery

- **Photography**: natural daylight, blush/muslin or deep plum backdrops, model and flat-lay shots. Always include at least one macro shot of the motif per product.
- Aspect ratios: product card 4:5, hero 16:9 (desktop) / 4:5 (mobile), macro 1:1, story 3:2.
- Formats: AVIF + WebP via `@nuxt/image`, lazy below the fold, LQIP blur-up placeholder in `--color-surface`.
- **Brand ornament**: the pixel-woven Jamdani flower from the logo (SVG, `currentColor`, `--color-zari`). Use as a section divider (single flower between two hairlines), list bullet in editorial pages, loader (flower builds square by square), and a sparse repeat pattern on plum bands (as in `cover01-01.jpg`). At most one ornament per viewport.
- **Rays**: the 14 gold rays from the mark may frame a hero heading or the customizer's review step. Use sparingly.
- **Illustration**: the folk-art cover style (black linework, ochre/camel on blush) is the brand's illustration language. Use it for The Craft, How-it-works steps, empty states and the 404 page. New illustrations must match it; commission them, do not imitate with stock.
- No stock photography. No AI-generated imagery presented as real product.

---

## 8. Iconography

- Line icons, 1.25px stroke, 20/24 px, square caps. Suggested set: **Phosphor (Light)** or **Lucide** at stroke 1.25.
- Icons always paired with a text label except in the header (search, account, bag), where they have `aria-label`.

---

## 9. Components

Each entry: purpose, anatomy, variants, states. Build them in `components/ui/` (primitives) and
`components/` feature folders (see `architecture.md` §4).

### 9.1 Primitives

**Button** (`UiButton`)
- Variants: `primary` (plum fill, blush text), `secondary` (1px plum outline, transparent), `ghost` (text + animated gold underline), `on-brand` (blush outline on plum).
- Sizes: `md` (48 px tall, `--space-8` side padding), `sm` (40 px).
- Text: text font, `--text-sm`, uppercase, `0.16em` tracking.
- States: hover (fill shifts to `--color-brand-hover`, 200 ms; pressed `--color-brand-pressed`), focus-visible (2px `--color-focus` outline, 3px offset), disabled (`--color-text-disabled`, no hover), loading (label stays, thin progress line along the bottom edge).
- Square corners. Full width on mobile in forms and the customizer footer.

**Link** (`UiLink`): plum text, 1px underline offset 4px; on hover the underline animates to gold.

**Input / Select / Textarea** (`UiField`): label above (`--text-sm`, muted), 1px bottom border only, 48 px tall, focus = border turns plum + 2px. Error text below in `--color-error` with an icon. Never use placeholder as label.

**Swatch** (`UiSwatch`): circular color (32 px, 44 px on touch) with a 1px rule ring; selected = 2px plum ring with 3px gap. Tooltip/label shows the color name in English and Bangla. Unavailable = diagonal line through, still focusable, explains why.

**OptionTile** (`UiOptionTile`): square image (motif/border/anchal thumbnail) + name + optional price delta (`+ ৳ 3,000`). Selected = plum 1px frame + gold check in corner. Used for every non-color choice in the customizer.

**Chip** (`UiChip`): filters in Collections. 32 px, `--radius-sm`, outline; active = plum fill, blush text.

**Price** (`UiPrice`): formats BDT with `Intl.NumberFormat('en-BD')`, prefix `৳`. Shows "from" when it is a starting price.

**Badge** (`UiBadge`): small eyebrow-style text only: "Made to order", "One of one", "Ready to ship". No bright colors.

**Drawer** (`UiDrawer`): side sheet for bag and filters; slides in with `--ease-drape`; traps focus; `Esc` closes.

**Modal** (`UiModal`): only for the size/drape guide and the customizer "start over" confirm.

**Accordion** (`UiAccordion`): product details, care, FAQ. Plus/minus line icon.

**Toast** (`UiToast`): bottom-center, plum surface, blush text, 4 s. For "Added to bag", "Design saved".

**Skeleton**: `--color-surface` blocks with a slow 1.6 s shimmer (off with reduced motion).

### 9.2 Layout and navigation

**SiteHeader**: a full-width blurred glass bar. It takes the colour of the section under it (`data-tone="dark"` or `"brand"`, with the white wordmark on dark and the gold one on plum), muslin elsewhere; wordmark centered; left: Collections, Gallery, The Craft, language; right: saved designs, "Design your saree" button (1360 px and up), bag (count). Gold underline on hover and on the current page. Steps aside while scrolling down, returns on the way up or on keyboard focus; stays put in the customizer. Mobile: menu left, wordmark center, bag right.

**SiteFooter**: plum surface, gold wordmark (`logo-1-04`), a thin row of gold Jamdani flowers as the top edge. Newsletter ("Letters from the loom"), links (Care, Shipping, Made-to-order timeline, Contact, Visit the atelier), language switch EN/বাংলা, social, legal.

**Breadcrumbs**: text-only, `--text-xs`, separators as thin slashes.

**SectionHeading**: eyebrow + display heading + optional Bangla subtitle + optional lead paragraph.

### 9.3 Commerce

**ProductCard**: 4:5 image (second image on hover, desktop only), name, Bangla name (muted), price, one badge max. No "add to cart" on the card; the whole card links to the product.

**ProductGallery**: vertical thumbnails (desktop) / swipe with dots (mobile), zoom to macro on click, "View the motif" jump to the 1:1 macro.

**ProductInfo**: name, Bangla name, price, badge, short story (2–3 lines), weaver credit, fabric/count/length, add-to-bag, "Make it your own" link that opens the Gallery customizer pre-filled with this saree's design.

**BagLine**: thumbnail, name or "Your design: <name>", key specs (ground, motif, border), lead time, price, remove. Custom designs show a "View design" link.

**OrderSummary**: subtotal, shipping, advance payment due now (for made-to-order), balance on dispatch, total.

### 9.4 Customizer (Gallery) components

**SareePreview** (`CustomizerPreview`): the live, layered rendering of the saree (see `architecture.md` §6). Views: full drape, flat spread, anchal close-up, border close-up. Pinch/scroll zoom. Watermarked mark in the corner.

**StepRail**: the list of steps (Fabric, Ground, Motif, Border, Anchal, Finishing, Review). Desktop: vertical on the left. Mobile: horizontal scroll of numbered steps above the options. Shows done (gold check), current (plum), upcoming (muted).

**OptionPanel**: the controls of the current step: heading, one-line explanation of the choice ("The paar frames the length of the saree"), then Swatches and/or OptionTiles.

**PriceTicker**: running total, pinned in the customizer footer; animates number changes (GSAP, 450 ms); expands to a line-by-line breakdown.

**LeadTimeNote**: "Woven to order in about 6–8 weeks" ⚠ PLACEHOLDER duration, updates with complexity.

**DesignSummary**: final review card: preview, every choice with its thumbnail, price breakdown, lead time, name your design field, Save / Add to bag.

**CompatibilityNotice**: inline muted message when a choice limits another ("Fine 100-count muslin supports small motifs only"). Never an error toast.

---

## 10. Page templates

| Template | Key sections |
|---|---|
| **Home** | Hero film/still with one line + two CTAs (Explore Collections, Design your saree) · The two paths split screen · Featured collection · The Craft teaser (weaver, loom) · Motif library strip · Testimonials (quiet, quoted) · Newsletter |
| **Collections index** | SectionHeading · collection cards (story-led, 3:2) |
| **Collection / listing** | Collection story header · filter chips + sort · ProductCard grid (2 col mobile, 3 tablet, 4 desktop) · load more |
| **Product** | ProductGallery + ProductInfo · The story · Specs accordion · Weaver · "Make it your own" band · Related |
| **Gallery landing** | What you can design · How it works (3 steps) · Start from scratch / Start from a signature design · Inspiration grid of past custom pieces |
| **Customizer** | StepRail · SareePreview · OptionPanel · PriceTicker footer |
| **Bag / Checkout** | See `user-flows.md` §5 |
| **The Craft** | Long-form editorial, drape scroll, motif glossary (EN + Bangla) |
| **Account** | Orders (with production status), Saved designs, Addresses, Measurements |

---

## 11. Accessibility

- WCAG 2.2 AA. Every color pair checked; focus always visible.
- Swatches and option tiles are radio groups (`role="radiogroup"`), arrow keys move, Space selects.
- The SareePreview has a live text description (`aria-live="polite"`): "Ivory half-silk ground, gold buti motif, red border".
- Touch targets ≥ 44 px. All images have alt text that names the motif and colors.
- Do not rely on color alone: every swatch has a name.

---

## 12. Do / Don't

| Do | Don't |
|---|---|
| Let one image fill the viewport | Crowd the grid with badges and stars |
| Use Bangla motif names with English gloss | Translate motif names into generic English only |
| Use whitespace to separate | Use boxes, shadows, rounded cards |
| Use camel gold as a thread, sparingly | Use gold for large fills or body text |
| Use plum as the one strong color | Add new saturated brand colors (reds, teals) to UI |
| Explain lead times and craft | Use urgency ("Only 2 left!", timers) |
