import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "Manage connected mailboxes, local data and website information.";
export const Route = createFileRoute("/data-management")({
  head: () => ({
    meta: [{ title: "Data Management — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Data Management — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/data-management" }],
  }),
  component: () => (
    <DocPage final eyebrow="Privacy" title="Data Management" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">View and manage local data</h2>
      <p>Use Inbox and Chat to view cached messages and Write to review local drafts. Original mail is managed by Gmail; use Gmail itself for provider-side exports, edits or deletion. The planned mark-as-read update will change the opened message's read status in Gmail after authorization. It will not delete or move the message. Briefsight does not promise a separate full mailbox export feature.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Remove mailbox data</h2>
      <p>Open the app's Gmail connection settings, select the remove Gmail access/account action and confirm. The app removes the local mailbox records, search data, drafts and associated alerts and requests Google revocation. If removal is pending, reconnect and retry. You may revoke access directly through <a href="https://myaccount.google.com/connections" className="text-primary hover:underline">Google Account connections</a>, but also remove local data separately. Repeat on any other device.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Website and historic pilot records</h2>
      <p>Contact <a href="mailto:support@briefsight.app?subject=Data%20management%20request" className="text-primary hover:underline">support@briefsight.app</a> for access, correction or deletion of information we control, including waitlist and historical pilot records. See the <a href="/delete-account" className="text-primary hover:underline">deletion page</a> and <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> for retention and deletion details.</p>
    </DocPage>
  ),
});
