# V4 app-to-website audit — 2026-12-04

Reviewed mobile master a693bcac2cb3ffae3e95fb7c0e3e5a14cf9c762f. Source review, not a penetration test or runtime acceptance.

| Surface | Source evidence | Public disclosure / remaining gate |
| --- | --- | --- |
| Gmail auth | modules/briefsight-gmail/android/src/main/java/expo/modules/briefsightgmail/BriefsightGmailModule.kt; src/features/device-mail/native-gmail.ts | Current readonly + identity, native account selection; planned modify, not present. |
| Open email | src/v4-routes/message.tsx; local-mail-views.tsx | Metadata and cached text or explicit body load. No mark-as-read yet. No production attachment download claim. |
| Inbox | src/v4-routes/(mail)/inbox.tsx | All/Unread, local search, pagination, manual refresh; no action/waiting filter claim. |
| Generate | src/v4-routes/(mail)/index.tsx; src/features/intelligence/source-briefing.ts | On-demand rule-based source-linked priority and dates; saved mail not whole mailbox guarantee. |
| Write | src/features/device-mail/device-write.ts; src/features/writing-agent/agent.ts | Templates, reply starters and extractive summaries; editable local drafts, no in-app send. |
| Models | src/features/intelligence/model-runtime-card.tsx; BriefsightModelRuntimeModule.kt | Dev-only synthetic model checks; no bundled production LLM claims. |
| Storage and lock | docs/briefsight/39-app-lock-privacy.md, 40-account-removal.md, 43-master-integration.md | SQLCipher, protected key, backup exclusion, Android UI lock/device credential and screenshot controls; not second encryption. |
| Sync and background | README.md; docs/briefsight/known-issue-background-gmail.md | Direct Gmail, opt-in OS best-effort; BG-001 open. |
| Removal | docs/briefsight/40-account-removal.md | Local deletion and Google revocation, pending retry; original Gmail stays. Future read state not undone. |
| Legacy | docs/briefsight/42-reviewer-acceptance.md; 41-legacy-retirement.md | Recorded retirement/zero count checks, historical credential/backup/log review deferred. |
| Website | website source, previous Cloudflare build checks | Cloudflare hosting and optional Supabase waitlist separate from Gmail; live behavior, actual secrets and retention unverified. |

See google-brand-verification.md for implementation and submission gates. No mobile repository or cloud resource changes in this website update.
