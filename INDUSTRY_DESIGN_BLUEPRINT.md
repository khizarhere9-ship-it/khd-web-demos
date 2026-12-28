# INDUSTRY_DESIGN_BLUEPRINT.md — DUAL-THEME & MOTION SYSTEM

Every website inside **KH DIGITAL SHOWROOM** supports **Light Mode**, **Dark Mode**, and **System Mode** (saved independently under `theme:<brandId>` in `localStorage`).

| # | Route | Brand | Light Mode Character | Dark Mode Character | Signature Motion / Interaction |
| --- | --- | --- | --- | --- | --- |
| 00 | `/` | KH Showroom | Warm gallery ivory `#F5F2EA` / ink `#141210` / bronze gold `#9E7A32` | Deep obsidian `#0B0B0B` / cream `#F5F2EA` / metallic gold `#C9A45C` | Theme transition + subtle reveal |
| 01 | `/restaurant` | k_H Kitchen | Warm parchment `#F7F2E9` / charcoal `#141414` / red `#D7192D` | Preserved `#0B0B0B` / `#F5F1E9` / `#D7192D` & `#FFC928` | Existing Lenis/GSAP/Framer + Heading Cursor Lens |
| 02 | `/clothing` | Atelier Noir | Ivory `#F4F1EA` / ink `#111111` / taupe `#8A6F5A` | Obsidian `#11100F` / cream `#F4F1EA` / sand `#C4A992` | Lookbook hotspot switch + garment hover zoom |
| 03 | `/jewellery` | Aurelle | Warm pearl `#F6F2EB` / ink `#181512` / champagne `#8C6F3E` | Deep onyx `#0E0D0C` / ivory `#F3EDE2` / gold `#C6A875` | Click-to-zoom product lens + wishlist toggle |
| 04 | `/salon` | Maison Éclat | Soft blush ivory `#F6F0EA` / cocoa `#3B2A24` / rose `#9C6B5E` | Warm espresso `#171210` / cream `#F3EAE1` / muted rose `#C48F80` | 3-step booking wizard |
| 05 | `/perfume` | Velora Parfums | Alabaster `#F5F1EA` / ink `#151310` / brass `#8A6D3B` | Noir `#0A0A0A` / ivory `#EFE9DD` / gold `#B89B6A` | Top / Heart / Base fragrance note pyramid |
| 06 | `/gym` | Iron District | Clean concrete `#F2F2F2` / slate `#101010` / crimson `#C81E17` | Charcoal `#101010` / white `#F2F2F2` / red `#D7261E` | Monthly/Quarterly/Annual plan switch + store cart |
| 07 | `/real-estate` | Northstone | Stone ivory `#F5F3EE` / ink `#222222` / bronze `#8C7048` | Deep slate `#121210` / stone `#F0ECE4` / bronze `#C2A273` | 3-property side-by-side compare |
| 08 | `/architecture` | Forme Studio | Gallery paper `#EDEAE4` / charcoal `#262524` / earth `#8B6B55` | Exhibition dark `#141312` / stone `#EDEAE4` / clay `#B8947C` | Vertical index live preview |
| 09 | `/clinic` | Nova Care | Crisp white `#FFFFFF` / navy `#0F2747` / clinical blue `#1F6FB2` | Calm navy `#0B1524` / white `#EBF2FA` / sky `#5CA4DF` | Department doctor finder |
| 10 | `/education` | Westbridge | Parchment `#FBF8F1` / navy `#14284B` / burgundy `#7A2E2E` | Deep academic `#0E1624` / cream `#F5F1E8` / muted wine `#C26B6B` | 4-step admission tracker |
| 11 | `/hotel` | Aurelia Resort | Sand ivory `#F7F2E8` / forest `#1F3D2F` / brass `#A8874F` | Deep forest `#0F1A15` / linen `#F2ECE0` / gold `#C7A66B` | Date-range & suite picker |
| 12 | `/travel` | Horizon Trails | Paper sand `#F6F1E7` / navy `#132A45` / pine `#3F6B4A` | Night sky `#0C1520` / sand `#F1ECE2` / sage `#6FA37D` | Expandable day-wise itinerary |
| 13 | `/automobile` | Vantage Motors | Showroom silver `#F1F2F4` / carbon `#0C0D0F` / steel `#4A525D` | Exhibition black `#0C0D0F` / silver `#E8E9EB` / alloy `#A9B0B8` | Vehicle compare & illustrative instalment slider |
| 14 | `/events` | Everafter Events | Ivory `#FAF5EF` / charcoal `#2B2828` / rose `#A8686F` | Cinema velvet `#151213` / ivory `#F7F0E9` / dusty rose `#C98C93` | Guest-count & tier budget estimator |
| 15 | `/agency` | Nexora Digital | Clean studio `#F6F7FA` / ink `#121316` / cobalt `#2F5BFF` | Studio dark `#121316` / white `#FFFFFF` / cobalt `#5A7BFF` | Multi-step project brief builder |

All new showroom and 14 brand themes maintain **zero gradients** and **zero emojis**. All transitions respect `prefers-reduced-motion`.

## Typography fix verified (2026-12-27)
- 14/14 brands confirmed: `--ik-display` and `--ik-body` tokens persist in both `light` and `dark` modes (no fallback to Bodoni Moda/Manrope).
- `--ik-radius` tokens also preserved per-brand.
- Font stack: display fonts (Bodoni Moda/Italiana/Cormorant Garamond/Fraunces/Anton/Lora/Syne/Frencus/Marcellus/Cormorant Garamond/Chakra Petch/Bodoni Moda/Space Grotesk) + body font (Manrope/Archivo/Jost/Plus Jakarta Sans/DM Sans/Public Sans/Mulish/Inter) all deterministic per brand.
- Before fix: dark-mode blocks omitted `--ik-display`/`--ik-body`/`--ik-radius`, causing universal Bodoni Moda + Manrope fallback.
- After fix: every brand's declared font scale + radius applies correctly.
