import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How to request deletion of your Briefsight account and its associated data.";
export const Route = createFileRoute("/delete-account")({
  head: () => ({ meta: [{ title: "Delete your account — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Delete your account — Briefsight" }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <DocPage eyebrow="Account" title="Delete your account" intro={d}>
      <p>To request deletion of your account and its associated data, email <a href="mailto:dev@briefsight.app?subject=Delete%20my%20Briefsight%20account" className="text-primary hover:underline">dev@briefsight.app</a> from the address you use with Briefsight, with the subject “Delete my Briefsight account”.</p>
      <a href="mailto:dev@briefsight.app?subject=Delete%20my%20Briefsight%20account" className="inline-block rounded-full bg-navy px-6 py-3 text-sm font-medium text-navy-foreground hover:opacity-90">Request account deletion</a>
    </DocPage>
  ),
});
