import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { policyLink } from "@/components/site/PolicyDetails";
import { PRIVACY_PATH, supportEmail } from "@/lib/site-policy";

const description = "Help with your Briefsight account and Gmail connection.";

export const Route = createFileRoute("/support")({
  head: () => ({ meta: [{ title: "Support — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "Support — Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Help" title="Support" intro={description}>
      {supportEmail ? (
        <p>For help with Briefsight, email <a className={policyLink} href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>
      ) : (
        <p>Support contact details are pending confirmation.</p>
      )}
      <ul className="list-disc space-y-2 pl-5">
        <li><a className={policyLink} href="/data-management">Revoke Gmail access and manage alerts</a></li>
        <li><a className={policyLink} href="/delete-account">Request data or account deletion</a></li>
        <li><a className={policyLink} href={PRIVACY_PATH}>Read the Privacy Policy</a></li>
      </ul>
    </DocPage>
  ),
});
