import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Briefsight — Briefsight" }, { name: "description", content: "Briefsight is a calmer, clearer way to understand and work with email." }, { property: "og:title", content: "About Briefsight — Briefsight" }, { property: "og:description", content: "Briefsight is a calmer, clearer way to understand and work with email." }] }),
  component: () => <DocPage eyebrow="Company" title="About Briefsight" intro="Briefsight is a calmer, clearer way to understand and work with email." />,
});
