# OTHOBA Web Architecture

> Context file for Claude Code. Read before scaffolding, adding a route, a store, an API endpoint or a data model.
> Companion docs: `design-system.md` (tokens, components), `user-flows.md` (journeys).

---

## 1. Product in one paragraph

OTHOBA sells premium handwoven Jamdani sarees online. Two ways to buy:
- **Collections**: pre-made, curated sarees. Mostly one-of-a-kind or small runs, ready to ship.
- **Gallery**: a step-by-step **saree customizer**. The customer chooses every part (fabric, ground color,
  motif, motif thread, border, anchal, finishing), sees a live preview and price, and places a
  made-to-order commission that weavers produce over several weeks.

Audience: Bangladesh first, plus the diaspora (UK, US, Middle East). Prices in BDT, with display
currency for international visitors. ⚠ PLACEHOLDER: confirm markets and currencies with the client.

---

## 2. Stack decision

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Nuxt 4** (Vue 3, **plain JavaScript**, no TypeScript) | Same family as the team's previous client site (A&T: Nuxt + GSAP), so patterns and skills carry over. Nuxt 3 reached end of life on 31 July 2026; start on 4.x. SSR/hybrid rendering for SEO on product pages. |
| Animation | **GSAP 3 + ScrollTrigger + ScrollSmoother** | Team experience; drives reveals, drape scroll and customizer layer swaps. ScrollSmoother eases wheel scrolling in the default layout only, so fixed or sticky elements sit outside `#smooth-content`. |
| State | **Pinia** (+ `pinia-plugin-persistedstate` for bag and draft designs) | Customizer state is large and shared between preview, panels and price. |
| Styling | Plain CSS with custom properties from `design-system.md`, Vue scoped styles | Tokens are the source of truth; no utility framework to fight the editorial layout. |
| Images | `@nuxt/image` (AVIF/WebP), self-hosted fonts via `@nuxt/fonts` | Performance on image-heavy pages. |
| i18n | `@nuxtjs/i18n`, locales `bn` (default) and `en`, prefix strategy (`/en/...`; old `/bn/...` links redirect) | Bilingual requirement. |
| CMS + admin | **Directus** (self-hosted, on PostgreSQL) | Client staff edit products, collections, customizer options, prices and order status in a friendly admin, without a custom dashboard. |
| Database | **PostgreSQL** (shared with Directus) | Relational: options, compatibility rules, orders. |
| Server API | **Nuxt server routes (Nitro)** in the same app | Price calculation, design validation, checkout, payment callbacks. Never trust prices from the client. |
| Payments | **SSLCommerz** (cards, bKash, Nagad, bank) for Bangladesh; **Stripe** for international cards ⚠ PLACEHOLDER: confirm merchant accounts | Local wallets matter in BD; Stripe covers the diaspora. |
| Preview rendering | **Layered SVG** in the browser; server-side PNG snapshot with `@resvg/resvg-js` at order time | Crisp, recolorable motifs; light payloads; the PNG goes on the order for weavers. |
| Email | Resend or Postmark, Vue-email templates | Order, production and shipping updates. |
| Hosting | Nuxt app on Vercel or a Node host (Railway/Render/VPS); Directus + Postgres on a managed VPS; images on S3-compatible storage + CDN | Directus needs a long-running server. |
| Analytics | Plausible (privacy-first) + server-side events for funnel steps | Luxury audience; no cookie wall needed for Plausible. |

Alternatives considered: Shopify headless (weak local wallet support and limited for a deep custom
configurator), Medusa v2 (strong commerce engine, more setup than an MVP needs; revisit if the catalog
grows into variants, inventory across stores, or B2B). Write any change of decision back into this section.

---

## 3. Rendering strategy

