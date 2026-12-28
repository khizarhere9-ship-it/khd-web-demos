# CLIENT_CUSTOMIZATION.md — How Clients Customize Any KH Digital Showroom Website

Every website inside **KH Digital Showroom** keeps business configuration, catalog data, contact information, and AI assistant knowledge cleanly separated from UI components.

## 1. Swap Contact Information (Global — All 15 Websites)
Edit: `src/config/business-contact.ts`
- `phoneRaw`, `phoneDisplay`, `phoneHref` (`tel:+92...`)
- `whatsappNumber`, `whatsappBaseUrl`
- `email`, `emailHref`
- `city`

## 2. Swap Showroom Branding & Directory
- Original Logo: `public/assets/showroom/kh-monogram.jpg`
- Directory Data & Palette: `src/data/categories.ts`
- Theme Tokens: `src/styles/showroom.css`

## 3. Customize Any Industry Website (`02–15`)
Each industry is isolated under `src/industries/<slug>/`:
- Replace hero/catalog photos in `public/assets/industries/<slug>/`
- Update brand name, logo mark (`src/shared/components/BrandLogo.tsx`), colors, and typography inside `src/industries/<slug>/index.tsx`
- Update products/services/prices inside the typed data arrays (or `src/industries/clothing/data.ts`, `src/industries/gym/storeData.ts`)
- Update the brand-specific AI assistant identity, welcome message, suggested questions, policies, and knowledge base in `src/data/brand-assistants.ts`

## 4. Connect a Real Backend, Payment Gateway, or Live AI API
- **Payments / Orders:** Independent frontend carts (`cart:clothing`, `cart:jewellery`, `cart:perfume`, `cart:gym`) live in `src/shared/cart/createStoreCart.ts`. Replace checkout submission handlers with your server-side payment API (Stripe / JazzCash / Easypaisa / bank gateway). Never collect card numbers in client-only code.
- **Bookings & Inquiries:** Replace local form state transitions with `POST` requests to your API / CRM endpoint.
- **Live AI Assistants:** Implement the `AIProviderAdapter` interface in `src/shared/assistant/BrandAssistantEngine.ts` to call your **own server-side proxy** (never put API keys in frontend source code).

## 5. Preserved Standalone `k_H` Website
`src/industries/restaurant/` is an isolated integration copy of `k_H`. Its original standalone project (`C:\Users\KHIZAR\.gemini\antigravity\scratch\kh-restaurant`) and live deployment (`https://khr-demo.netlify.app`) remain untouched.
