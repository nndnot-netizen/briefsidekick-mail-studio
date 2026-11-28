import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How Briefsight uses read-only access to your Gmail account.";
export const Route = createFileRoute("/google-data-use")({
  head: () => ({ meta: [{ title: "Google Data Use — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Google Data Use — Briefsight" }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <DocPage final eyebrow="Privacy" title="Google Data Use" intro={d}>
      <p>Briefsight requests read-only Gmail access to show your inbox, organize emails into conversations, and retrieve messages and attachments when you open them.</p>
      <p>Our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> explains what we store, when we share data for cloud AI processing, and how you can revoke access or request deletion.</p>
      <p>Briefsight’s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-primary hover:underline">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
    </DocPage>
  ),
});
