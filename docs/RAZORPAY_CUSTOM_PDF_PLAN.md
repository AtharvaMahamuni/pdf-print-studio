# Custom PDF (₹11) & Razorpay Integration Plan

Applies to all three companion sites:
- **MantraPDF.in** (`pdf-generator`) — GTM `GTM-W9P2L53Q`
- **AartiPDF.in** (`pdf-booklet-maker`) — GA4 `G-YZQ2W7JVY2`
- **BhajanPDF.in** (`pdf-print-studio`) — GTM `GTM-M268DTZK`

Status: **Planned (ready for implementation later)**

---

## 1. Pricing & Product Model

- **Flat Price:** `₹11` (`1100` paise, `INR`) per customized PDF download across all 3 sites.
- **No passes, no subscriptions, no bundles:** Every customized PDF download costs ₹11.
- **UPI Economics:** Razorpay supports UPI (`GPay`, `PhonePe`, `Paytm`, `BHIM`) cleanly for ₹11 (Razorpay minimum is ₹1). At ~2% + GST (~₹0.26), net payout is ~₹10.74 per download.
- **Core UX Principle (SEO-Safe):** Never paywall standard single-prayer PDFs promised by organic Google search results. Keep free live SVG previews unlocked across all options so visitors inspect the exact layout before paying at download time.

---

## 2. Free Basics vs. Paid Customizations (₹11)

| Option (`PdfCustomizer.astro` / `typst-pdf.ts`) | Tier | Notes |
|---|---|---|
| Primary Language (`hi`, `mr`, `hinglish`, `en`) | **Free** | Core SEO search intent & accessibility. |
| Single Language (`single`) layout | **Free** | Default printable A4 bhajan/abhang sheet. |
| With Meaning Underneath (`dual-stacked`) layout | **Free** | Standard study printout stays free. |
| Font Size (`A−` / `A+`) & Large Print (`large-print`) | **Free** | Elder readability & accessibility. |
| Plain White (`minimal-print`) & Minimal Corner Art (`includeWatermark`) | **Free** | Ink-saving & subtle visual motif. |
| Single-Prayer 21 / 108 Avartan Grid (`includeAvartanGrid`) | **Free** | Standard printable recitation chart. |
| **Live Typst SVG Preview (all options)** | **Free** | Lets user preview custom layout before checkout. |
| **Remove Site URL / White-Label Print** (`hideSiteUrl: true`) | **₹11** | Strips footer brand/URL & closing site promo link. |
| **Family / Event Header** (`customHeader`) & **Custom Footer Note** (`footerNote`) | **₹11** | Event/family/satsang dedication on sheets. |
| **Multi-Prayer Booklet** (`docs.length >= 2` / `/booklet-builder` / `?kit=`) | **₹11** | Satsang songbook with auto-indexed Contents TOC. |
| **Side-by-Side (2 Columns)** (`dual-columns`) layout | **₹11** | Compact bilingual 2-column print sheet. |

---

## 3. Removing the Site URL from PDFs

In `src/lib/typst-pdf.ts`, `siteUrl` currently renders in two spots:
1. **Page Footer (`line ~146`):** `#link("${safeHref}")[#text(...)[BhajanPDF.in · #underline[https://...]]]` paired with `[Page #counter(page).display()]`.
2. **Closing Callout (`line ~227`):** `"Read online & create custom devotional PDFs at https://..."`.

### Required Code Changes
1. Extend `PdfBuildOptions` in `src/lib/typst-pdf.ts` with `hideSiteUrl?: boolean` (default `false`).
2. When `opts.hideSiteUrl` is `true`:
   - Render footer with only `[Page #counter(page).display()]` on the right (plus plain `opts.footerNote` on the left if supplied, without any brand/domain link).
   - Omit the closing bottom promotional callout (`line ~227`).
3. Add checkbox `#pdf-hide-site-url` (`"Remove website URL & footer link (Clean print) · ₹11"`) in `src/components/PdfCustomizer.astro`.

---

## 4. Razorpay Architecture for Static GitHub Pages

GitHub Pages serves static HTML/JS only. Razorpay requires server-only signature verification with `RAZORPAY_KEY_SECRET` and server-controlled order creation (`POST /v1/orders`) so pricing cannot be spoofed via browser DevTools.

### Shared Serverless Backend (Cloudflare Worker or Vercel Function)
Deploy one lightweight 2-endpoint API (e.g. `pay.mantrapdf.in` or `<worker>.workers.dev`) shared across all 3 sites, with CORS strictly limited to:
- `https://mantrapdf.in`
- `https://aartipdf.in`
- `https://bhajanpdf.in`

**Secrets (Server Environment Variables Only):**
- `RAZORPAY_KEY_ID` (`rzp_test_...` for testing, `rzp_live_...` for production)
- `RAZORPAY_KEY_SECRET`
- `GRANT_SIGNING_SECRET`

