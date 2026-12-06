# Project memory

## Product intent & audience

- AnkitWorks: influencer marketing agency website connecting brands with creators; independent creative agency positioning.
- Multi-page React (Vite) site: Home, About, Services, For Brands (`/brands`), For Creators (`/creators`), Contact, plus `/privacy-policy`, `/terms`, custom 404.
- Audiences split by intent: brands seeking creator collaborations; creators seeking brand opportunities. Each audience has a dedicated page + enquiry form + CTAs.
- Forms: brand enquiry, creator interest, general contact. Client-side validation only; submissions go to Netlify Forms. Must never falsely claim submissions are stored/delivered beyond what Netlify provides.
- Content integrity rule: never fabricate clients, testimonials, stats, results, awards, or social URLs; portfolio-style content labeled as illustrative concepts.
- Official contact channels (final): email `hello@ankitworks.in` and Instagram `https://www.instagram.com/ankitworks.media/`. No phone, WhatsApp, or calling buttons — deliberate contact strategy, do not add these.

## Brand personality & voice

- Premium, bold, professional, trustworthy — independent creative agency feel, not a template or animation showcase.
- Confident declarative headlines ("Where Brands Meet Influence.", "Find The Creators Who Fit Your Brand.", "Let's Talk.").
- Transparent and non-promissory: creator page explicitly avoids guaranteeing collaborations, sponsorships, or earnings.

## Visual design & UX direction

- Design system built on Tailwind (JSX, lucide-react icons); no extra UI/theme/icon packages.
- Framer Motion for: hero entrance, headline reveals, scroll-triggered section reveals, subtle parallax, page transitions, interactive service cards, button/nav hover animations, animated accents.
- Animation principles: lightweight, restrained, respects `prefers-reduced-motion`, must not harm accessibility.
- Mobile-first, tested 320px→large desktop; no horizontal overflow, responsive typography/forms, intentional mobile design (not compressed desktop).
- Global consistency: shared Navbar (desktop links + highlighted CTA; mobile hamburger with smooth open/close), Footer (branding, short description, nav, brand/creator enquiry links, email, Instagram icon, copyright).
- Accessibility & forms: semantic headings, descriptive alt text, required/email validation, clear success/error states, duplicate-submission prevention.
- SEO: unique titles, meta descriptions, Open Graph, clean URLs, robots.txt, sitemap prep, lazy loading, favicon placeholder.
- External links (Instagram) must open in new tab with `target="_blank"` + `rel="noopener noreferrer"`; email uses mailto links.

## Decisions, constraints & rationale

- Design is approved and frozen: no changes to UI, styling, layout, animations, navigation, or existing content; future work limited to minimal, surgical edits with inspection-first approach and build verification.
- React Router + Framer Motion added for multi-page routing and animation needs.
- Netlify Forms fully wired (minimal changes): static hidden detection forms in `index.html`; live forms carry `data-netlify="true"` + hidden `form-name` input; static forms declare the label fields for dropdowns (campaign objective, industry, follower range, enquiry type).
- Dropdown answers post as clearly labeled fields rather than raw strings (e.g. "50000 – 100000").
- `netlify.toml` left as-is: static `index.html` served at `/` before SPA redirects apply; a redirect-exclusion tweak was attempted and reverted as invalid/unnecessary.
- Single reusable validated form engine; form submission logic modular.
- Architecture: `src/components` (Navbar, Footer, Button, Hero, SectionHeading, ServiceCard, ContactForm, PageTransition), `src/pages` (Home, About, Services, Brands, Creators, Contact, PrivacyPolicy, Terms, NotFound), `src/lib/contactInfo.ts` (single source for email + Instagram URL); `@/` path alias.
- Contact strategy (final): brands get two options — existing enquiry form or email (mailto strip under form); creators get interest form plus direct Instagram contact (strip under form, new tab). Existing three forms unchanged.
- Legal pages use draft language with clearly marked placeholders for business-specific details (no invented registered company data).
- robots.txt uses a placeholder domain pending real hosting URL.
- Home structure established: hero → intro → interactive services → 4-stage process (Discover, Strategize, Connect, Execute) → For Brands / For Creators split → closing CTA.
- Services page: six services as large alternating sections, each with description, benefits, distinctive treatment, relevant CTA.

## Open questions & assumptions

- Real domain for robots.txt/sitemap unknown — placeholder in use.
- `hello@ankitworks.in` is a temporary business email; may be replaced later.
- Forms collect submissions only after deployment to Netlify; no backend — future integration of a real form service (email notifications, spam filtering) still pending.
- Legal pages (Privacy Policy, Terms) contain draft language and marked sections needing business-specific review before publishing.
- Only Instagram exists as a social channel; other social URLs omitted until provided.
- Business-specific details (registered company info, portfolio case studies) pending from owner.