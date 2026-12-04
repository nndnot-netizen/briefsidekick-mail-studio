# Google OAuth verification readiness — 2026-12-04

Website updated against mobile master a693bcac2cb3ffae3e95fb7c0e3e5a14cf9c762f. Current Android integration is read-only. Planned mark-as-read uses gmail.modify instead of gmail.readonly once implemented and approved; both are restricted scopes. Google identity scopes remain for account binding. The website distinguishes current and future functionality. No OAuth console, app release, database or DNS changes were performed by this website commit.

## Scope justification for the next reviewer build
The connected user needs to view/search email, produce local briefings, group correspondence and prepare editable drafts, and mark only an explicitly opened message as read. Read-only access cannot remove the UNREAD label. The narrow applicable Gmail REST scope for this combined use is gmail.modify; it inherently permits more operations than the application intends to use. Do not request both gmail.readonly and gmail.modify unnecessarily or request https://mail.google.com/. Native identity verification must precede writes. For one validated message ID use POST /gmail/v1/users/me/messages/{id}/modify with a constant body {"removeLabelIds":["UNREAD"]}; never use thread or batch mutation or expose a general write API. No writes from background sync, list previews, search, AI, summary or briefing. No server-side draft creation, send, archive, trash, delete or unrelated label changes. Existing user consent must be upgraded explicitly; avoid silent scope escalation. Read-only denial/failure must not be represented as successful Gmail mutation.

## Gates
- Update native requested/granted/revocation scope checks, exact-message route, local store reconciliation and tests in the mobile repo before requesting production access. Verify consent, account/generation fencing, cancellation/revocation, no cross-account or background writes, idempotency, offline/error recovery and server-confirmed read status on physical Android. Record actual behavior, then update website from planned to implemented before the reviewer submission.
- Confirm legal operator identity, monitored support@briefsight.app, support/retention process and real waitlist database/hosting/log policies. Historical pilot shutdown and count checks documented; remaining credentials, backups and logs require separate verification. Verify actual release traffic and mobile SDK behavior without logging private contents.
- Deploy and run node scripts/check-live.mjs https://briefsight.app. Confirm no authentication wall, bot challenge, placeholders or broken assets. Verify responsive layout and manually test waitlist submission/removal. Use Google Search Console to verify ownership, and match name, logo, homepage, privacy and terms in Google Auth Platform. No store download badges displayed.
- Provide accurate restricted scope justification, consent screen and actual reviewer demo. Verify current Google policies including Limited Use. Request Google's determination of security assessment applicability; direct device-only design does not prove exemption, especially with historical server processing. Review applicable future AI tooling terms if scope of product changes.
- Keep BG-001 disclosure until resolved or disable background feature. Production local rules/templates must not be marketed as a shipped local generative model. iOS, Outlook, iCloud not accepted. Verify actual release before adding any new models, provider support, analytics or cloud services.

Official references:
https://developers.google.com/workspace/gmail/api/auth/scopes
https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/modify
https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification
https://developers.google.com/terms/api-services-user-data-policy
https://developers.google.com/workspace/workspace-api-user-data-developer-policy
https://support.google.com/cloud/answer/13464321

## Development candidate 1.0.48
The mobile PR 47 candidate now implements the narrowly scoped UNREAD mutation and optional on-device draft generation. Policy routes distinguish earlier read-only builds from this unreleased candidate. No physical acceptance, Google restricted-scope approval, logo replacement or live deployment is claimed by this source update. Before verification submission, validate the actual APK, replace the shared public/favicon.png with the operator's exact approved logo, deploy the synchronized fork, review traffic, and verify the active OAuth clients. Keep all existing waitlist and support settings unchanged.