| Route | Mode | Notes |
|---|---|---|
| `/`, `/craft/**`, `/collections` | Prerender (SSG), revalidated by a Directus webhook | Editorial, rarely changes |
| `/collections/[slug]`, `/products/[slug]` | ISR / `swr: 600` | SEO critical; stock changes |
| `/gallery` | Prerender | Landing page |
| `/gallery/design/**` | **Client-only** (`ssr: false`) | Customizer, heavy interaction |
| `/bag`, `/checkout/**`, `/account/**` | Client-rendered, no-index | Private |
| `/api/**` | Server | Nitro routes |

---

## 4. Project structure (Nuxt 4 `app/` layout)

```
othoba/
├─ app/
│  ├─ assets/css/
│  │  ├─ tokens.css          # every token from design-system.md §3–6
│  │  ├─ base.css            # reset, typography defaults, focus styles
│  │  └─ motion.css          # reduced-motion overrides
│  ├─ components/
│  │  ├─ ui/                 # UiButton, UiField, UiSwatch, UiOptionTile, UiDrawer ...
│  │  ├─ layout/             # SiteHeader, SiteFooter, Breadcrumbs, SectionHeading
│  │  ├─ commerce/           # ProductCard, ProductGallery, ProductInfo, BagLine, OrderSummary
│  │  ├─ customizer/         # CustomizerPreview, StepRail, OptionPanel, PriceTicker, DesignSummary ...
│  │  └─ editorial/          # story blocks, motif glossary, weaver profile
│  ├─ composables/
│  │  ├─ useGsap.js          # registers plugins once, context cleanup on unmount
│  │  ├─ useReveal.js        # thread reveal / weave wipe helpers
│  │  ├─ useCatalog.js       # Directus reads (collections, products)
│  │  ├─ useCustomizerOptions.js  # loads option catalog + rules
│  │  └─ usePrice.js         # formatting only; amounts come from the server
│  ├─ layouts/               # default.vue, customizer.vue (no footer, sticky price bar), checkout.vue
│  ├─ pages/                 # see §7
│  ├─ plugins/               # gsap.client.js, directus.js
│  ├─ stores/
│  │  ├─ bag.js
│  │  ├─ customizer.js
│  │  └─ account.js
│  └─ app.vue
├─ server/
│  ├─ api/                   # see §8
│  ├─ utils/
│  │  ├─ directus.js         # admin SDK client (server token)
│  │  ├─ pricing.js          # single source of price truth
│  │  ├─ validateDesign.js   # compatibility rules
│  │  ├─ renderPreview.js    # SVG -> PNG with resvg
│  │  └─ payments/           # sslcommerz.js, stripe.js
│  └─ middleware/
├─ shared/
│  └─ design-schema.js       # design config shape + defaults, used by app/ and server/
├─ public/brand/             # logo files (design-system.md §2)
├─ i18n/locales/             # en.json, bn.json
├─ nuxt.config.js
└─ CLAUDE.md
```

Conventions: components PascalCase, composables `useX`, stores by domain, one component per file,
`<script setup>` in plain JS, props documented with `defineProps({ ... })` objects.

---

## 5. Data model (Directus collections)

All customer-visible text fields come in pairs: `name_en`, `name_bn` (or Directus translations).

### 5.1 Catalog (Collections section)

| Collection | Key fields |
|---|---|
| `collections` | slug, title, story, hero_image, sort, is_featured, seo |
| `products` | slug, title, collection (m2o), price_bdt, status (`ready_to_ship` / `made_to_order` / `sold_out`), stock_qty, images (m2m files), macro_image, fabric (m2o), ground_color, motif (m2o), border (m2o), anchal (m2o), length_m, thread_count, weaver (m2o), weeks_on_loom, story, care, **design_config** (JSON, same shape as §6.1, so "Make it your own" can pre-fill the customizer) |
| `weavers` | name, village, portrait, bio, years_weaving |

### 5.2 Customizer options (Gallery section)

