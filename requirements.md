# BW Rentals NJ — Product Requirements

## Live Domain & Security (Completed)
- Custom domain `bwrentalsnj.com` and `www.bwrentalsnj.com` on GitHub Pages (`SajomaAi/bw-rentals-nj`, `gh-pages` branch) now have an active, auto-renewing Let's Encrypt SSL certificate and **Enforce HTTPS** enabled (all HTTP and `www` requests 301-redirect to `https://bwrentalsnj.com/`).

## Redesigned Website Requirements
1. **Updated Pricing, Ordering & Property Policies (Everywhere — Cards, Hero, Detail Pages, Comparison, Chat Widget, EN & ES):**
   - **Display Order:** List **East Windsor** first, followed by **Robbinsville**, consistently across navigation, hero quick-finder, residence grid, comparison table, inquiry form, footer, and chat assistant.
   - **East Windsor, NJ (First):** `$5,500/month` — 3 Bedrooms, 2 Bathrooms, 1+ Months stay length, **standalone private single-family home with no other occupants on-site (completely separate house from Robbinsville)**, modern white shaker kitchen with black quartz countertops, farmhouse sink & subway tile, living room with fireplace, large fenced backyard & outdoor deck with patio dining, hardwood-style flooring, washer/dryer, iron & hair dryer, linens, Ring doorbell security, utilities included up to `$300/month` cap, pets welcome on a case-by-case basis (`$300/mo` for 1–2 pets, `$500/mo` for 3–4 pets). Hero Pets selector defaults to `"Case-by-Case Basis"`.
   - **Robbinsville, NJ (Second):** `$3,300/month` — 2 Bedrooms, 1 Bathroom, 1+ Months stay length, private lower-level suite (separate property from East Windsor), private entrance, full maple & stainless kitchen, executive library office, walk-in tiled glass shower bath, laundry access, utilities fully included (no cap), owner resides upstairs, no yard or pool access, **no pets allowed**.
   - **Nearby Central NJ Landmarks & Attractions:** Highlight proximity to **The Peddie School**, **area universities** (Princeton University, Rider University, TCNJ, Rutgers), **Six Flags Great Adventure**, and **Jersey Shore beaches** alongside NJ Turnpike / NJ Transit corridors.
   - Replace outdated `"Target October 1, 2026"` availability copy with current `"Accepting Inquiries"` / `"Available by Inquiry"`.
2. **Vibrant CozyCozy-Inspired Visual Redesign:**
   - Guided by `https://www.cozycozy.com/us/connecticut-vacation-rentals`: bright white surfaces, sunlit hero banner with floating quick-finder pill bar, signature vibrant berry-magenta (`#C21875`) brand badge, CTAs, and full-width highlight ribbon, emerald-green (`#16A34A`) availability/trust badges, and clean rounded property cards with real property photography.
3. **Preserved Real Assets & Lead Channels:**
   - Display the 5 owner-provided authentic Robbinsville lower-level suite photos (`/images/robbinsville/*.webp`: open living/dining, maple & stainless kitchen, bedroom, travertine glass-shower bath, and executive library office) and all 20 East Windsor CloudFront photos with interactive card carousels and full lightbox galleries on detail pages.
   - Preserve Web3Forms inquiry form (`access_key: 57cab8ef-de49-4219-9218-ee6257ebc8f6`), phone (`609.638.2850`), email (`bw_rentals@yahoo.com`), WhatsApp (`https://wa.me/16096382850`), and Basilia Azcona direct contact.
   - Preserve full English / Spanish (`EN` / `ES`) language toggle across all pages, forms, and the floating chat assistant.
4. **Publishing & Approval Discipline:**
   - Present the redesigned site in Manus Preview first.
   - Do **not** publish to Manus live URL or push the redesigned bundle to GitHub Pages (`SajomaAi/bw-rentals-nj`) until the user explicitly approves the preview.
5. **Compliance, Accessibility & Deployment Readiness (Completed):**
   - **Fair Housing & NJLAD:** Bilingual Equal Housing Opportunity notice in the footer, neutral property-focused advertising copy, and explicit service/assistance animal accommodation language on both properties and in the chat assistant.
   - **Privacy & Terms Disclosures:** Web3Forms privacy/data-use notice on the inquiry form (plus `botcheck` anti-spam honeypot) and a standard rates/terms/availability lease disclaimer in the footer.
   - **WCAG 2.1 AA Accessibility:** Passing color contrast across all buttons, badges, labels, and footer text; `htmlFor`/`id` bindings on every inquiry form control; dynamic `<html lang>` syncing between EN and ES.
   - **SEO & Portability:** Localized hero image (`/images/hero-nj.webp`), favicon (`/favicon.png`), Open Graph/Twitter/canonical metadata, per-route document titles, `robots.txt`, `sitemap.xml`, `noopener noreferrer` on external links, and East Windsor's top 5 bento gallery reordered to lead with exterior, kitchen, fireplace living room, primary bedroom, and fenced backyard deck.