**Endpoints:**
1. **`POST /api/razorpay/create-order`**
   - Body: `{ site: 'mantrapdf' | 'aartipdf' | 'bhajanpdf', pdfSlug: string, features: string[], configHash: string }`
   - Server enforces `amount: 1100`, `currency: 'INR'` (never accepts price from client).
   - Calls Razorpay Orders API (`https://api.razorpay.com/v1/orders`) and returns `{ orderId, amount: 1100, currency: 'INR', keyId }`.
2. **`POST /api/razorpay/verify`**
   - Body: `{ razorpay_order_id, razorpay_payment_id, razorpay_signature, configHash, site }`
   - Verifies `HMAC-SHA256(razorpay_order_id + "|" + razorpay_payment_id, RAZORPAY_KEY_SECRET) === razorpay_signature` via Web Crypto (`crypto.subtle`).
   - Prevents replay of previously used `razorpay_payment_id` values.
   - Issues a single-use `downloadGrant` scoped to that `configHash` (with a 5-minute retry grace window if Typst WASM compilation stalls on mobile networks, preventing accidental double charges).

---

## 5. Client-Side Implementation & Performance Guardrails

To preserve **100 Google Lighthouse Mobile Performance** across all 3 sites:
- **Never** add `<script src="https://checkout.razorpay.com/v1/checkout.js">` to `BaseLayout.astro`.
- Load `checkout.js` lazily via `src/lib/razorpay.ts` **only when the user clicks** `Download Custom PDF · ₹11`.

### Planned Modules (Per Repository)
1. **`src/lib/customization-gate.ts`**
   - `getCustomizationQuote(opts)`: inspects `hideSiteUrl`, `customHeader`, `footerNote`, `layout === 'dual-columns'`, `docs.length > 1`.
   - Returns `{ isCustom: boolean, priceInr: 0 | 11, features: string[], configHash: string }`.
2. **`src/lib/razorpay.ts`**
   - `loadRazorpayScript()` (lazy dynamic script injection with promise memoization).
   - `openRazorpayCustomPdfCheckout({ apiBaseUrl, siteKey, quote, docTitle })` -> handles order creation, modal open (branded `#f54e00` theme), `handler` signature verification, and `modal.ondismiss` cancellation.
3. **`src/components/PdfCustomizer.astro`**
   - Dynamic CTA button label (`Download Printable PDF` vs. `Download Custom PDF · ₹11`).
   - Clear feature summary line under CTA when `quote.isCustom === true`.
   - `triggerDownload()` skips checkout when `!quote.isCustom`; runs Razorpay checkout -> compiles Typst PDF -> triggers browser download when `quote.isCustom`.
4. **`src/lib/analytics.ts`**
   - Add e-commerce/funnel events alongside existing `pdf_download_click` and `pdf_download`:
     - `begin_checkout` (`value: 11`, `currency: 'INR'`, `customizations`)
     - `purchase` (`transaction_id`, `value: 11`, `currency: 'INR'`, `items`)
     - `checkout_dismissed` / `checkout_error`
5. **`scripts/check-budget.mjs`, `src/views/PrivacyView.astro`, `src/lib/discovery.ts`**
   - Keep third-party tracker guards intact (`facebook.net`, `hotjar.com`, `tiktok.com`, `doubleclick.net`).
   - Update `/privacy` (all 4 locales) and discovery files (`llms-full.txt`, `ai.txt`, `ai.json`) honestly to note optional ₹11 PDF customization payments are handled directly by Razorpay without storing UPI/card details on static site servers.

---

## 6. Phased Rollout Checklist

- [ ] **Phase 1 — PDF & Gate Logic:** Add `hideSiteUrl` to `src/lib/typst-pdf.ts`, create `src/lib/customization-gate.ts`, add `#pdf-hide-site-url` UI + quote indicator to `PdfCustomizer.astro`, and add unit tests (`tests/unit/`).
- [ ] **Phase 2 — Serverless Razorpay API:** Implement & deploy Cloudflare Worker (`/api/razorpay/create-order` + `/api/razorpay/verify`) with CORS restricted to the 3 production domains + `localhost` dev testing.
- [ ] **Phase 3 — Client Checkout & Analytics:** Wire `src/lib/razorpay.ts` into `PdfCustomizer.astro` + `purchase` / `begin_checkout` events in `src/lib/analytics.ts`.
- [ ] **Phase 4 — Test Mode QA & Privacy Updates:** Test full UPI/Card checkout in Razorpay Test Mode (`rzp_test_*`), verify cancel/retry safety, update `PrivacyView.astro` + `discovery.ts`, run `check`, `vitest`, `audit:seo`, Playwright E2E, and re-verify Google Lighthouse Mobile score = `100`.
- [ ] **Phase 5 — Go Live:** Swap Worker secrets to `rzp_live_*`, deploy all 3 sites, and verify with a real ₹11 UPI test transaction.
