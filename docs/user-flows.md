# OTHOBA User Flows

> Context file for Claude Code. Read before building any page, step or state.
> Companion docs: `design-system.md` (components named here), `architecture.md` (routes, stores, API).
> Diagrams are Mermaid; they render in GitHub and most Markdown viewers.

---

## 1. Personas

| Persona | Goal | What they need from us |
|---|---|---|
| **The bride / bride's family** (Dhaka, 24–55) | A one-of-a-kind Jamdani for a wedding or holud, on a date | Full control, lead time she can trust, a way to share the design with family before paying |
| **The connoisseur** (35–65) | A fine-count, rare-motif piece | Craft detail: count, weaver, weeks on loom, motif meaning |
| **The diaspora gifter** (UK/US/Gulf) | A saree for mother or herself, shipped abroad | Clear international price, shipping time, card payment, trust |
| **The quick buyer** | A ready-to-wear Jamdani for an event in two weeks | Collections filtered by "Ready to ship", fast checkout |

---

## 2. Site map and entry points

```mermaid
flowchart TD
  Home --> Collections
  Home --> Gallery
  Home --> Craft[The Craft]
  Collections --> Collection[Collection page]
  Collection --> Product[Product page]
  Product -->|Add to bag| Bag
  Product -->|Make it your own| Customizer
  Gallery --> Customizer
  Gallery -->|Inspiration piece| Customizer
  Customizer --> Review[Design review]
  Review -->|Add to bag| Bag
  Review -->|Save / Share| Account
  Bag --> Checkout --> Payment --> Confirmation
  Confirmation --> Orders[Account: order timeline]
```

Entry points: Instagram/Facebook ads (land on a Collection or the Gallery landing), search (Product
pages), shared design links (`/gallery/design?d=…`), WhatsApp share from a family member.

---

## 3. Flow A: buy from Collections (pre-made)

```mermaid
flowchart LR
  A[Home or ad] --> B[Collection page]
  B -->|Filter: color, motif, fabric, price, Ready to ship| B
  B --> C[Product page]
  C -->|View motif macro, read weaver story| C
  C --> D{In stock?}
  D -->|Ready to ship| E[Add to bag → toast + bag drawer]
  D -->|Made to order| F[Add to bag with lead-time note]
  D -->|Sold out| G[Notify me / Make it your own]
  E --> H[Checkout]
  F --> H
  G -->|Make it your own| I[Customizer pre-filled]
```

Steps and rules:
1. **Collection page**: story header, filter chips (Ground color, Motif, Fabric, Price, Availability), sort (Featured, Newest, Price). Filters write to the URL query so the view can be shared.
2. **Product page**: gallery, name in EN + বাংলা, price, badge (Ready to ship / Made to order / One of one), story, specs, weaver. Primary CTA **Add to bag**; secondary **Make it your own**.
3. **Add to bag**: opens the bag drawer (`UiDrawer`) with the line and "Continue shopping / Checkout". One of one items: quantity fixed at 1.
4. **Sold out**: replace the CTA with "Notify me if woven again" (email/phone) and "Make it your own".
5. **Make it your own**: opens `/gallery/design?from=<slug>` with the product's `design_config` loaded and a notice: "Started from *<product name>*. Change anything."

---

## 4. Flow B: design a saree in the Gallery (customizer)

This is the core feature. One decision per step, live preview always visible, running price always visible.

### 4.1 Overview

```mermaid
flowchart TD
  L[Gallery landing] --> S{How to start?}
  S -->|From scratch| F1
  S -->|From a signature design| P[Pick a design] --> F1
  S -->|Resume saved / shared| R[Load design] --> F1
  F1[1 Fabric] --> F2[2 Ground color]
  F2 --> F3[3 Motif: pattern, size, density, thread color]
  F3 --> F4[4 Border / paar: style, width, colors]
  F4 --> F5[5 Anchal: design, colors]
  F5 --> F6[6 Finishing: blouse piece, pico, tassels, gift box, note]
  F6 --> RV[7 Review]
  RV -->|Edit any step| F1
  RV -->|Name + Save| SV[Saved to account / link]
  RV -->|Share| SH[Copy link / WhatsApp]
  RV -->|Add to bag| BAG[Bag]
```

### 4.2 Each step

