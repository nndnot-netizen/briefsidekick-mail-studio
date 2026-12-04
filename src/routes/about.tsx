import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "A calmer, clearer way to understand and work with email.";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About Briefsight — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "About Briefsight — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/about" }],
  }),
  component: () => (
    <DocPage final eyebrow="Company" title="About Briefsight" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">What we do</h2>
      <p>Briefsight is an independent mobile email assistant. Generate surfaces important messages and actions; Inbox lets you browse and search mail; Chat groups correspondence into conversations; Write helps create editable drafts and extract key sentences from a selected message. The planned mark-as-read feature will synchronize the opened message's read status with Gmail after user authorization. It is not a hosted email provider or a webmail client.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Availability</h2>
      <p>Gmail on Android is our first integration. iOS, Outlook and iCloud are planned and not yet offered as completed integrations. The app is in development. The website is a public product information and waitlist site.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Get in touch</h2>
      <p>Contact <a href="mailto:support@briefsight.app?subject=Briefsight%20enquiry" className="text-primary hover:underline">support@briefsight.app</a> or visit <a href="/support" className="text-primary hover:underline">Support</a>. Read our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/google-data-use" className="text-primary hover:underline">Google Data Use</a> disclosures.</p>
    </DocPage>
  ),
});
