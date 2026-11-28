import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { GoogleLimitedUse, PolicyHeading as H, PolicyStatus, policyLink } from "@/components/site/PolicyDetails";
import { PRIVACY_PATH, SITE_ORIGIN, policy } from "@/lib/site-policy";

const description = "How Briefsight accesses, uses, stores, and shares information, including Gmail data.";
const retention = [
  ["Device data", policy.deviceRetention],
  ["Mailbox records", policy.mailboxRetention],
  ["Waitlist", policy.waitlistRetention],
  ["Logs and backups", policy.logsAndBackupsRetention],
] as const;

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [{ title: "Privacy Policy — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "Privacy Policy — Briefsight" }, { property: "og:description", content: description }],
    links: [{ rel: "canonical", href: new URL(PRIVACY_PATH, SITE_ORIGIN).href }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <DocPage final eyebrow="Legal" title="Privacy Policy" intro={description}>
      <PolicyStatus />
      <H>Information we access and why</H>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Briefsight account.</strong> We use Supabase Auth for sign-in and use your email and account identifier to manage your Briefsight account and its mailbox connection.</li>
        <li><strong>Connected Gmail.</strong> With your permission, we read your Gmail address, account identifier, message and thread IDs, timestamps, labels, subjects, sender and recipient information, and message previews. We use these to sync, search, display, and organize email by person. When needed for the features you use, we retrieve message text and attachment details, and retrieve attachment files when you open them.</li>
        <li><strong>Briefings and drafts.</strong> Briefsight uses relevant email context and any instructions you provide for the briefings, summaries, or drafts you request. Its read-only Gmail access does not allow it to send, edit, or delete your Gmail messages.</li>
        <li><strong>Optional Android alerts.</strong> If you enable Gmail alerts, we use a device push token, mailbox routing details, and Gmail synchronization state to notify you about new mail.</li>
      </ul>
      <H>Storage and service providers</H>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>On your device.</strong> Briefsight uses encrypted SQLite for mailbox snapshots, indexed mail details, and local drafts. Opening or sharing an attachment may create a temporary file in the app cache. Copies you export to other apps are managed by those apps.</li>
        <li><strong>Google Cloud and Supabase.</strong> Our Cloud Run gateway makes authorized Gmail requests. Supabase stores connected-account information, encrypted Gmail refresh credentials, email metadata and conversation indexes, sync and watch state, and optional notification registrations. Full Gmail message bodies and attachment files are retrieved when needed and are outside the persistent cloud mailbox index.</li>
        <li><strong>Push delivery.</strong> Google Cloud Pub/Sub routes change events. Expo Push and Firebase Cloud Messaging receive a push token, generic notification text, and the mailbox and message identifiers needed to open the alert. Gmail subjects and bodies are excluded from the notification.</li>
      </ul>
      <H>Cloud AI</H>
      <p>The Gmail verification build described here keeps cloud AI processing of real Gmail content disabled. Briefsight can use on-device processing for supported features. The Cloud Run gateway still processes Gmail data for mailbox features.</p>
      <h2 id="website-waitlist" className="scroll-mt-28 pt-4 text-xl font-semibold tracking-tight">Website and waitlist</h2>
      <p>If you join the waitlist, we store the email address you submit and signup time in Supabase to manage the list and send launch updates. The website waitlist is separate from connecting Gmail in the app. Hosting and service providers may process request details such as IP addresses for service delivery and security. Support receives the details you choose to send.</p>
      <H>Retention, access, and deletion</H>
      <p>Mailbox records and credentials support your connection and sync. Revoking access in Google stops future Gmail retrieval. Visit <a className={policyLink} href="/data-management">Data Management</a> to revoke access or request removal of stored data. See <a className={policyLink} href="/delete-account">Delete Account</a> for account deletion.</p>
      {retention.some(([, detail]) => detail) && (
        <ul className="list-disc space-y-2 pl-5">
          {retention.filter(([, detail]) => detail).map(([label, detail]) => <li key={label}><strong>{label}.</strong> {detail}</li>)}
        </ul>
      )}
      <H>Google Limited Use</H>
      <GoogleLimitedUse />
      <p>We use Gmail data for the user-facing features described here. We do not sell Gmail data, use it for advertising, or use it to train general-purpose AI models.</p>
      <H>Privacy queries</H>
      {policy.privacyEmail ? (
        <p>Contact <a className={policyLink} href={`mailto:${policy.privacyEmail}`}>{policy.privacyEmail}</a> with privacy, waitlist removal, access, or deletion requests.</p>
      ) : (
        <p>Privacy and deletion contact details are pending confirmation.</p>
      )}
    </DocPage>
  );
}
