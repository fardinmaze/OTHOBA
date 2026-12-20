# OTHOBA Progress Log

Newest entries first.

## 2026-12-20: home section order

### Done
- The "choose or design" cards are now the second home section, before the films

## 2026-12-20: craft section cover art

### Done
- The home craft section is a pale ground with flower tiles (`pattern-flower.png`) and a thin border strap (`pattern-border.png`), cut from the two supplied images
- Inline brand wordmarks are sized to the surrounding letters

## 2026-12-20: brand name as wordmark

### Done
- Visible brand names in headings and hero copy are drawn as the wordmark, coloured by surface (`BrandText`)
- Bangla light surfaces use a plum wordmark cut from `logo-1-02` instead of the stacked lockup

## 2026-12-20: Bangla font

### Done
- Bangla text uses Li Alinur Bihongo (files in `public/fonts/`), with the required lipighor.com link in the footer

### Needs before publishing
- Lipighor's permission for web font use (admin@lipighor.com)
- The licence forbids re-uploading the font files, so `public/fonts/` is not committed; the live site uses Noto Serif Bengali and Hind Siliguri until this is settled

## 2026-12-20: Bangla by default

### Done
- Bangla is the default language at `/`; English is at `/en`; old `/bn` links redirect
- The home hero uses `public/images/portait_bengali.jpeg` in Bangla and `hero.jpeg` in English
- "Design your saree" is highlighted in gold in the hero and header

## 2026-12-20: still hero image

### Done
- Home hero is now a narrow full-width strip of `public/images/hero.jpeg`, shading into the title below
- The three green-room reels sit edge to edge just after the motif band, as on the deployed `main` hero
- The hero film is no longer shown on the home page; `public/videos/hero.mp4` is kept
- Header is full-width blurred glass that follows the section colour; motif band runs on its own and pauses on hover
- Header and footer use the client wordmarks (`logo-1-01`, `1-04` to `1-07`) by surface colour, trimmed into `public/brand/`
- Header is slimmer: 64px high (was 96px), with smaller text, logo and button
- The "Design Your Saree" home card shows `public/images/portait.jpeg`
- Removed the made-to-order steps and motif list sections from the home page

## 2026-12-14 (6): website UX copy

### Done
- Applied the English and Bangla copy to navigation, home, collections, product, design, craft, info, bag, saved designs and footer
- New home sections: two ways to find a saree, final call to action; care and made-to-order pages have step lists

### Not built (the copy describes them, the site has no feature for them yet)
- Contact form, newsletter signup, search, saving or sharing a single saree, remove confirmation

### Needs client confirmation
- "Final price and weaving timeline will be confirmed before production begins"
- The made-to-order steps, including the quality check
- "Centuries-old tradition" and the other heritage statements
- Shipping coverage, times, charges, returns; contact details

## 2026-12-14 (5): new hero film and header

### Done
- Hero plays the client's Reel 1 v2 (`public/videos/hero.mp4`, 64 s, silent), whole beside the headline on wide screens
- The three green-room reels moved to their own section after the made-to-order steps
- Floating header with gold rule, design button, bag count; steps aside while scrolling down

## 2026-12-14 (4): scroll effects

### Done
- Smooth scrolling, word-by-word text, arch opening, motif band, pinned steps, image wipe and pan, settling hero
- New home sections built from existing copy: motif band, craft statement, made-to-order steps
- Reduced motion turns all of it off
- Default layout content now sits in `#smooth-content`: fixed or sticky elements must go outside it

## 2026-12-14 (3): logos, favicon and video hero

### Done
- English (`logo-1-03`) and Bangla (`logo-1-02`) logos in the header, footer and error page
- Favicon and app icons from `icon-01`
- Home hero now plays the three `v2` reels, with a pause button
- Fixed: the craft page image loaded at 2 pixels wide and showed as a flat colour block

## 2026-12-14 (2): first implementation of the specs

### Done
- Moved the specs to `docs/` and `CLAUDE.md` to the root (they were in `public/`, which is served to visitors)
- Converted the Vue starter to Nuxt 4 (plain JavaScript), as `docs/architecture.md` specifies
- Design tokens, fonts, header, footer, bag drawer, English and Bangla routes
- Home, collections, product, gallery, craft, bag, checkout, saved designs and info pages
- Saree customizer: seven steps, layered SVG preview, compatibility rules, server pricing, save and share
- 29 photographs from the client's Drive folders in `public/images/sarees/`
- Tests for pricing and rules; production build and main pages checked in the browser
- Fixed: development server returned an error on every page (server imports now use `#shared`)
- Fixed: bag, drafts and saved designs were stored in cookies; now in localStorage

### Placeholders (need the client)
- Vector (SVG) logo files; the current ones are PNG
- Product names, prices, stock, lead times, option catalog, advance percentage
- Bangla copy needs a native review
- Info page text (care, shipping, terms, privacy)

### Next
- Directus and PostgreSQL, then server-side saved designs and orders
- Payments (SSLCommerz, Stripe), order emails, sign-in and order timeline
- PNG snapshot for weavers, drape view, SEO data, accessibility and performance passes

## 2026-12-14 (1): project setup

- Scaffolded a Vue 3 + JavaScript app and created the private GitHub repository