| # | Step | Customer chooses | Component | Rules shown inline |
|---|---|---|---|---|
| 1 | **Fabric** | Cotton (fine count), Half-silk, Muslin (high count) ⚠ client to confirm list | OptionTile with texture macro, count, weight, base price, base lead time | Fabric limits motif sizes and lead time |
| 2 | **Ground** (zameen) | Body color | Swatch grid grouped by family (whites & naturals, reds, blues, greens, darks) | Some fabrics have fewer dyes |
| 3 | **Motif** | Pattern (buti, jaal, tercha, phulwar, panna hazar, kalka … ⚠ confirm), size, density, thread color (+ optional second thread, zari) | OptionTile for pattern; segmented control for size and density; Swatch for thread | Contrast warning if thread ≈ ground; dense + large adds weeks |
| 4 | **Border** (paar) | Style, width (narrow/medium/wide), 1–2 colors | OptionTile + segmented + Swatch | Wide border may not fit fine muslin |
| 5 | **Anchal** | End-piece design, colors | OptionTile (shown on the anchal close-up view) | Defaults to motif thread colors; "match motif" toggle |
| 6 | **Finishing** | Blouse piece (yes/no, color), pico/fall, tassels, gift box, note to the atelier (500 chars) | Toggles, Swatch, textarea | None |
| 7 | **Review** | Name the design, check everything | DesignSummary on a plum surface with gold rays | Server re-validates and re-prices before Add to bag |

Behavior on every step:
- The **preview** switches to the most useful view automatically (Motif → full spread; Border → border close-up; Anchal → anchal close-up). The customer can switch views any time.
- Every change → preview layer cross-fade (450 ms) + `requestQuote()` (debounced) → PriceTicker and LeadTimeNote update.
- **Next** is enabled when the step's required choices are made. Steps are freely revisitable from the StepRail; upcoming steps can be opened once all earlier required steps are done.
- If a change makes a later choice invalid (e.g. switching to fine muslin makes a "large" motif impossible), the store resets that choice to the nearest allowed value and shows a CompatibilityNotice on that step: "Motif size changed to medium: fine muslin holds small and medium motifs only."
- Draft autosaves to localStorage on every change; the URL `?d=` updates so refresh and back/forward work.

### 4.3 Customizer states

| State | What the customer sees |
|---|---|
| Loading options | Skeleton preview (blush) + loader (the Jamdani flower building square by square) |
| Options failed to load | Illustration + "We could not open the loom just now" + Retry |
| Quote pending | PriceTicker shows last price, faded, with a thin progress line |
| Quote failed | Last price + "Price will be confirmed at checkout" (never block the design) |
| Choice unavailable | Swatch/tile crossed through, focusable, tooltip says why |
| Leaving with unsaved changes | Native beforeunload prompt only if not autosaved (should be rare) |
| Start over | UiModal confirm: "Clear your design and start again?" |
| Mobile | Preview on top (≈ 45 vh, sticky), options below, PriceTicker + Next fixed at bottom |

### 4.4 Save and share

```mermaid
sequenceDiagram
  participant C as Customer
  participant UI as Customizer
  participant API as /api/designs
  C->>UI: Save design
  alt Signed in
    UI->>API: POST config + name
    API-->>UI: id
    UI-->>C: Toast "Saved to your designs"
  else Guest
    UI->>C: Ask email or phone (one field) or "just copy a link"
    UI->>API: POST config (+ contact)
    API-->>UI: id + signed token
    UI-->>C: Link copied, emailed if contact given
  end
  C->>UI: Share
  UI-->>C: Native share sheet / copy link / WhatsApp (link opens read-only review with "Make your own copy")
```

---

## 5. Flow C: bag and checkout

```mermaid
flowchart LR
  B[Bag] -->|POST /api/bag/validate| V{Valid?}
  V -->|Price or stock changed| B2[Show change inline, ask to confirm]
  V -->|OK| C1[Contact: email + phone]
  C1 --> C2[Delivery: address, country]
  C2 --> C3[Shipping method + dates]
  C3 --> C4[Review + pay]
  C4 -->|Bangladesh| SSL[SSLCommerz: card, bKash, Nagad, bank]
  C4 -->|International| ST[Stripe card]
  SSL --> R{Result}
  ST --> R
  R -->|Success| OK[Confirmation]
  R -->|Fail / cancel| C4E[Back to Review with message, bag kept]
```

