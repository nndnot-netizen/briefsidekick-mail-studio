# Cloudflare deployment of Briefsight
This project is TanStack Start SSR, not a static-only SPA. The successful build produces a Nitro cloudflare-module Worker, static assets and generated Wrangler configuration.

## Existing Worker (do not create another if already connected)
- Source repo: devtools3278-prog/briefsidekick-mail-studio; production branch main.
- Root directory: repository root.
- Build: `bun run build`. Optional build validation: `node scripts/check-cloudflare-build.mjs`.
- Deploy: `npx wrangler deploy --name YOUR_EXISTING_WORKER_NAME` (replace with the exact existing Cloudflare Worker name). Wrangler reads the generated .wrangler/deploy/config.json which points at the generated config. Do not deploy only .output/public: that omits SSR and server functions. See https://developers.cloudflare.com/workers/wrangler/configuration/ and https://nitro.build/deploy/providers/cloudflare.
- Ensure the Worker has the briefsight.app custom domain, valid HTTPS and public access (no Cloudflare Access login, bot challenge for Google review, or restrictive WAF rule). Confirm existing DNS rather than replacing unrelated records; retain mail and Search Console TXT records.
- Waitlist requires runtime SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the existing Worker's Variables and Secrets; the key must be a Secret, never VITE_* or a build-time/public value. Use the existing website database, not the mobile mailbox database. Confirm nodejs_compat and process.env population for the Worker. No browser auth variables are required by the public waitlist. If missing, the form reports failure rather than reporting a fake signup. Database schema is unchanged; review abuse/rate limiting for the public signup endpoint in Cloudflare before promoting it. Never share credentials.
- The existing website favicon is now reused as the header/footer logo. Store badge artwork is self-hosted under public/badges with an explicit Coming soon label and no download links. Review store brand usage requirements before public distribution; add actual listing links only when available. The original theme and phone mockups remain unchanged.

## After manual fork sync and deploy
Run `node scripts/check-live.mjs https://briefsight.app` from the project. It checks all public routes, icon and crawler files, but does not submit data. Also visually check mobile/desktop, Googlebot accessibility, HTTP-to-HTTPS redirect and actual waitlist success with an address you control. Verify database insertion and removal separately. Verify support mailbox and legal operator identity. See docs/google-brand-verification.md before submission. No live deploy/DNS/database changes were made by this source update.
