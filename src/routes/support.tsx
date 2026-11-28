import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "Help with Briefsight, and how to reach us.";
export const Route = createFileRoute("/support")({
  head: () => ({ meta: [{ title: "Support — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Support — Briefsight" }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <DocPage final eyebrow="Help" title="Support" intro={d}>
      <p>For questions, feedback or help with your account, email us at <a href="mailto:dev@briefsight.app" className="text-primary hover:underline">dev@briefsight.app</a>.</p>
      <p>To delete your account or data, see <a href="/delete-account" className="text-primary hover:underline">Delete your account</a>.</p>
    </DocPage>
  ),
});
