# OTHOBA Progress Log

Newest entries first.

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
- Logo files and cover art: not in the two Drive folders, so the wordmark is typeset
- Product names, prices, stock, lead times, option catalog, advance percentage
- Bangla copy needs a native review
- Info page text (care, shipping, terms, privacy)

### Next
- Directus and PostgreSQL, then server-side saved designs and orders
- Payments (SSLCommerz, Stripe), order emails, sign-in and order timeline
- PNG snapshot for weavers, drape view, SEO data, accessibility and performance passes
- Reels are not used yet

## 2026-12-14 (1): project setup

- Scaffolded a Vue 3 + JavaScript app and created the private GitHub repository
