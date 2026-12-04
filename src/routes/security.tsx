import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How Briefsight helps protect your account and email.";
export const Route = createFileRoute("/security")({
  head: () => ({
    meta: [{ title: "Security — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Security — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/security" }],
  }),
  component: () => (
    <DocPage final eyebrow="Trust" title="Security" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Direct provider authorization</h2>
      <p>Google handles account selection and consent. The current Android app uses direct Gmail API access, scoped to the connected account, without sending Gmail credentials to a Briefsight gateway.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Local protection</h2>
      <p>Mailbox storage uses SQLCipher encryption and device-protected key material. The design excludes mail storage from cloud backups and separates mailbox data. Supported Android app-lock and screen privacy controls provide additional UI protection. Background checks, if enabled, can still access encrypted data as needed to synchronize and display generic local notifications.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Responsible disclosure</h2>
      <p>No software is guaranteed secure. If you discover a security issue, contact <a href="mailto:dev@briefsight.app?subject=Security%20report" className="text-primary hover:underline">dev@briefsight.app</a> with a description and non-sensitive reproduction steps. Do not include real mail contents, passwords or OAuth tokens. See our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/data-management" className="text-primary hover:underline">Data Management</a> pages.</p>
    </DocPage>
  ),
});
