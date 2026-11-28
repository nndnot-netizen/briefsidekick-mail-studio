# Briefsight

Marketing website for [briefsight.app](https://briefsight.app) — AI email briefing for Gmail.

## Development

```sh
bun install
bun run dev
```

## Gmail OAuth verification

- Keep the original TanStack Start application and use `bun run build` for the deployment build. The waitlist uses the existing server-side Supabase connection and `waitlist_signups` table. Confirm that the host supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` on the server. Keep the service-role credential out of client environment variables.
- In [src/lib/site-policy.ts](src/lib/site-policy.ts), add the operator’s legal or registered business name, the actual effective date, a working privacy and deletion inbox, and verified retention for device data, mailbox records, waitlist data, logs, and backups. Use the same monitored inbox for support if appropriate. The site displays draft status until those details are supplied. Test delivery and request handling before publishing.
- Confirm that the reviewer-facing gateway has real-email cloud AI disabled and that Gemini Free is limited to synthetic development examples. Verify that the Privacy Policy describes the app and services reviewers will test. Test Gmail revocation and data/account deletion with a disposable mailbox before documenting in-app controls.
- Verify ownership of the production domain in Google Search Console. Confirm that `https://briefsight.app/privacy/` loads publicly over HTTPS and matches the link on the homepage and in Google Auth Platform. Verify the terms and data-management routes after deployment.
- Prepare the read-only Gmail scope justification, reviewer access, and an unlisted video showing OAuth consent and each use of Gmail data. Follow Google's instructions for the restricted-scope security assessment.

See [Google's OAuth verification requirements](https://support.google.com/cloud/answer/13464321) and the [Google Workspace user data and developer policy](https://developers.google.com/workspace/workspace-api-user-data-developer-policy).
