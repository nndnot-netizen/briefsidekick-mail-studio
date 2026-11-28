import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { policyLink } from "@/components/site/PolicyDetails";

const description = "Briefsight is a mobile app for reviewing and organizing Gmail conversations.";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "About Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Company" title="About Briefsight" intro={description}>
      <p>Briefsight helps you find email that needs attention, follow conversations by person, and prepare drafts. Its first mailbox provider is Gmail.</p>
      <p>Learn about the app’s <a className={policyLink} href="/google-data-use">read-only Gmail access</a>.</p>
    </DocPage>
  ),
});
