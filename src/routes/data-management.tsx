import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { PolicyHeading as H, policyLink } from "@/components/site/PolicyDetails";
import { GOOGLE_CONNECTIONS_URL } from "@/lib/site-policy";

const description = "Manage Gmail access, alerts, and data stored by Briefsight.";

export const Route = createFileRoute("/data-management")({
  head: () => ({ meta: [{ title: "Data Management — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "Data Management — Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Privacy" title="Data Management" intro={description}>
      <H>Revoke Gmail access</H>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Open <a className={policyLink} href={GOOGLE_CONNECTIONS_URL}>Google Account connections</a>.</li>
        <li>Select Briefsight’s access to your Google Account.</li>
        <li>Choose <strong>Remove access</strong> and confirm.</li>
      </ol>
      <p>Revoking access stops future retrieval from Gmail. It does not itself erase information Briefsight already holds.</p>
      <H>Turn off Android alerts</H>
      <p>Use the Gmail account screen in Briefsight to turn off Gmail alerts, or turn off Briefsight notifications in Android settings.</p>
      <H>Request data removal</H>
      <p>See <a className={policyLink} href="/delete-account">Delete Account</a> for how to request removal of connected Gmail data or your Briefsight account. Your original Gmail messages stay in Gmail. Attachment copies exported to other apps can be removed in those apps.</p>
    </DocPage>
  ),
});