| Collection | Represents | Key fields |
|---|---|---|
| `fabrics` | Base yarn/fabric | code, name, description, thread_count, weight_g, base_price_bdt, base_weeks, allowed_motif_sizes, texture_image |
| `colors` | Ground and thread colors (dyes) | code, name, hex, family, type (`ground` / `thread` / `both`), is_zari, price_delta_bdt, available |
| `motifs` | Woven motif patterns (buti, jaal, tercha, phulwar, panna hazar, kalka ...) ⚠ client to confirm list | code, name, meaning/story, svg_tile (pattern tile with `currentColor`), sizes (`small`/`medium`/`large`), densities (`sparse`/`regular`/`dense`), price_by_density, extra_weeks |
| `borders` | Paar styles | code, name, svg_strip, widths (`narrow`/`medium`/`wide` in cm), price_by_width, color_slots (1–2) |
| `anchals` | Anchal/pallu end-piece designs | code, name, svg_panel, length_cm, color_slots, price_delta_bdt, extra_weeks |
| `finishing_options` | Blouse piece, pico/fall, tassels, gift box, monogram on tag | code, group, name, price_delta_bdt |
| `option_rules` | Compatibility | if_option, if_value, then_option, then_allowed_values / then_disallowed_values, message |
| `price_rules` | Modifiers | condition (JSON), type (`add` / `multiply`), amount |

### 5.3 Commerce

| Collection | Key fields |
|---|---|
| `customers` | Directus user or own table: name, email, phone, country, addresses, measurements |
| `designs` | id, customer (nullable for guest drafts), name, config (JSON §6.1), price_snapshot, preview_png, status (`draft` / `ordered`), created_at |
| `orders` | number, customer, email, phone, lines (o2m), currency, subtotal, shipping, total, advance_paid, balance_due, payment_status, **production_status** (§9), shipping_address, notes |
| `order_lines` | order, type (`product` / `custom`), product (nullable), design (nullable), unit_price, qty, lead_time_weeks |
| `payments` | order, provider, kind (`advance` / `balance` / `full`), amount, currency, provider_ref, status, raw_payload |
| `production_events` | order_line, stage, note, photo, created_by, created_at |

---

## 6. Customizer architecture

### 6.1 Design config (the single object that describes a saree)

Defined once in `shared/design-schema.js` and used by the store, the preview, the server validator,
pricing and the order.

```js
// shared/design-schema.js
export const DESIGN_SCHEMA_VERSION = 1

export const defaultDesign = () => ({
  version: DESIGN_SCHEMA_VERSION,
  fabric:  { code: null },                                  // e.g. 'half-silk-84'
  ground:  { colorCode: null },                             // body (zameen) color
  motif:   { code: null, size: 'medium', density: 'regular', threadColorCode: null, secondaryThreadColorCode: null },
  border:  { code: null, width: 'medium', colorCodes: [] }, // paar
  anchal:  { code: null, colorCodes: [] },                  // end piece
  finishing: { blousePiece: true, blouseColorCode: null, pico: true, tassels: false, giftBox: true },
  notes: '',                                                // free text to the atelier, max 500 chars
})

export const STEPS = ['fabric', 'ground', 'motif', 'border', 'anchal', 'finishing', 'review']
```

### 6.2 Customizer store (`stores/customizer.js`)

- `state`: `design`, `currentStep`, `options` (loaded catalog), `rules`, `quote` (last server quote), `dirty`, `savedDesignId`.
- `getters`: `isStepComplete(step)`, `canProceed`, `disallowedValues(optionKey)` (from `option_rules`, evaluated client-side for instant feedback), `summaryLines`.
- `actions`: `load(from)` (blank, product `design_config`, saved design id, or share link), `set(path, value)` (applies the change, then clears any now-disallowed downstream values and records a notice), `goTo(step)`, `requestQuote()` (debounced 300 ms, `POST /api/designs/quote`), `save()`, `addToBag()`.
- Persist the draft to localStorage so a refresh never loses work.
- URL sync: `?d=<base64url of compact config>` so a design can be shared and restored.

### 6.3 Preview rendering

