import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { PolicyHeading as H, PolicyStatus, policyLink } from "@/components/site/PolicyDetails";
import { PRIVACY_PATH } from "@/lib/site-policy";

const description = "Terms for using the Briefsight website and mobile app.";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "Terms of Service — Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Legal" title="Terms of Service" intro={description}>
      <PolicyStatus />
      <H>Using Briefsight</H>
      <p>Use Briefsight only with Gmail mailboxes you are authorized to access. Do not use the service to access someone else’s information without permission, distribute spam, or interfere with the service.</p>
      <H>Review your email and drafts</H>
      <p>Sync, alerts, and generated text can be delayed or incomplete. Review your source messages and drafts before acting. Google manages your Gmail account and original mail.</p>
      <H>Managing access</H>
      <p>You can revoke Briefsight’s Gmail access through your Google Account. Visit <a className={policyLink} href="/data-management">Data Management</a> for instructions and read our <a className={policyLink} href={PRIVACY_PATH}>Privacy Policy</a> for more about your data.</p>
    </DocPage>
  ),
});
