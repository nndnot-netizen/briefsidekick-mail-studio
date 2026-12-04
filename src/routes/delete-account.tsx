import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How to remove a connected Gmail mailbox and request deletion of associated data.";
export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [{ title: "Delete your account — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Delete your account — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/delete-account" }],
  }),
  component: () => (
    <DocPage final eyebrow="Account" title="Delete your account" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Remove from the app</h2>
      <p>V4 does not require a separate hosted Briefsight account. In Gmail connection settings choose the remove Gmail access/account action, read the confirmation and confirm. This removes local mailbox data, search indexes, drafts and associated alerts and requests Google access revocation. Repeat on each device. If removal or revocation is pending, reconnect to the internet and retry. Original messages and your Google account remain intact. Removing the connection does not undo read-status changes previously synchronized to Gmail.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Revoke Google access</h2>
      <p>Open <a href="https://myaccount.google.com/connections" className="text-primary hover:underline">Google Account connections</a>, select Briefsight and remove access. Revocation stops future authorized retrieval and any authorized read-status changes but does not itself delete local data. Use the in-app removal flow as well.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Request deletion of other data</h2>
      <p>If you joined the website waitlist, contacted support or used an earlier hosted pilot, you can request deletion of associated information by emailing <a href="mailto:support@briefsight.app?subject=Delete%20my%20Briefsight%20data" className="text-primary hover:underline">support@briefsight.app</a>. Include the email address used and the category of data to remove. We may verify your identity before acting. Do not send credentials or mailbox contents. We will delete data under our control that is no longer required and explain any lawful retention exceptions.</p>
    </DocPage>
  ),
});
