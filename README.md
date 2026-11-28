# Briefsight website

Public homepage and policy pages for the Briefsight mobile app’s Gmail OAuth verification. The build uses only Node’s standard library. Visitors receive static HTML and CSS with no client JavaScript, external fonts, embedded services, or build-platform dependencies.

## Build and preview

Requires Node 20 or later. Local preview also requires Python 3.

```sh
npm ci
npm run build
npm run preview
```

Open http://localhost:4173. Use `npm run build` and publish `dist/` on a static host with directory indexes and HTTPS. Configure the host to return a 404 status with `dist/404.html` for unknown paths. Every page works as a direct URL. The build assumes the website is served at the root of its domain.

## Before submitting to Google

1. Update [site/config.mjs](site/config.mjs) with the actual operator, working privacy and deletion-request inbox, policy effective date, and verified retention and disposal practices for local caches, mailbox records, logs, and backups. Test that the inbox receives requests and that the operator can fulfil them. The policy pages show draft status until those details are supplied. The support-email reference to the consent screen is a preview fallback.
2. Deploy the reviewed app and gateway with real Gmail cloud AI disabled to match the website copy. Confirm the deployed configuration and user-visible behavior on a disposable mailbox. If the release uses a cloud processor for real Gmail, revise Privacy, Google Data Use and AI Transparency with the verified processor, disclosed data, consent, purpose, and retention terms before submitting.
3. Confirm Gmail revocation, mailbox data cleanup, and account deletion in the deployed review build. Enable the in-app directions in the site configuration after each flow is verified. Confirm policy wording against the services and operating practices actually used.
4. Publish to the HTTPS hostname you own and verify it in Google Search Console. Update `site.origin` if the hostname differs from `https://briefsight.app`. Link the same deployed privacy page in the app, homepage, and Google Auth Platform Branding. Set the home, privacy, and terms URLs to the deployed equivalents of `/`, `/privacy/`, and `/terms/`.
5. Provide scope justification, a reviewer-accessible app build, and an unlisted OAuth demo showing every requested Gmail use. Follow Google’s restricted-scope security assessment instructions for the Cloud Run and Supabase data path.

## Sources for the disclosures

- [Briefsight PR #26](https://github.com/nndnot-netizen/briefsight/pull/26) — verification, account security, disconnect, deletion candidate, and processor review.
- [Gmail verification readiness](https://github.com/nndnot-netizen/briefsight/blob/9f8aa9264bf771f1b21417894004ee115ca4c136/docs/briefsight/27-gmail-verification-readiness.md) — app data flows and release status.
- [AI data processing review](https://github.com/nndnot-netizen/briefsight/blob/9f8aa9264bf771f1b21417894004ee115ca4c136/docs/briefsight/30-ai-data-processing-review.md) — production configuration and provider controls.
- [Google OAuth verification requirements](https://support.google.com/cloud/answer/13464321) and [Google Workspace user data policy](https://developers.google.com/workspace/workspace-api-user-data-developer-policy).
