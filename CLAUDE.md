# OTHOBA: project context for Claude Code

OTHOBA (অথবা, "or") is a premium online store for handwoven **Jamdani** sarees.
- **Collections**: pre-made sarees, bought as-is.
- **Gallery**: a step-by-step customizer where the customer chooses every part of the saree (fabric, ground, motif, border, anchal, finishing), sees a live preview and price, and orders it made to order.

## Read these before working

| File | Read it when |
|---|---|
| `docs/design-system.md` | Writing or styling any UI: tokens, logo use, components, motion, accessibility |
| `docs/architecture.md` | Scaffolding, routes, stores, API, data model, customizer rendering, pricing |
| `docs/user-flows.md` | Building any page, step, state or edge case |



## Stack (details in architecture.md §2)

Nuxt 4 · Vue 3 · **plain JavaScript, no TypeScript** · GSAP + ScrollTrigger · Pinia · plain CSS custom properties ·
@nuxt/image · @nuxt/fonts · @nuxtjs/i18n (en, bn) · Directus + PostgreSQL · Nitro server routes · SSLCommerz + Stripe.

## Rules

1. Components use **semantic tokens only** (`--color-brand`, `--color-text` …), never raw hex.
2. Brand colors marked `≈ SAMPLED` and anything marked `⚠ PLACEHOLDER` are not client-confirmed. Do not spread them into new tokens; change values only in `assets/css/tokens.css`.
3. Prices and stock come from the server (`server/utils/pricing.js`). Never trust a price sent by the browser.
4. The design config shape lives only in `shared/design-schema.js`. Change it there, bump `DESIGN_SCHEMA_VERSION`, and handle old versions on load.
5. Every customer-visible string goes through i18n, with an English and a Bangla value. Motif names keep their Bangla names.
6. Animate only transform, opacity and clip-path; honor `prefers-reduced-motion`.
7. Copy is calm and specific: no exclamation marks, no urgency tactics, no "SALE" red.
8. Write a decision that changes the architecture back into `docs/architecture.md`.

## Open questions for the client

Exact brand hex values and SVG logos · fonts · fabric, motif, border and anchal lists with prices and lead times ·
advance-payment percentage · cancellation and change policy · markets and charging currency · payment merchant accounts · phone OTP vs email login · blouse stitching.
