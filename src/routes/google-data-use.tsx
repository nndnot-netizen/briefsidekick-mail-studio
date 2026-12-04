import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How Briefsight accesses and uses Google data.";
export const Route = createFileRoute("/google-data-use")({
  head: () => ({
    meta: [{ title: "Google Data Use — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Google Data Use — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/google-data-use" }],
  }),
  component: () => (
    <DocPage final eyebrow="Privacy" title="Google Data Use" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Permissions and purpose</h2>
      <p>Earlier read-only Android builds request Google account identity (OpenID and email) to identify the selected mailbox and Gmail read-only access (https://www.googleapis.com/auth/gmail.readonly) to retrieve message and thread identifiers, address headers, subjects, timestamps, labels, read status and readable message text. These permissions enable Inbox, Chat, Generate and Write, including local search, source-linked briefings and editable drafts.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Mark-as-read permission</h2>
      <p>The Android development candidate 1.0.48 replaces Gmail read-only access with https://www.googleapis.com/auth/gmail.modify. This candidate requires physical acceptance, user authorization and applicable Google verification before public release. Google grants broader capabilities under this restricted permission, including composing and sending, but the only write operation the candidate implements is removing the UNREAD label from the particular message you deliberately open. This changes read status in Gmail and may appear in other clients. Search, list previews, briefings, background checks and model processing will not trigger this operation. No sending, trashing, deletion, archiving, server-side drafts or other label changes are part of this feature. Read status modification is not yet released to the public.</p>
      <p>Read-only permission cannot change labels. The candidate explains the behavior before users authorize the new scope. Access can be declined or revoked; an unsuccessful write must not be presented as a confirmed Gmail read-status change.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Where information goes</h2>
      <p>V4 connects directly to Google from the device. Mailbox content and derived data are stored in encrypted local storage and processed on device. No remote AI inference or Briefsight server-side mail index is used by V4. Model outputs remain local unless you choose to share them. Google data is not used for advertising, sold or used to train generalized models. The public website waitlist is separate and does not access Google mailbox data.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Limited Use</h2>
      <p>Briefsight’s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-primary hover:underline">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
      <p>We also follow the applicable <a href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy" className="text-primary hover:underline">Google Workspace user data and developer policy</a>. See the <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> for full details, including historical pilot data, retention and permitted disclosures.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Your controls</h2>
      <p>You can remove the connected mailbox in the app and revoke access in <a href="https://myaccount.google.com/connections" className="text-primary hover:underline">Google Account connections</a>. Removing local data does not delete the original messages in Gmail. See <a href="/delete-account" className="text-primary hover:underline">deletion instructions</a> or contact <a href="mailto:support@briefsight.app?subject=Google%20data%20request" className="text-primary hover:underline">support@briefsight.app</a>.</p>
    </DocPage>
  ),
});
