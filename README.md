# AnkitWorks — Where Brands Meet Influence

Marketing site for AnkitWorks, an emerging influencer marketing agency connecting
brands with relevant content creators.

## Tech Stack

- React + Vite + TypeScript
- Tailwind CSS
- React Router (client-side routing)
- Framer Motion (animations, reduced-motion aware)
- Lucide React icons

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, introduction, services overview, process, brand/creator split, closing CTA |
| `/about` | Mission, vision, approach, principles |
| `/services` | Six detailed service sections |
| `/brands` | For brands + brand enquiry form |
| `/creators` | For creators + creator interest form |
| `/contact` | General contact form + enquiry shortcuts |
| `/privacy-policy` | Privacy Policy (draft language, marked for review) |
| `/terms` | Terms of Service (draft language, marked for review) |
| `*` | Custom 404 |

## Forms

All forms (brand enquiry, creator interest, general contact) use client-side
validation and post to Netlify Forms via `src/lib/formSubmit.ts`. On deploy,
Netlify detects the forms automatically. Submission handling is isolated in one
module — swap in another provider (Formspree, a Supabase edge function, etc.) by
changing that single file.

Note: forms deliver submissions only after deployment to Netlify. Local runs
simulate the request.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Output is in `dist/`. `netlify.toml` is preconfigured with the build command,
publish directory and SPA redirect.

## Before Publishing

- Replace the placeholder domain in `public/robots.txt` and add a sitemap with
  your real domain.
- Review the marked DRAFT CONTENT sections in the Privacy Policy and Terms of
  Service pages; add real business details.
- Social links are intentionally omitted until real profile URLs exist.
