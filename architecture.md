# BW Rentals NJ — Architecture & Design

## Core Architecture
- **Stack:** React 19 + TypeScript + Tailwind CSS v4 + Wouter client-side routing + Lucide icons + Framer Motion, bundled by Vite (`pnpm dev:static` / `pnpm build:static` -> `dist/public`).
- **Hosting & Deployment Compatibility:** Purely static client-side web application (no backend server or managed database required) so it previews seamlessly in Manus and deploys cleanly to GitHub Pages (`SajomaAi/bw-rentals-nj`, `gh-pages` branch) with `CNAME` (`bwrentalsnj.com`) and SPA fallback (`404.html`).
- **Lead Capture & Communications:** Direct Web3Forms inquiry submission (`https://api.web3forms.com/submit` using existing `access_key`), direct click-to-call (`tel:6096382850`), email (`mailto:bw_rentals@yahoo.com`), WhatsApp (`https://wa.me/16096382850`), and a built-in bilingual (EN/ES) virtual housing assistant widget.
- **Project Structure:**
  - `client/src/data/properties.ts` — Single source of truth for Robbinsville (`$3,300/month`) and East Windsor (`$5,500/month`), photos, amenities, lease terms, utilities, pet policies, and Central NJ highlights in both English and Spanish.
  - `client/src/contexts/LanguageContext.tsx` — Persistent EN/ES language toggle across all pages, cards, forms, and chat.
  - `client/src/components/Navbar.tsx` — Crisp floating/sticky navigation bar with vibrant magenta brand pill badge, direct links, EN/ES toggle, and click-to-call button.
  - `client/src/components/HeroSearch.tsx` — Full-bleed sunlit Central NJ hero with CozyCozy-inspired white floating pill quick-finder bar (location, stay duration, pet filter) and magenta search CTA.
  - `client/src/components/HighlightRibbon.tsx` — Signature full-width magenta benefits ribbon bar directly below the hero.
  - `client/src/components/PropertyCard.tsx` — CozyCozy-inspired bright property cards with interactive image carousel, vivid emerald/magenta badges, scannable specs, bold monthly pricing, and pill CTA.
  - `client/src/components/ComparisonSection.tsx` — Side-by-side comparison and Central NJ commuter access overview (Princeton, Trenton, NJ Turnpike, I-195, Route 130).
  - `client/src/components/InquiryForm.tsx` — Bright, approachable Web3Forms inquiry card with instant status feedback.
  - `client/src/components/ChatWidget.tsx` — Floating bilingual assistant updated with `$3,300/month` and `$5,500/month` pricing and exact policies.
  - `client/src/pages/Home.tsx`, `client/src/pages/PropertyDetail.tsx`, `client/src/pages/NotFound.tsx`.

## Design System (CozyCozy-Inspired Vibrant Hospitality)
- **Design Movement:** Vibrant Contemporary Hospitality Marketplace (directly guided by CozyCozy's bright, sunlit, high-energy accommodation discovery experience).
- **Core Principles:**
  1. **Sunlit Clarity Over Dark Formality:** Crisp pure white (`#FFFFFF`) and cool mist (`#F8FAFC`) surfaces let real property photography breathe and feel instantly inviting to relocating families and corporate guests.
  2. **Energetic Color Punctuation:** One ownable berry-magenta accent (`#C21875` / hover `#A31362`) drives attention to CTAs, brand badge, and the signature benefit ribbon, balanced by fresh emerald (`#16A34A`) for availability/included-utility badges and warm amber (`#F59E0B`) for standout highlights.
  3. **Scannable Card-First Discovery:** Guests compare monthly price, bed/bath count, lease minimum, utility coverage, and pet rules in under three seconds without hunting through dense paragraphs.
  4. **Direct Human Warmth:** Clear, prominent access to Basilia Azcona via phone, WhatsApp, email, and live bilingual inquiry form removes friction for corporate housing coordinators and insurance adjusters.
- **Color Philosophy:** Replacing the previous dark charcoal/gold palette with bright white surfaces, deep ink slate (`#0F172A`), berry-magenta (`#C21875`), and emerald green (`#16A34A`) signals transparency, freshness, and immediate move-in readiness—mirroring the friendly confidence of CozyCozy while remaining tailored to mid-term and long-term furnished NJ homes.
- **Layout Paradigm:** Full-bleed sunlit hero anchored by a floating horizontal pill quick-finder bar, seamless edge-to-edge magenta benefit ribbon, spacious two-column showcase cards with integrated mini-carousels, asymmetric split Central NJ connectivity + comparison section, and a warm direct-contact strip before a clean footer.
- **Signature Elements:**
  1. **Rounded Magenta Brand Pill (`BW Rentals NJ`)** in the top-left header, echoing CozyCozy's signature vibrant badge.
  2. **Floating Pill Quick-Finder Bar** over the sunlit hero allowing instant filtering by town, stay length, and pet needs.
  3. **Full-Width Berry-Magenta Highlight Ribbon** uniting the hero and property showcase with crisp white feature callouts.
- **Interaction Philosophy:** Instant visual feedback—hover-lifting property cards, smooth photo-carousel arrow/dot transitions, interactive lightbox gallery with keyboard navigation, and instant filter scrolling from the hero finder bar directly to matching residences.
- **Animation:** Subtle, energetic spring transitions (`200–300ms`) on card hover lifts, modal lightbox reveals, and chat drawer open/close; zero heavy scroll-jacking.
- **Typography System:** `Plus Jakarta Sans` (700/800) for bold, friendly, geometric headlines and price numerals paired with `DM Sans` (400/500/600) for crisp body copy, badges, and forms.
- **Brand Essence:** Direct, move-in-ready furnished homes in Central New Jersey for corporate relocations, insurance housing, and extended stays—personal service without marketplace middlemen. **Adjectives:** Vibrant, Transparent, Welcoming.
- **Brand Voice:** Warm, confident, and practical—zero filler. Examples: *"Move-in ready furnished homes in Central New Jersey — utilities handled, lease terms clear."* / *"Compare both residences side by side and speak directly with Basilia today."*
- **Wordmark & Logo:** Custom rounded berry-magenta badge (`#C21875`) housing a clean geometric house-and-key emblem alongside bold lowercase-energy `BW Rentals` + crisp `NJ` tag.
- **Signature Brand Color:** Vibrant Berry-Magenta (`#C21875`).