`CustomizerPreview` composes one SVG, from back to front:
1. **Ground**: rect filled with the ground hex, overlaid with the fabric's `texture_image` at low opacity (multiply) for the woven feel.
2. **Motif field**: an SVG `<pattern>` built from the motif's `svg_tile`, scaled by size and spaced by density, colored by `threadColorCode` through `currentColor`. Zari threads use a gold gradient fill instead of a flat hex.
3. **Borders**: the border `svg_strip` repeated along both long edges, at the chosen width, with its color slots.
4. **Anchal**: the anchal `svg_panel` placed at one end.
5. **Shading**: a fixed drape shading overlay (PNG, multiply) per view (flat, drape, close-ups) so it reads as cloth.

Views share the same layers with different viewBox/transform. Changing one option replaces only its
layer and cross-fades it with GSAP (design-system.md §6, "Customizer swap"). Asset rules: tiles are
clean SVG with no embedded raster, ≤ 15 KB each, one color slot per `currentColor` group.

At order time the server rebuilds the same SVG from the config (`server/utils/renderPreview.js`) and
stores a 2400 px PNG for the atelier, so weavers get exactly what the customer saw.

### 6.4 Pricing

`server/utils/pricing.js` is the only place prices are computed:

```
price = fabric.base_price
      + ground color delta
      + motif price_by_density[density] × size factor
      + thread color deltas (zari adds more)
      + border price_by_width[width]
      + anchal delta
      + finishing deltas
      then apply price_rules in order
lead_time_weeks = fabric.base_weeks + motif.extra_weeks + anchal.extra_weeks (+ rules)
```

The client shows the server's `quote` and never sends a price to checkout; checkout re-prices from the design id.
Made-to-order payment: **advance** (⚠ PLACEHOLDER 50%) at checkout, balance before dispatch.

---

## 7. Routes (pages)

| Path | Page |
|---|---|
| `/` | Home |
| `/collections` | All collections |
| `/collections/[slug]` | One collection's products, filters |
| `/products/[slug]` | Product detail |
| `/gallery` | Gallery landing: how it works, start options, inspiration |
| `/gallery/design` | Customizer, new design (`?from=<productSlug>` or `?d=<shared>` supported) |
| `/gallery/design/[id]` | Customizer, saved design |
| `/gallery/design/[id]/review` | Final review (also reachable as the last step) |
| `/craft`, `/craft/[slug]` | Story, motif glossary, weavers |
| `/bag` | Bag |
| `/checkout`, `/checkout/payment`, `/checkout/complete` | Checkout steps |
| `/account`, `/account/orders/[number]`, `/account/designs` | Account |
| `/login`, `/register` | Auth (email OTP or magic link; phone OTP for BD ⚠ PLACEHOLDER) |
| `/en/**` | English mirror of every public page |
| `/care`, `/shipping`, `/made-to-order`, `/contact`, `/privacy`, `/terms` | Info |

---

## 8. Server API (Nitro)

| Method & path | Purpose |
|---|---|
| `GET /api/customizer/options` | Fabrics, colors, motifs, borders, anchals, finishing, rules (cached 10 min) |
| `POST /api/designs/quote` | Body: config → `{ valid, errors[], adjustments[], price, breakdown[], leadTimeWeeks }` |
| `POST /api/designs` | Save a design (guest gets a signed token) → `{ id }` |
| `GET /api/designs/:id` · `PATCH /api/designs/:id` | Load / update own design |
| `GET /api/designs/:id/preview.png` | Rendered preview |
| `POST /api/bag/validate` | Re-check stock and re-price every line |
| `POST /api/checkout` | Creates order (status `pending_payment`), returns payment redirect |
| `POST /api/payments/sslcommerz/ipn` · `/success` · `/fail` · `/cancel` | SSLCommerz callbacks; verify with their validation API before marking paid |
| `POST /api/payments/stripe/webhook` | Stripe webhook, signature-verified |
| `GET /api/account/orders` · `/api/account/orders/:number` | Order list and production timeline |
| `POST /api/webhooks/directus` | Revalidate cached pages on content change; send production-stage emails |

