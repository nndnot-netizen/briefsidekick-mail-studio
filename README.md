# Briefsight website

Public homepage and policy pages for the Briefsight mobile app’s Gmail OAuth verification. The build uses only Node’s standard library. Visitors receive static HTML and CSS with no client JavaScript, external fonts, embedded services, or build-platform dependencies. The homepage retains the centered hero, phone illustrations, and feature sections from the original site. Its launch section links to Support.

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

## Pending verification details

The planned canonical privacy URL is `https://briefsight.app/privacy/`. Confirm it serves the final policy publicly over HTTPS after deployment. Use the operator’s legal name or registered business name, the date the final policy takes effect, and a monitored inbox. The proposed privacy and deletion address is `privacy@briefsight.app`. The proposed support alias is `support@briefsight.app`. Confirm delivery before adding them to public copy.

### Proposed retention for implementation review

These are planning targets. Keep them out of the published policy until the app and infrastructure enforce them.

| Data | Proposed behavior |
| --- | --- |
| Original Gmail messages | Remain with Gmail. |
| Encrypted device mail cache | Retain while connected, subject to cache management and verified cleanup. |
| Supabase Gmail metadata and conversation index | Remove on Gmail disconnect or Briefsight account deletion. |
| Encrypted Gmail refresh credentials | Remove on disconnect, account deletion, or detected revocation. Verify cleanup after external Google revocation separately. |
| Local drafts | Keep until user deletion, account deletion, or applicable local cleanup. |
| Android notification registrations | Remove when alerts are disabled or the associated account is removed. |
| OAuth authorization attempts | Expire after 10 minutes. Verify the separate removal of expired rows. |
| Temporary attachment files | Target one hour. Verify cleanup after interruptions and restarts. |
| Operational logs | Target 30 days. Verify actual log-bucket and export retention. |
| Database backups | Confirm actual Supabase backup and restore retention. |

### App and gateway review

The verification build must disable cloud AI for real Gmail content. Gemini Free is limited to synthetic development examples. Inspect the configuration of each Cloud Run revision receiving traffic. Then test the reviewer-facing behavior on a disposable mailbox, including Gmail revoke, device and server cleanup, and account deletion. PR #26 has implementations for disconnect and deletion. Keep both website flags false until their deployed flows pass integration testing.

## Sources for the disclosures

- [Briefsight PR #26](https://github.com/nndnot-netizen/briefsight/pull/26) — verification, account security, disconnect, deletion candidate, and processor review.
- [Gmail verification readiness](https://github.com/nndnot-netizen/briefsight/blob/9f8aa9264bf771f1b21417894004ee115ca4c136/docs/briefsight/27-gmail-verification-readiness.md) — app data flows and release status.
- [AI data processing review](https://github.com/nndnot-netizen/briefsight/blob/9f8aa9264bf771f1b21417894004ee115ca4c136/docs/briefsight/30-ai-data-processing-review.md) — production configuration and provider controls.
- [Google OAuth verification requirements](https://support.google.com/cloud/answer/13464321) and [Google Workspace user data policy](https://developers.google.com/workspace/workspace-api-user-data-developer-policy).
