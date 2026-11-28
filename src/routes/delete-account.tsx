import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { PolicyStatus, policyLink } from "@/components/site/PolicyDetails";
import { policy } from "@/lib/site-policy";

const description = "How to request deletion of your Briefsight account or connected Gmail data.";

export const Route = createFileRoute("/delete-account")({
  head: () => ({ meta: [{ title: "Delete your account — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "Delete your account — Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Account" title="Delete your account" intro={description}>
      <PolicyStatus />
      {policy.privacyEmail ? (
        <>
          <p>Email <a className={policyLink} href={`mailto:${policy.privacyEmail}`}>{policy.privacyEmail}</a> from the address linked to Briefsight. In your request, specify whether you want your connected Gmail data removed or your entire Briefsight account deleted. Please leave passwords, verification codes, and email contents out of your request.</p>
          <a href={`mailto:${policy.privacyEmail}?subject=Delete%20my%20Briefsight%20account`} className="inline-block rounded-full bg-navy px-6 py-3 text-sm font-medium text-navy-foreground hover:opacity-90">Request account deletion</a>
        </>
      ) : (
        <p>The account deletion contact and request process will be listed here once confirmed.</p>
      )}
      <p>To stop future Gmail access now, use <a className={policyLink} href="/data-management">Data Management</a>. Deleting Briefsight data leaves your original messages in Gmail.</p>
    </DocPage>
  ),
});