All write endpoints validate input with the same rules as `shared/design-schema.js`, and rate-limit.

---

## 9. Order and production lifecycle

```
pending_payment → advance_paid → in_queue → dyeing → on_loom → finishing → quality_check
→ balance_due → ready_to_ship → shipped → delivered
                      ↘ cancelled / refunded (from any stage before on_loom, per policy)
```

Ready-to-ship Collection items skip straight from `paid` to `ready_to_ship`. Each stage change
in Directus writes a `production_events` row and emails the customer, optionally with a loom photo.
⚠ PLACEHOLDER: stage names and the cancellation policy to be agreed with the client.

---

## 10. Non-functional requirements

- **Performance**: LCP < 2.5 s on 4G for Home and Product; customizer interactive < 3.5 s; option change to preview < 100 ms.
- **SEO**: SSR product and collection pages, `Product` + `Offer` JSON-LD, hreflang for en/bn, sitemap, OG images from product photos.
- **Accessibility**: WCAG 2.2 AA (design-system.md §11).
- **Security**: prices and stock only from the server; payment callbacks verified server-side; Directus admin behind its own domain with 2FA; no secrets in the client bundle (`runtimeConfig` private keys only).
- **Privacy**: phone and address data encrypted at rest by the host; no third-party trackers without consent.
- **Observability**: Sentry for app and server; log every payment callback.

---

## 11. Environment variables

```
NUXT_PUBLIC_SITE_URL=
NUXT_PUBLIC_DIRECTUS_URL=
NUXT_DIRECTUS_TOKEN=               # server only
NUXT_SSLCOMMERZ_STORE_ID=
NUXT_SSLCOMMERZ_STORE_PASSWORD=
NUXT_SSLCOMMERZ_SANDBOX=true
NUXT_STRIPE_SECRET_KEY=
NUXT_STRIPE_WEBHOOK_SECRET=
NUXT_EMAIL_API_KEY=
NUXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

---

## 12. Build order (suggested milestones)

1. Scaffold Nuxt 4 (JS), tokens, base components, header/footer, i18n.
2. Directus schema (§5) with seed data: 3 fabrics, 12 colors, 6 motifs, 4 borders, 3 anchals.
3. Collections: listing and product pages, bag.
4. Customizer: store, preview layers, steps, server quote, save/share.
5. Checkout with SSLCommerz sandbox (advance payment), order emails.
6. Account: orders with production timeline, saved designs.
7. Editorial (The Craft), SEO, performance pass, Bangla content.

---

## 13. Implementation status and decisions (2026-12-14)

- **Seed data instead of Directus.** Catalog and products live in `server/data/` until the CMS and
  PostgreSQL are set up. The API routes keep the shapes in §8, so only the data source changes.
- **Review is the last customizer step**, inside `/gallery/design`; there is no separate review route.
- **Share links** use `?s=<design>` (read-only review). `?d=` is the visitor's own draft.
- **Saved designs** are stored in the browser until accounts exist.
- **Preview** has flat, motif, border and anchal views. The drape view needs drape artwork.
- **Logos**: `logo-1-03` (English) and `logo-1-02` (Bangla) lockups; `icon-01` is the favicon.
- **Header is solid on every page**, including home: the plum lockup cannot sit over video. This
  replaces the transparent-over-hero header in design-system.md §9.2. The footer shows it on a light panel.
- **Home hero** plays the client's three reels (one on phones), trimmed of title intro and end card,
  720 x 1280, no sound, in `public/videos/`. Move them to a CDN before launch.
- **Not built yet**: Directus, database, saving designs on the server, PNG snapshot, payments, checkout
  and order APIs, sign-in, order timeline, email, analytics, SEO data (JSON-LD, sitemap, hreflang).
