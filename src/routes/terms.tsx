import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "The terms that apply when you use Briefsight.";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [{ title: "Terms of Service — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Terms of Service — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/terms" }],
  }),
  component: () => (
    <DocPage final eyebrow="Legal" title="Terms of Service" intro={d}>
      <p className="text-sm text-muted-foreground">Last updated: December 4, 2026</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Using Briefsight</h2>
      <p>Briefsight is a mobile email assistant and this site describes its features and offers an optional launch waitlist. By using the service you agree to these terms. You must have permission to use any connected mailbox and comply with applicable law and the provider's terms. Do not misuse the service, attempt unauthorized access or interfere with its operation.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Email and generated content</h2>
      <p>You retain your rights in your email and drafts. You authorize Briefsight to process information only as needed to provide the features you choose, as explained in our Privacy Policy. Automated briefings, classifications, summaries and drafts can be incomplete or inaccurate. Review original emails and drafts before relying on them or sending anything through another client. Briefsight does not send email. In the Android development candidate, when authorized, mark-as-read updates the read status in Gmail of the individual message you open; it does not send, delete, trash or archive messages. Earlier builds remain read-only. The candidate has not yet been publicly released.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Availability and changes</h2>
      <p>The app is in development and some features depend on device, provider access and operating-system scheduling. We do not guarantee uninterrupted operation, accurate AI output or immediate notifications. We may change or discontinue features, subject to applicable law and notice where required. You can stop using Briefsight and remove its access at any time.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Rights and liability</h2>
      <p>Briefsight's software and branding are protected by applicable intellectual property law. To the extent permitted by law, the service is provided as available, without implied warranties; nothing in these terms excludes rights or liability that cannot lawfully be excluded.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Privacy and contact</h2>
      <p>The <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> explains information handling. For questions about these terms or the service, contact <a href="mailto:support@briefsight.app?subject=Terms%20enquiry" className="text-primary hover:underline">support@briefsight.app</a>. Material changes will be communicated as required by applicable law.</p>
    </DocPage>
  ),
});
