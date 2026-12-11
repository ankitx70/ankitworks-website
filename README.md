# AnkitWorks — Cloudflare Workers + D1

Existing React/Vite website with a Cloudflare Worker API and private admin inbox.

## Features
- Existing public website design and form fields retained.
- Brand, creator and general contact submissions stored in Cloudflare D1.
- Private `/admin` dashboard with password login, search, filters and details.
- Same-origin API; HttpOnly, Secure, SameSite session cookie.
- Basic server-side validation and per-IP submission rate limit.

## One-time Cloudflare setup
1. Create a D1 database named `ankitworks-forms`.
2. Copy its Database ID into `wrangler.jsonc` in place of `REPLACE_WITH_YOUR_D1_DATABASE_ID`.
3. Set Worker secrets:
   - `ADMIN_PASSWORD`: a unique, strong admin password.
   - `SESSION_SECRET`: a separate random secret (at least 32 random characters).
4. Apply schema: `npm run db:migrate:remote`.
5. Build and deploy: `npm run build && npm run deploy`.

## GitHub-connected Cloudflare deployment
Configure the Worker build in Cloudflare:
- Build command: `npm ci && npm run build`
- Deploy command: `npx wrangler@4 deploy`
- Root directory: repository root.
Add `ADMIN_PASSWORD` and `SESSION_SECRET` as encrypted Worker secrets in Cloudflare. Do not put them in GitHub, source code, or `wrangler.jsonc`.

## D1 binding
The `DB` binding is declared in `wrangler.jsonc`. The Worker asset binding is `ASSETS`.
The first deploy provisions the Worker configuration. D1 must exist and the `database_id` must be populated before deployment.

## Admin
Open `https://ankitworks.in/admin` after deployment and sign in using `ADMIN_PASSWORD`.

## Important
- Do not publish the admin password or session secret.
- The dashboard is password protected, but this is not a substitute for careful account security. Enable Cloudflare account two-factor authentication.
- The free plan has limits; check Cloudflare's current limits before relying on it at scale. No third-party email notification service is configured.
