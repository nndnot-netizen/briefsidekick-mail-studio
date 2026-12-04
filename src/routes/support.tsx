import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "Help with Briefsight and how to contact us.";
export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [{ title: "Support — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Support — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/support" }],
  }),
  component: () => (
    <DocPage final eyebrow="Help" title="Support" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Contact</h2>
      <p>For help, feedback or account questions, email <a href="mailto:support@briefsight.app?subject=Briefsight%20support" className="text-primary hover:underline">support@briefsight.app</a>. Include your app version, device platform and a description of the issue. Do not include passwords, tokens or sensitive email content.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Gmail and local data</h2>
      <p>See <a href="/google-data-use" className="text-primary hover:underline">Google Data Use</a> for the permission purpose, <a href="/data-management" className="text-primary hover:underline">Data Management</a> for mailbox controls and <a href="/delete-account" className="text-primary hover:underline">Delete your account</a> for removal. Background Gmail alerts are best-effort and can be delayed by Android scheduling. The development mark-as-read feature requires new Google authorization; earlier read-only builds cannot change Gmail read status. If a read-status update fails, refresh the connection, check Google permissions and retry. The candidate does not treat an unconfirmed write as success.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Privacy and security</h2>
      <p>For a privacy request or vulnerability report contact <a href="mailto:support@briefsight.app?subject=Privacy%20or%20security%20enquiry" className="text-primary hover:underline">support@briefsight.app</a>. See our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/security" className="text-primary hover:underline">Security</a> pages.</p>
    </DocPage>
  ),
});
