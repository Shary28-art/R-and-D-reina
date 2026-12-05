# R&D by Reina — Luxury Event Rental E-Commerce

Production-oriented Next.js storefront for **R&D by Reina** with scalable catalog data, cart, event-date availability, Zelle checkout, and API hooks for email and future admin.

## Quick start

```bash
cd rd-by-reina
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local`. To deliver quote and contact emails, configure:

* `BREVO_API_KEY` — API key from Brevo (SMTP & API → API Keys)
* `EMAIL_BUSINESS_TO` — inbox that should receive quote requests (defaults to `rdbyreina@gmail.com`)
* `EMAIL_FROM_ADDRESS` — sender address verified in Brevo (defaults to `rdbyreina@gmail.com`)
* `NEXT_PUBLIC_ZELLE_RECIPIENT` — displayed Zelle payee

Set these variables in the hosting provider's environment as well when deploying. Restart the local dev server after changing `.env.local`. Never commit real API keys.

## Architecture

| Area               | Location                                         |
| ------------------ | ------------------------------------------------ |
| Product catalog    | `src/data/products.ts`, `src/data/categories.ts` |
| Filtering / search | `src/lib/product-catalog.ts`                     |
| Mock inventory     | `src/lib/inventory.ts` (replace with API)        |
| Cart (persisted)   | `src/store/cart-store.ts`                        |
| Orders (demo)      | `src/lib/orders-store.ts` + `src/app/api/orders` |
| Email delivery     | `src/lib/email.ts`                               |

Product URLs: `/rentals/[category]/[slug]`
Example: `/rentals/chairs/black-gold-luxury-chair`

## Placeholder content

Unsplash images and `[PLACEHOLDER]` policy copy are marked for replacement with R&D by Reina assets and official policies.

## Build

```bash
npm run build
npm start
```
