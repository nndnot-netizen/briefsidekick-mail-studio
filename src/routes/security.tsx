import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { policyLink } from "@/components/site/PolicyDetails";
import { PRIVACY_PATH } from "@/lib/site-policy";

const description = "How Briefsight limits access to and handles your Gmail data.";

export const Route = createFileRoute("/security")({
  head: () => ({ meta: [{ title: "Security — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "Security — Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Trust" title="Security" intro={description}>
      <p>Briefsight connects to Gmail through Google OAuth with read-only access. The gateway checks your Briefsight session and mailbox ownership before serving mailbox data. Briefsight encrypts Gmail refresh credentials and its main on-device mailbox cache at rest. Attachments opened for sharing may be held temporarily in the device cache.</p>
      <p>See the <a className={policyLink} href={PRIVACY_PATH}>Privacy Policy</a> for storage details and <a className={policyLink} href="/data-management">Data Management</a> for how to revoke access.</p>
      <p>To report a concern, see <a className={policyLink} href="/support">Support</a>. Keep credentials and private email content out of your report.</p>
    </DocPage>
  ),
});