Rules:
- Guest checkout allowed; offer account creation on the confirmation page (one tap, prefilled).
- **Bag lines**: product lines show stock state; custom lines show the design thumbnail, key specs, lead time, "View design".
- **Mixed bag** (ready-to-ship + made-to-order): ask once "Ship together when everything is ready, or ship ready items now?" (second option adds shipping cost) ⚠ confirm with client.
- **Payment for made-to-order**: advance now (⚠ 50% placeholder), balance before dispatch. OrderSummary shows "Pay now" and "Pay before dispatch" separately.
- **Estimated delivery**: a date range, computed as today + longest lead time + shipping days. Shown on Review and Confirmation.
- Phone number required (couriers and WhatsApp updates in Bangladesh); international phone format supported.
- Payment callback is the source of truth; the success page polls the order status until `advance_paid`/`paid` (max 30 s) and then shows the confirmation.

Confirmation page: order number, preview images, what happens next (timeline of the production stages), estimated delivery, "Create an account to follow your saree on the loom".

---

## 6. Flow D: after the order (production tracking)

```mermaid
flowchart LR
  P[Advance paid] --> Q[In queue] --> D[Dyeing yarn] --> L[On the loom] --> F[Finishing] --> QC[Quality check]
  QC --> BD[Balance due] --> RS[Ready to ship] --> SH[Shipped] --> DL[Delivered]
```

- Each stage change emails (and optionally WhatsApp/SMS ⚠ placeholder) the customer, with a loom photo when the atelier adds one.
- `/account/orders/[number]`: vertical timeline, current stage highlighted in plum, photos inline, expected next step and date.
- **Balance due**: email + account banner with a "Pay balance" button → same payment flow, kind `balance`.
- **Changes after ordering**: allowed until "On the loom" through a "Request a change" form (atelier confirms by email); after that, locked. Cancellation per policy ⚠ client to define.

---

## 7. Flow E: account

| Section | Contents |
|---|---|
| Orders | List with status chip; detail with timeline (Flow D) |
| Saved designs | Grid of design previews; open (continues in customizer), duplicate, rename, delete, share |
| Addresses | Multiple, one default |
| Measurements | Blouse measurements for the blouse piece ⚠ only if the client offers stitching |
| Profile | Name, email, phone, language (EN/বাংলা), marketing consent |

Sign in: email magic link or phone OTP ⚠ placeholder. Signing in merges guest drafts and guest orders made with the same email/phone.

---

## 8. Flow F: language and currency

- Language switch in header (desktop) and menu (mobile): EN ⇄ বাংলা, keeps the current page (`/products/x` (Bangla, the default) ⇄ `/en/products/x`). Remembered in a cookie.
- Bangla pages use the Bangla wordmark lockup.
- Prices are charged in BDT. International visitors see an approximate display currency next to BDT ("৳ 48,500 ≈ £330") ⚠ confirm whether the client wants to charge in GBP/USD via Stripe instead.

---

## 9. Edge cases checklist (build these, not only the happy path)

- A product sells out while it sits in someone's bag → validate at bag and at checkout; offer "Make it your own".
- A customizer option is retired after a design was saved → loading the design marks the step incomplete with a notice and keeps every other choice.
- Prices change after a design was saved → review shows the new price with "Price updated since you saved this design".
- Payment succeeds but the redirect fails (closed tab) → IPN/webhook still marks the order paid and sends the email.
- Duplicate payment callbacks → idempotent on provider reference.
- Very slow connection in the customizer → preview layers are SVG and small; quotes are debounced; nothing blocks choosing.
- Screen reader user in the customizer → every option is a radio, preview has a live text description, price changes announced politely.
- Shared design link opened by someone else → read-only review, "Make your own copy" creates a new draft for them.

---

## 10. Analytics funnel events

`view_collection`, `view_product`, `add_to_bag` (source: product / customizer), `customizer_start` (from: scratch / product / signature / shared),
`customizer_step_complete` (step), `customizer_option_change` (step, option), `design_saved`, `design_shared`,
`begin_checkout`, `payment_started` (provider), `purchase` (value, advance), `balance_paid`.
Watch drop-off between `customizer_start` and `design_saved`/`add_to_bag` by step: it shows which choice is hardest.
